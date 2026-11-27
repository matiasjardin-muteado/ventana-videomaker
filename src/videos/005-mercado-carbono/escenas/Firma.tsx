import { useCurrentFrame, useVideoConfig } from "remotion";
import { Papel } from "../../../componentes/collage/Papel";
import { fuenteTexto, fuenteMono } from "../../../diseno/fuentes";
import { enDos } from "../../../diseno/collage";
import { Fondo, Tira } from "../Piezas";
import { C } from "../estilo";
export const Firma = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Fondo color={C.amarillo}>
      <div
        style={{
          position: "absolute",
          left: 650,
          top: 240,
          width: 420,
          height: 1000,
          background: C.rosa,
          rotate: "17deg",
          boxShadow: "-15px 12px 0 #171818",
        }}
      />
      <Papel
        ancho={920}
        alto={710}
        color={C.crema}
        profundidad={18}
        semilla="firma-royon"
        style={{
          left: 75,
          top: 510,
          rotate: `${-3 + Math.sin(enDos(f) / fps) * 0.5}deg`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 50,
            top: 40,
            fontFamily: "Georgia, serif",
            fontSize: 173,
            lineHeight: 1.02,
            fontWeight: 700,
            letterSpacing: -8,
          }}
        >
          Flavia
          <br />
          Royon
        </div>
        <div
          style={{
            position: "absolute",
            left: 53,
            top: 430,
            fontFamily: fuenteTexto,
            fontSize: 44,
            fontWeight: 700,
            lineHeight: 1.3,
          }}
        >
          Senadora Nacional
          <br />
          por Salta
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(155deg,transparent 48%,#0001 49.8%,#fff6 50.2%,transparent 53%)",
          }}
        />
      </Papel>
      <Tira
        ancho={720}
        alto={85}
        size={43}
        fondo={C.bordo}
        color={C.crema}
        style={{ left: 175, top: 1280, rotate: "2deg" }}
      >
        MERCADO DE CARBONO
      </Tira>
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 290,
          fontFamily: fuenteMono,
          fontSize: 26,
          letterSpacing: 4,
        }}
      >
        UNA EXPLICACIÓN PASO A PASO
      </div>
    </Fondo>
  );
};
