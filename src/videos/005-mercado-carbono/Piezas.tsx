import type React from "react";
import {
  AbsoluteFill,
  Img,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Papel } from "../../componentes/collage/Papel";
import { Recorte } from "../../componentes/collage/Recorte";
import {
  RECORTES,
  type NombreRecorte,
} from "../004-biocombustibles-v2/recortes";
import { fuenteTexto, fuenteMono } from "../../diseno/fuentes";
import { tramo, rebote } from "../../diseno/animacion";
import { contornoRasgado, enDos } from "../../diseno/collage";
import { C, titular } from "./estilo";

export const Fondo: React.FC<{
  color: string;
  numero?: string;
  children: React.ReactNode;
}> = ({ color, numero, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        overflow: "hidden",
        fontFamily: fuenteTexto,
        color: C.tinta,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          right: -350,
          top: -270,
          borderRadius: "50%",
          border: `130px solid ${color === C.azul ? C.rosa : C.azul}`,
          opacity: 0.95,
          rotate: `${enDos(frame) * 0.03}deg`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(#171818 1.6px, transparent 1.8px)",
          backgroundSize: "17px 17px",
          opacity: 0.08,
        }}
      />
      <Img
        src={staticFile("texturas/papel.webp")}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          mixBlendMode: "multiply",
          opacity: 0.32,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 2300,
          background: C.crema,
          left: -620,
          top: -200,
          rotate: "-8deg",
          boxShadow: "12px 0 0 rgba(0,0,0,.1)",
        }}
      />
      {numero && (
        <div
          style={{
            position: "absolute",
            left: 84,
            top: 135,
            right: 140,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: fuenteMono,
            fontSize: 23,
            letterSpacing: 2,
            color: color === C.azul ? C.crema : C.tinta,
          }}
        >
          <span>MERCADO DE CARBONO</span>
          <span>{numero} / 10</span>
        </div>
      )}
      {children}
      {numero && (
        <div
          style={{
            position: "absolute",
            left: 82,
            top: 1740,
            color: color === C.azul ? C.crema : C.tinta,
            fontSize: 23,
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          Flavia Royon{" "}
          <span style={{ fontWeight: 500, fontSize: 19 }}>
            · Senadora Nacional por Salta
          </span>
        </div>
      )}
      <div
        style={{
          position: "absolute",
          left: -100,
          top: 0,
          width: 1300,
          height: 1920,
          background: C.crema,
          clipPath:
            "polygon(0 0,100% 0,100% 96%,87% 98%,74% 96%,58% 100%,44% 96%,27% 98%,12% 97%,0 100%)",
          translate: `0 ${-2100 * tramo(frame, 0, 0.32 * fps)}px`,
          pointerEvents: "none",
          display: frame > 0.35 * fps || !numero ? "none" : "block",
        }}
      />
    </AbsoluteFill>
  );
};

