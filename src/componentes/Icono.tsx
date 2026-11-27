import type React from "react";

// Íconos de línea sobre una grilla de 48 × 48. Para sumar uno, agregar sus
// trazos acá con el mismo estilo.
const FORMAS = {
  gota: (
    <path d="M24 5 C24 5 10 21 10 30 a14 14 0 0 0 28 0 C38 21 24 5 24 5 Z" />
  ),
  rayo: <path d="M27 4 L10 27 H22 L20 44 L38 20 H26 Z" />,
  brote: (
    <>
      <path d="M24 44 V22" />
      <path d="M24 31 C14 31 9 25 8 17 C17 17 24 22 24 31 Z" />
      <path d="M24 22 C24 13 30 7 40 6 C40 15 34 22 24 22 Z" />
    </>
  ),
  fabrica: (
    <>
      <path d="M6 42 V23 L17 30 V23 L28 30 V9 H37 V42" />
      <path d="M3 42 H45" />
    </>
  ),
  auto: (
    <>
      <path d="M9 33 H5 V27 a2 2 0 0 1 2 -2 L10 24 L14 15 H32 L38 24 L41 25 a2 2 0 0 1 2 2 V33 H39" />
      <path d="M19 33 H29" />
      <path d="M12 24 H36" />
      <circle cx={14} cy={34} r={5} />
      <circle cx={34} cy={34} r={5} />
    </>
  ),
  personas: (
    <>
      <circle cx={24} cy={15} r={8} />
      <path d="M8 43 C8 33 15 28 24 28 C33 28 40 33 40 43" />
    </>
  ),
  pin: (
    <>
      <path d="M24 44 C24 44 9 29 9 19 a15 15 0 0 1 30 0 C39 29 24 44 24 44 Z" />
      <circle cx={24} cy={19} r={5} />
    </>
  ),
  check: <path d="M9 25 L20 36 L40 13" />,
  reloj: (
    <>
      <circle cx={24} cy={24} r={18} />
      <path d="M24 13 V24 L32 29" />
    </>
  ),
  importar: (
    <>
      <path d="M8 29 V41 H40 V29" />
      <path d="M24 6 V30" />
      <path d="M15 21 L24 30 L33 21" />
    </>
  ),
  flecha: (
    <>
      <path d="M6 24 H42" />
      <path d="M29 11 L42 24 L29 37" />
    </>
  ),
} as const;

export type NombreIcono = keyof typeof FORMAS;

type IconoProps = {
  readonly nombre: NombreIcono;
  readonly tamano?: number;
  readonly color?: string;
  readonly grosor?: number;
  readonly style?: React.CSSProperties;
};

export const Icono: React.FC<IconoProps> = ({
  nombre,
  tamano = 56,
  color = "currentColor",
  grosor = 3.6,
  style,
}) => {
  return (
    <svg
      width={tamano}
      height={tamano}
      viewBox="0 0 48 48"
      fill="none"
      stroke={color}
      strokeWidth={grosor}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0, ...style }}
    >
      {FORMAS[nombre]}
    </svg>
  );
};
