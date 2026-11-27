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

// Volumen de cada capa, de 0 a 1. La narración es mono y al sonar por los dos
// canales suma 3 dB: con 0,7 la mezcla queda en -14 LUFS. La música queda unos
// 17 dB por debajo y los efectos apenas acompañan lo que se ve.
const VOLUMEN = {
  narracion: 0.7,
  musica: 0.19,
  barrido: 0.2,
  pop: 0.26,
  tic: 0.2,
  campana: 0.24,
  subida: 0.2,
  golpe: 0.36,
  liquido: 0.2,
} as const;

// Todo el sonido del video: narración, música y efectos.
// Cada efecto está atado a una marca de tiempos.ts, igual que la animación
// que acompaña: si cambia la grabación, se mueven juntos.
export const Sonido: React.FC = () => {
  const { fps } = useVideoConfig();
  const s = (segundos: number) => segundos * fps;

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
    // 1 · El auto llega, se conecta la manguera y la cámara entra al tanque.
    ["barrido", "gancho", s(0.05)],
    ["pop", "gancho", s(1.65)],
    ["barrido", "gancho", g.discusion - s(0.45), 1.3],
    ["liquido", "gancho", g.discusion + s(0.1)],
    ["subida", "gancho", g.cuanto, 0.7],
    // 2 · Se llenan las 100 unidades, se pintan 12 y aparecen los cultivos.
    ["liquido", "nafta", s(0.3)],
    ["liquido", "nafta", s(1.4)],
    ["subida", "nafta", n.doce],
    ["barrido", "nafta", n.producido - s(0.35)],
    ["pop", "nafta", n.cana - s(0.1)],
    ["pop", "nafta", n.cana + s(0.3)],
    ["pop", "nafta", n.cana + s(0.8)],
    // 3 · Llega el camión, se pintan 7,5 y se arma la cadena de la soja.
    ["barrido", "gasoil", s(0.1)],
    ["pop", "gasoil", s(1.65)],
    ["subida", "gasoil", d.siete],
    ["pop", "gasoil", d.elaborado - s(0.25)],
    ["pop", "gasoil", d.elaborado + s(0.3)],
    ["pop", "gasoil", d.elaborado + s(0.85)],
    ["pop", "gasoil", d.elaborado + s(1.4)],
    // 4 · La cámara recorre la cadena productiva.
    ["barrido", "cadena", s(0.05)],
    ["golpe", "cadena", c.yaNo, 0.8],
    ["barrido", "cadena", c.parte - s(0.2), 1.3],
    ["barrido", "cadena", c.transforma - s(0.35), 1.3],
    ["barrido", "cadena", c.llega - s(0.3), 1.3],
    ["pop", "cadena", c.auto - s(0.1)],
    // 5 · Contadores del mapa y sectores que dan trabajo.
    ["barrido", "plantas", s(0.05)],
    ["golpe", "plantas", p.plantas + s(0.25)],
    ["golpe", "plantas", p.provincias + s(0.45)],
    ["barrido", "plantas", p.mas - s(0.45)],
    ["pop", "plantas", p.mas - s(0.1)],
    ["pop", "plantas", p.mas + s(0.12)],
    ["pop", "plantas", p.mas + s(0.34)],
    ["pop", "plantas", p.mas + s(0.56)],
    ["campana", "plantas", p.trabajo],
    // 6 · Media sanción en el Senado; Diputados pendiente.
    ["barrido", "congreso", s(0.05)],
    ["campana", "congreso", k.sancion + s(0.35)],
    ["pop", "congreso", k.ahora + s(0.3)],
    // 7 · Suben los dos porcentajes.
    ["barrido", "propuesta", s(0.05)],
    ["subida", "propuesta", r.quince - s(0.05)],
    ["tic", "propuesta", r.quince + s(1.1)],
    ["tic", "propuesta", r.quince + s(1.25)],
    ["tic", "propuesta", r.quince + s(1.4)],
    ["tic", "propuesta", r.quince + s(1.55)],
    ["subida", "propuesta", r.diez - s(0.05)],
    // 8 · Aparece cada país.
    ["barrido", "mundo", s(0.05)],
    ["pop", "mundo", s(0.25), 0.7],
    ["pop", "mundo", w.argentina - s(0.5), 0.7],
    ["pop", "mundo", w.argentina + s(0.2)],
    ["pop", "mundo", w.india],
    ["tic", "mundo", w.veinte + s(0.85)],
    ["tic", "mundo", w.veinte + s(1.1)],
    ["tic", "mundo", w.veinte + s(1.35)],
    ["tic", "mundo", w.veinte + s(1.6)],
    ["pop", "mundo", w.brasil],
    ["pop", "mundo", w.paraguay],
    // 9 · Crece lo producido acá y baja lo comprado afuera.
    ["barrido", "importar", s(0.05)],
    ["liquido", "importar", i.producimos],
    ["liquido", "importar", i.producimos + s(1.3)],
    ["golpe", "importar", i.comprar, 0.7],
    // 10 · Las tres ideas y su viaje al mapa.
    ["barrido", "tres", s(0.05)],
    ["pop", "tres", t.trata + s(0.35)],
    ["pop", "tres", t.trabajo],
    ["pop", "tres", t.importados],
    ["barrido", "tres", s(T.duracion("tres", fps) / fps - 0.5), 1.2],
    // 11 · Lo que define.
    ["pop", "define", f.donde],
    ["pop", "define", f.que],
    ["pop", "define", f.cuanta],
    ["golpe", "define", f.aca - s(0.1)],
    // 12 · Cierre.
    ["golpe", "muteado", s(0.1), 0.8],
    ["campana", "muteado", u.sitio + s(0.2), 0.9],
  ];

  return (
    <>
      <Audio
        name="Narración"
        src={staticFile("001-biocombustibles/narracion.wav")}
        volume={VOLUMEN.narracion}
        premountFor={fps}
      />
      <Audio
        name="Música"
        src={staticFile("001-biocombustibles/musica.wav")}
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