export const Pieza: React.FC<{
  x: number;
  y: number;
  ancho?: number;
  alto?: number;
  desde?: number;
  giro?: number;
  entrada?: "izquierda" | "derecha" | "abajo" | "sello" | "quieto";
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({
  x,
  y,
  ancho = 900,
  alto,
  desde = 0,
  giro = 0,
  entrada = "abajo",
  children,
  style,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = tramo(enDos(f), desde * fps, 0.42 * fps);
  const b = rebote(enDos(f), fps, desde * fps);
  const dx = entrada === "izquierda" ? -1150 : entrada === "derecha" ? 1150 : 0;
  const dy = entrada === "abajo" ? 350 : 0;
  const rot =
    giro +
    (entrada === "quieto" ? 0 : (1 - t) * (entrada === "izquierda" ? -12 : 8));
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: ancho,
        height: alto,
        opacity: entrada === "quieto" ? 1 : t,
        translate: `${dx * (1 - t)}px ${dy * (1 - t)}px`,
        rotate: `${rot}deg`,
        scale: entrada === "sello" ? String(0.55 + b * 0.45) : "1",
        transformOrigin: "50% 50%",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Tira: React.FC<{
  children: React.ReactNode;
  ancho?: number;
  alto?: number;
  fondo?: string;
  color?: string;
  size?: number;
  giro?: number;
  style?: React.CSSProperties;
}> = ({
  children,
  ancho = 870,
  alto = 115,
  fondo = C.crema,
  color = C.tinta,
  size = 82,
  giro = 0,
  style,
}) => (
  <Papel
    ancho={ancho}
    alto={alto}
    color={fondo}
    profundidad={6}
    semilla={`tira-${ancho}-${alto}`}
    style={{ rotate: `${giro}deg`, ...style }}
  >
    <div
      style={{
        position: "absolute",
        inset: "7px 24px",
        display: "flex",
        alignItems: "center",
        fontFamily: titular,
        fontSize: size,
        lineHeight: 1.05,
        color,
      }}
    >
      {children}
    </div>
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(162deg,transparent 45%,#0001 49.7%,#fff4 50.1%,transparent 54%)",
        pointerEvents: "none",
      }}
    />
  </Papel>
);

export const Titulo: React.FC<{
  lineas: string[];
  y?: number;
  size?: number;
  color?: string;
  fondo?: string;
  ancho?: number;
  desde?: number;
}> = ({
  lineas,
  y = 260,
  size = 98,
  color = C.tinta,
  fondo = C.crema,
  ancho = 880,
  desde = 0.15,
}) => (
  <>
    {lineas.map((l, i) => (
      <Pieza
        key={l}
        x={82 + (i % 2) * 12}
        y={y + i * (size + 27)}
        ancho={ancho}
        desde={desde + i * 0.09}
        giro={i % 2 ? 1.2 : -1.3}
        entrada={i % 2 ? "derecha" : "izquierda"}
      >
        <Tira
          ancho={ancho}
          alto={size + 31}
          size={size}
          color={color}
          fondo={fondo}
        >
          {l}
        </Tira>
      </Pieza>
    ))}
  </>
);

export const Etiqueta: React.FC<{
  texto: string;
  x: number;
  y: number;
  ancho?: number;
  desde?: number;
  fondo?: string;
  color?: string;
  size?: number;
  giro?: number;
}> = ({
  texto,
  x,
  y,
  ancho = 470,
  desde = 0,
  fondo = C.tinta,
  color = C.crema,
  size = 38,
  giro = -2,
}) => (
  <Pieza x={x} y={y} ancho={ancho} desde={desde} giro={giro} entrada="sello">
    <Tira
      ancho={ancho}
      alto={size + 40}
      size={size}
      fondo={fondo}
      color={color}
    >
      {texto}
    </Tira>
  </Pieza>
);

export const Foto: React.FC<{
  nombre: NombreRecorte;
  x: number;
  y: number;
  ancho: number;
  desde?: number;
  giro?: number;
  gris?: boolean;
}> = ({ nombre, x, y, ancho, desde = 0, giro = 0, gris = false }) => (
  <Pieza
    x={x}
    y={y}
    ancho={ancho}
    desde={desde}
    giro={giro}
    entrada="izquierda"
  >
    <Recorte
      foto={RECORTES[nombre]}
      ancho={ancho}
      x={0}
      y={0}
      ancla="arriba"
      filtro={gris ? "grayscale(1) contrast(1.12)" : undefined}
      style={{ translate: "0 0" }}
    />
  </Pieza>
);

export const Postal: React.FC<{
  archivo: string;
  x: number;
  y: number;
  ancho: number;
  alto: number;
  desde?: number;
  giro?: number;
  gris?: boolean;
}> = ({ archivo, x, y, ancho, alto, desde = 0, giro = -3, gris = false }) => (
  <Pieza
    x={x}
    y={y}
    ancho={ancho}
    alto={alto}
    desde={desde}
    giro={giro}
    entrada="derecha"
  >
    <Papel
      ancho={ancho}
      alto={alto}
      color={C.crema}
      profundidad={16}
      semilla={archivo}
    >
      <Img
        src={staticFile(archivo)}
        style={{
          position: "absolute",
          inset: 17,
          width: ancho - 34,
          height: alto - 34,
          objectFit: "cover",
          filter: gris
            ? "grayscale(1) contrast(1.12)"
            : "saturate(.85) contrast(1.08)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(150deg,transparent 45%,#0002 49.8%,#fff5 50.1%,transparent 55%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(#171818 1px, transparent 1.2px)",
          backgroundSize: "5px 5px",
          opacity: 0.08,
        }}
      />
    </Papel>
  </Pieza>
);

export const Nota: React.FC<{
  children: React.ReactNode;
  y?: number;
  color?: string;
  size?: number;
}> = ({ children, y = 1400, color = C.tinta, size = 24 }) => (
  <div
    style={{
      position: "absolute",
      left: 84,
      top: y,
      width: 870,
      fontFamily: fuenteMono,
      fontSize: size,
      lineHeight: 1.35,
      color,
    }}
  >
    {children}
  </div>
);

export const Flecha: React.FC<{
  x: number;
  y: number;
  ancho?: number;
  desde?: number;
  giro?: number;
  color?: string;
}> = ({ x, y, ancho = 300, desde = 0, giro = 0, color = C.tinta }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = tramo(f, desde * fps, 0.6 * fps);
  return (
    <svg
      width={ancho}
      height={90}
      viewBox="0 0 300 90"
      style={{
        position: "absolute",
        left: x,
        top: y,
        rotate: `${giro}deg`,
        overflow: "visible",
        opacity: t,
      }}
    >
      <path
        d="M8 45 Q120 30 268 45 M230 14 L275 45 232 77"
        fill="none"
        stroke={color}
        strokeWidth={10}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - t}
      />
    </svg>
  );
};

export const Tonelada: React.FC<{
  x: number;
  y: number;
  ancho?: number;
  desde?: number;
  giro?: number;
}> = ({ x, y, ancho = 400, desde = 0, giro = 0 }) => (
  <Pieza x={x} y={y} ancho={ancho} desde={desde} giro={giro} entrada="sello">
    <div
      style={{
        width: ancho,
        height: ancho * 0.85,
        background: C.crema,
        clipPath: contornoRasgado(ancho, ancho * 0.85, "tonelada"),
        boxShadow: "10px 12px 0 #171818",
        border: "5px solid #171818",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: C.tinta,
      }}
    >
      <div
        style={{ fontFamily: titular, fontSize: ancho * 0.36, lineHeight: 1 }}
      >
        1 t
      </div>
      <div
        style={{
          fontFamily: fuenteTexto,
          fontSize: ancho * 0.13,
          fontWeight: 800,
        }}
      >
        CO₂e
      </div>
      <div style={{ fontSize: ancho * 0.055, marginTop: 14, letterSpacing: 2 }}>
        UNIDAD DE MEDIDA
      </div>
    </div>
  </Pieza>
);

export const Certificado: React.FC<{
  x: number;
  y: number;
  ancho?: number;
  desde?: number;
  giro?: number;
  usado?: boolean;
}> = ({ x, y, ancho = 480, desde = 0, giro = -4, usado = false }) => (
  <Pieza x={x} y={y} ancho={ancho} desde={desde} giro={giro} entrada="sello">
    <Papel
      ancho={ancho}
      alto={ancho * 1.28}
      color={C.crema}
      semilla="certificado"
      profundidad={7}
    >
      <div
        style={{
          position: "absolute",
          inset: 22,
          border: `3px solid ${C.verde}`,
          padding: ancho * 0.065,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: fuenteMono,
            fontSize: ancho * 0.043,
            letterSpacing: 2,
          }}
        >
          RESULTADO VERIFICADO
        </div>
        <div
          style={{
            fontFamily: titular,
            fontSize: ancho * 0.14,
            marginTop: ancho * 0.05,
          }}
        >
          CRÉDITO
        </div>
        <div
          style={{
            fontFamily: titular,
            fontSize: ancho * 0.29,
            lineHeight: 1.05,
            marginTop: ancho * 0.03,
          }}
        >
          1 t
        </div>
        <div style={{ fontSize: ancho * 0.12, fontWeight: 800 }}>CO₂e</div>
        <div
          style={{ height: 3, background: C.verde, marginTop: ancho * 0.08 }}
        />
        <div
          style={{
            fontSize: ancho * 0.048,
            marginTop: ancho * 0.035,
            textAlign: "left",
            maxWidth: "65%",
          }}
        >
          CRÉDITO
          <br />
          DE CARBONO
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 18,
            right: 18,
            width: ancho * 0.18,
            height: ancho * 0.18,
            border: `5px solid ${C.verde}`,
            borderRadius: "50%",
            color: C.verde,
            fontSize: ancho * 0.13,
            fontWeight: 800,
            lineHeight: 1.1,
          }}
        >
          ✓
        </div>
      </div>
      {usado && (
        <div
          style={{
            position: "absolute",
            left: -25,
            top: ancho * 0.48,
            width: ancho + 50,
            border: `10px solid ${C.bordo}`,
            rotate: "-15deg",
            fontFamily: titular,
            fontSize: ancho * 0.2,
            textAlign: "center",
            color: C.bordo,
            background: "#f7f0ddde",
          }}
        >
          USADO
        </div>
      )}
    </Papel>
  </Pieza>
);

