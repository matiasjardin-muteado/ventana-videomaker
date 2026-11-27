import { useCurrentFrame, useVideoConfig } from "remotion";
import { Papel } from "../../../componentes/collage/Papel";
import { fuenteTexto } from "../../../diseno/fuentes";
import { tramo, rebote } from "../../../diseno/animacion";
import { enDos } from "../../../diseno/collage";
import { Fondo, Tira, Foto, Postal, Tonelada, Flecha } from "../Piezas";
import { C, titular } from "../estilo";

// El fotograma cero contiene la pregunta y la firma: no hay placa previa.
export const Gancho = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = enDos(frame);
  const s = frame / fps;
  const promesa = 2.07;
  const tema = 3.55;
  const fase = s < promesa ? 0 : s < tema ? 1 : 2;
  const salePregunta = tramo(f, promesa * fps, 0.22 * fps);
  const desaparece = tramo(f, 1.32 * fps, 0.25 * fps);
  const golpeMinuto = rebote(f, fps, promesa * fps);
  const entraTema = tramo(f, tema * fps, 0.24 * fps);
  const recorrido = tramo(f, (tema + 0.3) * fps, 1.8 * fps, (t) => t);
  return (
    <Fondo color={fase === 0 ? C.rosa : fase === 1 ? C.amarillo : C.azul}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Papel
          key={i}
          ancho={180 + i * 24}
          alto={85}
          color={i % 2 ? C.amarillo : C.crema}
          semilla={`gancho-fragmento-${i}`}
          style={{
            left: i % 2 ? 935 : -130,
            top: 470 + i * 210 + Math.sin(f / 19 + i) * 65,
            rotate: `${i * 31 + f * (i % 2 ? -1 : 1)}deg`,
          }}
        />
      ))}
      {s < promesa + 0.24 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            translate: `0 ${-1750 * salePregunta}px`,
            rotate: `${-12 * salePregunta}deg`,
          }}
        >
          <Tira
            ancho={920}
            alto={190}
            size={139}
            fondo={C.amarillo}
            style={{
              left: 70,
              top: 365,
              rotate: `${-3 + 2 * tramo(f, 0, 0.2 * fps)}deg`,
              scale: String(1.05 - 0.05 * tramo(f, 0, 0.25 * fps)),
            }}
          >
            ¿QUIÉN COMPRA
          </Tira>
          <Tira
            ancho={900}
            alto={180}
            size={138}
            fondo={C.crema}
            style={{
              left: 100,
              top: 560,
              rotate: "2deg",
              translate: `${1100 * (1 - tramo(f, 0.08 * fps, 0.25 * fps))}px 0`,
            }}
          >
            UNA TONELADA
          </Tira>
          <Tira
            ancho={920}
            alto={200}
            size={169}
            fondo={C.tinta}
            color={C.amarillo}
            style={{
              left: 75,
              top: 760,
              rotate: "-3deg",
              translate: `${-1150 * (1 - tramo(f, 0.55 * fps, 0.22 * fps))}px 0`,
            }}
          >
            INVISIBLE?
          </Tira>
          <div
            style={{
              position: "absolute",
              left: 345,
              top: 1040,
              width: 380,
              height: 320,
              border: `8px dashed ${C.crema}`,
              rotate: "7deg",
              opacity: desaparece,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 1 - desaparece,
              scale: String(1 + desaparece * 0.35),
              transformOrigin: "535px 1200px",
            }}
          >
            <Tonelada
              x={335}
              y={1010}
              ancho={400}
              desde={0.14}
              giro={-9 + Math.sin(f / 9) * 4}
            />
          </div>
          <Flecha
            x={760}
            y={1140}
            ancho={160}
            giro={170}
            desde={1.15}
            color={C.crema}
          />
          <div
            style={{
              position: "absolute",
              left: 100,
              top: 1415,
              fontFamily: fuenteTexto,
              fontWeight: 700,
              fontSize: 28,
              color: C.tinta,
            }}
          >
            Una tonelada de CO₂ equivalente.
          </div>
        </div>
      )}
      {fase === 1 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            scale: String(0.72 + 0.28 * golpeMinuto),
            rotate: `${-9 + 9 * golpeMinuto}deg`,
          }}
        >
          <Tira
            ancho={760}
            alto={150}
            size={102}
            fondo={C.tinta}
            color={C.crema}
            style={{ left: 155, top: 410, rotate: "-4deg" }}
          >
            TE EXPLICO EN
          </Tira>
          <svg
            width={680}
            height={680}
            viewBox="0 0 680 680"
            style={{
              position: "absolute",
              left: 195,
              top: 620,
              rotate: `${(s - promesa) * 50}deg`,
            }}
          >
            <circle
              cx={340}
              cy={340}
              r={290}
              fill={C.crema}
              stroke={C.azul}
              strokeWidth={25}
            />
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                d="M340 65V105"
                stroke={C.tinta}
                strokeWidth={12}
                transform={`rotate(${i * 30} 340 340)`}
              />
            ))}
            <path
              d="M340 340L340 130M340 340L510 380"
              stroke={C.rosa}
              strokeWidth={25}
              fill="none"
              strokeLinecap="round"
            />
          </svg>
          <div
            style={{
              position: "absolute",
              left: 425,
              top: 670,
              fontFamily: titular,
              fontSize: 480,
              lineHeight: 1,
              color: C.azul,
              textShadow: `12px 12px 0 ${C.amarillo}`,
            }}
          >
            1
          </div>
          <Tira
            ancho={780}
            alto={190}
            size={158}
            fondo={C.rosa}
            style={{ left: 155, top: 1230, rotate: "3deg" }}
          >
            MINUTO
          </Tira>
        </div>
      )}
      {fase === 2 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            translate: `${1100 * (1 - entraTema)}px 0`,
            rotate: `${6 * (1 - entraTema)}deg`,
          }}
        >
          <Tira
            ancho={780}
            alto={130}
            size={94}
            fondo={C.rosa}
            style={{ left: 145, top: 380, rotate: "-2deg" }}
          >
            EL PROYECTO DE
          </Tira>
          <Tira
            ancho={910}
            alto={180}
            size={151}
            fondo={C.amarillo}
            style={{ left: 80, top: 530, rotate: "2deg" }}
          >
            MERCADOS
          </Tira>
          <Tira
            ancho={910}
            alto={180}
            size={143}
            fondo={C.crema}
            style={{ left: 90, top: 710, rotate: "-2deg" }}
          >
            DE CARBONO
          </Tira>
          <Foto
            nombre="planta-biodiesel"
            x={-10}
            y={1080}
            ancho={540}
            desde={tema}
            gris
            giro={-5}
          />
          <Postal
            archivo="005-mercado-carbono/fotos/bosque.jpg"
            x={650}
            y={1050}
            ancho={360}
            alto={360}
            desde={tema + 0.12}
            giro={6}
          />
          <Tonelada
            x={280 + 230 * recorrido}
            y={970 - 90 * Math.sin(recorrido * Math.PI)}
            ancho={260}
            desde={tema + 0.2}
            giro={-10 + 20 * recorrido}
          />
          <Flecha
            x={400}
            y={1320}
            ancho={260}
            desde={tema + 0.45}
            color={C.amarillo}
          />
          <div
            style={{
              position: "absolute",
              left: 84,
              top: 1450,
              fontSize: 24,
              color: C.crema,
            }}
          >
            Fotos ilustrativas · Unidad de medida simbólica
          </div>
        </div>
      )}
      <Papel
        ancho={580}
        alto={145}
        color={C.crema}
        semilla="firma-hook"
        style={{ left: 80, top: 145, rotate: "-1deg" }}
      >
        <div
          style={{
            position: "absolute",
            left: 25,
            top: 19,
            fontFamily: "Georgia, serif",
            fontSize: 49,
            fontWeight: 700,
          }}
        >
          Flavia Royon
        </div>
        <div
          style={{
            position: "absolute",
            left: 27,
            top: 84,
            fontFamily: fuenteTexto,
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          Senadora Nacional por Salta
        </div>
      </Papel>
    </Fondo>
  );
};
