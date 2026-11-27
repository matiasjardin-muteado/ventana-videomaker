import type React from "react";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { Cifra } from "../../../componentes/collage/Cifra";
import { EscenaCollage } from "../../../componentes/collage/EscenaCollage";
import { FotoImpresa } from "../../../componentes/collage/FotoImpresa";
import { Papel } from "../../../componentes/collage/Papel";
import { Recorte } from "../../../componentes/collage/Recorte";
import { Texto } from "../../../componentes/collage/Texto";
import { Titular } from "../../../componentes/collage/Titular";
import { mezclar, rebote, SUAVE, tramo, VAIVEN } from "../../../diseno/animacion";
import { enDos, PAPEL, TINTA, temblor } from "../../../diseno/collage";
import {
  coordenadas,
  MapaArgentina,
  puntoDelMapa,
} from "../../../ilustraciones/lugares/MapaArgentina";
import { BIO } from "../colores";
import { RECORTES } from "../recortes";
import { T } from "../tiempos";

type EscenaProps = { readonly style?: React.CSSProperties };

const MAPA = { x: 70, y: 450, alto: 1060 } as const;
/** Campo Santo, Salta (24° 41′ S, 65° 06′ O): ahí está el Ingenio San Isidro. */
const CAMPO_SANTO = puntoDelMapa(coordenadas(-24.68, -65.1), MAPA.x, MAPA.y, MAPA.alto);

/** Grilla de 53 sellos de planta: se cuentan, no se ubican. */
const SELLOS = { x: 606, y: 786, columnas: 9, lado: 36, paso: 43 } as const;

/** Sello de planta industrial: chimenea, galpón y tanque, en tinta. */
const SelloPlanta: React.FC<{ readonly x: number; readonly y: number; readonly lado: number; readonly visible: number }> = ({
  x,
  y,
  lado,
  visible,
}) => {
  if (visible <= 0) {
    return null;
  }
  const k = lado / 36;
  return (
    <g transform={`translate(${x} ${y}) scale(${k * (0.7 + 0.3 * Math.min(visible, 1.1))})`} opacity={Math.min(1, visible * 2)}>
      <rect x={0} y={0} width={36} height={36} rx={4} fill={BIO} stroke={TINTA.negra} strokeWidth={2.5} />
      <path d="M 6 30 L 6 16 L 13 20 L 13 16 L 20 20 L 20 9 L 24 9 L 24 30 Z" fill={TINTA.negra} />
      <rect x={26} y={18} width={5} height={12} fill={TINTA.negra} />
    </g>
  );
};

