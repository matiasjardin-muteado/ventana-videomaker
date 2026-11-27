import { fuenteTitulos } from "../../diseno/fuentes";
import { ACERO, MATERIAL, type PropsIlustracion, ubicar } from "../estilo";
import { useIdSvg } from "../ids";
import { Rueda } from "./Rueda";

type PropsCamion = PropsIlustracion & {
  readonly colorCabina?: string;
  /** Giro de las ruedas en grados (ver `giroPorAvance`). */
  readonly giro?: number;
  readonly luces?: boolean;
};

const Cabina: React.FC<{
  readonly color: string;
  readonly id: string;
  readonly luces: boolean;
}> = ({ color, id, luces }) => {
  return (
    <>
      {luces ? (
        <path
          d="M 268 -98 L 470 -130 L 470 6 L 268 -84 Z"
          fill={`url(#${id}-faro)`}
        />
      ) : null}
      {/* Escape */}
      <rect x={124} y={-236} width={10} height={170} fill={ACERO.oscuro} />
      <path
        d="M 122 -236 L 136 -244 L 136 -232 L 122 -228 Z"
        fill={ACERO.medio}
      />
      {/* Cabina */}
      <path
        id={`${id}-cabina`}
        d="M 140 -62 L 140 -190 Q 140 -206 156 -206 L 222 -206 Q 240 -206 248 -188 L 266 -130 Q 270 -120 270 -106 L 270 -62 Z"
        fill={color}
      />
      <use href={`#${id}-cabina`} fill={`url(#${id}-chapa)`} />
      <path
        d="M 160 -192 L 224 -192 Q 234 -192 238 -182 L 254 -134 L 160 -134 Z"
        fill={`url(#${id}-vidrio)`}
      />
      <path
        d="M 172 -188 L 190 -188 L 176 -138 L 164 -138 Z"
        fill="#FFFFFF"
        opacity={0.14}
      />
      <path
        d="M 150 -128 L 150 -70 M 150 -128 L 262 -128"
        stroke="#000000"
        strokeOpacity={0.22}
        strokeWidth={2.5}
        fill="none"
      />
      <rect
        x={160}
        y={-118}
        width={24}
        height={6}
        rx={3}
        fill="#000000"
        opacity={0.35}
      />
      {/* Espejo, faro, paragolpes, estribo */}
      <rect x={258} y={-176} width={8} height={30} rx={3} fill={ACERO.sombra} />
      <path
        d="M 262 -102 L 270 -102 L 270 -84 L 262 -84 Z"
        fill={luces ? MATERIAL.luz : ACERO.claro}
      />
      <rect x={236} y={-80} width={42} height={20} rx={5} fill={ACERO.sombra} />
      <rect x={150} y={-60} width={30} height={8} rx={2} fill={ACERO.oscuro} />
      {/* Guardabarros */}
      <path d="M 170 -62 A 42 42 0 0 1 250 -62 Z" fill="#101113" />
    </>
  );
};

const Definiciones: React.FC<{ readonly id: string }> = ({ id }) => (
  <defs>
    <linearGradient id={`${id}-chapa`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.3" />
      <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0" />
      <stop offset="1" stopColor="#000000" stopOpacity="0.3" />
    </linearGradient>
    <linearGradient id={`${id}-vidrio`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#3C6F92" />
      <stop offset="1" stopColor={MATERIAL.vidrioOscuro} />
    </linearGradient>
    <radialGradient id={`${id}-faro`} cx="0" cy="0.5" r="1">
      <stop offset="0" stopColor={MATERIAL.luz} stopOpacity="0.5" />
      <stop offset="1" stopColor={MATERIAL.luz} stopOpacity="0" />
    </radialGradient>
    <linearGradient id={`${id}-cilindro`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={ACERO.medio} />
      <stop offset="0.22" stopColor={ACERO.brillo} />
      <stop offset="0.55" stopColor={ACERO.claro} />
      <stop offset="1" stopColor={ACERO.oscuro} />
    </linearGradient>
  </defs>
);

const Chasis: React.FC<{ readonly giro: number }> = ({ giro }) => (
  <>
    <rect x={-286} y={-66} width={540} height={14} fill={ACERO.sombra} />
    <rect x={10} y={-56} width={84} height={30} rx={13} fill={ACERO.oscuro} />
    <rect
      x={10}
      y={-56}
      width={84}
      height={9}
      rx={4}
      fill={ACERO.medio}
      opacity={0.6}
    />
    <path
      d="M -264 -62 L -264 -72 Q -264 -84 -252 -84 L -108 -84 Q -96 -84 -96 -72 L -96 -62 Z"
      fill="#101113"
    />
    <Rueda cx={-215} cy={-32} r={32} giro={giro} />
    <Rueda cx={-145} cy={-32} r={32} giro={giro} />
    <Rueda cx={210} cy={-32} r={32} giro={giro} />
  </>
);

type CamionProps = PropsCamion & {
  readonly colorCaja?: string;
  /** Color de la carga a granel que asoma arriba. Sin valor, va vacío. */
  readonly carga?: string;
};

// Camión de carga a granel, de costado, mirando a la derecha. Unos 560 × 240.
export const Camion: React.FC<CamionProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  colorCabina = "#D9482F",
  colorCaja = "#C7CCD3",
  carga,
  giro = 0,
  luces = true,
}) => {
  const id = useIdSvg();

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <Definiciones id={id} />
      <ellipse cx={-5} cy={3} rx={300} ry={11} fill="#000000" opacity={0.55} />
      {carga ? (
        <path
          d="M -272 -204 Q -200 -236 -110 -224 Q -20 -244 108 -204 Z"
          fill={carga}
        />
      ) : null}
      {/* Caja */}
      <path
        id={`${id}-caja`}
        d="M -286 -206 L 122 -206 L 122 -96 L 96 -66 L -260 -66 L -286 -96 Z"
        fill={colorCaja}
      />
      <use href={`#${id}-caja`} fill={`url(#${id}-chapa)`} />
      <rect
        x={-290}
        y={-212}
        width={416}
        height={12}
        rx={3}
        fill={ACERO.brillo}
      />
      {[-240, -194, -148, -102, -56, -10, 36, 82].map((px) => (
        <rect
          key={px}
          x={px}
          y={-198}
          width={6}
          height={104}
          fill="#000000"
          opacity={0.16}
        />
      ))}
      <path
        d="M -286 -96 L 122 -96"
        stroke="#000000"
        strokeOpacity={0.25}
        strokeWidth={3}
      />
      <Cabina color={colorCabina} id={id} luces={luces} />
      <Chasis giro={giro} />
    </g>
  );
};

