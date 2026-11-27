import { evolvePath } from "@remotion/paths";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR } from "../diseno/tema";

type TrazoProps = {
  /** Forma en formato de path SVG. */
  readonly d: string;
  /** Frame de la escena en que empieza a dibujarse. */
  readonly inicio?: number;
  /** Cuántos frames tarda en dibujarse. */
  readonly duracion?: number;
  readonly color?: string;
  readonly grosor?: number;
};

// Línea SVG que se dibuja sola. Va dentro de un <svg>.
export const Trazo: React.FC<TrazoProps> = ({
  d,
  inicio = 0,
  duracion,
  color = COLOR.tinta,
  grosor = 8,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const avance = interpolate(
    frame,
    [inicio, inicio + (duracion ?? 0.7 * fps)],
    [0, 1],
    {
      easing: Easing.bezier(0.65, 0, 0.35, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const { strokeDasharray, strokeDashoffset } = evolvePath(avance, d);

  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={grosor}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={strokeDasharray}
      strokeDashoffset={strokeDashoffset}
      opacity={avance === 0 ? 0 : 1}
    />
  );
};
