import type React from "react";
import { AbsoluteFill, Composition, Folder, useCurrentFrame } from "remotion";
import { Fondo } from "../componentes/Fondo";
import { Lienzo } from "../componentes/Lienzo";
import { fuenteTitulos } from "../diseno/fuentes";
import { COLOR } from "../diseno/tema";
import { CanaDeAzucar, Campo, Maiz, Soja } from "./campo/Cultivos";
import { Silos } from "./campo/Silos";
import { Barril } from "./energia/Barril";
import { Ciguena } from "./energia/Ciguena";
import { Deposito } from "./energia/Deposito";
import { DepositoCien } from "./energia/DepositoCien";
import { PlantaIndustrial } from "./energia/PlantaIndustrial";
import { Surtidor } from "./energia/Surtidor";
import { TanqueIndustrial } from "./energia/TanqueIndustrial";
import { Congreso } from "./lugares/Congreso";
import { Cordillera } from "./lugares/Cordillera";
import { Ciudad, EstacionServicio } from "./lugares/EstacionServicio";
import { MapaArgentina } from "./lugares/MapaArgentina";
import { PasoFronterizo } from "./lugares/PasoFronterizo";
import { Agua, Puerto } from "./lugares/Puerto";
import { Vias } from "./lugares/Vias";
import { Trabajador } from "./personas/Trabajador";
import { Bandera } from "./simbolos/Bandera";
import { Cronometro } from "./simbolos/Cronometro";
import { Documento } from "./simbolos/Documento";
import { Medidor } from "./simbolos/Medidor";
import { Auto } from "./vehiculos/Auto";
import { Barco } from "./vehiculos/Barco";
import { Camion, CamionCisterna } from "./vehiculos/Camiones";
import { Cosechadora } from "./vehiculos/Cosechadora";
import { Tren } from "./vehiculos/Tren";

// Catálogo de ilustraciones: una página por categoría, para verlas todas
// juntas en la vista previa (carpeta "Biblioteca").

const Rotulo: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly children: string;
}> = ({ x, y, children }) => (
  <text
    x={x}
    y={y}
    fontFamily={fuenteTitulos}
    fontSize={30}
    fontWeight={600}
    fill={COLOR.tintaSuave}
    textAnchor="middle"
  >
    {children}
  </text>
);

const Pagina: React.FC<{
  readonly titulo: string;
  readonly children: React.ReactNode;
}> = ({ titulo, children }) => (
  <AbsoluteFill>
    <Fondo />
    <Lienzo>
      <text
        x={80}
        y={150}
        fontFamily={fuenteTitulos}
        fontSize={64}
        fontWeight={800}
        fill={COLOR.tinta}
      >
        {titulo}
      </text>
      {children}
    </Lienzo>
  </AbsoluteFill>
);

const Vehiculos: React.FC = () => {
  const frame = useCurrentFrame();
  const giro = frame * 8;

  return (
    <Pagina titulo="Vehículos">
      <Auto x={540} y={470} giro={giro} />
      <Rotulo x={540} y={530}>
        Auto
      </Rotulo>
      <Camion x={540} y={860} giro={giro} carga="#E0A21A" />
      <Rotulo x={540} y={920}>
        Camion
      </Rotulo>
      <CamionCisterna x={540} y={1250} giro={giro} rotulo="BIODIÉSEL" />
      <Rotulo x={540} y={1310}>
        CamionCisterna
      </Rotulo>
      <Cosechadora
        x={300}
        y={1700}
        giro={giro}
        molinete={frame * 6}
        escala={0.8}
      />
      <Rotulo x={300} y={1760}>
        Cosechadora
      </Rotulo>
      <Barco x={790} y={1700} escala={0.72} />
      <Rotulo x={790} y={1760}>
        Barco
      </Rotulo>
    </Pagina>
  );
};

