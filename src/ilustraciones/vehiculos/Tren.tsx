import { random, useCurrentFrame } from "remotion";
import { fuenteTitulos } from "../../diseno/fuentes";
import { ACERO, MATERIAL, type PropsIlustracion, ubicar } from "../estilo";
import { useIdSvg } from "../ids";

export type TipoVagon = "tolva" | "contenedor" | "mineral";

export type Vagon = {
  readonly tipo: TipoVagon;
  /** Color de la chapa (tolva, mineral) o del contenedor. */
  readonly color?: string;
  /** Color de la carga que asoma arriba (tolva, mineral). Sin valor, va vacío. */
  readonly carga?: string;
};

type TrenProps = PropsIlustracion & {
  /** Vagones detrás de la locomotora, del primero al último. */
  readonly vagones?: readonly Vagon[];
  /** Color de la carrocería de la locomotora. */
  readonly color?: string;
  /** Color de la franja de la locomotora. */
  readonly franja?: string;
  /** Texto corto sobre la locomotora. */
  readonly rotulo?: string;
  /** Giro de las ruedas en grados (ver `giroPorAvance` con radio 22). */
  readonly giro?: number;
  /** Humo del escape, de 0 a 1. */
  readonly humo?: number;
  readonly luces?: boolean;
};

const LARGO_LOCOMOTORA = 520;
const LARGO_VAGON = 400;
const ENGANCHE = 14;
/** Radio de las ruedas, para `giroPorAvance`. */
export const RADIO_RUEDA_TREN = 22;

/** Largo total del tren, en px a escala 1. */
export const largoTren = (vagones: number) =>
  LARGO_LOCOMOTORA + vagones * (LARGO_VAGON + ENGANCHE);

/** Centro del vagón número `i` (desde 0), medido desde el centro de la locomotora. */
export const centroVagon = (i: number) =>
  -(LARGO_LOCOMOTORA / 2 + ENGANCHE + LARGO_VAGON / 2) -
  i * (LARGO_VAGON + ENGANCHE);

const RuedaTren: React.FC<{
  readonly cx: number;
  readonly giro: number;
}> = ({ cx, giro }) => {
  const r = RADIO_RUEDA_TREN;
  return (
    <g transform={`translate(${cx} ${-r})`}>
      <circle r={r} fill={ACERO.sombra} />
      <circle r={r * 0.8} fill={ACERO.oscuro} />
      <g transform={`rotate(${giro})`}>
        {[0, 120, 240].map((a) => (
          <circle
            key={a}
            cx={0}
            cy={-r * 0.48}
            r={r * 0.16}
            transform={`rotate(${a})`}
            fill={ACERO.sombra}
          />
        ))}
        <rect
          x={-r * 0.06}
          y={-r * 0.8}
          width={r * 0.12}
          height={r * 0.32}
          fill={ACERO.medio}
        />
      </g>
      <circle r={r * 0.22} fill={ACERO.medio} />
    </g>
  );
};

// Forma pintada con el brillo de chapa encima. `id` es el de la ilustración,
// donde está definido el degradado.
const Chapa: React.FC<{
  readonly id: string;
  readonly d: string;
  readonly color: string;
}> = ({ id, d, color }) => (
  <>
    <path d={d} fill={color} />
    <path d={d} fill={`url(#${id}-chapa)`} />
  </>
);

// Carretón de dos ejes con su bastidor.
const Bogie: React.FC<{ readonly cx: number; readonly giro: number }> = ({
  cx,
  giro,
}) => (
  <g>
    <RuedaTren cx={cx - 34} giro={giro} />
    <RuedaTren cx={cx + 34} giro={giro} />
    <rect
      x={cx - 62}
      y={-36}
      width={124}
      height={16}
      rx={5}
      fill={ACERO.sombra}
    />
    <rect x={cx - 14} y={-40} width={28} height={22} rx={4} fill="#26292E" />
    <circle cx={cx - 34} cy={-28} r={5} fill={ACERO.medio} />
    <circle cx={cx + 34} cy={-28} r={5} fill={ACERO.medio} />
  </g>
);

const Enganche: React.FC<{ readonly x: number }> = ({ x }) => (
  <g>
    <rect
      x={x - 12}
      y={-62}
      width={24}
      height={10}
      rx={3}
      fill={ACERO.oscuro}
    />
    <rect x={x - 4} y={-66} width={8} height={18} rx={2} fill={ACERO.sombra} />
  </g>
);

