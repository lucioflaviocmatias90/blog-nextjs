import {
  formatDistanceToNow as dateFnsFormatDistanceToNow,
  format,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import { cacheLife } from "next/cache";

export function formatDatetime(rawDate: string): string {
  return format(rawDate, "dd/MM/yyyy 'às' HH'h'mm", {
    locale: ptBR,
  });
}

export async function formatDistanceToNow(rawDate: string): Promise<string> {
  "use cache";
  cacheLife("hours");

  return dateFnsFormatDistanceToNow(rawDate, {
    locale: ptBR,
    addSuffix: true,
  });
}
