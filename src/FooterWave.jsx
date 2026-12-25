// Four connected quadratic curves. Crumb samples the same curve at its feet.
const dips = [-32, 32, -24, 24];
const baseline = 32;
const path = dips
  .map(
    (dip, i) =>
      `Q${i * 300 + 150} ${baseline + dip} ${(i + 1) * 300} ${baseline}`
  )
  .join(" ");

export function waveHeight(fraction) {
  const u = Math.min(1, Math.max(0, fraction)) * dips.length;
  const i = Math.min(Math.floor(u), dips.length - 1);
  const t = u - i;
  return (baseline + 2 * t * (1 - t) * dips[i]) / 60;
}

export default function FooterWave() {
  return (
    <svg
      className="footer-wave"
      aria-hidden="true"
      viewBox="0 0 1200 60"
      preserveAspectRatio="none"
    >
      <path fill="#ffdec0" d="M0 17 Q150 5 335 26 T745 16 T1200 23 V60 H0Z" />
      <path fill="currentColor" d={`M0 ${baseline} ${path} V60 H0Z`} />
    </svg>
  );
}
