import { ACERO, MATERIAL, type PropsIlustracion, ubicar } from "../estilo";
import { useIdSvg } from "../ids";

type CongresoProps = PropsIlustracion & {
  /** Luz cálida en las ventanas y en la fachada, de 0 a 1. */
  readonly luz?: number;
};

const COBRE = "#5E9C87";
const COBRE_CLARO = "#8FC4B0";
const COBRE_OSCURO = "#3F7262";

// Palacio del Congreso de la Nación Argentina, visto de frente: escalinata,
// pórtico de seis columnas, frontis, alas con pabellones y cúpula de cobre.
// Unos 820 × 690.
export const Congreso: React.FC<CongresoProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  luz = 1,
}) => {
  const id = useIdSvg();

  const ventanas = (
    desde: number,
    cantidad: number,
    paso: number,
    py: number,
    alto: number,
  ) =>
    new Array(cantidad).fill(null).map((_, i) => (
      <g key={`${desde}-${py}-${i}`}>
        <path
          d={`M ${desde + i * paso} ${py} L ${desde + i * paso} ${py - alto + 9} A 9 9 0 0 1 ${desde + i * paso + 18} ${py - alto + 9} L ${desde + i * paso + 18} ${py} Z`}
          fill={MATERIAL.vidrioOscuro}
        />
        <path
          d={`M ${desde + i * paso} ${py} L ${desde + i * paso} ${py - alto + 9} A 9 9 0 0 1 ${desde + i * paso + 18} ${py - alto + 9} L ${desde + i * paso + 18} ${py} Z`}
          fill={MATERIAL.luz}
          opacity={0.55 * luz}
        />
      </g>
    ));

  const ala = (signo: number) => (
    <g transform={`scale(${signo} 1)`}>
      {/* Cuerpo del ala */}
      <rect x={128} y={-232} width={206} height={172} fill={MATERIAL.piedra} />
      <rect
        x={128}
        y={-232}
        width={206}
        height={172}
        fill={`url(#${id}-sombra)`}
      />
      <rect x={124} y={-244} width={214} height={14} fill="#EDE8DE" />
      <rect
        x={128}
        y={-256}
        width={206}
        height={12}
        fill={MATERIAL.piedraSombra}
      />
      {new Array(13).fill(null).map((_, i) => (
        <rect
          key={i}
          x={132 + i * 16}
          y={-256}
          width={5}
          height={12}
          fill="#EDE8DE"
        />
      ))}
      {ventanas(148, 5, 38, -152, 58)}
      {ventanas(148, 5, 38, -76, 54)}
      {[136, 174, 212, 250, 288, 326].map((px) => (
        <rect
          key={px}
          x={px - 4}
          y={-230}
          width={8}
          height={170}
          fill="#EDE8DE"
          opacity={0.75}
        />
      ))}
      <rect
        x={128}
        y={-142}
        width={206}
        height={7}
        fill={MATERIAL.piedraSombra}
        opacity={0.7}
      />
      {/* Pabellón de la esquina con cupulín */}
      <rect x={334} y={-262} width={72} height={202} fill="#E6E0D5" />
      <rect
        x={334}
        y={-262}
        width={72}
        height={202}
        fill={`url(#${id}-sombra)`}
      />
      <rect x={328} y={-274} width={84} height={14} fill="#EDE8DE" />
      {ventanas(350, 2, 26, -160, 64)}
      {ventanas(350, 2, 26, -78, 56)}
      <path
        d="M 340 -274 Q 340 -318 370 -326 Q 400 -318 400 -274 Z"
        fill={COBRE}
      />
      <path
        d="M 352 -274 Q 352 -312 370 -326 Q 362 -310 362 -274 Z"
        fill={COBRE_CLARO}
        opacity={0.6}
      />
      <rect x={367} y={-340} width={6} height={16} fill={COBRE_OSCURO} />
    </g>
  );

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <defs>
        <linearGradient id={`${id}-sombra`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000000" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id={`${id}-cupula`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={COBRE_OSCURO} />
          <stop offset="0.35" stopColor={COBRE_CLARO} />
          <stop offset="0.6" stopColor={COBRE} />
          <stop offset="1" stopColor={COBRE_OSCURO} />
        </linearGradient>
        <radialGradient id={`${id}-resplandor`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={MATERIAL.luz} stopOpacity="0.22" />
          <stop offset="1" stopColor={MATERIAL.luz} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse
        cx={0}
        cy={-240}
        rx={560}
        ry={460}
        fill={`url(#${id}-resplandor)`}
        opacity={luz}
      />
      <ellipse cx={0} cy={6} rx={440} ry={14} fill="#000000" opacity={0.5} />

      {/* Cúpula: tambor con columnas, casquete de cobre, linterna y aguja */}
      <rect x={-84} y={-420} width={168} height={92} fill={MATERIAL.piedra} />
      <rect
        x={-84}
        y={-420}
        width={168}
        height={92}
        fill={`url(#${id}-sombra)`}
      />
      {[-72, -48, -24, 0, 24, 48, 72].map((px) => (
        <rect
          key={px}
          x={px - 5}
          y={-414}
          width={10}
          height={80}
          fill="#EDE8DE"
        />
      ))}
      {[-60, -36, -12, 12, 36, 60].map((px) => (
        <path
          key={px}
          d={`M ${px - 6} -344 L ${px - 6} -392 A 6 6 0 0 1 ${px + 6} -392 L ${px + 6} -344 Z`}
          fill={MATERIAL.vidrioOscuro}
        />
      ))}
      <rect x={-92} y={-430} width={184} height={12} fill="#EDE8DE" />
      <rect x={-90} y={-334} width={180} height={10} fill="#EDE8DE" />
      <path
        d="M -78 -430 C -78 -520 -40 -590 0 -604 C 40 -590 78 -520 78 -430 Z"
        fill={`url(#${id}-cupula)`}
      />
      {[-52, -26, 0, 26, 52].map((px) => (
        <path
          key={px}
          d={`M ${px} -430 C ${px * 0.98} -520 ${px * 0.5} -586 0 -604`}
          stroke={COBRE_OSCURO}
          strokeWidth={3}
          fill="none"
          opacity={0.6}
        />
      ))}
      <rect x={-16} y={-640} width={32} height={40} fill={MATERIAL.piedra} />
      {[-10, 0, 10].map((px) => (
        <rect
          key={px}
          x={px - 2.5}
          y={-634}
          width={5}
          height={30}
          fill={MATERIAL.vidrioOscuro}
        />
      ))}
      <path d="M -18 -640 Q 0 -668 18 -640 Z" fill={COBRE} />
      <path
        d="M 0 -660 L 0 -700"
        stroke={COBRE_CLARO}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <circle cx={0} cy={-662} r={5} fill={COBRE_CLARO} />

      {/* Cuerpo central detrás del pórtico */}
      <rect
        x={-128}
        y={-328}
        width={256}
        height={98}
        fill={MATERIAL.piedraSombra}
      />
      <rect x={-132} y={-336} width={264} height={12} fill="#EDE8DE" />
      {ventanas(-104, 6, 38, -252, 46)}

      {ala(1)}
      {ala(-1)}

      {/* Basamento */}
      <rect
        x={-410}
        y={-62}
        width={820}
        height={62}
        fill={MATERIAL.piedraSombra}
      />
      {[-48, -34, -20].map((py) => (
        <path
          key={py}
          d={`M -410 ${py} L 410 ${py}`}
          stroke="#000000"
          strokeOpacity={0.16}
          strokeWidth={2}
        />
      ))}

      {/* Pórtico: fondo en sombra, seis columnas, entablamento y frontis */}
      <rect x={-136} y={-214} width={272} height={164} fill="#6F695D" />
      <path
        d="M -24 -50 L -24 -140 A 24 24 0 0 1 24 -140 L 24 -50 Z"
        fill="#2B2620"
      />
      <path
        d="M -24 -50 L -24 -140 A 24 24 0 0 1 24 -140 L 24 -50 Z"
        fill={MATERIAL.luz}
        opacity={0.45 * luz}
      />
      {[-120, -72, -24, 24, 72, 120].map((px) => (
        <g key={px}>
          <rect x={px - 9} y={-206} width={18} height={150} fill="#F1ECE2" />
          <rect
            x={px - 9}
            y={-206}
            width={6}
            height={150}
            fill="#FFFFFF"
            opacity={0.45}
          />
          <rect
            x={px + 4}
            y={-206}
            width={5}
            height={150}
            fill="#000000"
            opacity={0.14}
          />
          <rect
            x={px - 14}
            y={-214}
            width={28}
            height={10}
            rx={2}
            fill="#F1ECE2"
          />
          <rect
            x={px - 13}
            y={-58}
            width={26}
            height={8}
            rx={2}
            fill="#F1ECE2"
          />
        </g>
      ))}
      <rect x={-146} y={-238} width={292} height={24} fill="#EDE8DE" />
      <rect
        x={-146}
        y={-220}
        width={292}
        height={6}
        fill="#000000"
        opacity={0.14}
      />
      <path d="M -154 -238 L 0 -304 L 154 -238 Z" fill="#F1ECE2" />
      <path
        d="M -122 -244 L 0 -294 L 122 -244 Z"
        fill={MATERIAL.piedraSombra}
      />
      <path
        d="M -40 -246 Q -20 -270 0 -278 Q 20 -270 40 -246 Z"
        fill="#EDE8DE"
        opacity={0.8}
      />
      {/* Cuadriga de bronce */}
      <path
        d="M -22 -304 L -18 -322 L -8 -318 L -4 -332 L 4 -332 L 8 -318 L 18 -322 L 22 -304 Z"
        fill="#9A7B45"
      />
      <circle cx={0} cy={-338} r={5} fill="#9A7B45" />

      {/* Escalinata */}
      <path d="M -178 0 L -140 -50 L 140 -50 L 178 0 Z" fill="#EDE8DE" />
      {[-40, -30, -20, -10].map((py) => (
        <path
          key={py}
          d={`M ${-140 - (50 + py) * 0.76} ${py} L ${140 + (50 + py) * 0.76} ${py}`}
          stroke={MATERIAL.piedraSombra}
          strokeWidth={2.5}
        />
      ))}
      <path
        d="M -200 0 L -200 -40 L -176 -40 L -176 0 Z M 176 0 L 176 -40 L 200 -40 L 200 0 Z"
        fill={MATERIAL.piedra}
      />
      <rect x={-204} y={-48} width={32} height={10} fill="#EDE8DE" />
      <rect x={172} y={-48} width={32} height={10} fill="#EDE8DE" />
      <rect x={-410} y={-4} width={820} height={6} fill={ACERO.sombra} />
    </g>
  );
};
