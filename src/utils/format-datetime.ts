import { format, formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

export function formatDatetime(rawDate: string): string {
  return format(rawDate, "dd/MM/yyyy 'às' HH'h'mm", {
    locale: ptBR,
  });
}

export function formatRelativeDate(rawDate: string): string {
  return formatDistanceToNow(rawDate, {
    locale: ptBR,
    addSuffix: true,
  });
}
