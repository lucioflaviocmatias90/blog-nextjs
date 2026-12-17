import {
  formatDistanceToNow as dateFnsFormatDistanceToNow,
  format,
} from "date-fns";
import { ptBR } from "date-fns/locale";

export function formatDatetime(rawDate: string): string {
  return format(rawDate, "dd/MM/yyyy 'às' HH'h'mm", {
    locale: ptBR,
  });
}

export function formatDistanceToNow(rawDate: string): string {
  return dateFnsFormatDistanceToNow(rawDate, {
    locale: ptBR,
    addSuffix: true,
  });
}
