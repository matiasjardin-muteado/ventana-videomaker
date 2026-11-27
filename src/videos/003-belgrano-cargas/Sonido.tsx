import { Audio } from "@remotion/media";
import { staticFile, useVideoConfig } from "remotion";
import { T } from "./tiempos";

type Efecto =
  | "barrido"
  | "pop"
  | "tic"
  | "campana"
  | "subida"
  | "golpe"
  | "liquido";

// Voz grabada y editada (`npm run voz -- audio/003-belgrano-cargas`).
const NARRACION = "003-belgrano-cargas/narracion.wav";
// Subir este número cada vez que se reemplaza la voz: el navegador guarda el
// archivo y, con el mismo nombre, puede seguir sonando la versión anterior
// (y las animaciones quedan desfasadas).
const VERSION_VOZ = 3;

// Volumen de cada capa, de 0 a 1. La narración es mono y al sonar por los dos
// canales suma 3 dB: con 0,7 la mezcla del 001 quedó en -14 LUFS. Los
// efectos apenas acompañan lo que se ve.
const VOLUMEN = {
  narracion: 0.7,
  barrido: 0.2,
  pop: 0.26,
  tic: 0.2,
  campana: 0.24,
  subida: 0.2,
  golpe: 0.36,
  liquido: 0.2,
} as const;

