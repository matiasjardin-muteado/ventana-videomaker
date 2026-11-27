import { limitar } from "../../diseno/animacion";
import { MATERIAL, type PropsIlustracion, ubicar } from "../estilo";

export type TipoCultivo = "cana" | "maiz" | "soja";

type PropsPlanta = PropsIlustracion & {
  /** Cuánto creció la planta, de 0 (semilla) a 1 (adulta). */
  readonly crecimiento?: number;
};

// Hoja alargada que nace en (0, 0) y cae hacia un costado.
const hojaLarga = (largo: number, alto: number, ancho: number) =>
  `M 0 0 C ${largo * 0.3} ${-alto} ${largo * 0.75} ${-alto * 1.05} ${largo} ${-alto * 0.2} C ${largo * 0.72} ${-alto * 0.72} ${largo * 0.32} ${-alto * 0.62} 0 ${ancho} Z`;

// Mata de caña de azúcar: tallos segmentados con penacho de hojas largas.
// Unos 190 × 330.
export const CanaDeAzucar: React.FC<PropsPlanta> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  crecimiento = 1,
}) => {
  const tallos = [
    { px: -44, inclinacion: -9, segmentos: 6, retraso: 0.12 },
    { px: -14, inclinacion: -3, segmentos: 8, retraso: 0 },
    { px: 16, inclinacion: 4, segmentos: 7, retraso: 0.06 },
    { px: 46, inclinacion: 10, segmentos: 6, retraso: 0.16 },
  ];

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      {tallos.map((tallo, i) => {
        const g = limitar((crecimiento - tallo.retraso) / (1 - tallo.retraso));
        const visibles = tallo.segmentos * limitar(g * 1.25);
        const copa = limitar((g - 0.55) / 0.45);
        const altura = Math.min(tallo.segmentos, visibles) * 31;

        return (
          <g
            key={i}
            transform={`translate(${tallo.px} 0) rotate(${tallo.inclinacion})`}
          >
            {new Array(tallo.segmentos).fill(null).map((_, s) => {
              const parte = limitar(visibles - s);
              if (parte <= 0) {
                return null;
              }
              return (
                <g key={s}>
                  <rect
                    x={-7.5}
                    y={-(s * 31) - 31 * parte}
                    width={15}
                    height={31 * parte}
                    rx={5}
                    fill={s % 2 === 0 ? "#A8C64A" : "#93B63D"}
                  />
                  <rect
                    x={-8.5}
                    y={-(s * 31) - 3}
                    width={17}
                    height={5}
                    rx={2.5}
                    fill="#6E8E2B"
                  />
                  <rect
                    x={-5}
                    y={-(s * 31) - 31 * parte + 3}
                    width={3.5}
                    height={Math.max(0, 31 * parte - 9)}
                    rx={1.5}
                    fill="#FFFFFF"
                    opacity={0.22}
                  />
                </g>
              );
            })}
            {copa > 0 ? (
              <g transform={`translate(0 ${-altura}) scale(${copa})`}>
                <path d={hojaLarga(-92, 96, 9)} fill={MATERIAL.hojaOscura} />
                <path d={hojaLarga(96, 104, 9)} fill={MATERIAL.hoja} />
                <path d={hojaLarga(-58, 138, 8)} fill={MATERIAL.hoja} />
                <path d={hojaLarga(54, 146, 8)} fill={MATERIAL.hojaClara} />
                <path d={hojaLarga(-12, 160, 8)} fill={MATERIAL.hojaClara} />
              </g>
            ) : null}
          </g>
        );
      })}
    </g>
  );
};

