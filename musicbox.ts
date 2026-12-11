// The music player.
// Music gets its own song player with its own volume, so tunes can fade in and out smoothly and
// stopping the music never cuts off sound effects. It also knows when a song has finished, so the
// game can change music at the end of a tune instead of chopping it off.
// (On handheld consoles, where this player does not exist, songs simply start and stop.)
namespace musicbox {
    const sim = control.deviceDalVersion() == "sim"
    let seq: music.sequencer._SimulatorSequencer = null
    let vol = 0
    let target = 0
    let level = 100          // full music volume (0-255)
    let fadeStep = 10        // volume change per tick
    let next: Buffer = null  // song waiting to start once the current one has faded out
    let nextLoop = false
    let playing = false
    let hwUntil = 0          // handhelds: when the current song should be over (rough)

    // Music volume (separate from sound effects).
    export function setLevel(v: number) {
        level = v
        if (target > 0) target = level
    }

    // Start a song. If one is playing it fades out first (over fadeMs), then the new one fades in.
    export function play(song: Buffer, loop: boolean, fadeMs: number) {
        if (!sim) {
            music.stopAllSounds()
            music.play(music.createSong(song), loop ? music.PlaybackMode.LoopingInBackground : music.PlaybackMode.InBackground)
            playing = true
            hwUntil = control.millis() + 60000
            return
        }
        fadeStep = Math.max(2, Math.ceil(level * 50 / Math.max(50, fadeMs)))
        if (seq && vol > 0) {
            next = song
            nextLoop = loop
            target = 0
        } else {
            begin(song, loop)
        }
    }

    // Fade the music out and stay quiet.
    export function stop(fadeMs: number) {
        next = null
        if (!sim) { music.stopAllSounds(); playing = false; return }
        if (fadeMs <= 0) { end(); return }
        fadeStep = Math.max(2, Math.ceil(level * 50 / Math.max(50, fadeMs)))
        target = 0
    }

    // Is a song still playing (not finished)?
    export function isPlaying(): boolean {
        if (!sim) return playing && control.millis() < hwUntil
        if (next) return true
        return !!seq && seq.state() != "stop"
    }

    function begin(song: Buffer, loop: boolean) {
        end()
        seq = new music.sequencer._SimulatorSequencer()
        vol = 0
        target = level
        seq.play(song, loop)
        seq.setVolume(0)   // play() sets the old volume; start silent and fade in
        playing = true
    }
    function end() {
        if (seq) {
            seq.stop()
            seq.dispose()
            seq = null
        }
        vol = 0
        playing = false
    }

    function tick() {
        if (!sim || !seq) return
        if (vol < target) vol = Math.min(target, vol + fadeStep)
        else if (vol > target) vol = Math.max(target, vol - fadeStep)
        seq.setVolume(vol)
        if (vol == 0 && target == 0) {
            const s = next
            const l = nextLoop
            next = null
            end()
            if (s) begin(s, l)
        }
    }
    // runs in the background, so fades keep going while a dialog or menu is open
    control.runInParallel(function () {
        while (true) {
            tick()
            pause(50)
        }
    })
}