const Humo: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly intensidad: number;
}> = ({ x, y, intensidad }) => {
  const frame = useCurrentFrame();
  if (intensidad <= 0) {
    return null;
  }
  return (
    <g>
      {new Array(6).fill(null).map((_, i) => {
        const ciclo = ((frame + i * 9) % 54) / 54;
        const deriva = random(`humo-${i}`) * 30;
        return (
          <circle
            key={i}
            cx={x - ciclo * (90 + deriva)}
            cy={y - ciclo * 120}
            r={10 + ciclo * 34}
            fill="#B9B4AC"
            opacity={(1 - ciclo) * 0.32 * intensidad}
          />
        );
      })}
    </g>
  );
};

// Locomotora diésel de carga, de costado, mirando a la derecha. 520 × 250.
const Locomotora: React.FC<{
  readonly id: string;
  readonly color: string;
  readonly franja: string;
  readonly rotulo?: string;
  readonly giro: number;
  readonly humo: number;
  readonly luces: boolean;
}> = ({ id, color, franja, rotulo, giro, humo, luces }) => (
  <g>
    <Humo x={-60} y={-236} intensidad={humo} />
    {luces ? (
      <path
        d="M 252 -112 L 520 -150 L 520 -40 L 252 -100 Z"
        fill={`url(#${id}-faro)`}
      />
    ) : null}
    {/* Bastidor, tanque de combustible y carretones */}
    <rect x={-258} y={-76} width={516} height={22} rx={3} fill={ACERO.sombra} />
    <rect x={-258} y={-76} width={516} height={6} fill={ACERO.oscuro} />
    <rect x={-92} y={-58} width={184} height={34} rx={14} fill="#2A2D33" />
    <rect x={-92} y={-58} width={184} height={8} rx={4} fill={ACERO.oscuro} />
    <Bogie cx={-160} giro={giro} />
    <Bogie cx={160} giro={giro} />
    {/* Capó largo */}
    <Chapa
      id={id}
      d="M -246 -76 L -246 -186 Q -246 -196 -236 -196 L 112 -196 L 112 -76 Z"
      color={color}
    />
    {/* Rejillas y puertas laterales */}
    {[-226, -170, -114, -58, -2, 54].map((px) => (
      <rect
        key={px}
        x={px}
        y={-180}
        width={44}
        height={88}
        rx={3}
        fill="#000000"
        opacity={0.12}
      />
    ))}
    {[-218, -162].map((px) => (
      <g key={px}>
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <rect
            key={k}
            x={px}
            y={-172 + k * 13}
            width={28}
            height={5}
            rx={2}
            fill="#000000"
            opacity={0.3}
          />
        ))}
      </g>
    ))}
    {/* Ventiladores del techo y escape */}
    <rect x={-210} y={-206} width={80} height={10} rx={4} fill={ACERO.oscuro} />
    <rect x={-110} y={-206} width={80} height={10} rx={4} fill={ACERO.oscuro} />
    <rect x={-70} y={-224} width={18} height={28} rx={3} fill={ACERO.sombra} />
    {/* Cabina */}
    <Chapa
      id={id}
      d="M 112 -76 L 112 -228 Q 112 -240 124 -240 L 218 -240 Q 232 -240 234 -226 L 240 -76 Z"
      color={color}
    />
    <rect
      x={126}
      y={-224}
      width={44}
      height={48}
      rx={5}
      fill={`url(#${id}-vidrio)`}
    />
    <rect
      x={178}
      y={-224}
      width={46}
      height={48}
      rx={5}
      fill={`url(#${id}-vidrio)`}
    />
    <path
      d="M 134 -220 L 146 -220 L 136 -182 L 128 -182 Z"
      fill="#FFFFFF"
      opacity={0.16}
    />
    <rect
      x={150}
      y={-164}
      width={44}
      height={84}
      rx={4}
      fill="#000000"
      opacity={0.14}
    />
    <rect x={186} y={-124} width={4} height={14} rx={2} fill={ACERO.claro} />
    {/* Nariz */}
    <path
      d="M 240 -76 L 238 -150 Q 238 -158 246 -158 L 258 -158 L 260 -76 Z"
      fill={color}
    />
    <rect
      x={246}
      y={-150}
      width={10}
      height={14}
      rx={3}
      fill={luces ? MATERIAL.luz : ACERO.claro}
    />
    <rect x={252} y={-252} width={12} height={10} rx={3} fill={ACERO.medio} />
    <path
      d="M 228 -240 L 228 -252 L 262 -252"
      stroke={ACERO.medio}
      strokeWidth={4}
      fill="none"
    />
    {/* Franja */}
    <rect x={-246} y={-112} width={486} height={16} fill={franja} />
    <rect
      x={-246}
      y={-112}
      width={486}
      height={4}
      fill="#FFFFFF"
      opacity={0.25}
    />
    {/* Pasamanos */}
    {[-236, -150, -64, 22, 100].map((px) => (
      <rect
        key={px}
        x={px}
        y={-92}
        width={4}
        height={16}
        fill={ACERO.claro}
        opacity={0.7}
      />
    ))}
    <rect
      x={-240}
      y={-94}
      width={344}
      height={3}
      fill={ACERO.claro}
      opacity={0.7}
    />
    {rotulo ? (
      <text
        x={-70}
        y={-134}
        fontFamily={fuenteTitulos}
        fontSize={30}
        fontWeight={800}
        letterSpacing={3}
        fill="#FFFFFF"
        fillOpacity={0.9}
        textAnchor="middle"
      >
        {rotulo}
      </text>
    ) : null}
    {/* Paragolpes y miriñaque */}
    <path d="M 258 -76 L 272 -76 L 272 -40 L 252 -30 Z" fill={ACERO.oscuro} />
    <path
      d="M -258 -76 L -272 -76 L -272 -40 L -252 -30 Z"
      fill={ACERO.oscuro}
    />
  </g>
);

