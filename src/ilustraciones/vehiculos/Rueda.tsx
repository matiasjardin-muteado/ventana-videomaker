import { ACERO, MATERIAL } from "../estilo";

type RuedaProps = {
  readonly cx: number;
  readonly cy: number;
  readonly r: number;
  /** Giro en grados. Para que ruede: avance en px / r, pasado a grados. */
  readonly giro?: number;
  readonly colorLlanta?: string;
};

// Rueda con neumático, llanta de cinco rayos y maza.
export const Rueda: React.FC<RuedaProps> = ({
  cx,
  cy,
  r,
  giro = 0,
  colorLlanta = MATERIAL.llanta,
}) => {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <circle r={r} fill={MATERIAL.neumatico} />
      <circle r={r * 0.9} fill="none" stroke="#2C2E33" strokeWidth={r * 0.07} />
      <circle r={r * 0.62} fill={colorLlanta} />
      <circle
        r={r * 0.62}
        fill="none"
        stroke={ACERO.oscuro}
        strokeWidth={r * 0.06}
      />
      <g transform={`rotate(${giro})`}>
        {[0, 72, 144, 216, 288].map((angulo) => (
          <path
            key={angulo}
            transform={`rotate(${angulo})`}
            d={`M ${-r * 0.09} ${-r * 0.16} L ${-r * 0.06} ${-r * 0.56} L ${r * 0.06} ${-r * 0.56} L ${r * 0.09} ${-r * 0.16} Z`}
            fill={ACERO.oscuro}
          />
        ))}
      </g>
      <circle r={r * 0.2} fill={ACERO.sombra} />
      <circle r={r * 0.09} fill={ACERO.claro} />
    </g>
  );
};

/** Grados que gira una rueda de radio `r` al avanzar `distancia` px. */
export const giroPorAvance = (distancia: number, r: number) =>
  (distancia / r) * (180 / Math.PI);
