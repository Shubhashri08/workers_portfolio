// Two reeds sounding together, with a short attack and a sustained second blast.
export function playHorn(ctx) {
  ctx.resume();
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 2100;
  filter.connect(ctx.destination);
  const now = ctx.currentTime;
  for (const [offset, duration] of [
    [0, 0.11],
    [0.18, 0.23],
  ]) {
    const start = now + offset;
    const end = start + duration;
    const envelope = ctx.createGain();
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(0.085, start + 0.012);
    envelope.gain.linearRampToValueAtTime(0.073, end);
    envelope.gain.linearRampToValueAtTime(0, end + 0.035);
    envelope.connect(filter);
    for (const hz of [405, 505]) {
      const reed = ctx.createOscillator();
      reed.type = "sawtooth";
      reed.frequency.setValueAtTime(hz * 0.94, start);
      reed.frequency.linearRampToValueAtTime(hz, start + 0.019);
      reed.frequency.linearRampToValueAtTime(hz * 0.98, end + 0.035);
      reed.connect(envelope);
      reed.start(start);
      reed.stop(end + 0.04);
    }
  }
}
