import { AbsoluteFill } from "remotion";
import { COLOR } from "../diseno/tema";

// Fondo fijo: al ser igual en todas las escenas, los cortes no se notan.
export const Fondo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.fondo }}>
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(ellipse 90% 60% at 50% 42%, rgba(255, 255, 255, 0.07), transparent 70%)",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(255, 255, 255, 0.035) 2px, transparent 2px), linear-gradient(90deg, rgba(255, 255, 255, 0.035) 2px, transparent 2px)",
          backgroundSize: "90px 90px",
          backgroundPosition: "0px 30px",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(ellipse 120% 80% at 50% 50%, transparent 55%, rgba(0, 0, 0, 0.55) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
