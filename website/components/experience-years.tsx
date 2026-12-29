"use client";
import {useEffect, useState} from "react";
import {BASE_EXPERIENCE_YEARS, getExperienceYears} from "@/lib/experience";

// 静的配信に移しても閲覧時に更新するため、毎年の再公開は不要です。
export default function ExperienceYears() {
  const [years, setYears] = useState(BASE_EXPERIENCE_YEARS);
  useEffect(() => {
    const update = () => setYears(getExperienceYears());
    update();
    const interval = window.setInterval(update, 1000);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return <span>{years}</span>;
}
