"use client";

import { useEffect, useState } from "react";

export const FormattedDateString = ({ date }: { date: string }) => {
  const [formattedDate, setFormattedDate] = useState<string | null>(null);

  useEffect(
    // A day without a time is read as midnight UTC.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    () => setFormattedDate(new Date(date).toLocaleDateString("en-US", { timeZone: "UTC" })),
    [date],
  );

  return <>{formattedDate}</>;
};