const Energia: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <Pagina titulo="Energía">
      <Surtidor x={150} y={560} rotulo="NAFTA" litros={frame / 3} />
      <Rotulo x={150} y={620}>
        Surtidor
      </Rotulo>
      <Surtidor
        x={420}
        y={560}
        rotulo="GASOIL"
        color={COLOR.amarillo}
        pico={{ x: 190, y: -90 }}
        flujo={1}
      />
      <Rotulo x={470} y={620}>
        con manguera
      </Rotulo>
      <DepositoCien
        x={850}
        y={560}
        escala={0.62}
        lleno={frame * 3}
        pintado={(frame - 40) / 2}
        tramos={[
          { hasta: 6, color: COLOR.bordo },
          { hasta: 12, color: COLOR.amarillo },
        ]}
      />
      <Rotulo x={850} y={620}>
        DepositoCien
      </Rotulo>
      <Deposito
        x={150}
        y={1090}
        ancho={190}
        alto={330}
        marcas
        capas={[
          { porcentaje: 30, color: COLOR.verde },
          { porcentaje: 45, color: COLOR.fosil },
        ]}
      />
      <Rotulo x={150} y={1150}>
        Deposito
      </Rotulo>
      <TanqueIndustrial
        x={400}
        y={1090}
        rotulo="BIOETANOL"
        color={COLOR.bordo}
      />
      <Rotulo x={400} y={1150}>
        TanqueIndustrial
      </Rotulo>
      <Ciguena x={720} y={1090} />
      <Rotulo x={720} y={1150}>
        Ciguena
      </Rotulo>
      <Barril x={960} y={1090} />
      <Rotulo x={960} y={1150}>
        Barril
      </Rotulo>
      <PlantaIndustrial x={540} y={1640} rotulo="BIODIÉSEL" />
      <Rotulo x={540} y={1700}>
        PlantaIndustrial
      </Rotulo>
    </Pagina>
  );
};

const CampoPagina: React.FC = () => {
  const frame = useCurrentFrame();
  const crecimiento = Math.min(1, frame / 45);

  return (
    <Pagina titulo="Campo">
      <CanaDeAzucar x={200} y={620} crecimiento={crecimiento} />
      <Rotulo x={200} y={680}>
        CanaDeAzucar
      </Rotulo>
      <Maiz x={540} y={620} crecimiento={crecimiento} />
      <Rotulo x={540} y={680}>
        Maiz
      </Rotulo>
      <Soja x={880} y={620} crecimiento={crecimiento} />
      <Rotulo x={880} y={680}>
        Soja
      </Rotulo>
      <Campo
        x={540}
        y={1060}
        cultivo="cana"
        ancho={900}
        crecimiento={crecimiento}
        tamano={0.8}
      />
      <Rotulo x={540} y={1130}>
        Campo de caña
      </Rotulo>
      <Campo
        x={540}
        y={1440}
        cultivo="maiz"
        ancho={900}
        crecimiento={crecimiento}
        tamano={0.8}
      />
      <Rotulo x={540} y={1510}>
        Campo de maíz
      </Rotulo>
      <Campo
        x={540}
        y={1720}
        cultivo="soja"
        ancho={900}
        crecimiento={crecimiento}
      />
      <Rotulo x={540} y={1790}>
        Campo de soja
      </Rotulo>
    </Pagina>
  );
};

const Lugares: React.FC = () => {
  return (
    <Pagina titulo="Lugares">
      <Congreso x={330} y={860} escala={0.72} />
      <Rotulo x={330} y={920}>
        Congreso
      </Rotulo>
      <MapaArgentina
        x={720}
        y={230}
        alto={700}
        resaltadas={{ A: COLOR.verde }}
      />
      <Rotulo x={860} y={980}>
        MapaArgentina
      </Rotulo>
      <Ciudad x={540} y={1440} ancho={1000} alto={300} />
      <EstacionServicio x={540} y={1440} escala={0.9} />
      <Surtidor x={540} y={1430} escala={0.8} rotulo="NAFTA" />
      <Rotulo x={540} y={1500}>
        EstacionServicio + Ciudad
      </Rotulo>
      <Agua x={40} y={1760} ancho={1000} alto={90} />
      <Barco x={420} y={1762} escala={0.6} />
      <Puerto x={860} y={1762} escala={0.8} />
      <Rotulo x={540} y={1890}>
        Barco + Puerto + Agua
      </Rotulo>
    </Pagina>
  );
};

