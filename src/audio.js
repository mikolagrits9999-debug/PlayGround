// Полностью процедурный звук: Atmos-дрон, пэды, шаги, двери, телефон, удары и UI.
// Никаких внешних аудиофайлов — всё синтезируется Web Audio API.

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.mode = 'off';
    this.listenerPos = { x: 0, y: 0, z: 0 };
    this.masterVolume = 0.8;
    this.musicVolume = 0.65;
    this.ambientTimer = 3.5;
    this.menuStep = 0;
    this.padTimer = 2.0;
    this.padIndex = 0;
    this.lastHeartbeat = 0;
    this.tension = 0;
    this._hbToggle = false;
    this.onAmbientEvent = null;
    this._musicTarget = 0;
    this._drone = null;
  }

  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
    } catch {
      return;
    }
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.compressor = ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -16;
    this.compressor.knee.value = 18;
    this.compressor.ratio.value = 5;
    this.compressor.attack.value = 0.006;
    this.compressor.release.value = 0.25;
    this.master.connect(this.compressor);
    this.compressor.connect(ctx.destination);
    this.master.gain.value = this.masterVolume;

    this.sfxBus = ctx.createGain();
    this.sfxBus.gain.value = 0.9;
    this.sfxBus.connect(this.master);

    this.musicGain = ctx.createGain();
    this.musicGain.gain.value = 0.0001;
    this.musicGain.connect(this.master);

    this.reverb = ctx.createConvolver();
    this.reverb.buffer = this._makeImpulse(2.6, 2.4);
    this.reverbGain = ctx.createGain();
    this.reverbGain.gain.value = 0.55;
    this.reverb.connect(this.reverbGain);
    this.reverbGain.connect(this.master);

    this.noiseBuf = this._makeNoise(2.0);
    this._buildDrone();
    this.ready = true;
  }

  async unlock() {
    this.init();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') {
      try { await this.ctx.resume(); } catch { /* ignore */ }
    }
    return this.ctx.state === 'running';
  }

  setVolumes(master, music) {
    if (master !== undefined) this.masterVolume = clamp(master, 0, 1);
    if (music !== undefined) this.musicVolume = clamp(music, 0, 1);
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.linearRampToValueAtTime(this.masterVolume, t + 0.12);
    this._applyMusicTarget(true);
  }

  _makeNoise(seconds) {
    const ctx = this.ctx;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  _makeImpulse(seconds, decay) {
    const ctx = this.ctx;
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const env = Math.pow(1 - t, decay);
        const n = (Math.random() * 2 - 1);
        lp = lp * 0.72 + n * 0.28; // мягче и темнее
        d[i] = lp * env * (i < rate * 0.008 ? i / (rate * 0.008) : 1);
      }
    }
    return buf;
  }

  _buildDrone() {
    const ctx = this.ctx;
    const g = ctx.createGain();
    g.gain.value = 0.2;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 240;
    lp.Q.value = 0.8;
    g.connect(lp);
    lp.connect(this.musicGain);
    lp.connect(this.reverb);

    const specs = [
      { f: 36.71, type: 'sine', v: 0.5 },
      { f: 55.0, type: 'sine', v: 0.32, detune: -6 },
      { f: 73.42, type: 'triangle', v: 0.18, detune: 5 },
      { f: 110.0, type: 'sine', v: 0.11, detune: -9 },
      { f: 146.83, type: 'sine', v: 0.055, detune: 7 },
    ];
    const oscs = [];
    for (const s of specs) {
      const o = ctx.createOscillator();
      o.type = s.type;
      o.frequency.value = s.f;
      o.detune.value = s.detune || 0;
      const og = ctx.createGain();
      og.gain.value = s.v;
      o.connect(og);
      og.connect(g);
      o.start();
      oscs.push(o);
    }
    // Медленное «дыхание» фильтра.
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.055;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 85;
    lfo.connect(lfoGain);
    lfoGain.connect(lp.frequency);
    lfo.start();
    // Шумовой «воздух» коридора.
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuf;
    noise.loop = true;
    const nf = ctx.createBiquadFilter();
    nf.type = 'bandpass';
    nf.frequency.value = 420;
    nf.Q.value = 0.35;
    const ng = ctx.createGain();
    ng.gain.value = 0.045;
    noise.connect(nf);
    nf.connect(ng);
    ng.connect(g);
    noise.start();
    this._drone = { g, lp, oscs };
  }

  _applyMusicTarget(immediate = false) {
    if (!this.ctx) return;
    const mode = this.mode;
    const level = mode === 'off' ? 0 : mode === 'menu' ? 1.0 : mode === 'game' ? 0.62 : mode === 'paused' ? 0.3 : mode === 'ending' ? 0.8 : mode === 'caught' ? 0.25 : 0.3;
    this._musicTarget = level * 0.75 * this.musicVolume;
    const t = this.ctx.currentTime;
    this.musicGain.gain.cancelScheduledValues(t);
    if (immediate) {
      this.musicGain.gain.setTargetAtTime(Math.max(0.0001, this._musicTarget), t, 0.25);
    } else {
      this.musicGain.gain.linearRampToValueAtTime(Math.max(0.0001, this._musicTarget), t + 1.4);
    }
  }

  setMode(mode) {
    if (this.mode === mode) return;
    this.mode = mode;
    if (this.ctx) {
      this.ambientTimer = mode === 'menu' ? 2.6 : 8;
      this.padTimer = mode === 'menu' ? 1.2 : 3.0;
      this._applyMusicTarget();
    }
  }

  setTension(v) {
    this.tension = clamp(v, 0, 1);
  }

  tick(dt) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    // Пэды.
    this.padTimer -= dt;
    if (this.padTimer <= 0) {
      const inGame = this.mode === 'game';
      this.padTimer = inGame ? 5.2 + Math.random() * 3.2 : 4.4 + Math.random() * 2.8;
      this._playPadChord();
    }
    // Меню-эмбиент: шаги, скрипы, звонки, «посетители».
    if (this.mode === 'menu') {
      this.ambientTimer -= dt;
      if (this.ambientTimer <= 0) {
        this.ambientTimer = 6.5 + Math.random() * 6.5;
        this._menuEvent();
      }
    }
    // Сердцебиение при высоком напряжении.
    if (this.mode === 'game' && this.tension > 0.28) {
      const rate = 1.2 - this.tension * 0.55;
      if (now - this.lastHeartbeat > rate) {
        this.lastHeartbeat = now;
        this._heartbeat(this.tension);
      }
    }
  }

  _playPadChord() {
    const ctx = this.ctx;
    if (!ctx || this.mode === 'off' || this.mode === 'ending' || this.mode === 'caught') return;
    const scale = [146.83, 174.61, 220.0, 261.63, 293.66, 329.63, 349.23, 440.0, 523.25];
    const roots = [146.83, 174.61, 220.0, 130.81, 196.0];
    const root = roots[this.padIndex % roots.length];
    this.padIndex++;
    const notes = [root, root * 1.5, root * 2];
    if (Math.random() > 0.4) notes.push(scale[(this.padIndex * 3 + 1) % scale.length] * 2);
    const now = ctx.currentTime + 0.05;
    const dur = 7.5;
    const bus = ctx.createGain();
    bus.gain.value = 0.065;
    bus.connect(this.musicGain);
    bus.connect(this.reverb);
    notes.forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = i === 0 ? 'triangle' : 'sine';
      o.frequency.value = f * (1 + (Math.random() - 0.5) * 0.004);
      const g = ctx.createGain();
      const peak = (i === 0 ? 0.24 : 0.14) * (0.8 + Math.random() * 0.4);
      g.gain.setValueAtTime(0.0001, now + i * 0.35);
      g.gain.linearRampToValueAtTime(peak, now + 2.4 + i * 0.35);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 900 + Math.random() * 500;
      o.connect(lp);
      lp.connect(g);
      g.connect(bus);
      o.start(now + i * 0.35);
      o.stop(now + dur + 0.2);
    });
  }

  _menuEvent() {
    const r = Math.random();
    let kind;
    if (r < 0.3) kind = 'steps';
    else if (r < 0.5) kind = 'door';
    else if (r < 0.66) kind = 'phone';
    else if (r < 0.8) kind = 'knock';
    else if (r < 0.92) kind = 'visitor';
    else kind = 'buzz';
    this.onAmbientEvent?.(kind);
    this.playAmbientEvent(kind);
  }

  playAmbientEvent(kind) {
    if (!this.ctx) return;
    const pan = (Math.random() - 0.5) * 0.9;
    if (kind === 'steps') {
      const vol = 0.16 + Math.random() * 0.12;
      this.footstepsSeries(4 + Math.floor(Math.random() * 3), 0.52 + Math.random() * 0.12, vol, pan * 0.6, 'tile');
      if (Math.random() > 0.55) this.footstepsSeries(3, 0.58, vol * 0.5, -pan, 'tile', 0.75);
    } else if (kind === 'door') {
      this.doorCreak({ pan, volume: 0.32 + Math.random() * 0.15 });
      this.latch(pan, 0.16, 0.15);
    } else if (kind === 'phone') {
      this.phoneRing(pan * 0.7, 0.15, 5.6);
    } else if (kind === 'knock') {
      this.knock(pan, 0.28);
    } else if (kind === 'visitor') {
      this.footstepsSeries(5, 0.55, 0.2, pan * 0.5, 'tile');
      this.doorCreak({ pan: -pan, volume: 0.26, close: true });
    } else if (kind === 'buzz') {
      this.electricBuzz(pan, 0.16, 0.5);
      this.footstepsSeries(2, 0.62, 0.08, pan, 'wood');
    }
  }

  /* ── Базовые синтезаторы ─────────────────────────────── */
  _out(pan = 0, gain = 1, reverb = 0) {
    const ctx = this.ctx;
    const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    const g = ctx.createGain();
    g.gain.value = gain;
    if (p) {
      p.pan.value = clamp(pan, -1, 1);
      g.connect(p);
      p.connect(this.sfxBus);
      if (reverb > 0) {
        const s = ctx.createGain();
        s.gain.value = reverb;
        p.connect(s);
        s.connect(this.reverb);
      }
    } else {
      g.connect(this.sfxBus);
      if (reverb > 0) {
        const s = ctx.createGain();
        s.gain.value = reverb;
        g.connect(s);
        s.connect(this.reverb);
      }
    }
    return g;
  }

  _tone({ freq = 440, endFreq = null, type = 'sine', dur = 0.2, gain = 0.2, pan = 0, when = 0, attack = 0.006, curve = 'exp', reverb = 0, filter = null }) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + when;
    const out = this._out(pan, 1, reverb);
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(Math.max(10, freq), t0);
    if (endFreq) {
      if (curve === 'exp') o.frequency.exponentialRampToValueAtTime(Math.max(10, endFreq), t0 + dur);
      else o.frequency.linearRampToValueAtTime(Math.max(10, endFreq), t0 + dur);
    }
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + attack);
    if (curve === 'exp') g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    else g.gain.linearRampToValueAtTime(0.0001, t0 + dur);
    let node = o;
    if (filter) {
      const f = ctx.createBiquadFilter();
      f.type = filter.type || 'lowpass';
      f.frequency.value = filter.freq || 800;
      f.Q.value = filter.q ?? 0.8;
      node.connect(f);
      node = f;
    }
    node.connect(g);
    g.connect(out);
    o.start(t0);
    o.stop(t0 + dur + 0.05);
  }

  _noise({ dur = 0.15, gain = 0.2, type = 'bandpass', freq = 1000, q = 1, pan = 0, when = 0, attack = 0.004, curve = 'exp', reverb = 0, rate = 1, endFreq = null, offset = null }) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + when;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.playbackRate.value = rate;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(Math.max(20, freq), t0);
    if (endFreq) f.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + dur);
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + attack);
    if (curve === 'exp') g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    else g.gain.linearRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f);
    f.connect(g);
    g.connect(this._out(pan, 1, reverb));
    src.start(t0, offset ?? Math.random() * 1.6);
    src.stop(t0 + dur + 0.05);
  }

  /* ── Шаги ─────────────────────────────────────────────── */
  footstep(surface = 'tile', { volume = 1, pan = 0, crouch = false, sprint = false, when = 0 } = {}) {
    if (!this.ctx) return;
    const v = volume * (crouch ? 0.28 : sprint ? 1.18 : 0.72);
    const r = 0.92 + Math.random() * 0.16;
    if (surface === 'wood') {
      this._noise({ dur: 0.13, gain: 0.28 * v, type: 'bandpass', freq: 640 * r, q: 1.8, pan, when });
      this._tone({ freq: 82 * r, endFreq: 46, dur: 0.12, gain: 0.28 * v, pan, when });
      if (Math.random() > 0.7) this._tone({ freq: 240 * r, endFreq: 150, dur: 0.11, gain: 0.045 * v, type: 'sawtooth', pan, when, filter: { type: 'bandpass', freq: 420, q: 3 } });
    } else if (surface === 'concrete') {
      this._noise({ dur: 0.12, gain: 0.24 * v, type: 'lowpass', freq: 520 * r, q: 0.7, pan, when });
      this._tone({ freq: 64 * r, endFreq: 40, dur: 0.1, gain: 0.24 * v, pan, when });
    } else {
      // Кафель / линолеум.
      this._noise({ dur: 0.085, gain: 0.22 * v, type: 'bandpass', freq: 1350 * r, q: 1.15, pan, when });
      this._noise({ dur: 0.06, gain: 0.12 * v, type: 'highpass', freq: 2400 * r, q: 0.8, pan, when: when + 0.012 });
      this._tone({ freq: 106 * r, endFreq: 58, dur: 0.075, gain: 0.25 * v, pan, when });
    }
  }

  footstepsSeries(count = 4, interval = 0.55, volume = 0.2, pan = 0, surface = 'tile', when = 0) {
    for (let i = 0; i < count; i++) {
      this.footstep(surface, { volume, pan: pan + (Math.random() - 0.5) * 0.1, when: when + i * interval * (0.94 + Math.random() * 0.12) });
    }
  }

  /* ── Двери, замки, электрика ──────────────────────────── */
  doorCreak({ pan = 0, volume = 0.55, close = false } = {}) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime;
    const dur = 0.65 + Math.random() * 0.35;
    const out = this._out(pan, 1, 0.35);
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    const base = close ? 210 : 160;
    o.frequency.setValueAtTime(base + Math.random() * 30, t0);
    o.frequency.linearRampToValueAtTime(base + 70 + Math.random() * 30, t0 + dur * 0.35);
    o.frequency.linearRampToValueAtTime(base + 20, t0 + dur * 0.7);
    o.frequency.linearRampToValueAtTime(base + 95, t0 + dur);
    // Дрожание.
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 14 + Math.random() * 9;
    const lg = ctx.createGain();
    lg.gain.value = 26;
    lfo.connect(lg);
    lg.connect(o.frequency);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 620;
    bp.Q.value = 5.5;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.12 * volume, t0 + 0.08);
    g.gain.setValueAtTime(0.1 * volume, t0 + dur * 0.55);
    g.gain.linearRampToValueAtTime(0.14 * volume, t0 + dur * 0.75);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.12);
    o.connect(bp);
    bp.connect(g);
    g.connect(out);
    o.start(t0);
    lfo.start(t0);
    o.stop(t0 + dur + 0.2);
    lfo.stop(t0 + dur + 0.2);
    this._noise({ dur: 0.16, gain: 0.06 * volume, type: 'highpass', freq: 2200, q: 0.6, pan, when: 0.02 });
  }

  latch(pan = 0, volume = 0.3, when = 0) {
    this._noise({ dur: 0.035, gain: 0.32 * volume, type: 'bandpass', freq: 2300, q: 2.2, pan, when, attack: 0.002 });
    this._tone({ freq: 180, endFreq: 90, dur: 0.07, gain: 0.2 * volume, pan, when, type: 'triangle' });
  }

  doorClose(pan = 0, volume = 0.6) {
    this.latch(pan, volume * 0.5);
    this._tone({ freq: 88, endFreq: 44, dur: 0.22, gain: 0.5 * volume, pan, when: 0.02, type: 'sine' });
    this._noise({ dur: 0.16, gain: 0.22 * volume, type: 'lowpass', freq: 420, q: 0.7, pan, when: 0.02 });
  }

  knock(pan = 0, volume = 0.5) {
    for (let i = 0; i < 3; i++) {
      this._tone({ freq: 120, endFreq: 62, dur: 0.12, gain: 0.45 * volume, pan, when: i * 0.23, type: 'sine' });
      this._noise({ dur: 0.08, gain: 0.24 * volume, type: 'bandpass', freq: 380, q: 1.2, pan, when: i * 0.23 });
    }
  }

  phoneRing(pan = 0, volume = 0.3, duration = 2.2) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + 0.02;
    const out = this._out(pan, 1, 0.28);
    const pattern = 0.42;
    if (this._phoneTimer) { clearTimeout(this._phoneTimer); this._phoneTimer = null; }
    let time = t0;
    let elapsed = 0;
    while (elapsed < duration) {
      for (const f of [440, 480]) {
        for (let rep = 0; rep < 2; rep++) {
          const start = time + rep * 0.2;
          const o = ctx.createOscillator();
          o.type = 'sine';
          o.frequency.value = f;
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, start);
          g.gain.linearRampToValueAtTime(0.1 * volume, start + 0.012);
          g.gain.setValueAtTime(0.1 * volume, start + 0.16);
          g.gain.linearRampToValueAtTime(0.0001, start + 0.19);
          o.connect(g);
          g.connect(out);
          o.start(start);
          o.stop(start + 0.21);
        }
      }
      time += pattern;
      elapsed += pattern;
    }
  }

  electricBuzz(pan = 0, volume = 0.3, duration = 0.3) {
    this._noise({ dur: duration, gain: 0.22 * volume, type: 'highpass', freq: 1900, q: 0.8, pan, attack: 0.005, reverb: 0.14 });
    this._tone({ freq: 100, dur: duration * 0.9, gain: 0.08 * volume, type: 'sawtooth', pan, filter: { type: 'bandpass', freq: 900, q: 2 } });
  }

  spark(pan = 0, volume = 0.7) {
    this._noise({ dur: 0.12, gain: 0.4 * volume, type: 'highpass', freq: 1800, q: 0.7, pan, attack: 0.001, reverb: 0.2 });
    this._tone({ freq: 120, endFreq: 48, dur: 0.22, gain: 0.4 * volume, pan, type: 'triangle' });
    this.electricBuzz(pan, volume * 0.6, 0.25);
  }

  /* ── Предметы и UI ────────────────────────────────────── */
  uiClick() { this._tone({ freq: 420, endFreq: 240, dur: 0.06, gain: 0.11, type: 'triangle' }); }
  uiHover() { this._tone({ freq: 740, dur: 0.03, gain: 0.035, type: 'sine' }); }
  uiOpen() { this._noise({ dur: 0.16, gain: 0.09, type: 'bandpass', freq: 900, q: 1, endFreq: 1500 }); }
  uiClose() { this._noise({ dur: 0.14, gain: 0.08, type: 'bandpass', freq: 1200, q: 1, endFreq: 600 }); }

  pickup() {
    this._noise({ dur: 0.14, gain: 0.16, type: 'bandpass', freq: 1500, endFreq: 2600, q: 0.9, attack: 0.02 });
    this._tone({ freq: 320, endFreq: 520, dur: 0.08, gain: 0.06, type: 'sine' });
  }

  paper() {
    this._noise({ dur: 0.22, gain: 0.16, type: 'highpass', freq: 1600, q: 0.6, attack: 0.03 });
    this._noise({ dur: 0.12, gain: 0.1, type: 'bandpass', freq: 3200, q: 0.8, when: 0.13, attack: 0.02 });
  }

  stamp() {
    this._tone({ freq: 96, endFreq: 54, dur: 0.14, gain: 0.42, type: 'triangle' });
    this._noise({ dur: 0.08, gain: 0.22, type: 'lowpass', freq: 700, q: 0.8 });
  }

  click() {
    this._noise({ dur: 0.025, gain: 0.28, type: 'bandpass', freq: 2800, q: 2.5, attack: 0.001 });
    this._tone({ freq: 620, endFreq: 380, dur: 0.04, gain: 0.12, type: 'square' });
  }

  error() {
    this._tone({ freq: 160, dur: 0.11, gain: 0.16, type: 'square', filter: { type: 'lowpass', freq: 700 } });
    this._tone({ freq: 130, dur: 0.16, gain: 0.16, type: 'square', when: 0.12, filter: { type: 'lowpass', freq: 650 } });
  }

  success() {
    const notes = [293.66, 369.99, 440.0, 587.33];
    notes.forEach((f, i) => {
      this._tone({ freq: f, dur: 0.6, gain: 0.075, type: 'sine', when: i * 0.09, attack: 0.03, reverb: 0.5 });
      this._tone({ freq: f * 2, dur: 0.4, gain: 0.025, type: 'triangle', when: i * 0.09, attack: 0.02, reverb: 0.5 });
    });
  }

  keypadBeep(ok = true) {
    this._tone({ freq: ok ? 720 : 310, dur: 0.07, gain: 0.12, type: 'square', filter: { type: 'lowpass', freq: 2200 } });
  }

  keypadCodeOk() {
    [523.25, 659.25, 783.99].forEach((f, i) => this._tone({ freq: f, dur: 0.18, gain: 0.1, type: 'triangle', when: i * 0.08 }));
    this.latch(0, 0.3, 0.28);
  }

  lockOpen(pan = 0) {
    this._tone({ freq: 150, endFreq: 70, dur: 0.16, gain: 0.35, type: 'triangle', pan });
    this._noise({ dur: 0.08, gain: 0.25, type: 'bandpass', freq: 1200, q: 1.4, pan });
  }

  impact(kind = 'wood', strength = 1, pan = 0, volume = 1) {
    if (!this.ctx) return;
    const v = clamp(strength, 0.15, 1.6) * volume;
    if (kind === 'metal') {
      const base = 360 + Math.random() * 120;
      [1, 1.82, 2.76, 3.9, 5.1].forEach((m, i) => {
        this._tone({ freq: base * m, dur: 0.34 - i * 0.045, gain: (0.12 / (1 + i * 0.55)) * v, type: 'sine', pan, attack: 0.002, reverb: 0.25 });
      });
      this._noise({ dur: 0.06, gain: 0.16 * v, type: 'highpass', freq: 2400, q: 0.8, pan, attack: 0.001 });
    } else if (kind === 'glass') {
      [1480, 2160, 3090].forEach((f, i) => this._tone({ freq: f * (0.94 + Math.random() * 0.12), dur: 0.34 - i * 0.07, gain: 0.09 * v, type: 'sine', pan, attack: 0.001, reverb: 0.3 }));
      this._noise({ dur: 0.08, gain: 0.12 * v, type: 'highpass', freq: 3200, q: 0.9, pan });
    } else if (kind === 'ceramic') {
      this._tone({ freq: 840 + Math.random() * 120, dur: 0.15, gain: 0.16 * v, type: 'sine', pan, attack: 0.001 });
      this._noise({ dur: 0.07, gain: 0.16 * v, type: 'bandpass', freq: 2100, q: 1.5, pan });
    } else if (kind === 'plastic' || kind === 'cardboard') {
      this._noise({ dur: 0.09, gain: 0.17 * v, type: 'bandpass', freq: kind === 'plastic' ? 1150 : 520, q: 1.1, pan });
      this._tone({ freq: kind === 'plastic' ? 250 : 150, endFreq: 120, dur: 0.08, gain: 0.16 * v, type: 'triangle', pan });
    } else if (kind === 'paper') {
      this._noise({ dur: 0.12, gain: 0.1 * v, type: 'highpass', freq: 1800, q: 0.6, pan, attack: 0.01 });
    } else {
      // Дерево.
      this._tone({ freq: 104 + Math.random() * 25, endFreq: 62, dur: 0.14, gain: 0.34 * v, type: 'sine', pan });
      this._noise({ dur: 0.09, gain: 0.19 * v, type: 'bandpass', freq: 460, q: 1.0, pan });
    }
  }

  /* ── Тревога и обнаружение ────────────────────────────── */
  detectStinger() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this._tone({ freq: 58, endFreq: 34, dur: 1.4, gain: 0.5, type: 'sine' });
    this._tone({ freq: 466, endFreq: 494, dur: 1.3, gain: 0.12, type: 'sawtooth', attack: 0.08, filter: { type: 'lowpass', freq: 1100 } });
    this._tone({ freq: 493.9, endFreq: 523, dur: 1.3, gain: 0.1, type: 'sawtooth', attack: 0.08, filter: { type: 'lowpass', freq: 1100 } });
    this._noise({ dur: 0.5, gain: 0.16, type: 'lowpass', freq: 300, q: 0.8, when: 0.02 });
  }

  voiceBlip(pitch = 1, pan = 0, volume = 0.25) {
    if (!this.ctx) return;
    const base = 95 + pitch * 22;
    const ctx = this.ctx;
    const t0 = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(base, t0);
    o.frequency.linearRampToValueAtTime(base * 0.82, t0 + 0.22);
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 480;
    f.Q.value = 2.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.08 * volume, t0 + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.24);
    o.connect(f);
    f.connect(g);
    g.connect(this._out(pan, 1, 0.15));
    o.start(t0);
    o.stop(t0 + 0.26);
    this._noise({ dur: 0.18, gain: 0.035 * volume, type: 'bandpass', freq: 760, q: 2.4, pan, attack: 0.03 });
  }

  heartbeat(volume = 1) {
    this._heartbeat(volume);
  }

  _heartbeat(intensity) {
    if (!this.ctx) return;
    const v = 0.25 + intensity * 0.5;
    const t = this.ctx.currentTime;
    this._tone({ freq: 62, endFreq: 38, dur: 0.13, gain: 0.32 * v, type: 'sine', when: 0.0 });
    this._tone({ freq: 54, endFreq: 34, dur: 0.15, gain: 0.24 * v, type: 'sine', when: 0.16 });
  }

  alarm(duration = 5) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + 0.05;
    const out = this._out(0, 1, 0.35);
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(620, t0);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.16, t0 + 0.05);
    const steps = Math.floor(duration / 0.42);
    for (let i = 0; i < steps; i++) {
      const up = i % 2 === 0;
      o.frequency.setValueAtTime(up ? 680 : 520, t0 + i * 0.42);
      o.frequency.linearRampToValueAtTime(up ? 520 : 680, t0 + (i + 1) * 0.42);
    }
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 900;
    f.Q.value = 1.2;
    o.connect(f);
    f.connect(g);
    g.connect(out);
    o.start(t0);
    g.gain.setValueAtTime(0.16, t0 + duration - 0.3);
    g.gain.linearRampToValueAtTime(0.0001, t0 + duration);
    o.stop(t0 + duration + 0.1);
  }

  endingChord(kind = 'good') {
    if (!this.ctx) return;
    const now = this.ctx.currentTime + 0.2;
    const chords = kind === 'caught' ? [55, 58.27, 110, 116.54] : kind === 'truth' ? [146.83, 220, 293.66, 369.99, 440] : [130.81, 196, 261.63, 329.63];
    chords.forEach((f, i) => {
      this._tone({ freq: f, dur: 6.5, gain: 0.07, type: 'sine', when: 0.2 + i * 0.1, attack: 1.6, reverb: 0.6 });
      this._tone({ freq: f * 2.004, dur: 5.5, gain: 0.03, type: 'triangle', when: 0.2 + i * 0.12, attack: 1.3, reverb: 0.6 });
    });
  }

  tickSound(pan = 0) { this._tone({ freq: 1300, dur: 0.025, gain: 0.06, type: 'triangle', pan }); }

  endingSfx(kind) {
    this.endingChord(kind);
  }

  footstepSilentNoise() { /* заглушка для совместимости */ }
}
