"use client";

import { useRouter } from "next/navigation";
import type { CSSProperties } from "react";
import { Button } from "../button";

export function BackButton() {
  const router = useRouter();

  const style: CSSProperties = {
    width: 56,
    height: 48,
    transform: "rotate(0deg)",
    opacity: 1,
    borderRadius: 16,
    borderWidth: 2,
    borderStyle: "solid",
    paddingTop: 10,
    paddingBottom: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    cursor: "pointer",
    background: "white",
    borderColor: "#DBE2FF",
    marginBottom: 24,
  };

  return (
    <Button onClick={() => router.back()} style={style}>
      <img src="/icon-arrow-left.svg" alt="Back" />
    </Button>
  );
}