type CamionCisternaProps = PropsCamion & {
  /** Color de la franja del tanque. */
  readonly color?: string;
  /** Texto corto sobre el tanque. */
  readonly rotulo?: string;
};

// Camión cisterna, de costado, mirando a la derecha. Unos 560 × 240.
export const CamionCisterna: React.FC<CamionCisternaProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  colorCabina = "#E4E0D8",
  color = "#2FBF71",
  rotulo,
  giro = 0,
  luces = true,
}) => {
  const id = useIdSvg();

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <Definiciones id={id} />
      <ellipse cx={-5} cy={3} rx={300} ry={11} fill="#000000" opacity={0.55} />
      {/* Bocas de carga y baranda */}
      {[-220, -90, 40].map((px) => (
        <g key={px}>
          <rect
            x={px - 16}
            y={-204}
            width={32}
            height={12}
            rx={5}
            fill={ACERO.oscuro}
          />
          <rect
            x={px - 10}
            y={-210}
            width={20}
            height={8}
            rx={3}
            fill={ACERO.medio}
          />
        </g>
      ))}
      <path
        d="M -270 -212 L 100 -212 M -270 -212 L -270 -196 M -150 -212 L -150 -196 M -25 -212 L -25 -196 M 100 -212 L 100 -196"
        stroke={ACERO.medio}
        strokeWidth={3}
        fill="none"
      />
      {/* Tanque */}
      <rect
        x={-288}
        y={-196}
        width={410}
        height={126}
        rx={56}
        fill={`url(#${id}-cilindro)`}
      />
      <rect x={-288} y={-146} width={410} height={20} fill={color} />
      <rect
        x={-288}
        y={-146}
        width={410}
        height={6}
        fill="#FFFFFF"
        opacity={0.25}
      />
      {[-200, -100, 0].map((px) => (
        <rect
          key={px}
          x={px}
          y={-196}
          width={5}
          height={126}
          fill="#000000"
          opacity={0.18}
        />
      ))}
      {rotulo ? (
        <text
          x={-150}
          y={-158}
          fontFamily={fuenteTitulos}
          fontSize={28}
          fontWeight={800}
          letterSpacing={2}
          fill={ACERO.sombra}
          textAnchor="middle"
        >
          {rotulo}
        </text>
      ) : null}
      {/* Rombo de carga peligrosa y escalera */}
      <path
        d="M 70 -112 L 88 -94 L 70 -76 L 52 -94 Z"
        fill="#F2A21A"
        stroke="#17181B"
        strokeWidth={2}
      />
      <path
        d="M -298 -196 L -298 -66 M -310 -196 L -310 -66 M -310 -180 L -298 -180 M -310 -155 L -298 -155 M -310 -130 L -298 -130 M -310 -105 L -298 -105 M -310 -80 L -298 -80"
        stroke={ACERO.medio}
        strokeWidth={3}
        fill="none"
      />
      <rect x={-80} y={-72} width={60} height={16} rx={3} fill={ACERO.oscuro} />
      <Cabina color={colorCabina} id={id} luces={luces} />
      <Chasis giro={giro} />
    </g>
  );
};
