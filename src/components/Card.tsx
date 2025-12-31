import { PropsWithChildren } from "react";

export function Card({ children, className = "" }: PropsWithChildren<{ className?: string }>) {
  return (
    <div
      className={
        "rounded-2xl border border-white/10 bg-white/5 shadow-glow backdrop-blur-xl " + className
      }
    >
      {children}
    </div>
  );
}