// Narración: "Eso importa un montón, porque detrás de los biocombustibles hay
// 53 plantas en 10 provincias y más de 50.000 puestos de trabajo."
//
// Mapa de Argentina (Natural Earth) impreso en papel. No se marcan las 53
// plantas porque no tenemos su ubicación: se cuentan en una grilla aparte. El
// único punto del mapa es el Ingenio San Isidro, de ubicación verificada.
// Después entra una hoja con trabajadores y la cifra de empleo.
const PlantasInner: React.FC<EscenaProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("plantas", fps);
  const p = enDos(frame);

  const mapa = tramo(p, 6, 40, SUAVE);
  const pin = rebote(frame, fps, m.porque);
  const ejemplo = tramo(p, m.porque + 8, 10);

  // Los 53 sellos se estampan uno tras otro.
  const sello = (i: number) => rebote(frame, fps, m.cincuentaYTres - 4 + Math.floor(i * 0.55));

  // La hoja del empleo.
  const hoja = tramo(p, m.mas - 6, 14, SUAVE);
  const sacudonHoja = temblor(frame, "hoja-empleo", 1 - hoja, { desplazamiento: 4, giro: 0.8 });
  const trabajadores = [0, 1, 2].map((i) => tramo(p, m.cincuenta - 4 + i * 4, 10, SUAVE));

  return (
    <EscenaCollage style={style} fondo="papel" fondoEntra="abajo" entra="abajo" sale="fundido" fondoSale="abajo">
      <Titular
        x={70}
        y={246}
        tamano={78}
        renglones={["Eso importa", { texto: "un montón", resaltado: true }]}
        aparece={[tramo(p, m.eso, 10), tramo(p, m.eso + 26, 10)]}
        resaltado={tramo(frame, m.eso + 34, 12, VAIVEN)}
        colorResaltado={BIO}
        semilla="importa"
      />

      {/* Mapa */}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <MapaArgentina
          x={MAPA.x}
          y={MAPA.y}
          alto={MAPA.alto}
          revelado={mapa}
          provincias={0.55}
          colorTierra="#DCD5C6"
          colorBorde={TINTA.negra}
        />
        {pin > 0.01 ? (
          <g transform={`translate(${CAMPO_SANTO.x} ${CAMPO_SANTO.y}) scale(${Math.min(pin, 1.15)})`}>
            <circle r={22} fill="none" stroke={TINTA.negra} strokeWidth={4} />
            <circle r={9} fill={TINTA.negra} />
          </g>
        ) : null}
        {ejemplo > 0 ? (
          <line
            x1={CAMPO_SANTO.x + 24}
            y1={CAMPO_SANTO.y}
            x2={mezclar(CAMPO_SANTO.x + 24, 316, ejemplo)}
            y2={CAMPO_SANTO.y}
            stroke={TINTA.negra}
            strokeWidth={3}
          />
        ) : null}
      </svg>
      <Texto x={70} y={MAPA.y + MAPA.alto + 8} tamano={18} mono color={TINTA.gris} aparece={mapa}>
        Mapa: Natural Earth
      </Texto>
      <Papel
        ancho={282}
        alto={262}
        color={PAPEL.blanco}
        semilla="ejemplo"
        altura={0.25}
        style={{
          left: 316,
          top: CAMPO_SANTO.y - 40 + (1 - ejemplo) * 30,
          opacity: Math.min(1, ejemplo * 1.6),
          rotate: "2deg",
        }}
      >
        <Texto x={16} y={14} tamano={20} mono color={TINTA.suave}>
          Por ejemplo:
        </Texto>
        <FotoImpresa
          foto={RECORTES["ingenio-san-isidro"]}
          ancho={250}
          alto={116}
          margen={0}
          altura={null}
          trama={0.12}
          style={{ left: 16, top: 46 }}
        />
        <Texto x={16} y={174} tamano={21} peso={800} interlinea={1.1}>
          {["Ingenio San Isidro", "Campo Santo, Salta"]}
        </Texto>
      </Papel>

      {/* 53 plantas */}
      <Cifra x={596} y={470} tamano={230} fondo={BIO} aparece={rebote(frame, fps, m.cincuentaYTres)}>
        53
      </Cifra>
      <Texto x={612} y={706} tamano={58} peso={800} aparece={tramo(p, m.plantas, 8)}>
        plantas
      </Texto>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {new Array(53).fill(null).map((_, i) => (
          <SelloPlanta
            key={i}
            x={SELLOS.x + (i % SELLOS.columnas) * SELLOS.paso}
            y={SELLOS.y + Math.floor(i / SELLOS.columnas) * SELLOS.paso}
            lado={SELLOS.lado}
            visible={sello(i)}
          />
        ))}
      </svg>

      {/* 10 provincias */}
      <Cifra x={596} y={1058} tamano={200} fondo={BIO} aparece={rebote(frame, fps, m.diez)}>
        10
      </Cifra>
      <Texto x={612} y={1262} tamano={58} peso={800} aparece={tramo(p, m.provincias, 8)}>
        provincias
      </Texto>

      {/* Hoja del empleo */}
      <Papel
        ancho={1180}
        alto={1300}
        color={PAPEL.periodico}
        semilla="hoja-empleo"
        rasgado={{ arriba: true }}
        profundidad={14}
        altura={0.5 + (1 - hoja) * 0.4}
        style={{
          left: -50 + sacudonHoja.x,
          top: mezclar(1980, 690, hoja) + sacudonHoja.y,
          rotate: `${-1.2 + sacudonHoja.giro}deg`,
          opacity: hoja > 0 ? 1 : 0,
        }}
      >
        <Texto x={120} y={56} tamano={34} mono color={TINTA.suave} aparece={tramo(p, m.mas, 8)}>
          Más de
        </Texto>
        <Cifra x={106} y={98} tamano={200} fondo={BIO} aparece={rebote(frame, fps, m.cincuenta)}>
          50.000
        </Cifra>
        <Titular
          x={118}
          y={312}
          tamano={60}
          papel={PAPEL.blanco}
          renglones={["puestos de trabajo"]}
          aparece={[tramo(p, m.puestos, 10)]}
          semilla="puestos"
        />
        <Recorte foto={RECORTES["trabajador-rural"]} ancho={360} x={230} y={850} ancla="base" giro={-2} opacidad={trabajadores[0]} altura={0.3} style={{ translate: `-50% ${-100 + (1 - trabajadores[0]) * 12}%` }} />
        <Recorte foto={RECORTES["trabajador-campo"]} ancho={340} x={590} y={860} ancla="base" giro={1} opacidad={trabajadores[1]} altura={0.3} style={{ translate: `-50% ${-100 + (1 - trabajadores[1]) * 12}%` }} />
        <Recorte foto={RECORTES["trabajador-industria"]} ancho={420} x={930} y={850} ancla="base" giro={-1} opacidad={trabajadores[2]} altura={0.3} style={{ translate: `-50% ${-100 + (1 - trabajadores[2]) * 12}%` }} />
        <Texto x={760} y={66} tamano={20} mono color={TINTA.suave} aparece={trabajadores[2]}>
          Fotos ilustrativas
        </Texto>
      </Papel>
    </EscenaCollage>
  );
};

export const Plantas = Interactive.withSchema({
  Component: PlantasInner,
  componentName: "<Plantas>",
  schema: {},
  wrapInSequence: true,
});
