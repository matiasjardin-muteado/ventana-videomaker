export type PalabraVoz = {
  text: string;
  startMs: number;
  endMs: number;
  timestampMs: number | null;
  confidence: number | null;
};

export type VersionVoz = {
  nombre: string;
  archivo: string;
  version: string;
  palabras: PalabraVoz[];
};

export type VersionesVoz = Partial<
  Record<"valentino" | "warm" | "elevenlabs" | "matias" | "barbie", VersionVoz>
>;
