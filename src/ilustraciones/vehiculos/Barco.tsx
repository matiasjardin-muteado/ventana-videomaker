import { ACERO, MATERIAL, type PropsIlustracion, ubicar } from "../estilo";

type BarcoProps = PropsIlustracion & {
  /** Color de la franja de la chimenea. */
  readonly color?: string;
};

// Buque petrolero de costado, con la proa a la derecha. El punto de apoyo es
// la línea de flotación. Unos 660 × 250.
export const Barco: React.FC<BarcoProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  color = "#D9482F",
}) => {
  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      {/* Castillo de popa */}
      <rect x={-296} y={-124} width={132} height={48} fill="#E9E6E0" />
      <rect x={-286} y={-162} width={108} height={40} fill="#DAD6CE" />
      <rect x={-282} y={-196} width={90} height={36} rx={4} fill="#E9E6E0" />
      <rect
        x={-276}
        y={-188}
        width={78}
        height={12}
        rx={2}
        fill={MATERIAL.vidrioOscuro}
      />
      {[-270, -252, -216].map((px) => (
        <rect
          key={px}
          x={px}
          y={-186}
          width={10}
          height={8}
          fill={MATERIAL.luz}
          opacity={0.9}
        />
      ))}
      {[-280, -256, -232, -208].map((px) => (
        <rect
          key={px}
          x={px}
          y={-150}
          width={12}
          height={10}
          rx={2}
          fill={MATERIAL.vidrioOscuro}
        />
      ))}
      {[-286, -262, -238, -214, -190].map((px) => (
        <rect
          key={px}
          x={px}
          y={-110}
          width={12}
          height={10}
          rx={2}
          fill={MATERIAL.vidrioOscuro}
        />
      ))}
      {/* Chimenea y mástil */}
      <path
        d="M -252 -196 L -246 -244 L -214 -244 L -208 -196 Z"
        fill={ACERO.sombra}
      />
      <rect x={-248} y={-232} width={36} height={12} fill={color} />
      <path
        d="M -268 -196 L -268 -262 M -280 -250 L -256 -250"
        stroke={ACERO.claro}
        strokeWidth={3}
      />
      <rect x={-196} y={-140} width={34} height={12} rx={6} fill="#F2A21A" />
      {/* Cubierta: cañerías, bocas de tanque y pluma */}
      <rect x={-150} y={-90} width={400} height={7} rx={3} fill={ACERO.medio} />
      <rect
        x={-150}
        y={-100}
        width={400}
        height={5}
        rx={2}
        fill={ACERO.oscuro}
      />
      {[-130, -70, -10, 50, 110, 170, 230].map((px) => (
        <rect
          key={px}
          x={px}
          y={-102}
          width={5}
          height={26}
          fill={ACERO.oscuro}
        />
      ))}
      {[-100, 20, 140].map((px) => (
        <path
          key={px}
          d={`M ${px - 20} -76 A 20 14 0 0 1 ${px + 20} -76 Z`}
          fill={ACERO.claro}
        />
      ))}
      <path
        d="M 60 -76 L 60 -150 M 60 -146 L 128 -112"
        stroke={ACERO.claro}
        strokeWidth={5}
        strokeLinecap="round"
      />
      <path d="M 60 -150 L 128 -112" stroke={ACERO.medio} strokeWidth={2} />
      {/* Castillo de proa */}
      <path d="M 252 -76 L 252 -96 L 322 -100 L 330 -84 Z" fill="#46505E" />
      <path d="M 300 -98 L 300 -128" stroke={ACERO.claro} strokeWidth={3} />
      {/* Casco */}
      <path
        d="M -320 -78 L 292 -78 L 332 -86 L 320 -30 Q 312 0 286 0 L -300 0 Q -320 0 -320 -22 Z"
        fill="#3B4552"
      />
      <path
        d="M -320 -78 L 292 -78 L 332 -86 L 330 -72 L -320 -66 Z"
        fill="#E9E6E0"
        opacity={0.9}
      />
      <path
        d="M -320 -20 L 318 -20 Q 312 0 286 0 L -300 0 Q -320 0 -320 -20 Z"
        fill="#A13B32"
      />
      <path
        d="M -320 -66 L 328 -72 L 320 -30 L -320 -30 Z"
        fill="#000000"
        opacity={0.12}
      />
      <path
        d="M 296 -58 L 310 -58 M 303 -64 L 303 -44 M 296 -44 Q 303 -38 310 -44"
        stroke="#E9E6E0"
        strokeWidth={2.5}
        fill="none"
        opacity={0.7}
      />
    </g>
  );
};