export const Huella: React.FC<{
  x: number;
  y: number;
  alto?: number;
  escala?: number;
  color?: string;
  desde?: number;
}> = ({ x, y, alto = 590, escala = 1, color = C.tinta, desde = 0 }) => (
  <Pieza
    x={x}
    y={y}
    ancho={alto * 0.6}
    desde={desde}
    entrada="sello"
    style={{ scale: String(escala), transformOrigin: "50% 100%" }}
  >
    <svg
      width={alto * 0.6}
      height={alto}
      viewBox="0 0 300 520"
      style={{ filter: "drop-shadow(7px 8px 0 #0003)" }}
    >
      <g fill={color} stroke={C.crema} strokeWidth={6}>
        <path d="M82 186C33 218 27 292 58 348C93 411 38 450 88 486C134 520 211 493 222 445C235 390 210 356 222 303C238 236 219 195 177 183C137 172 108 170 82 186Z" />
        <ellipse
          cx="68"
          cy="108"
          rx="39"
          ry="65"
          transform="rotate(-16 68 108)"
        />
        <ellipse
          cx="143"
          cy="88"
          rx="28"
          ry="48"
          transform="rotate(-7 143 88)"
        />
        <ellipse
          cx="203"
          cy="111"
          rx="24"
          ry="38"
          transform="rotate(14 203 111)"
        />
        <ellipse
          cx="247"
          cy="151"
          rx="20"
          ry="31"
          transform="rotate(25 247 151)"
        />
        <ellipse
          cx="274"
          cy="196"
          rx="16"
          ry="24"
          transform="rotate(32 274 196)"
        />
      </g>
      <text
        x="140"
        y="325"
        textAnchor="middle"
        fill={C.crema}
        fontFamily={titular}
        fontSize="55"
      >
        CO₂e
      </text>
    </svg>
  </Pieza>
);

