import { fuenteTitulos } from "../../diseno/fuentes";
import { Bandera, type Pais } from "../simbolos/Bandera";
import { ACERO, MATERIAL, type PropsIlustracion, ubicar } from "../estilo";

type PasoFronterizoProps = PropsIlustracion & {
  /** Bandera del país al que se cruza. */
  readonly pais: Pais;
  /** Texto del cartel. Corto: "BOLIVIA", "PASO SOCOMPA". */
  readonly cartel?: string;
  /** Barrera, de 0 (baja) a 1 (levantada). */
  readonly abierta?: number;
};

// Puesto de frontera: caseta de control, barrera, cartel y mástil con la
// bandera del país vecino. Unos 460 × 330. La barrera cruza hacia la izquierda.
export const PasoFronterizo: React.FC<PasoFronterizoProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  pais,
  cartel,
  abierta = 0,
}) => {
  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <ellipse cx={40} cy={4} rx={240} ry={10} fill="#000000" opacity={0.45} />
      {/* Mástil y bandera */}
      <rect x={196} y={-330} width={8} height={330} fill={ACERO.claro} />
      <circle cx={200} cy={-334} r={7} fill={ACERO.brillo} />
      <Bandera x={252} y={-296} pais={pais} ancho={96} />
      {/* Caseta */}
      <rect x={20} y={-150} width={150} height={150} fill="#D8D2C6" />
      <rect
        x={20}
        y={-150}
        width={150}
        height={150}
        fill="#000000"
        opacity={0.08}
      />
      <path d="M 6 -150 L 184 -150 L 172 -176 L 18 -176 Z" fill="#7C3B2C" />
      <rect x={4} y={-154} width={182} height={8} fill="#5E2C21" />
      <rect
        x={36}
        y={-126}
        width={70}
        height={56}
        rx={4}
        fill={MATERIAL.vidrioOscuro}
      />
      <rect
        x={36}
        y={-126}
        width={70}
        height={56}
        rx={4}
        fill={MATERIAL.luz}
        opacity={0.35}
      />
      <rect x={70} y={-126} width={4} height={56} fill="#D8D2C6" />
      <rect x={118} y={-110} width={38} height={110} rx={2} fill="#8C857A" />
      <circle cx={148} cy={-56} r={3} fill={ACERO.oscuro} />
      {/* Cartel sobre la caseta */}
      {cartel ? (
        <g>
          <rect x={10} y={-232} width={170} height={48} rx={6} fill="#1F5E3B" />
          <rect
            x={14}
            y={-228}
            width={162}
            height={40}
            rx={4}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={2}
            opacity={0.8}
          />
          <text
            x={95}
            y={-200}
            fontFamily={fuenteTitulos}
            fontSize={cartel.length > 10 ? 17 : 22}
            fontWeight={800}
            letterSpacing={1}
            fill="#FFFFFF"
            textAnchor="middle"
          >
            {cartel}
          </text>
          <rect x={40} y={-184} width={6} height={10} fill={ACERO.oscuro} />
          <rect x={144} y={-184} width={6} height={10} fill={ACERO.oscuro} />
        </g>
      ) : null}
      {/* Barrera: pie y brazo que gira sobre su eje */}
      <rect x={-14} y={-92} width={26} height={92} rx={4} fill={ACERO.oscuro} />
      <rect
        x={-20}
        y={-100}
        width={38}
        height={22}
        rx={5}
        fill={ACERO.sombra}
      />
      <g transform={`rotate(${abierta * 78} 0 -88)`}>
        <rect x={-250} y={-96} width={250} height={16} rx={8} fill="#FFFFFF" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={-240 + i * 50}
            y={-96}
            width={25}
            height={16}
            fill="#D63A2F"
          />
        ))}
        <rect
          x={-250}
          y={-96}
          width={250}
          height={16}
          rx={8}
          fill="none"
          stroke="#000000"
          strokeOpacity={0.2}
          strokeWidth={2}
        />
      </g>
      <circle cx={0} cy={-88} r={7} fill={ACERO.claro} />
    </g>
  );
};