// Planta de maíz: tallo, hojas anchas, dos espigas amarillas con chala y
// panoja arriba. Unos 220 × 300.
export const Maiz: React.FC<PropsPlanta> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  crecimiento = 1,
}) => {
  const altura = 250 * limitar(crecimiento * 1.2);
  const hojas = [
    { alto: 46, lado: 1, largo: 104, color: MATERIAL.hojaOscura },
    { alto: 82, lado: -1, largo: 112, color: MATERIAL.hoja },
    { alto: 120, lado: 1, largo: 108, color: MATERIAL.hoja },
    { alto: 156, lado: -1, largo: 98, color: MATERIAL.hojaClara },
    { alto: 190, lado: 1, largo: 86, color: MATERIAL.hojaClara },
    { alto: 218, lado: -1, largo: 70, color: MATERIAL.hoja },
  ];
  const espiga = limitar((crecimiento - 0.6) / 0.4);

  const mazorca = (lado: number, alto: number, tamano: number) => (
    <g
      transform={`translate(${lado * 7} ${-alto}) rotate(${lado * 24}) scale(${tamano * espiga})`}
    >
      <path
        d="M -13 4 C -17 -22 -12 -52 0 -66 C 12 -52 17 -22 13 4 Z"
        fill="#F2B632"
      />
      {[-48, -36, -24, -12].map((py) => (
        <path
          key={py}
          d={`M -12 ${py} Q 0 ${py + 6} 12 ${py}`}
          stroke="#C98A12"
          strokeWidth={2.5}
          fill="none"
        />
      ))}
      <path
        d="M -5 -60 L -5 0 M 5 -60 L 5 0"
        stroke="#C98A12"
        strokeWidth={2}
        opacity={0.8}
      />
      <path
        d="M -15 6 C -24 -18 -20 -40 -9 -54 C -12 -32 -10 -12 -2 6 Z"
        fill={MATERIAL.hojaClara}
      />
      <path
        d="M 15 6 C 24 -18 20 -40 9 -54 C 12 -32 10 -12 2 6 Z"
        fill={MATERIAL.hoja}
      />
      <path
        d="M -3 -66 Q -8 -80 -14 -84 M 0 -66 Q 0 -82 2 -88 M 3 -66 Q 9 -78 15 -80"
        stroke="#B88A4A"
        strokeWidth={2}
        fill="none"
      />
    </g>
  );

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <path
        d={`M 0 0 Q 5 ${-altura / 2} 0 ${-altura}`}
        stroke="#5FA646"
        strokeWidth={10}
        strokeLinecap="round"
        fill="none"
      />
      {hojas.map((hoja, i) => {
        if (hoja.alto > altura) {
          return null;
        }
        const g = limitar((altura - hoja.alto) / 50);
        return (
          <g
            key={i}
            transform={`translate(0 ${-hoja.alto}) scale(${hoja.lado * g} ${g})`}
          >
            <path d={hojaLarga(hoja.largo, 48, 13)} fill={hoja.color} />
            <path
              d={`M 4 2 C ${hoja.largo * 0.3} ${-44} ${hoja.largo * 0.74} ${-46} ${hoja.largo * 0.96} ${-12}`}
              stroke="#FFFFFF"
              strokeOpacity={0.25}
              strokeWidth={2}
              fill="none"
            />
          </g>
        );
      })}
      {espiga > 0 ? (
        <>
          {mazorca(1, 104, 1)}
          {mazorca(-1, 140, 0.82)}
          <g transform={`translate(0 ${-altura}) scale(${espiga})`}>
            <path
              d="M 0 0 L 0 -46 M 0 -6 L -22 -38 M 0 -6 L 22 -38 M 0 -14 L -12 -48 M 0 -14 L 12 -48"
              stroke="#D8C38A"
              strokeWidth={3.5}
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </>
      ) : null}
    </g>
  );
};

