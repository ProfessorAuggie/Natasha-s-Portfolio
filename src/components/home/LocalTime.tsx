"use client";
import { useEffect, useState } from "react";
import { profile } from "@/data";

export default function LocalTime() {
  const [time, set] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: profile.zone,
      timeStyle: "medium",
    });
    const tick = () => set(fmt.format(new Date()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  return <time>{time} IST</time>;
}
