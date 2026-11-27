import { fuenteTitulos } from "../../diseno/fuentes";
import { limitar } from "../../diseno/animacion";
import { ACERO, type PropsIlustracion, ubicar } from "../estilo";
import { useIdSvg } from "../ids";

type TanqueIndustrialProps = PropsIlustracion & {
  readonly ancho?: number;
  readonly alto?: number;
  /** Color de la franja y del indicador de nivel. */
  readonly color?: string;
  /** Nivel del indicador lateral, de 0 a 1. */
  readonly nivel?: number;
  readonly rotulo?: string;
};

// Tanque de almacenamiento de acero, con techo cónico, escalera e indicador
// de nivel.
export const TanqueIndustrial: React.FC<TanqueIndustrialProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  ancho = 170,
  alto = 200,
  color = "#2FBF71",
  nivel = 0.7,
  rotulo,
}) => {
  const id = useIdSvg();
  const izquierda = -ancho / 2;
  const techo = Math.max(14, ancho * 0.12);
  const escalones = Math.floor(alto / 22);

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <defs>
        <linearGradient id={`${id}-cilindro`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={ACERO.oscuro} />
          <stop offset="0.25" stopColor={ACERO.brillo} />
          <stop offset="0.6" stopColor={ACERO.claro} />
          <stop offset="1" stopColor={ACERO.sombra} />
        </linearGradient>
      </defs>
      <ellipse
        cx={0}
        cy={5}
        rx={ancho * 0.62}
        ry={9}
        fill="#000000"
        opacity={0.5}
      />
      <rect
        x={izquierda - 8}
        y={-8}
        width={ancho + 16}
        height={10}
        rx={3}
        fill={ACERO.sombra}
      />
      <rect
        x={izquierda}
        y={-alto}
        width={ancho}
        height={alto - 6}
        fill={`url(#${id}-cilindro)`}
      />
      <path
        d={`M ${izquierda - 4} ${-alto} L 0 ${-alto - techo} L ${izquierda + ancho + 4} ${-alto} Z`}
        fill={ACERO.medio}
      />
      <path
        d={`M ${izquierda - 4} ${-alto} L 0 ${-alto - techo} L 0 ${-alto} Z`}
        fill="#FFFFFF"
        opacity={0.2}
      />
      <rect
        x={-5}
        y={-alto - techo - 10}
        width={10}
        height={12}
        rx={3}
        fill={ACERO.oscuro}
      />
      {/* Aros y franja */}
      {[0.28, 0.56, 0.84].map((p) => (
        <rect
          key={p}
          x={izquierda}
          y={-alto * p}
          width={ancho}
          height={3}
          fill="#000000"
          opacity={0.2}
        />
      ))}
      <rect
        x={izquierda}
        y={-alto * 0.72}
        width={ancho}
        height={alto * 0.12}
        fill={color}
      />
      <rect
        x={izquierda}
        y={-alto * 0.72}
        width={ancho}
        height={alto * 0.12}
        fill={`url(#${id}-cilindro)`}
        opacity={0.35}
      />
      {rotulo ? (
        <text
          x={izquierda + ancho * 0.47}
          y={-alto * 0.36}
          fontFamily={fuenteTitulos}
          fontSize={Math.min(24, (ancho * 0.54) / (rotulo.length * 0.68))}
          fontWeight={800}
          letterSpacing={0.5}
          fill={ACERO.sombra}
          textAnchor="middle"
        >
          {rotulo}
        </text>
      ) : null}
      {/* Indicador de nivel */}
      <rect
        x={izquierda + ancho * 0.08}
        y={-alto * 0.6}
        width={9}
        height={alto * 0.5}
        rx={4}
        fill="#14161A"
      />
      <rect
        x={izquierda + ancho * 0.08}
        y={-alto * 0.1 - alto * 0.5 * limitar(nivel)}
        width={9}
        height={alto * 0.5 * limitar(nivel)}
        rx={4}
        fill={color}
      />
      {/* Escalera */}
      <g stroke={ACERO.sombra} strokeWidth={3} fill="none">
        <path
          d={`M ${izquierda + ancho * 0.78} ${-alto - 14} L ${izquierda + ancho * 0.78} -6 M ${izquierda + ancho * 0.9} ${-alto - 14} L ${izquierda + ancho * 0.9} -6`}
        />
        {new Array(escalones).fill(null).map((_, i) => (
          <path
            key={i}
            d={`M ${izquierda + ancho * 0.78} ${-14 - i * 22} L ${izquierda + ancho * 0.9} ${-14 - i * 22}`}
          />
        ))}
      </g>
      {/* Baranda */}
      <path
        d={`M ${izquierda} ${-alto} L ${izquierda} ${-alto - 14} L ${izquierda + ancho} ${-alto - 14} L ${izquierda + ancho} ${-alto}`}
        stroke={ACERO.medio}
        strokeWidth={2.5}
        fill="none"
        opacity={0.8}
      />
    </g>
  );
};