// Chasis común de los vagones: piso, carretones y enganches.
const BaseVagon: React.FC<{ readonly giro: number }> = ({ giro }) => (
  <g>
    <rect x={-196} y={-66} width={392} height={14} rx={3} fill={ACERO.sombra} />
    <Bogie cx={-130} giro={giro} />
    <Bogie cx={130} giro={giro} />
  </g>
);

// Vagón tolva para granos: caja inclinada con nervaduras y bocas de descarga.
const Tolva: React.FC<{
  readonly id: string;
  readonly color: string;
  readonly carga?: string;
  readonly giro: number;
}> = ({ id, color, carga, giro }) => (
  <g>
    <BaseVagon giro={giro} />
    {/* Bocas de descarga */}
    {[-90, 0, 90].map((px) => (
      <path
        key={px}
        d={`M ${px - 34} -66 L ${px - 14} -44 L ${px + 14} -44 L ${px + 34} -66 Z`}
        fill={ACERO.oscuro}
      />
    ))}
    {carga ? (
      <path
        d="M -184 -222 Q -120 -252 -40 -240 Q 60 -258 184 -222 Z"
        fill={carga}
      />
    ) : null}
    <Chapa
      id={id}
      d="M -192 -224 L 192 -224 L 186 -100 L 150 -66 L -150 -66 L -186 -100 Z"
      color={color}
    />
    <rect
      x={-196}
      y={-230}
      width={392}
      height={10}
      rx={3}
      fill={ACERO.brillo}
      opacity={0.8}
    />
    {[-150, -100, -50, 0, 50, 100, 150].map((px) => (
      <rect
        key={px}
        x={px - 3}
        y={-218}
        width={6}
        height={140}
        fill="#000000"
        opacity={0.18}
      />
    ))}
    <path
      d="M -186 -100 L 186 -100"
      stroke="#000000"
      strokeOpacity={0.22}
      strokeWidth={3}
    />
  </g>
);

// Vagón plataforma con un contenedor.
const Contenedor: React.FC<{
  readonly id: string;
  readonly color: string;
  readonly giro: number;
}> = ({ id, color, giro }) => (
  <g>
    <BaseVagon giro={giro} />
    <rect x={-194} y={-80} width={388} height={16} rx={2} fill={ACERO.oscuro} />
    <Chapa
      id={id}
      d="M -182 -232 L 182 -232 L 182 -80 L -182 -80 Z"
      color={color}
    />
    {new Array(20).fill(null).map((_, i) => (
      <rect
        key={i}
        x={-172 + i * 17.4}
        y={-224}
        width={7}
        height={136}
        fill="#000000"
        opacity={0.14}
      />
    ))}
    <rect
      x={-182}
      y={-232}
      width={364}
      height={9}
      fill="#000000"
      opacity={0.2}
    />
    <rect
      x={-182}
      y={-89}
      width={364}
      height={9}
      fill="#000000"
      opacity={0.25}
    />
    {/* Puertas con trabas */}
    <rect
      x={128}
      y={-224}
      width={4}
      height={136}
      fill="#000000"
      opacity={0.35}
    />
    {[144, 166].map((px) => (
      <rect
        key={px}
        x={px}
        y={-220}
        width={4}
        height={128}
        rx={2}
        fill={ACERO.claro}
        opacity={0.8}
      />
    ))}
  </g>
);

