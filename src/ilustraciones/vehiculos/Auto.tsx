import { ACERO, MATERIAL, type PropsIlustracion, ubicar } from "../estilo";
import { useIdSvg } from "../ids";
import { Rueda } from "./Rueda";

type AutoProps = PropsIlustracion & {
  readonly color?: string;
  /** Giro de las ruedas en grados (ver `giroPorAvance`). */
  readonly giro?: number;
  readonly luces?: boolean;
};

/** Posición de la tapa del tanque, en las coordenadas propias del auto. */
export const TAPA_TANQUE_AUTO = { x: -166, y: -82 } as const;

// Auto visto de costado, mirando a la derecha. Mide unos 420 × 150.
export const Auto: React.FC<AutoProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  color = "#E4E0D8",
  giro = 0,
  luces = true,
}) => {
  const id = useIdSvg();

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <defs>
        <linearGradient id={`${id}-chapa`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.35" />
          <stop offset="0.45" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.32" />
        </linearGradient>
        <linearGradient id={`${id}-vidrio`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3C6F92" />
          <stop offset="1" stopColor={MATERIAL.vidrioOscuro} />
        </linearGradient>
        <radialGradient id={`${id}-faro`} cx="0" cy="0.5" r="1">
          <stop offset="0" stopColor={MATERIAL.luz} stopOpacity="0.55" />
          <stop offset="1" stopColor={MATERIAL.luz} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={0} cy={3} rx={218} ry={10} fill="#000000" opacity={0.55} />
      {luces ? (
        <path
          d="M 204 -80 L 420 -120 L 420 6 L 204 -66 Z"
          fill={`url(#${id}-faro)`}
        />
      ) : null}
      {/* Pasarruedas */}
      <circle cx={-125} cy={-38} r={41} fill="#101113" />
      <circle cx={125} cy={-38} r={41} fill="#101113" />
      {/* Carrocería */}
      <path
        id={`${id}-cuerpo`}
        d="M -206 -38 L -208 -70 Q -208 -88 -190 -92 L -152 -100 C -132 -130 -112 -147 -84 -149 L 28 -149 C 56 -147 80 -128 102 -101 L 176 -92 Q 204 -88 208 -66 L 210 -38 L 167 -38 A 42 42 0 0 0 83 -38 L -83 -38 A 42 42 0 0 0 -167 -38 Z"
        fill={color}
      />
      <use href={`#${id}-cuerpo`} fill={`url(#${id}-chapa)`} />
      {/* Zócalo y paragolpes */}
      <path
        d="M -83 -52 L 83 -52 L 83 -38 L -83 -38 Z"
        fill="#000000"
        opacity={0.28}
      />
      <path
        d="M 170 -52 L 209 -52 L 210 -38 L 167 -38 Z"
        fill="#000000"
        opacity={0.3}
      />
      <path
        d="M -207 -52 L -170 -52 L -167 -38 L -206 -38 Z"
        fill="#000000"
        opacity={0.3}
      />
      {/* Ventanas */}
      <path
        d="M -138 -101 C -124 -125 -108 -139 -86 -141 L 24 -141 C 46 -139 66 -124 86 -101 Z"
        fill={`url(#${id}-vidrio)`}
      />
      <path d="M -36 -141 L -26 -141 L -24 -101 L -36 -101 Z" fill={color} />
      <path
        d="M -110 -134 L -86 -138 L -112 -104 L -128 -104 Z"
        fill="#FFFFFF"
        opacity={0.13}
      />
      <path
        d="M -6 -138 L 14 -138 L -8 -104 L -22 -104 Z"
        fill="#FFFFFF"
        opacity={0.13}
      />
      {/* Líneas de puertas, manijas y espejo */}
      <path
        d="M -30 -100 L -30 -46 M 64 -100 L 68 -46 M -132 -98 Q -150 -80 -150 -50"
        stroke="#000000"
        strokeOpacity={0.25}
        strokeWidth={2.5}
        fill="none"
      />
      <rect
        x={-66}
        y={-90}
        width={22}
        height={6}
        rx={3}
        fill="#000000"
        opacity={0.35}
      />
      <rect
        x={22}
        y={-90}
        width={22}
        height={6}
        rx={3}
        fill="#000000"
        opacity={0.35}
      />
      <path d="M 78 -106 L 96 -110 L 98 -100 L 82 -98 Z" fill={color} />
      <path
        d="M 78 -106 L 96 -110 L 98 -100 L 82 -98 Z"
        fill="#000000"
        opacity={0.25}
      />
      {/* Tapa del tanque */}
      <circle
        cx={-166}
        cy={-82}
        r={8}
        fill="none"
        stroke="#000000"
        strokeOpacity={0.35}
        strokeWidth={2.5}
      />
      {/* Faros */}
      <path
        d="M 190 -88 Q 206 -86 208 -72 L 192 -74 Z"
        fill={luces ? MATERIAL.luz : ACERO.claro}
      />
      <path
        d="M -208 -86 L -196 -88 L -196 -72 L -208 -70 Z"
        fill={MATERIAL.luzRoja}
      />
      <Rueda cx={-125} cy={-34} r={34} giro={giro} />
      <Rueda cx={125} cy={-34} r={34} giro={giro} />
    </g>
  );
};
