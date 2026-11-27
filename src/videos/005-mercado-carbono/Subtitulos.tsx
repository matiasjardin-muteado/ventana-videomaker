import { useCurrentFrame, useVideoConfig } from "remotion";
import { useMemo } from "react";
import originales from "./narracion.json";
import type { PalabraVoz } from "./voces";
import tiempos from "./tiempos.json";
import { fuenteTexto } from "../../diseno/fuentes";
import { C, inicio } from "./estilo";

type Palabra = PalabraVoz;
function agrupar(palabras: Palabra[]) {
  const grupos: { palabras: Palabra[]; desde: number; hasta: number }[] = [];
  let cursor = 0;
  // Cada frase se agrupa por separado: un subtítulo nunca cruza a la siguiente escena.
  for (const escena of tiempos.escenas) {
    for (const frase of escena.frases) {
      const desde = (escena.inicio + frase.inicio) * 1000;
      const hasta = (escena.inicio + frase.fin) * 1000;
      const cantidad = frase.texto.trim().split(/\s+/).length;
      const tramo = palabras.slice(cursor, cursor + cantidad);
      cursor += cantidad;
      let actual: Palabra[] = [];
      const guardar = () => {
        if (!actual.length) return;
        grupos.push({
          palabras: actual,
          desde: Math.max(desde, actual[0].startMs - 50),
          hasta: Math.min(hasta, actual[actual.length - 1].endMs + 130),
        });
        actual = [];
      };
      for (const p of tramo) {
        if (
          actual.length &&
          (actual.length >= 6 ||
            actual.map((x) => x.text).join("").length + p.text.length > 48)
        )
          guardar();
        actual.push(p);
        if (/[.!?]$/.test(p.text.trim())) guardar();
      }
      guardar();
    }
  }
  return grupos;
}
export const Subtitulos = ({
  palabras = originales,
}: {
  palabras?: Palabra[];
}) => {
  const grupos = useMemo(() => agrupar(palabras), [palabras]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame >= inicio("cierre")) return null;
  const ms = (frame / fps) * 1000;
  const grupo = grupos.find((g) => ms >= g.desde && ms < g.hasta)?.palabras;
  if (!grupo) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 86,
        top: 1555,
        width: 850,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          maxWidth: 850,
          padding: "12px 19px",
          background: C.tinta,
          color: C.crema,
          fontFamily: fuenteTexto,
          fontWeight: 700,
          fontSize: 41,
          lineHeight: 1.35,
          textAlign: "center",
          boxShadow: "5px 6px 0 #0003",
        }}
      >
        {grupo.map((p, i) => (
          <span
            key={`${p.startMs}-${i}`}
            style={{
              color:
                ms >= p.startMs && ms < p.endMs + 40 ? C.amarillo : C.crema,
            }}
          >
            {p.text.trim()}
            {i < grupo.length - 1 ? " " : ""}
          </span>
        ))}
      </div>
    </div>
  );
};
