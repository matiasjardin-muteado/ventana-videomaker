import { limitar } from "../../diseno/animacion";
import { ACERO, type PropsIlustracion, ubicar } from "../estilo";

type MedidorProps = PropsIlustracion & {
  /** Posición de la aguja, de 0 (izquierda) a 1 (derecha). */
  readonly valor?: number;
  /** Radio del arco. */
  readonly radio?: number;
  /** Colores de las zonas del arco, de izquierda a derecha. */
  readonly zonas?: readonly string[];
};

const punto = (angulo: number, r: number) => ({
  x: Math.cos(angulo) * r,
  y: Math.sin(angulo) * r,
});

// Medidor de aguja semicircular, como un velocímetro: el arco va dividido en
// zonas de color y la aguja marca un valor. El punto de apoyo es el eje de la
// aguja. Sin números: es para mostrar "sube" o "baja", no una cifra.
export const Medidor: React.FC<MedidorProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  valor = 0,
  radio = 200,
  zonas = ["#2FBF71", "#E0A21A", "#FF4D63"],
}) => {
  const grosor = radio * 0.2;
  const angulo = Math.PI + Math.PI * limitar(valor);
  const aguja = punto(angulo, radio * 0.86);

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <path
        d={`M ${-radio - grosor} 0 A ${radio + grosor} ${radio + grosor} 0 0 1 ${radio + grosor} 0 Z`}
        fill="#1C1B19"
      />
      {zonas.map((color, i) => {
        const a0 = Math.PI + (Math.PI * i) / zonas.length;
        const a1 = Math.PI + (Math.PI * (i + 1)) / zonas.length;
        const p0 = punto(a0, radio);
        const p1 = punto(a1, radio);
        return (
          <path
            key={i}
            d={`M ${p0.x} ${p0.y} A ${radio} ${radio} 0 0 1 ${p1.x} ${p1.y}`}
            fill="none"
            stroke={color}
            strokeWidth={grosor}
            opacity={0.9}
          />
        );
      })}
      {new Array(11).fill(null).map((_, i) => {
        const a = Math.PI + (Math.PI * i) / 10;
        const p0 = punto(a, radio - grosor * 0.9);
        const p1 = punto(a, radio - grosor * (i % 5 === 0 ? 1.7 : 1.3));
        return (
          <path
            key={i}
            d={`M ${p0.x} ${p0.y} L ${p1.x} ${p1.y}`}
            stroke="#F2F0EC"
            strokeWidth={i % 5 === 0 ? 5 : 3}
            opacity={0.6}
          />
        );
      })}
      <path
        d={`M ${-punto(angulo + Math.PI / 2, 10).x} ${-punto(angulo + Math.PI / 2, 10).y} L ${aguja.x} ${aguja.y} L ${punto(angulo + Math.PI / 2, 10).x} ${punto(angulo + Math.PI / 2, 10).y} Z`}
        fill="#F2F0EC"
      />
      <circle r={radio * 0.11} fill={ACERO.claro} />
      <circle r={radio * 0.05} fill={ACERO.sombra} />
    </g>
  );
};
