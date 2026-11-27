import { useCurrentFrame, useVideoConfig } from "remotion";
import { SelloMuteado } from "../../componentes/MarcaMuteado";
import { inicio } from "./estilo";
import { tramo } from "../../diseno/animacion";

/** Una sola marca, visible incluso durante los cambios de escena. */
export const PresenciaMuteado = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gancho = frame < inicio("huella");
  const cierre = frame >= inicio("cierre");
  const entradaCierre = tramo(frame, inicio("cierre"), 0.3 * fps);
  const alto = gancho ? 90 : cierre ? 42 + 108 * entradaCierre : 42;
  const x = gancho ? 315 : cierre ? 820 - 300 * entradaCierre : 820;
  const y = gancho ? 216 : cierre ? 200 + 290 * entradaCierre : 200;
  return (
    <SelloMuteado
      variante="imagotipo"
      tono="negro"
      soporte="papel"
      x={x}
      y={y}
      alto={alto}
    />
  );
};