export const Arbol: React.FC<{
  x: number;
  y: number;
  alto?: number;
  desde?: number;
}> = ({ x, y, alto = 650, desde = 0 }) => (
  <Pieza x={x} y={y} ancho={alto * 0.68} desde={desde} entrada="abajo">
    <svg
      width={alto * 0.68}
      height={alto}
      viewBox="0 0 400 600"
      style={{ filter: "drop-shadow(10px 9px 0 #0003)" }}
    >
      <path
        d="M179 588L184 345 130 270 146 257 199 313 255 234 272 245 218 337 228 588Z"
        fill="#8B5C3D"
        stroke={C.crema}
        strokeWidth={10}
      />
      <path
        d="M78 354C19 324 35 270 61 250C13 196 54 147 98 145C87 91 127 69 160 77C179 13 232 12 255 71C304 45 345 82 329 125C390 136 398 188 363 220C400 275 371 322 325 322C301 368 246 385 214 354C174 388 120 396 78 354Z"
        fill={C.verde}
        stroke={C.crema}
        strokeWidth={12}
      />
      {Array.from({ length: 38 }, (_, i) => {
        const a = i * 2.399;
        const r = 30 + Math.sqrt(i / 38) * 130;
        return (
          <ellipse
            key={i}
            cx={205 + Math.cos(a) * r}
            cy={224 + Math.sin(a) * r * 0.9}
            rx={12 + (i % 4) * 4}
            ry={7 + (i % 3) * 3}
            transform={`rotate(${i * 29} ${205 + Math.cos(a) * r} ${224 + Math.sin(a) * r * 0.9})`}
            fill={i % 3 === 0 ? "#73BD66" : i % 3 === 1 ? "#185438" : "#2E9657"}
          />
        );
      })}
      <path
        d="M198 350L198 182M199 280L129 218M200 249L271 184"
        stroke="#ABC991"
        strokeWidth={8}
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  </Pieza>
);

