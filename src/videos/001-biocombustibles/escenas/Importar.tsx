import type React from "react";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { EscenaIlustrada } from "../../../componentes/EscenaIlustrada";
import { Lienzo } from "../../../componentes/Lienzo";
import { Pastilla, Rotulo } from "../../../componentes/Rotulo";
import { VAIVEN, mezclar, tramo } from "../../../diseno/animacion";
import { COLOR } from "../../../diseno/tema";
import { Campo } from "../../../ilustraciones/campo/Cultivos";
import { Deposito } from "../../../ilustraciones/energia/Deposito";
import { PlantaIndustrial } from "../../../ilustraciones/energia/PlantaIndustrial";
import { TanqueIndustrial } from "../../../ilustraciones/energia/TanqueIndustrial";
import { Agua } from "../../../ilustraciones/lugares/Puerto";
import { LineaFlujo } from "../../../ilustraciones/simbolos/LineaFlujo";
import { Barco } from "../../../ilustraciones/vehiculos/Barco";
import { BIO, FOSIL } from "../colores";
import { T } from "../tiempos";

type ImportarProps = {
  readonly style?: React.CSSProperties;
};

const ORILLA = 900;
const TANQUE = { x: 540, y: 1480, ancho: 440, alto: 380 };
// Cuánto del tanque está lleno. Se mantiene fijo: lo que sube de un lado baja
// del otro. Los valores son ilustrativos, no la proporción real.
const TOTAL = 82;

