const WAVE_PATH =
  'M0,50 L1200,50 L1200,18 L1158,26 L1118,12 L1072,24 L1024,14 L972,28 L922,12 L876,22 L820,10 L770,26 L716,16 L662,28 L606,12 L552,24 L498,14 L444,26 L390,12 L338,24 L286,14 L232,26 L178,12 L124,24 L70,14 L24,26 L0,16 Z';

/**
 * Jagged top divider stamped at the start of every section.
 * `fill` must match the bg color of the section it sits in.
 */
export default function WavyDivider({ fill }: { fill: string }) {
  return (
    <svg
      viewBox="0 0 1200 50"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="block w-full h-[46px] -mt-px"
    >
      <path d={WAVE_PATH} fill={fill} />
    </svg>
  );
}
