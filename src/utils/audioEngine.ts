import { SwitchProfile } from '../types';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private volume: number = 0.7;
  private isMuted: boolean = false;
  private currentSwitch: SwitchProfile = 'thocky_yellow';

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
  }

  public setSwitchProfile(profile: SwitchProfile) {
    this.currentSwitch = profile;
  }

  public getSwitchProfile(): SwitchProfile {
    return this.currentSwitch;
  }

  public getVolume(): number {
    return this.volume;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  // Play mechanical keypress sound
  public playKeyPress(key: string) {
    if (this.isMuted || this.volume <= 0) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const isSpace = key === ' ' || key === 'Space';
    const isBackspace = key === 'Backspace';
    const isEnter = key === 'Enter';

    // Random micro variance in pitch for realism (0.95 - 1.05)
    const variance = 0.94 + Math.random() * 0.12;

    switch (this.currentSwitch) {
      case 'clicky_blue':
        this.playClickyBlue(now, isSpace, isBackspace, isEnter, variance);
        break;
      case 'thocky_yellow':
        this.playThockyYellow(now, isSpace, isBackspace, isEnter, variance);
        break;
      case 'linear_red':
        this.playLinearRed(now, isSpace, isBackspace, isEnter, variance);
        break;
      case 'tactile_brown':
        this.playTactileBrown(now, isSpace, isBackspace, isEnter, variance);
        break;
      case 'bubble_pop':
        this.playBubblePop(now, isSpace, isBackspace, isEnter, variance);
        break;
    }
  }

  // 1. Blue Clicky: Sharp crisp high snap + housing bottom out
  private playClickyBlue(now: number, isSpace: boolean, isBackspace: boolean, isEnter: boolean, variance: number) {
    if (!this.ctx) return;
    const masterGain = this.ctx.createGain();
    masterGain.gain.setValueAtTime(this.volume * (isSpace ? 1.2 : 0.9), now);
    masterGain.connect(this.ctx.destination);

    // High crisp click
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    const baseFreq = isSpace ? 1100 : isEnter ? 1400 : 1800;
    osc.frequency.setValueAtTime(baseFreq * variance, now);
    osc.frequency.exponentialRampToValueAtTime(150, now + 0.025);

    gain.gain.setValueAtTime(0.6, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.035);

    // Noise click snap
    this.playNoiseSnap(now, masterGain, 0.02, isSpace ? 800 : 1800);
  }

  // 2. Thocky Yellow: Deep warm low-pitched thock sound with deep housing resonance
  private playThockyYellow(now: number, isSpace: boolean, isBackspace: boolean, isEnter: boolean, variance: number) {
    if (!this.ctx) return;
    const masterGain = this.ctx.createGain();
    masterGain.gain.setValueAtTime(this.volume * (isSpace ? 1.3 : 1.0), now);
    masterGain.connect(this.ctx.destination);

    // Deep sine / triangle thock
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    const baseFreq = isSpace ? 180 : isBackspace ? 320 : isEnter ? 240 : 280;
    osc.frequency.setValueAtTime(baseFreq * variance, now);
    osc.frequency.exponentialRampToValueAtTime(60, now + 0.05);

    gain.gain.setValueAtTime(0.8, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.055);

    // Sub-bass thump for spacebar/enter
    if (isSpace || isEnter) {
      const sub = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      sub.type = 'triangle';
      sub.frequency.setValueAtTime(120, now);
      sub.frequency.exponentialRampToValueAtTime(40, now + 0.06);
      subGain.gain.setValueAtTime(0.5, now);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      sub.connect(subGain);
      subGain.connect(masterGain);
      sub.start(now);
      sub.stop(now + 0.065);
    }

    // Soft low-pass noise dampening
    this.playNoiseSnap(now, masterGain, 0.03, 600);
  }

  // 3. Linear Red: Smooth soft medium clack
  private playLinearRed(now: number, isSpace: boolean, isBackspace: boolean, isEnter: boolean, variance: number) {
    if (!this.ctx) return;
    const masterGain = this.ctx.createGain();
    masterGain.gain.setValueAtTime(this.volume * 0.85, now);
    masterGain.connect(this.ctx.destination);

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    const baseFreq = isSpace ? 350 : 550;
    osc.frequency.setValueAtTime(baseFreq * variance, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.03);

    gain.gain.setValueAtTime(0.5, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.04);

    this.playNoiseSnap(now, masterGain, 0.02, 1200);
  }

  // 4. Tactile Brown: Medium tactile bump + crisp mechanical feedback
  private playTactileBrown(now: number, isSpace: boolean, isBackspace: boolean, isEnter: boolean, variance: number) {
    if (!this.ctx) return;
    const masterGain = this.ctx.createGain();
    masterGain.gain.setValueAtTime(this.volume * (isSpace ? 1.1 : 0.95), now);
    masterGain.connect(this.ctx.destination);

    // Tactile bump oscillator
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    const baseFreq = isSpace ? 280 : isBackspace ? 450 : isEnter ? 380 : 420;
    osc.frequency.setValueAtTime(baseFreq * variance, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.035);

    gain.gain.setValueAtTime(0.65, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.045);

    this.playNoiseSnap(now, masterGain, 0.025, 1400);
  }

  // 5. Bubble Pop: Fun cheerful popping sound for kids
  private playBubblePop(now: number, isSpace: boolean, isBackspace: boolean, isEnter: boolean, variance: number) {
    if (!this.ctx) return;
    const masterGain = this.ctx.createGain();
    masterGain.gain.setValueAtTime(this.volume * 1.1, now);
    masterGain.connect(this.ctx.destination);

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    const startFreq = isSpace ? 300 : 500 + Math.random() * 200;
    osc.frequency.setValueAtTime(startFreq * variance, now);
    osc.frequency.exponentialRampToValueAtTime(startFreq * 2.5, now + 0.04);

    gain.gain.setValueAtTime(0.7, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  private lastFinishFanfareTime: number = 0;

  private playNoiseSnap(now: number, destination: AudioNode, duration: number, cutoff: number) {
    if (!this.ctx) return;
    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    if (bufferSize <= 0) return;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.15;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.1 * this.volume, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(destination);

    noise.start(now);
  }

  // Error sound: Very gentle soft low bump (no harsh sawtooth buzz or rattle)
  public playErrorSound() {
    if (this.isMuted || this.volume <= 0) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(70, now + 0.07);

    // Smooth attack and decay to prevent clicks/rattles
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.12 * this.volume, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.08);
  }

  // Combo Streak chime (10x, 25x, 50x)
  public playComboSound(streak: number) {
    if (this.isMuted || this.volume <= 0) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const baseNotes = streak >= 50 ? [523.25, 659.25, 783.99, 1046.50] : streak >= 25 ? [440, 554.37, 659.25] : [349.23, 440];

    baseNotes.forEach((freq, idx) => {
      if (!this.ctx) return;
      const noteTime = now + idx * 0.06;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, noteTime);

      // Smooth attack to avoid audio clicks
      gain.gain.setValueAtTime(0.0001, noteTime);
      gain.gain.linearRampToValueAtTime(0.12 * this.volume, noteTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, noteTime + 0.15);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(noteTime);
      osc.stop(noteTime + 0.16);
    });
  }

  // Soft, smooth finish chime (gentle warm bell melody without rattling)
  public playFinishFanfare() {
    if (this.isMuted || this.volume <= 0) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    // Strict 2.0s debounce: guarantees finish chime can ONLY fire ONCE per test finish!
    if (now - this.lastFinishFanfareTime < 2.0) return;
    this.lastFinishFanfareTime = now;

    // Pleasant warm soft notes: C5 (523Hz), E5 (659Hz), G5 (784Hz), C6 (1046Hz)
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, i) => {
      if (!this.ctx) return;
      const t = now + i * 0.07;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      // Smooth 10ms attack and gentle release prevents any clicking or speaker rattle
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.08 * this.volume, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.23);
    });
  }
}

export const audioEngine = new SoundEngine();