// Vagón góndola para minerales: caja baja y reforzada, con piedras arriba.
const Mineral: React.FC<{
  readonly id: string;
  readonly color: string;
  readonly carga?: string;
  readonly giro: number;
}> = ({ id, color, carga, giro }) => (
  <g>
    <BaseVagon giro={giro} />
    {carga ? (
      <g>
        <path
          d="M -184 -168 Q -140 -206 -80 -196 Q -20 -224 40 -200 Q 110 -218 184 -168 Z"
          fill={carga}
        />
        {new Array(14).fill(null).map((_, i) => (
          <circle
            key={i}
            cx={-160 + i * 24 + random(`piedra-x-${i}`) * 10}
            cy={-178 - random(`piedra-y-${i}`) * 22}
            r={7 + random(`piedra-r-${i}`) * 8}
            fill="#000000"
            opacity={0.18}
          />
        ))}
      </g>
    ) : null}
    <Chapa
      id={id}
      d="M -194 -170 L 194 -170 L 194 -66 L -194 -66 Z"
      color={color}
    />
    <rect
      x={-198}
      y={-176}
      width={396}
      height={10}
      rx={3}
      fill={ACERO.claro}
      opacity={0.7}
    />
    {[-150, -75, 0, 75, 150].map((px) => (
      <rect
        key={px}
        x={px - 5}
        y={-166}
        width={10}
        height={100}
        fill="#000000"
        opacity={0.22}
      />
    ))}
  </g>
);

// Tren de carga de costado, mirando a la derecha: una locomotora diésel y los
// vagones detrás, hacia la izquierda. El punto de apoyo es el centro de la
// base de la locomotora, sobre el riel.
export const Tren: React.FC<TrenProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  vagones = [],
  color = "#E8A33D",
  franja = "#2B2D31",
  rotulo,
  giro = 0,
  humo = 0,
  luces = true,
}) => {
  const id = useIdSvg();

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <defs>
        <linearGradient id={`${id}-chapa`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.32" />
        </linearGradient>
        <linearGradient id={`${id}-vidrio`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3C6F92" />
          <stop offset="1" stopColor={MATERIAL.vidrioOscuro} />
        </linearGradient>
        <radialGradient id={`${id}-faro`} cx="0" cy="0.5" r="1">
          <stop offset="0" stopColor={MATERIAL.luz} stopOpacity="0.45" />
          <stop offset="1" stopColor={MATERIAL.luz} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse
        cx={-largoTren(vagones.length) / 2 + LARGO_LOCOMOTORA / 2}
        cy={2}
        rx={largoTren(vagones.length) / 2 + 20}
        ry={9}
        fill="#000000"
        opacity={0.5}
      />
      {vagones.map((vagon, i) => {
        const cx = centroVagon(i);
        const colorVagon = vagon.color ?? ACERO.medio;
        return (
          <g key={i} transform={`translate(${cx} 0)`}>
            <Enganche x={LARGO_VAGON / 2 + ENGANCHE / 2} />
            {vagon.tipo === "tolva" ? (
              <Tolva
                id={id}
                color={colorVagon}
                carga={vagon.carga}
                giro={giro}
              />
            ) : vagon.tipo === "contenedor" ? (
              <Contenedor id={id} color={colorVagon} giro={giro} />
            ) : (
              <Mineral
                id={id}
                color={colorVagon}
                carga={vagon.carga}
                giro={giro}
              />
            )}
          </g>
        );
      })}
      <Locomotora
        id={id}
        color={color}
        franja={franja}
        rotulo={rotulo}
        giro={giro}
        humo={humo}
        luces={luces}
      />
    </g>
  );
};