// Planta de soja: mata baja con hojas de tres folíolos y vainas colgando.
// Unos 190 × 170.
export const Soja: React.FC<PropsPlanta> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  crecimiento = 1,
}) => {
  const altura = 150 * limitar(crecimiento * 1.25);
  const nudos = [
    { alto: 34, lado: 1, largo: 62, color: MATERIAL.hojaOscura },
    { alto: 62, lado: -1, largo: 66, color: MATERIAL.hoja },
    { alto: 92, lado: 1, largo: 56, color: MATERIAL.hoja },
    { alto: 118, lado: -1, largo: 48, color: MATERIAL.hojaClara },
  ];
  const vainas = limitar((crecimiento - 0.65) / 0.35);

  const trifolio = (color: string) => (
    <>
      <ellipse cx={0} cy={-19} rx={13} ry={20} fill={color} />
      <ellipse
        cx={-17}
        cy={-2}
        rx={11}
        ry={17}
        transform="rotate(-52 -17 -2)"
        fill={color}
      />
      <ellipse
        cx={17}
        cy={-2}
        rx={11}
        ry={17}
        transform="rotate(52 17 -2)"
        fill={color}
      />
      <path
        d="M 0 -4 L 0 -34"
        stroke="#FFFFFF"
        strokeOpacity={0.22}
        strokeWidth={2}
      />
    </>
  );

  const vaina = (px: number, py: number, giro: number) => (
    <g transform={`translate(${px} ${py}) rotate(${giro}) scale(${vainas})`}>
      <path
        d="M 0 0 C 8 4 10 22 4 34 C -2 38 -8 34 -8 26 C -4 18 -6 6 0 0 Z"
        fill="#C9C46A"
      />
      <circle cx={0} cy={9} r={4} fill="#E3DE8E" />
      <circle cx={0} cy={19} r={4} fill="#E3DE8E" />
      <circle cx={-1} cy={28} r={3.5} fill="#E3DE8E" />
    </g>
  );

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <path
        d={`M 0 0 Q -4 ${-altura / 2} 0 ${-altura}`}
        stroke="#4E9A44"
        strokeWidth={7}
        strokeLinecap="round"
        fill="none"
      />
      {nudos.map((nudo, i) => {
        if (nudo.alto > altura) {
          return null;
        }
        const g = limitar((altura - nudo.alto) / 40);
        return (
          <g key={i} transform={`translate(0 ${-nudo.alto})`}>
            <path
              d={`M 0 0 Q ${nudo.lado * nudo.largo * 0.5} ${-22 * g} ${nudo.lado * nudo.largo * g} ${-30 * g}`}
              stroke="#4E9A44"
              strokeWidth={4}
              strokeLinecap="round"
              fill="none"
            />
            <g
              transform={`translate(${nudo.lado * nudo.largo * g} ${-30 * g}) rotate(${nudo.lado * 28}) scale(${g})`}
            >
              {trifolio(nudo.color)}
            </g>
          </g>
        );
      })}
      {altura >= 140 ? (
        <g
          transform={`translate(0 ${-altura}) scale(${limitar((altura - 140) / 10)})`}
        >
          {trifolio(MATERIAL.hojaClara)}
        </g>
      ) : null}
      {vainas > 0 ? (
        <>
          {vaina(6, -52, -18)}
          {vaina(-8, -78, 24)}
          {vaina(8, -84, -30)}
          {vaina(-6, -106, 16)}
        </>
      ) : null}
    </g>
  );
};

const PLANTAS = { cana: CanaDeAzucar, maiz: Maiz, soja: Soja } as const;
const PASO = { cana: 150, maiz: 150, soja: 120 } as const;

type CampoProps = PropsIlustracion & {
  readonly cultivo: TipoCultivo;
  readonly ancho?: number;
  /** Cuánto crecieron las plantas, de 0 a 1. Brotan escalonadas de izquierda a derecha. */
  readonly crecimiento?: number;
  /** Tamaño de las plantas. */
  readonly tamano?: number;
};

// Parcela sembrada: franja de tierra con surcos y dos hileras de plantas.
export const Campo: React.FC<CampoProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  cultivo,
  ancho = 600,
  crecimiento = 1,
  tamano = 1,
}) => {
  const Planta = PLANTAS[cultivo];
  const paso = PASO[cultivo] * tamano;
  const cantidad = Math.max(1, Math.floor((ancho - paso * 0.5) / paso));
  const inicio = -((cantidad - 1) * paso) / 2;
  const escalonado = (i: number, total: number) =>
    limitar(crecimiento * (1 + 0.5) - (i / Math.max(1, total)) * 0.5);

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <path
        d={`M ${-ancho / 2} 26 L ${-ancho / 2 + 18} -16 Q ${-ancho / 2 + 26} -26 ${-ancho / 2 + 44} -26 L ${ancho / 2 - 44} -26 Q ${ancho / 2 - 26} -26 ${ancho / 2 - 18} -16 L ${ancho / 2} 26 Z`}
        fill={MATERIAL.tierra}
      />
      <path
        d={`M ${-ancho / 2 + 10} 4 L ${ancho / 2 - 10} 4 M ${-ancho / 2 + 4} 16 L ${ancho / 2 - 4} 16`}
        stroke={MATERIAL.tierraOscura}
        strokeWidth={5}
        strokeDasharray="34 16"
        strokeLinecap="round"
      />
      <path
        d={`M ${-ancho / 2 + 40} -24 L ${ancho / 2 - 40} -24`}
        stroke="#7A6146"
        strokeWidth={4}
        strokeLinecap="round"
      />
      {new Array(Math.max(1, cantidad - 1)).fill(null).map((_, i) => (
        <Planta
          key={`fondo-${i}`}
          x={inicio + paso * (i + 0.5)}
          y={-18}
          escala={tamano * 0.74}
          crecimiento={escalonado(i, cantidad)}
          opacidad={0.6}
          espejo={i % 2 === 0}
        />
      ))}
      {new Array(cantidad).fill(null).map((_, i) => (
        <Planta
          key={`frente-${i}`}
          x={inicio + paso * i}
          y={-4}
          escala={tamano}
          crecimiento={escalonado(i, cantidad)}
          espejo={i % 2 === 1}
        />
      ))}
    </g>
  );
};
