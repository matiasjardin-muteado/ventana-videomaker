import { useId } from "react";

/** Identificador único para degradados y recortes SVG de una ilustración. */
export const useIdSvg = () => useId().replace(/[^a-zA-Z0-9]/g, "");
