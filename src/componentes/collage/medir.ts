import { measureText } from "@remotion/layout-utils";
import { useEffect, useState } from "react";
import { useDelayRender } from "remotion";
import { fuentesListas, fuenteTitulos } from "../../diseno/fuentes";

/**
 * `true` cuando las tipografías terminaron de cargar. Mientras tanto frena el
 * render: medir un texto antes daría el ancho de otra letra.
 */
export const useFuentesListas = () => {
  const { delayRender, continueRender } = useDelayRender();
  const [espera] = useState(() => delayRender("Esperando las tipografías"));
  const [listas, setListas] = useState(false);
  useEffect(() => {
    fuentesListas.then(() => {
      setListas(true);
      continueRender(espera);
    });
  }, [continueRender, espera]);
  return listas;
};

/** Ancho de un texto en píxeles. Solo llamar con las fuentes ya cargadas. */
export const anchoTexto = (
  texto: string,
  tamano: number,
  { peso = 800, fuente = fuenteTitulos, espaciado = 0 } = {},
) =>
  measureText({
    text: texto,
    fontFamily: fuente,
    fontSize: tamano,
    fontWeight: String(peso),
    letterSpacing: `${espaciado}px`,
  }).width;
