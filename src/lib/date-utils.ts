import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek } from "date-fns";

export function toDateString(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function getMonthRange(date: Date): { startDate: string; endDate: string } {
  return {
    startDate: toDateString(startOfMonth(date)),
    endDate: toDateString(endOfMonth(date)),
  };
}

export function getWeekRange(date: Date): { startDate: string; endDate: string } {
  return {
    startDate: toDateString(startOfWeek(date, { weekStartsOn: 1 })),
    endDate: toDateString(endOfWeek(date, { weekStartsOn: 1 })),
  };
}
