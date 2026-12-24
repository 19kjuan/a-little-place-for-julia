const CHORDS = [
  [130.81, 196.0, 246.94, 329.63], // Cmaj7
  [110.0, 164.81, 246.94, 261.63], // Am9
  [87.31, 174.61, 220.0, 329.63], // Fmaj7
  [98.0, 146.83, 220.0, 293.66], // G6sus
]
const BELLS = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]

/** Small generative ambient pad built with the Web Audio API (no audio files, no copyright). */
export class AmbientEngine {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private bus: AudioNode | null = null
  private timers: number[] = []
  private chordIndex = 0

  async start() {
    if (!this.ctx) this.setup()
    const ctx = this.ctx!
    await ctx.resume()
    const now = ctx.currentTime
    this.master!.gain.cancelScheduledValues(now)
    this.master!.gain.setValueAtTime(this.master!.gain.value, now)
    this.master!.gain.linearRampToValueAtTime(0.22, now + 3)
    this.clearTimers()
    this.playChord()
    this.timers.push(window.setInterval(() => this.playChord(), 8000))
    this.timers.push(window.setInterval(() => Math.random() < 0.6 && this.playBell(), 2600))
  }

  stop() {
    if (!this.ctx || !this.master) return
    const ctx = this.ctx
    const now = ctx.currentTime
    this.master.gain.cancelScheduledValues(now)
    this.master.gain.setValueAtTime(this.master.gain.value, now)
    this.master.gain.linearRampToValueAtTime(0, now + 1.5)
    this.clearTimers()
    this.timers.push(
      window.setTimeout(() => {
        if (this.master && this.master.gain.value < 0.01) void ctx.suspend()
      }, 1700),
    )
  }

  private setup() {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new Ctx()
    const master = ctx.createGain()
    master.gain.value = 0

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 1400
    filter.Q.value = 0.4

    const delay = ctx.createDelay(2)
    delay.delayTime.value = 0.42
    const feedback = ctx.createGain()
    feedback.gain.value = 0.38
    const wet = ctx.createGain()
    wet.gain.value = 0.35

    filter.connect(master)
    filter.connect(delay)
    delay.connect(feedback)
    feedback.connect(delay)
    delay.connect(wet)
    wet.connect(master)
    master.connect(ctx.destination)

    this.ctx = ctx
    this.master = master
    this.bus = filter
  }

  private playChord() {
    const ctx = this.ctx!
    const chord = CHORDS[this.chordIndex % CHORDS.length]
    this.chordIndex++
    const t = ctx.currentTime
    const dur = 11
    chord.forEach((freq, i) => {
      for (const detune of [-6, 6]) {
        const osc = ctx.createOscillator()
        osc.type = i === 0 ? 'sine' : 'triangle'
        osc.frequency.value = freq
        osc.detune.value = detune
        const g = ctx.createGain()
        const peak = (i === 0 ? 0.09 : 0.045) / 2
        g.gain.setValueAtTime(0, t)
        g.gain.linearRampToValueAtTime(peak, t + 3.5)
        g.gain.setValueAtTime(peak, t + dur - 4.5)
        g.gain.linearRampToValueAtTime(0, t + dur)
        osc.connect(g).connect(this.bus!)
        osc.start(t)
        osc.stop(t + dur + 0.1)
      }
    })
  }

  private playBell() {
    const ctx = this.ctx!
    const t = ctx.currentTime
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = BELLS[Math.floor(Math.random() * BELLS.length)]
    const g = ctx.createGain()
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(0.025, t + 0.03)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 4)
    osc.connect(g).connect(this.bus!)
    osc.start(t)
    osc.stop(t + 4.1)
  }

  private clearTimers() {
    this.timers.forEach((id) => {
      window.clearInterval(id)
      window.clearTimeout(id)
    })
    this.timers = []
  }
}
