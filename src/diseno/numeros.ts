/** Número con coma decimal y punto de miles: 7.5 → "7,5"; 50000 → "50.000". */
export const formatear = (valor: number, decimales = 0) => {
  const [entero, fraccion] = valor.toFixed(decimales).split(".");
  const conMiles = entero.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return fraccion ? `${conMiles},${fraccion}` : conMiles;
};
