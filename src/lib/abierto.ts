export type Horario = Record<string, string[][] | null>;

const dias = ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"];
const abreviaturas = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const aMinutos = (hora: string) => {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
};

const enMadrid = (fecha: Date) => {
  const partes = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Madrid",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(fecha)
      .map(({ type, value }) => [type, value]),
  );
  return { dia: abreviaturas.indexOf(partes.weekday), minutos: aMinutos(`${partes.hour}:${partes.minute}`) };
};

export function estaAbierto(horario: Horario, fecha = new Date()): boolean | null {
  if (Object.values(horario).includes(null)) return null;
  const { dia, minutos } = enMadrid(fecha);
  const hoy = horario[dias[dia]]!;
  const ayer = horario[dias[(dia + 6) % 7]]!;
  const cruzaMedianoche = (abre: string, cierra: string) => aMinutos(cierra) <= aMinutos(abre);
  return (
    hoy.some(([abre, cierra]) => minutos >= aMinutos(abre) && (cruzaMedianoche(abre, cierra) || minutos < aMinutos(cierra))) ||
    ayer.some(([abre, cierra]) => cruzaMedianoche(abre, cierra) && minutos < aMinutos(cierra))
  );
}
