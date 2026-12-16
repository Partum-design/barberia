// ---------------------------------------------------------------------------
// Suspensión temporal del sitio.
//
// Mientras la fecha actual sea anterior a SUSPENDIDO_HASTA, todas las páginas
// muestran el aviso de /suspendido. Al llegar la fecha el sitio vuelve solo,
// sin necesidad de desplegar de nuevo. Para levantarla antes, define
// SUSPENDIDO_HASTA="" (vacío) en las variables de entorno o borra este archivo
// junto con su uso en src/middleware.ts.
// ---------------------------------------------------------------------------

/** Fin de la suspensión: 23 de diciembre de 2026, 00:00 hora del centro de México. */
const FIN_POR_DEFECTO = "2026-12-23T00:00:00-06:00";

export function finSuspension(): Date | null {
  const valor = process.env.SUSPENDIDO_HASTA ?? FIN_POR_DEFECTO;
  if (!valor) return null;
  const fecha = new Date(valor);
  return Number.isNaN(fecha.getTime()) ? null : fecha;
}

export function sitioSuspendido(ahora: Date = new Date()): boolean {
  const fin = finSuspension();
  return !!fin && ahora < fin;
}
