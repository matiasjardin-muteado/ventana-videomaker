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
  | "liquido"
  | "papel"
  | "rasgado"
  | "sello"
  | "clic"
  | "chorro";

// Volumen de cada capa, de 0 a 1. La narración es mono y al sonar por los dos
// canales suma 3 dB: con 0,7 la mezcla queda cerca de -14 LUFS. La música va
// unos 17 dB por debajo de la voz y los efectos apenas acompañan lo que se ve.
const VOLUMEN = {
  narracion: 0.7,
  musica: 0.17,
  barrido: 0.16,
  pop: 0.22,
  tic: 0.16,
  campana: 0.18,
  subida: 0.14,
  golpe: 0.3,
  liquido: 0.16,
  papel: 0.2,
  rasgado: 0.3,
  sello: 0.42,
  clic: 0.3,
  chorro: 0.2,
} as const;

// Todo el sonido del video: narración, música y efectos. Cada efecto está
// atado a una marca de tiempos.ts, igual que la animación que acompaña: si
// cambia la grabación, se mueven juntos.
export const Sonido: React.FC = () => {
  const { fps } = useVideoConfig();

  const g = T.marcas("gancho", fps);
  const n = T.marcas("nafta", fps);
  const d = T.marcas("gasoil", fps);
  const c = T.marcas("cadena", fps);
  const p = T.marcas("plantas", fps);
  const k = T.marcas("congreso", fps);
  const r = T.marcas("propuesta", fps);
  const w = T.marcas("mundo", fps);
  const i = T.marcas("importar", fps);
  const t = T.marcas("tres", fps);
  const f = T.marcas("define", fps);
  const u = T.marcas("muteado", fps);

  type Escena = Parameters<typeof T.inicio>[0];
  // [efecto, escena, frame dentro de la escena, volumen relativo]
  const efectos: readonly (readonly [Efecto, Escena, number, number?])[] = [
    // 1 · Llega el auto, se conecta la manguera y la cámara entra al tanque.
    ["barrido", "gancho", 0],
    ["papel", "gancho", g.usas, 0.6],
    ["papel", "gancho", g.bio, 0.6],
    ["clic", "gancho", 44],
    ["papel", "gancho", g.todos, 0.5],
    ["barrido", "gancho", g.discusion - 8, 1.4],
    ["rasgado", "gancho", g.discusion + 4, 0.5],
    ["liquido", "gancho", g.discusion + 14],
    ["papel", "gancho", g.cuanto, 0.6],
    ["pop", "gancho", g.cuanto + 6, 0.8],
    ["papel", "gancho", g.cuanto + 9, 0.5],
    ["pop", "gancho", g.futuro, 0.7],
    // 2 · El tanque se vacía, se carga, se pintan 12 litros y se amplían.
    ["papel", "nafta", 0, 0.8],
    ["liquido", "nafta", 4, 0.8],
    ["clic", "nafta", n.cada + 4],
    ["chorro", "nafta", n.cargas],
    ["papel", "nafta", n.cien - 8],
    ["golpe", "nafta", n.doce],
    ["subida", "nafta", n.doce],
    ["barrido", "nafta", n.producido, 0.8],
    ["papel", "nafta", n.cana - 6],
    ["papel", "nafta", n.maiz - 6],
    // 3 · Llega el camión, se carga el gasoil, 7,5 litros y la soja.
    ["barrido", "gasoil", 0, 1.2],
    ["papel", "gasoil", 18, 0.7],
    ["clic", "gasoil", d.cargas - 2],
    ["chorro", "gasoil", d.cargas],
    ["papel", "gasoil", d.siete - 6],
    ["golpe", "gasoil", d.siete],
    ["subida", "gasoil", d.siete],
    ["barrido", "gasoil", d.elaborado - 12],
    ["papel", "gasoil", d.elaborado + 4],
    ["papel", "gasoil", d.soja - 8, 0.8],
    // 4 · Recorrido de la cadena.
    ["barrido", "cadena", 0, 1.2],
    ["papel", "cadena", c.combustible, 0.6],
    ["papel", "cadena", c.argentina, 0.5],
    ["papel", "cadena", c.yaNo, 0.6],
    ["golpe", "cadena", c.subsuelo, 0.8],
    ["barrido", "cadena", c.parte - 6, 1.3],
    ["subida", "cadena", c.parte + 6, 0.8],
    ["barrido", "cadena", c.campos + 2, 1.4],
    ["papel", "cadena", c.industrias - 8, 0.7],
    ["barrido", "cadena", c.llega - 2, 1.3],
    ["liquido", "cadena", c.tanque],
    ["pop", "cadena", c.todos],
    // 5 · Mapa, 53 plantas, 10 provincias y el empleo.
    ["papel", "plantas", 0, 0.9],
    ["papel", "plantas", p.eso, 0.6],
    ["barrido", "plantas", 6, 0.7],
    ["papel", "plantas", p.eso + 26, 0.5],
    ["pop", "plantas", p.porque],
    ["papel", "plantas", p.porque + 8, 0.6],
    ["golpe", "plantas", p.cincuentaYTres],
    ["tic", "plantas", p.cincuentaYTres + 2],
    ["tic", "plantas", p.cincuentaYTres + 8],
    ["tic", "plantas", p.cincuentaYTres + 14],
    ["tic", "plantas", p.cincuentaYTres + 20],
    ["tic", "plantas", p.cincuentaYTres + 26],
    ["golpe", "plantas", p.diez, 0.85],
    ["papel", "plantas", p.mas - 6, 1.2],
    ["golpe", "plantas", p.cincuenta],
    ["papel", "plantas", p.cincuenta, 0.6],
    ["campana", "plantas", p.trabajo, 0.8],
    // 6 · Congreso: el sello de la media sanción; Diputados, pendiente.
    ["barrido", "congreso", 0, 0.8],
    ["papel", "congreso", k.propone, 0.6],
    ["papel", "congreso", k.proyecto - 4],
    ["sello", "congreso", k.media - 2],
    ["papel", "congreso", k.ahora, 0.5],
    ["tic", "congreso", k.diputados],
    // 7 · Los dos porcentajes suben.
    ["papel", "propuesta", 0, 0.9],
    ["clic", "propuesta", r.doce - 2, 0.7],
    ["subida", "propuesta", r.quince],
    ["golpe", "propuesta", r.quince, 0.8],
    ["tic", "propuesta", r.quince + 24],
    ["tic", "propuesta", r.quince + 30],
    ["tic", "propuesta", r.quince + 36],
    ["barrido", "propuesta", r.biodiesel - 6, 0.7],
    ["clic", "propuesta", r.siete - 2, 0.7],
    ["subida", "propuesta", r.diez],
    ["golpe", "propuesta", r.diez, 0.8],
    // 8 · Comparación internacional: cada barra que se estira.
    ["barrido", "mundo", 0],
    ["papel", "mundo", w.esto + 8],
    ["tic", "mundo", w.argentina],
    ["tic", "mundo", w.argentina + 8],
    ["tic", "mundo", w.argentina + 14],
    ["tic", "mundo", w.india],
    ["pop", "mundo", w.india + 12, 0.7],
    ["papel", "mundo", w.bioetanol + 6],
    ["tic", "mundo", w.brasil],
    ["tic", "mundo", w.paraguay],
    ["pop", "mundo", w.treinta],
    // 9 · Un litro de acá tacha un litro de afuera.
    ["papel", "importar", 0, 0.9],
    ["papel", "importar", i.cada, 0.5],
    ["pop", "importar", i.aca - 6],
    ["clic", "importar", i.aca + 4],
    ["pop", "importar", i.menos - 8],
    ["clic", "importar", i.menos + 2],
    ["pop", "importar", i.comprar - 10],
    ["clic", "importar", i.comprar],
    ["papel", "importar", i.litroMenos, 0.5],
    // 10 · Tres recortes.
    ["papel", "tres", t.trata, 0.5],
    ["barrido", "tres", 10, 0.8],
    ["papel", "tres", 22],
    ["barrido", "tres", t.trabajo - 8, 0.8],
    ["papel", "tres", t.trabajo + 4],
    ["barrido", "tres", t.depender - 8, 0.8],
    ["papel", "tres", t.depender + 4],
    ["golpe", "tres", t.importados - 6, 0.6],
    // 11 · Se rasga el documento técnico.
    ["papel", "define", 4],
    ["papel", "define", f.parece + 24, 0.5],
    ["rasgado", "define", f.tambien - 4],
    ["papel", "define", f.donde - 22],
    ["papel", "define", f.que - 6],
    ["papel", "define", f.cuanta - 6],
    ["liquido", "define", f.aca],
    // 12 · Cierre.
    ["golpe", "muteado", 4, 0.7],
    ["papel", "muteado", u.sitio - 6, 0.8],
    ["campana", "muteado", u.sitio + 6, 0.9],
  ];

  return (
    <>
      <Audio
        name="Narración"
        src={staticFile("004-biocombustibles-v2/narracion.wav")}
        volume={VOLUMEN.narracion}
        premountFor={fps}
      />
      <Audio
        name="Música"
        src={staticFile("004-biocombustibles-v2/musica.wav")}
        volume={VOLUMEN.musica}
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
