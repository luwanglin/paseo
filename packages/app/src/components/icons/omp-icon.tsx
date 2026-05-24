import Svg, { Defs, LinearGradient, Path, Rect, Stop } from "react-native-svg";

interface OmpIconProps {
  size?: number;
  color?: string;
}

/**
 * Official Oh My Pi (omp) icon.
 * Π letter with magenta → iris → cyan gradient on a dark rounded-rect background.
 * Source: https://omp.sh/favicon.svg
 */
export function OmpIcon({ size = 16 }: OmpIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <Defs>
        <LinearGradient id="omp-grad" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#ed4abf" />
          <Stop offset="0.5" stopColor="#9b4dff" />
          <Stop offset="1" stopColor="#5ad8e6" />
        </LinearGradient>
      </Defs>
      <Rect width="64" height="64" rx="12" fill="#0f0a14" />
      <Path fill="url(#omp-grad)" d="M14 16h36v8H40v32h-8V24h-6v22h-8V24h-4z" />
    </Svg>
  );
}