const Personas: React.FC = () => {
  const frame = useCurrentFrame();
  const brazo = 60 + Math.sin(frame / 6) * 40;

  return (
    <Pagina titulo="Personas y símbolos">
      <Trabajador x={170} y={600} rol="rural" escala={1.3} tono={1} />
      <Rotulo x={170} y={660}>
        rural
      </Rotulo>
      <Trabajador x={420} y={600} rol="operario" escala={1.3} brazo={brazo} />
      <Rotulo x={420} y={660}>
        operario
      </Rotulo>
      <Trabajador x={670} y={600} rol="conductor" escala={1.3} tono={2} />
      <Rotulo x={670} y={660}>
        conductor
      </Rotulo>
      <Trabajador
        x={920}
        y={600}
        rol="tecnico"
        escala={1.3}
        brazo={brazo}
        tono={1}
      />
      <Rotulo x={920} y={660}>
        tecnico
      </Rotulo>
      <Bandera x={110} y={900} pais="argentina" ancho={116} />
      <Bandera x={253} y={900} pais="uruguay" ancho={116} />
      <Bandera x={396} y={900} pais="india" ancho={116} />
      <Bandera x={539} y={900} pais="paraguay" ancho={116} />
      <Bandera x={682} y={900} pais="brasil" ancho={116} />
      <Bandera x={825} y={900} pais="bolivia" ancho={116} />
      <Bandera x={968} y={900} pais="chile" ancho={116} />
      <Rotulo x={540} y={1010}>
        Bandera
      </Rotulo>
    </Pagina>
  );
};

const Ferrocarril: React.FC = () => {
  const frame = useCurrentFrame();
  const giro = frame * 8;
  const deterioro = Math.min(1, frame / 60);

  return (
    <Pagina titulo="Ferrocarril">
      <Cordillera x={0} y={760} ancho={1080} alto={420} />
      <Vias x={0} y={760} ancho={1080} />
      <Tren
        x={760}
        y={752}
        escala={0.62}
        giro={giro}
        humo={1}
        rotulo="CARGAS"
        vagones={[
          { tipo: "tolva", carga: "#E0A21A" },
          { tipo: "contenedor", color: "#3987E5" },
          { tipo: "mineral", color: "#8C6A4F", carga: "#9C9488" },
        ]}
      />
      <Rotulo x={540} y={840}>
        Cordillera + Vias + Tren (tolva, contenedor, mineral)
      </Rotulo>
      <Vias
        x={60}
        y={1080}
        ancho={960}
        deterioro={deterioro}
        semilla="galeria"
      />
      <Rotulo x={540} y={1170}>
        Vias con deterioro de 0 a 1
      </Rotulo>
      <Cordillera
        x={0}
        y={1640}
        ancho={1080}
        alto={300}
        nieve={0}
        picos={7}
        color="#2A3A30"
        colorFondo="#33453A"
        semilla="cerros"
      />
      <PasoFronterizo
        x={620}
        y={1640}
        pais="bolivia"
        cartel="BOLIVIA"
        abierta={Math.min(1, frame / 45)}
      />
      <Rotulo x={540} y={1720}>
        PasoFronterizo + Cordillera sin nieve
      </Rotulo>
    </Pagina>
  );
};

const Simbolos: React.FC = () => {
  const frame = useCurrentFrame();
  const avance = Math.min(1, frame / 60);

  return (
    <Pagina titulo="Documentos y medidas">
      <Documento
        x={300}
        y={900}
        escala={0.8}
        titulo={["Contrato", "de concesión"]}
        puntos={[
          { texto: "Operar el servicio", estado: "si", marca: avance * 3 },
          { texto: "Invertir en vías", estado: "si", marca: avance * 3 - 1 },
          {
            texto: "Recuperar ramal",
            estado: "duda",
            marca: avance * 3 - 2,
            resalte: 1,
          },
        ]}
        firma={avance}
        sello={avance * 2 - 1}
        textoSello="Concesión"
      />
      <Rotulo x={300} y={960}>
        Documento
      </Rotulo>
      <Cronometro x={820} y={430} avance={avance} />
      <Rotulo x={820} y={610}>
        Cronometro
      </Rotulo>
      <Medidor x={820} y={880} radio={170} valor={avance} />
      <Rotulo x={820} y={960}>
        Medidor
      </Rotulo>
      <Silos x={540} y={1600} nivel={avance} />
      <Rotulo x={540} y={1680}>
        Silos
      </Rotulo>
    </Pagina>
  );
};

export const Biblioteca: React.FC = () => {
  return (
    <Folder name="Biblioteca">
      <Composition
        id="Biblioteca-Vehiculos"
        component={Vehiculos}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Biblioteca-Energia"
        component={Energia}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Biblioteca-Lugares"
        component={Lugares}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Biblioteca-Personas"
        component={Personas}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Biblioteca-Campo"
        component={CampoPagina}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Biblioteca-Ferrocarril"
        component={Ferrocarril}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Biblioteca-Simbolos"
        component={Simbolos}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
