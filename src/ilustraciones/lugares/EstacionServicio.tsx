import { random } from "remotion";
import { ACERO, MATERIAL, type PropsIlustracion, ubicar } from "../estilo";
import { useIdSvg } from "../ids";

type EstacionServicioProps = PropsIlustracion & {
  /** Color de la franja del techo. */
  readonly color?: string;
  readonly ancho?: number;
};

// Techo de estación de servicio con columnas, luces e isla para surtidores.
// Los surtidores y vehículos se ubican aparte, encima. Unos 860 × 430.
export const EstacionServicio: React.FC<EstacionServicioProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  color = "#2FBF71",
  ancho = 860,
}) => {
  const id = useIdSvg();
  const mitad = ancho / 2;
  const columnas = [-mitad * 0.72, mitad * 0.72];
  const luces = [-mitad * 0.4, 0, mitad * 0.4];

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <defs>
        <linearGradient id={`${id}-haz`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF4D6" stopOpacity="0.2" />
          <stop offset="1" stopColor="#FFF4D6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-columna`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={ACERO.oscuro} />
          <stop offset="0.3" stopColor={ACERO.claro} />
          <stop offset="1" stopColor={ACERO.sombra} />
        </linearGradient>
      </defs>
      {/* Haces de luz */}
      {luces.map((px) => (
        <path
          key={px}
          d={`M ${px - 46} -376 L ${px + 46} -376 L ${px + 170} 0 L ${px - 170} 0 Z`}
          fill={`url(#${id}-haz)`}
        />
      ))}
      {/* Columnas */}
      {columnas.map((px) => (
        <g key={px}>
          <rect
            x={px - 14}
            y={-380}
            width={28}
            height={380}
            fill={`url(#${id}-columna)`}
          />
          <rect
            x={px - 22}
            y={-30}
            width={44}
            height={30}
            rx={4}
            fill={ACERO.sombra}
          />
          <rect x={px - 14} y={-60} width={28} height={10} fill={color} />
        </g>
      ))}
      {/* Techo */}
      <rect
        x={-mitad}
        y={-430}
        width={ancho}
        height={54}
        rx={8}
        fill="#E9E6E0"
      />
      <rect x={-mitad} y={-412} width={ancho} height={16} fill={color} />
      <rect
        x={-mitad}
        y={-386}
        width={ancho}
        height={10}
        rx={4}
        fill={ACERO.oscuro}
      />
      {luces.map((px) => (
        <rect
          key={px}
          x={px - 44}
          y={-380}
          width={88}
          height={8}
          rx={4}
          fill="#FFF4D6"
        />
      ))}
      {/* Isla */}
      <rect
        x={-mitad * 0.5}
        y={-12}
        width={mitad}
        height={12}
        rx={5}
        fill="#3A3F47"
      />
      <rect
        x={-mitad * 0.5}
        y={-12}
        width={mitad}
        height={4}
        rx={2}
        fill="#F2B632"
        opacity={0.8}
      />
    </g>
  );
};

type CiudadProps = PropsIlustracion & {
  readonly ancho?: number;
  readonly alto?: number;
  /** Cambiarla da otra silueta. */
  readonly semilla?: string;
};

// Silueta de edificios con algunas ventanas encendidas, para el fondo.
export const Ciudad: React.FC<CiudadProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  ancho = 1080,
  alto = 420,
  semilla = "ciudad",
}) => {
  const edificios: { px: number; w: number; h: number }[] = [];
  let px = -ancho / 2;
  let i = 0;
  while (px < ancho / 2) {
    const w = 70 + random(`${semilla}-w-${i}`) * 90;
    const h = alto * (0.35 + random(`${semilla}-h-${i}`) * 0.65);
    edificios.push({ px, w, h });
    px += w + 6;
    i++;
  }

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      {edificios.map((e, n) => {
        const columnas = Math.floor((e.w - 16) / 22);
        const filas = Math.floor((e.h - 20) / 30);
        return (
          <g key={n}>
            <rect
              x={e.px}
              y={-e.h}
              width={e.w}
              height={e.h}
              fill={n % 2 === 0 ? "#1C2026" : "#22272E"}
            />
            <rect x={e.px} y={-e.h} width={e.w} height={5} fill="#2E343D" />
            {new Array(columnas * filas).fill(null).map((_, v) => {
              const encendida = random(`${semilla}-v-${n}-${v}`) > 0.72;
              return (
                <rect
                  key={v}
                  x={e.px + 10 + (v % columnas) * 22}
                  y={-e.h + 16 + Math.floor(v / columnas) * 30}
                  width={12}
                  height={16}
                  fill={encendida ? MATERIAL.luz : "#2B313A"}
                  opacity={encendida ? 0.75 : 1}
                />
              );
            })}
          </g>
        );
      })}
    </g>
  );
};
