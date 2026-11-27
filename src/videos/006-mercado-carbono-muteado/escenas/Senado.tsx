import { Fondo, Titulo, Foto, Etiqueta, Postal, Pieza, Tira } from "../Piezas";
import { C } from "../estilo";
import { fuenteTexto } from "../../../diseno/fuentes";

export const Senado = () => (
  <Fondo color={C.amarillo} numero="10">
    <Titulo lineas={["HOY SE DEBATE", "EN EL SENADO"]} size={103} />
    <Etiqueta
      texto="PROYECTO DE LEY"
      x={100}
      y={555}
      ancho={600}
      size={46}
      fondo={C.bordo}
      desde={0.15}
    />
    <Foto nombre="congreso" x={-45} y={690} ancho={1150} desde={0.2} gris />
    <Pieza x={75} y={1050} ancho={910} desde={0.48} giro={-1.5} entrada="abajo">
      <Tira ancho={910} alto={375} size={50} fondo={C.crema}>
        <span />
      </Tira>
      <div
        style={{
          position: "absolute",
          left: 350,
          top: 43,
          fontFamily: fuenteTexto,
        }}
      >
        <div style={{ fontSize: 57, fontWeight: 800, letterSpacing: -2 }}>
          Flavia Royon
        </div>
        <div style={{ fontSize: 31, fontWeight: 600, marginTop: 10 }}>
          Senadora por Salta
        </div>
        <div
          style={{
            marginTop: 31,
            padding: "14px 18px",
            background: C.azul,
            color: C.crema,
            fontSize: 28,
            lineHeight: 1.2,
            fontWeight: 800,
            display: "inline-block",
            rotate: "1deg",
          }}
        >
          AUTORA DEL PROYECTO
        </div>
      </div>
    </Pieza>
    <Postal
      archivo="006-mercado-carbono-muteado/fotos/flavia-royon-instagram.jpg"
      x={100}
      y={1078}
      ancho={300}
      alto={300}
      desde={0.48}
      giro={-4}
    />
    <div
      style={{
        position: "absolute",
        left: 100,
        top: 1460,
        fontSize: 23,
        fontWeight: 600,
      }}
    >
      Senado de la Nación Argentina
    </div>
  </Fondo>
);
