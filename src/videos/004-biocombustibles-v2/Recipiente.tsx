import type React from "react";
import { useId } from "react";
import { Img, staticFile } from "remotion";
import { PAPEL, TINTA } from "../../diseno/collage";
import { fuenteMono } from "../../diseno/fuentes";
import { BIO, FOSIL } from "./colores";

export type Capa = {
  /** Litros de esta capa (de cada 100). */
  readonly litros: number;
  readonly color?: string;
  /** "liso", "rayas" (tinta en diagonal) o "abierto" (rayas sobre papel). */
  readonly patron?: "liso" | "rayas" | "abierto";
};

type RecipienteProps = {
  readonly ancho: number;
  readonly alto: number;
  /** Litros cargados, de 0 a 100. */
  readonly nivel: number;
  /** Capas desde el fondo (biocombustible). Lo que falta hasta `nivel` es fósil. */
  readonly capas?: readonly Capa[];
  readonly colorResto?: string;
  /** Opacidad de la escala graduada (0 a 1). */
  readonly escala?: number;
  /** Línea punteada en un nivel de referencia (por ejemplo, el de hoy). */
  readonly referencia?: { readonly litros: number; readonly opacidad: number };
  /** Movimiento de la superficie del líquido (0: quieta). */
  readonly ola?: number;
  /** Frame actual, para la ola. */
  readonly frame?: number;
  readonly style?: React.CSSProperties;
  readonly children?: React.ReactNode;
};

const PARED = 12;
const BOCA = 0.5;

// Recipiente graduado de 100 litros, como recortado en papel: contorno de
// tinta, líquido en capas y escala al costado. Los niveles son exactos: cada
// litro ocupa la centésima parte del alto útil.
export const Recipiente: React.FC<RecipienteProps> = ({
  ancho,
  alto,
  nivel,
  capas = [],
  colorResto = FOSIL,
  escala = 1,
  referencia,
  ola = 0,
  frame = 0,
  style,
  children,
}) => {
  const id = useId().replace(/:/g, "");
  const util = { x: PARED, y: PARED + 26, ancho: ancho - 2 * PARED, alto: alto - 2 * PARED - 26 };
  const yDe = (litros: number) => util.y + util.alto * (1 - litros / 100);

  // Superficie con una ola suave.
  const superficie = (litros: number) => {
    const y = yDe(litros);
    const pasos = 12;
    let d = `M ${util.x} ${y}`;
    for (let i = 1; i <= pasos; i++) {
      const x = util.x + (util.ancho * i) / pasos;
      const yy = y + Math.sin(i * 0.9 + frame * 0.18) * ola;
      d += ` L ${x.toFixed(1)} ${yy.toFixed(1)}`;
    }
    return `${d} L ${util.x + util.ancho} ${util.y + util.alto} L ${util.x} ${util.y + util.alto} Z`;
  };

  let acumulado = 0;
  const bandas = capas.map((capa, i) => {
    const desde = acumulado;
    acumulado += capa.litros;
    return { ...capa, desde, hasta: acumulado, i };
  });
  const totalBio = acumulado;

  return (
    <div style={{ position: "absolute", width: ancho, height: alto, ...style }}>
      <svg width={ancho} height={alto} viewBox={`0 0 ${ancho} ${alto}`} style={{ overflow: "visible" }}>
        <defs>
          <clipPath id={`${id}-interior`}>
            <rect x={util.x} y={util.y} width={util.ancho} height={util.alto} rx={18} />
          </clipPath>
          <pattern id={`${id}-rayas`} width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width={14} height={14} fill={BIO} />
            <rect width={5} height={14} fill={TINTA.negra} opacity={0.55} />
          </pattern>
          <pattern id={`${id}-abierto`} width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
            <rect width={14} height={14} fill={PAPEL.blanco} />
            <rect width={6} height={14} fill={BIO} />
          </pattern>
        </defs>

        {/* Sombra y cuerpo del recipiente */}
        <rect x={6} y={12} width={ancho} height={alto} rx={34} fill="rgba(0,0,0,0.18)" />
        <rect x={0} y={0} width={ancho} height={alto} rx={34} fill={PAPEL.blanco} stroke={TINTA.negra} strokeWidth={5} />
        <rect
          x={ancho * (0.5 - BOCA / 2)}
          y={-30}
          width={ancho * BOCA}
          height={44}
          rx={10}
          fill={PAPEL.gris}
          stroke={TINTA.negra}
          strokeWidth={5}
        />

        {/* Líquido */}
        <g clipPath={`url(#${id}-interior)`}>
          <rect x={util.x} y={util.y} width={util.ancho} height={util.alto} fill="#E6E0D3" />
          {nivel > 0 ? <path d={superficie(Math.max(nivel, totalBio))} fill={colorResto} /> : null}
          {bandas.map((b) =>
            b.litros > 0 ? (
              <g key={b.i}>
                <rect
                  x={util.x}
                  y={yDe(b.hasta)}
                  width={util.ancho}
                  height={yDe(b.desde) - yDe(b.hasta)}
                  fill={
                    b.patron === "rayas"
                      ? `url(#${id}-rayas)`
                      : b.patron === "abierto"
                        ? `url(#${id}-abierto)`
                        : (b.color ?? BIO)
                  }
                />
                <line
                  x1={util.x}
                  x2={util.x + util.ancho}
                  y1={yDe(b.hasta)}
                  y2={yDe(b.hasta)}
                  stroke={TINTA.negra}
                  strokeWidth={3}
                />
              </g>
            ) : null,
          )}
          {/* Brillo del vidrio */}
          <rect x={util.x + 18} y={util.y + 20} width={14} height={util.alto - 60} rx={7} fill="#fff" opacity={0.35} />
        </g>

        {/* Referencia (nivel de hoy) */}
        {referencia && referencia.opacidad > 0 ? (
          <line
            x1={util.x - 18}
            x2={util.x + util.ancho + 18}
            y1={yDe(referencia.litros)}
            y2={yDe(referencia.litros)}
            stroke={TINTA.negra}
            strokeWidth={4}
            strokeDasharray="12 9"
            opacity={referencia.opacidad}
          />
        ) : null}

        {/* Escala graduada: una raya cada 10 litros */}
        <g opacity={escala}>
          {new Array(11).fill(null).map((_, i) => {
            const y = yDe(i * 10);
            const larga = i % 5 === 0;
            return (
              <g key={i}>
                <line
                  x1={ancho - PARED}
                  x2={ancho - PARED - (larga ? 46 : 24)}
                  y1={y}
                  y2={y}
                  stroke={TINTA.negra}
                  strokeWidth={larga ? 4 : 3}
                />
                {larga ? (
                  <text
                    x={ancho + 14}
                    y={y + 9}
                    fontFamily={fuenteMono}
                    fontWeight={600}
                    fontSize={27}
                    fill={TINTA.negra}
                  >
                    {i * 10}
                  </text>
                ) : null}
              </g>
            );
          })}
        </g>
      </svg>
      {/* Grano de papel sobre el líquido, para que no quede plano */}
      <div
        style={{
          position: "absolute",
          left: util.x,
          top: util.y,
          width: util.ancho,
          height: util.alto,
          borderRadius: 18,
          overflow: "hidden",
          mixBlendMode: "multiply",
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("texturas/papel.webp")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      {children}
    </div>
  );
};

/** Altura en pantalla (desde arriba del recipiente) de un nivel en litros. */
export const alturaDeLitros = (alto: number, litros: number) => {
  const utilY = PARED + 26;
  const utilAlto = alto - 2 * PARED - 26;
  return utilY + utilAlto * (1 - litros / 100);
};