// Todo el sonido del video: narración y efectos. Sin música (pedido del
// usuario el 2026-10-14).
// Cada efecto está atado a una marca de tiempos.ts, igual que la animación
// que acompaña: si cambia la grabación, se mueven juntos.
export const Sonido: React.FC = () => {
  const { fps } = useVideoConfig();
  const s = (segundos: number) => segundos * fps;

  const g = T.marcas("gancho", fps);
  const p = T.marcas("preguntas", fps);
  const c = T.marcas("concesion", fps);
  const e = T.marcas("gestion", fps);
  const r = T.marcas("ramales", fps);
  const q = T.marcas("c15", fps);
  const k = T.marcas("c14", fps);
  const a = T.marcas("cargas", fps);
  const x = T.marcas("riesgo", fps);
  const o = T.marcas("productor", fps);
  const l = T.marcas("lejos", fps);
  const n = T.marcas("conexion", fps);
  const u = T.marcas("muteado", fps);

  type Escena = Parameters<typeof T.inicio>[0];
  // [efecto, escena, frame dentro de la escena, volumen relativo]
  const efectos: readonly (readonly [Efecto, Escena, number, number?])[] = [
    // 1 · Pasa el tren; globos de conversación; título.
    ["barrido", "gancho", s(0.2), 1.3],
    ["pop", "gancho", g.hablo - s(0.2), 0.7],
    ["pop", "gancho", g.hablo - s(0.07), 0.7],
    ["pop", "gancho", g.hablo + s(0.07), 0.7],
    ["pop", "gancho", g.hablo + s(0.2), 0.7],
    ["pop", "gancho", g.salta],
    ["golpe", "gancho", g.belgrano - s(0.3)],
    // 2 · Preguntas y acercamiento a Salta.
    ["barrido", "preguntas", s(0.05)],
    ["pop", "preguntas", p.pasando - s(0.15)],
    ["pop", "preguntas", p.decidio - s(0.15)],
    ["pop", "preguntas", p.afectar - s(0.15)],
    ["subida", "preguntas", p.provincia - s(0.3)],
    ["tic", "preguntas", p.minuto],
    ["tic", "preguntas", p.minuto + s(0.5)],
    ["tic", "preguntas", p.minuto + s(1)],
    // 3 · Contrato, sello y los 50 años.
    ["barrido", "concesion", s(0.05)],
    ["golpe", "concesion", c.concesion, 0.8],
    ["subida", "concesion", c.cincuenta - s(0.2)],
    ["golpe", "concesion", c.otra - s(0.15)],
    // 4 · Preguntas y renovación de la vía.
    ["barrido", "gestion", s(0.05)],
    ["pop", "gestion", e.gestionar - s(0.15)],
    ["pop", "gestion", e.invertir - s(0.15)],
    ["subida", "gestion", e.mejorar - s(0.2)],
    // 5 · Se dibujan los ramales y aparece el contrato.
    ["barrido", "ramales", s(0.05)],
    ["subida", "ramales", r.ramales - s(0.2), 0.7],
    ["pop", "ramales", r.c14],
    ["pop", "ramales", r.c15],
    ["barrido", "ramales", r.garantizada - s(0.5)],
    ["golpe", "ramales", r.obligacion, 0.7],
    // 6 · C15: campos y frontera con Bolivia.
    ["barrido", "c15", q.c15 - s(0.2)],
    ["pop", "c15", q.zonas],
    ["pop", "c15", q.zonas + s(0.1)],
    ["pop", "c15", q.zonas + s(0.2)],
    ["pop", "c15", q.zonas + s(0.3)],
    ["barrido", "c15", q.mercados, 0.8],
    ["campana", "c15", q.frontera],
    // 7 · C14: Socompa y el Pacífico.
    ["subida", "c14", s(0.05), 0.7],
    ["campana", "c14", k.chile],
    ["pop", "c14", k.socompa - s(0.1)],
    ["barrido", "c14", k.pacifico - s(1.2), 1.3],
    // 8 · Cada carga con su vagón.
    ["barrido", "cargas", s(0.05)],
    ["pop", "cargas", a.granos - s(0.15)],
    ["pop", "cargas", a.industriales - s(0.15)],
    ["pop", "cargas", a.minerales - s(0.15)],
    // 9 · La vía se abandona y sube el costo.
    ["golpe", "riesgo", x.no, 0.7],
    ["barrido", "riesgo", x.dependiendo - s(0.6)],
    ["subida", "riesgo", x.dependiendo + s(0.3)],
    ["golpe", "riesgo", x.cara, 0.6],
    // 10 · Crece el maíz, se llenan los silos, sale el camión.
    ["barrido", "productor", s(0.05)],
    ["subida", "productor", o.maiz - s(0.5), 0.7],
    ["liquido", "productor", o.mucho],
    ["tic", "productor", o.mucho + s(0.2)],
    ["tic", "productor", o.bien + s(0.2)],
    ["pop", "productor", o.comprador - s(0.3)],
    // 11 · El recorrido y el esquema del precio.
    ["barrido", "lejos", s(0.05)],
    ["pop", "lejos", l.puertos - s(0.1)],
    ["subida", "lejos", l.costos + s(0.2)],
    ["golpe", "lejos", l.rentabilidad - s(0.1), 0.6],
    // 12 · Del tren al mapa; tres salidas y tres ideas.
    ["barrido", "conexion", s(0.05)],
    ["barrido", "conexion", n.trenes + s(0.3), 1.3],
    ["pop", "conexion", n.noa],
    ["subida", "conexion", n.mercados - s(0.3), 0.7],
    ["pop", "conexion", n.competitiva - s(0.15)],
    ["pop", "conexion", n.infraestructura - s(0.15)],
    ["campana", "conexion", n.crecer - s(0.1)],
    // 13 · Cierre.
    ["golpe", "muteado", s(0.1), 0.8],
    ["campana", "muteado", u.sitio + s(0.2), 0.9],
  ];

  return (
    <>
      <Audio
        name="Narración"
        src={`${staticFile(NARRACION)}?v=${VERSION_VOZ}`}
        volume={VOLUMEN.narracion}
        premountFor={fps}
      />
      {efectos.map(([efecto, escena, frame, relativo = 1], indice) => (
        <Audio
          key={indice}
          name={`Efecto: ${efecto}`}
          src={staticFile(`sonidos/${efecto}.wav`)}
          from={T.inicio(escena, fps) + Math.max(0, Math.round(frame))}
          volume={VOLUMEN[efecto] * relativo}
          premountFor={fps}
        />
      ))}
    </>
  );
};