export const Molino: React.FC<{
  x: number;
  y: number;
  alto?: number;
  desde?: number;
}> = ({ x, y, alto = 500, desde = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rot = (enDos(f) / fps) * 48;
  return (
    <Pieza x={x} y={y} ancho={alto * 0.8} desde={desde}>
      <svg
        width={alto * 0.8}
        height={alto}
        viewBox="0 0 400 500"
        style={{ filter: "drop-shadow(7px 7px 0 #0003)" }}
      >
        <path
          d="M191 165L176 475H227L212 165Z"
          fill={C.crema}
          stroke={C.tinta}
          strokeWidth={4}
        />
        <g transform={`rotate(${rot} 201 172)`}>
          {[0, 120, 240].map((r) => (
            <path
              key={r}
              transform={`rotate(${r} 201 172)`}
              d="M192 170L185 37Q191 5 204 14L216 159Z"
              fill={C.crema}
              stroke={C.tinta}
              strokeWidth={4}
            />
          ))}
        </g>
        <circle
          cx={201}
          cy={172}
          r={18}
          fill={C.rosa}
          stroke={C.tinta}
          strokeWidth={4}
        />
        <path
          d="M55 350H320L354 425H24Z"
          fill={C.azul}
          stroke={C.crema}
          strokeWidth={8}
        />
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M${75 + i * 47} 354L${47 + i * 60} 420`}
            stroke={C.crema}
            strokeWidth={3}
          />
        ))}
        <path
          d="M42 387H335M80 426V470M300 426V470"
          stroke={C.crema}
          strokeWidth={6}
        />
      </svg>
    </Pieza>
  );
};

export const Gas: React.FC<{
  texto: string;
  x: number;
  y: number;
  desde?: number;
  ancho?: number;
}> = ({ texto, x, y, desde = 0, ancho = 190 }) => (
  <Etiqueta
    texto={texto}
    x={x}
    y={y}
    ancho={ancho}
    desde={desde}
    fondo={C.crema}
    color={C.tinta}
    size={44}
    giro={-5}
  />
);

export const Suelo: React.FC<{
  x: number;
  y: number;
  ancho?: number;
  desde?: number;
}> = ({ x, y, ancho = 770, desde = 0 }) => (
  <Pieza x={x} y={y} ancho={ancho} desde={desde}>
    <svg
      width={ancho}
      height={ancho * 0.53}
      viewBox="0 0 800 430"
      style={{ filter: "drop-shadow(10px 10px 0 #0003)" }}
    >
      <path
        d="M10 85L80 78 130 90 220 77 320 86 420 75 520 84 620 74 710 84 790 70V410H10Z"
        fill="#98724D"
        stroke={C.crema}
        strokeWidth={12}
      />
      <path
        d="M20 180Q250 130 480 190T780 175M20 300Q250 220 480 285T780 290"
        stroke="#624631"
        strokeWidth={12}
        fill="none"
      />
      {Array.from({ length: 45 }, (_, i) => (
        <circle
          key={i}
          cx={28 + ((i * 97) % 738)}
          cy={117 + ((i * 43) % 270)}
          r={3 + (i % 4) * 2}
          fill={i % 2 ? "#412D25" : "#C49A72"}
        />
      ))}
      {Array.from({ length: 16 }, (_, i) => (
        <path
          key={i}
          d={`M${40 + i * 47} 80q-12 -48 -22 -50m22 50q10 -62 23 -67m-23 67v-70`}
          stroke={C.verde}
          strokeWidth={7}
          fill="none"
        />
      ))}
      <path
        d="M412 88v122l-55 52m55-69 65 58m-65-43v94"
        stroke="#EED9AF"
        strokeWidth={7}
        fill="none"
      />
    </svg>
  </Pieza>
);

export const TanqueMetano: React.FC<{
  x: number;
  y: number;
  ancho?: number;
  desde?: number;
}> = ({ x, y, ancho = 720, desde = 0 }) => (
  <Pieza x={x} y={y} ancho={ancho} desde={desde}>
    <svg
      width={ancho}
      height={ancho * 0.6}
      viewBox="0 0 800 480"
      style={{ filter: "drop-shadow(10px 10px 0 #0003)" }}
    >
      <path
        d="M65 218Q75 40 283 40Q480 40 495 218Z"
        fill={C.verde}
        stroke={C.crema}
        strokeWidth={10}
      />
      <path
        d="M65 216H495V439H65Z"
        fill="#D9E0C6"
        stroke={C.crema}
        strokeWidth={10}
      />
      {[110, 175, 240, 305, 370, 435].map((x) => (
        <path key={x} d={`M${x} 222V431`} stroke="#527665" strokeWidth={7} />
      ))}
      <path
        d="M485 145H580V330H671"
        fill="none"
        stroke={C.tinta}
        strokeWidth={30}
      />
      <path
        d="M485 145H580V330H671"
        fill="none"
        stroke={C.crema}
        strokeWidth={17}
      />
      <rect
        x={635}
        y={270}
        width={120}
        height={170}
        fill={C.amarillo}
        stroke={C.tinta}
        strokeWidth={6}
      />
      <circle
        cx={693}
        cy={325}
        r={30}
        fill={C.crema}
        stroke={C.tinta}
        strokeWidth={5}
      />
      <path d="M692 326l15-20" stroke={C.tinta} strokeWidth={7} />
      <path d="M660 380H730M660 405H730" stroke={C.tinta} strokeWidth={8} />
      <path d="M60 444H765" stroke={C.crema} strokeWidth={12} />
    </svg>
  </Pieza>
);
