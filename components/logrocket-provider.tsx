"use client";
import { useEffect } from "react";
import LogRocket from "logrocket";

export default function LogRocketProvider() {
  useEffect(() => {
    if (typeof window !== "undefined" && process.env.NEXT_PUBLIC_LOGROCKET_ID) {
      LogRocket.init(process.env.NEXT_PUBLIC_LOGROCKET_ID);
    }
  }, []);

  return null;
}
