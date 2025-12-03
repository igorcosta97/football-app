export function formatDate(utcString: string) {
  if (!utcString) return "";

  const dateUtc = new Date(utcString + "Z");

  const options: Intl.DateTimeFormatOptions = {
    timeZone: "America/Sao_Paulo",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  };

  const formatted = dateUtc.toLocaleString("pt-BR", options);

  const [data, hora] = formatted.split(" ");

  return `${data} às ${hora}`;
}