// Narración: "Cada litro de biocombustible que producimos acá es un litro
// menos de combustible que tenemos que comprar afuera."
//
// Dos circuitos llenan el mismo tanque. Cuando crece el nacional, se achica el
// importado y el total no cambia.
const ImportarInner: React.FC<ImportarProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = T.marcas("importar", fps);

  const cambio = tramo(frame, m.producimos, 3.4 * fps, VAIVEN);
  const nacional = mezclar(16, 46, cambio);
  const importado = TOTAL - nacional;
  const armado = tramo(frame, 0.15 * fps, 0.6 * fps);
  const afuera = Math.sin(Math.PI * tramo(frame, m.comprar, 1 * fps, (t) => t));
  const cima = TANQUE.y - TANQUE.alto;

  return (
    <EscenaIlustrada style={style} entra="derecha" sale="arriba">
      <Lienzo>
        <Rotulo
          x={540}
          y={270}
          tamano={64}
          peso={800}
          aparece={
            tramo(frame, m.cada - 0.1 * fps, 0.4 * fps) *
            (1 - tramo(frame, m.menos - 0.3 * fps, 0.3 * fps))
          }
        >
          {["Cada litro que", "producimos acá"]}
        </Rotulo>
        <Rotulo
          x={540}
          y={270}
          tamano={64}
          peso={800}
          aparece={tramo(frame, m.menos, 0.4 * fps)}
        >
          {["Es un litro menos", "que comprar afuera"]}
        </Rotulo>

        {/* Circuito importado */}
        <g opacity={armado}>
          <Pastilla
            x={270}
            y={520}
            tamano={32}
            color={FOSIL}
            colorTexto={COLOR.tinta}
          >
            Importado
          </Pastilla>
          <ellipse
            cx={250}
            cy={ORILLA - 90}
            rx={258}
            ry={210}
            fill="none"
            stroke={COLOR.acento}
            strokeWidth={8}
            opacity={afuera * 0.9}
          />
          <Agua x={0} y={ORILLA} ancho={450} alto={76} />
          <Barco x={212} y={ORILLA + 4} escala={0.64 * (1 + 0.05 * afuera)} />
          <rect
            x={430}
            y={ORILLA - 14}
            width={120}
            height={96}
            fill="#3A4048"
          />
          <rect x={430} y={ORILLA - 14} width={120} height={8} fill="#5A6470" />
          <TanqueIndustrial
            x={492}
            y={ORILLA - 14}
            ancho={100}
            alto={160}
            color={FOSIL}
            nivel={mezclar(0.9, 0.5, cambio)}
          />
        </g>
        <LineaFlujo
          d={`M 492 ${ORILLA + 82} L 492 ${ORILLA + 96} C 492 ${ORILLA + 150} 430 ${ORILLA + 120} 430 ${cima - 26}`}
          color="#B9B4AC"
          grosor={mezclar(20, 9, cambio)}
          velocidad={mezclar(4, 1.5, cambio)}
          avance={tramo(frame, 0.5 * fps, 0.5 * fps)}
          flujo={mezclar(1, 0.5, cambio)}
        />

        {/* Circuito nacional */}
        <g opacity={armado}>
          <Pastilla x={810} y={520} tamano={32} color={BIO}>
            Nacional
          </Pastilla>
          <rect x={580} y={ORILLA} width={520} height={6} fill="#2F3238" />
          <PlantaIndustrial
            x={850}
            y={ORILLA}
            escala={0.56}
            color={BIO}
            actividad={mezclar(0.35, 1, cambio)}
            nivel={mezclar(0.3, 0.9, cambio)}
          />
          <Campo
            x={648}
            y={ORILLA + 2}
            cultivo="maiz"
            ancho={190}
            tamano={0.7}
          />
        </g>
        <LineaFlujo
          d={`M 930 ${ORILLA + 6} L 930 ${ORILLA + 70} C 930 ${ORILLA + 150} 650 ${ORILLA + 100} 650 ${cima - 26}`}
          color={BIO}
          grosor={mezclar(9, 20, cambio)}
          velocidad={mezclar(1.5, 4, cambio)}
          avance={tramo(frame, 0.6 * fps, 0.5 * fps)}
          flujo={mezclar(0.5, 1, cambio)}
        />

        {/* Tanque común */}
        <g opacity={tramo(frame, 0.3 * fps, 0.5 * fps)}>
          <rect
            x={410}
            y={cima - 30}
            width={40}
            height={30}
            rx={6}
            fill="#5E6772"
          />
          <rect
            x={630}
            y={cima - 30}
            width={40}
            height={30}
            rx={6}
            fill="#5E6772"
          />
          <Deposito
            x={TANQUE.x}
            y={TANQUE.y}
            ancho={TANQUE.ancho}
            alto={TANQUE.alto}
            capas={[
              { porcentaje: nacional, color: BIO },
              { porcentaje: importado, color: FOSIL },
            ]}
          />
          <Rotulo
            x={TANQUE.x}
            y={TANQUE.y - (nacional / 100) * TANQUE.alto * 0.5 + 12}
            tamano={34}
            peso={800}
            color={COLOR.fondo}
            recorrido={0}
          >
            Producido acá
          </Rotulo>
          <Rotulo
            x={TANQUE.x}
            y={
              TANQUE.y - ((nacional + importado * 0.5) / 100) * TANQUE.alto + 12
            }
            tamano={34}
            peso={800}
            recorrido={0}
          >
            Comprado afuera
          </Rotulo>
        </g>

        {/* Conclusión */}
        <g opacity={tramo(frame, m.producimos + 0.6 * fps, 0.4 * fps)}>
          <path d="M 150 1574 L 172 1538 L 194 1574 Z" fill={BIO} />
          <Rotulo x={214} y={1572} tamano={42} peso={800} ancla="start">
            Más producción nacional
          </Rotulo>
        </g>
        <g opacity={tramo(frame, m.menos + 0.5 * fps, 0.4 * fps)}>
          <path d="M 150 1602 L 172 1638 L 194 1602 Z" fill={FOSIL} />
          <Rotulo x={214} y={1636} tamano={42} peso={800} ancla="start">
            Menos importaciones
          </Rotulo>
        </g>
        <Rotulo
          x={1000}
          y={1400}
          tamano={24}
          peso={600}
          color={COLOR.tintaSuave}
          ancla="end"
          aparece={tramo(frame, 1 * fps, 0.4 * fps)}
        >
          {["Esquema", "conceptual"]}
        </Rotulo>
      </Lienzo>
    </EscenaIlustrada>
  );
};

export const Importar = Interactive.withSchema({
  Component: ImportarInner,
  componentName: "<Importar>",
  schema: {},
  wrapInSequence: true,
});
