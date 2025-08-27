import { Calendar } from "@/components/ui/calendar";
import { useState } from "react";

export default function CalendarView() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <Calendar
      mode="single"
      defaultMonth={date}
      numberOfMonths={1}
      selected={date}
      onSelect={setDate}
      className="rounded-lg    border"
    />
  );
}
