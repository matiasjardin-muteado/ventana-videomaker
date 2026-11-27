import { useCurrentFrame, useVideoConfig } from "remotion";
import {
  Fondo,
  Titulo,
  Foto,
  Certificado,
  Etiqueta,
  Nota,
  Tira,
  Pieza,
} from "../Piezas";
import { C, escena } from "../estilo";
const k = escena("verificar").segundos / 12.6666667;
export const Verificar = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const emitir = f / fps > 9.6 * k;
  return (
    <Fondo color={C.crema} numero="05">
      <Titulo
        lineas={["RESULTADOS", "VERIFICADOS"]}
        fondo={C.azul}
        color={C.crema}
        size={100}
      />
      {!emitir && (
        <>
          <Foto
            nombre="trabajador-industria"
            x={-70}
            y={690}
            ancho={740}
            desde={0.5 * k}
            gris
            giro={-4}
          />
          <Pieza x={545} y={700} ancho={405} desde={0.7 * k} giro={5}>
            <Tira ancho={405} alto={470} size={43} fondo={C.amarillo}>
              <div style={{ lineHeight: 1.6 }}>
                ✓ MEDIR
                <br />✓ COMPROBAR
                <br />✓ VERIFICAR
              </div>
            </Tira>
          </Pieza>
        </>
      )}
      {emitir && <Certificado x={305} y={590} ancho={470} desde={9.5 * k} />}
      <Etiqueta
        texto="1. EL PROYECTO REDUCE"
        x={85}
        y={1200}
        ancho={850}
        desde={0.7 * k}
        size={42}
      />
      <Etiqueta
        texto="2. UN EXPERTO VERIFICA"
        x={85}
        y={1285}
        ancho={850}
        desde={4.9 * k}
        size={42}
        fondo={C.verde}
      />
      <Etiqueta
        texto="3. UN ESTÁNDAR EMITE"
        x={85}
        y={1370}
        ancho={850}
        desde={9.5 * k}
        size={42}
        fondo={C.bordo}
      />
      <Nota y={1465}>
        Foto ilustrativa. La certificación respalda el crédito.
      </Nota>
    </Fondo>
  );
};
