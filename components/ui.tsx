"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: "dark" | "light" | "outline";
};

export function Button({ children, tone = "dark", className = "", ...props }: ButtonProps) {
  return (
    <button className={`ui-button ui-button--${tone} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function Badge({ children, color = "mint" }: { children: React.ReactNode; color?: "mint" | "yellow" | "lavender" }) {
  return <span className={`badge badge--${color}`}>{children}</span>;
}

export function Modal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" aria-label="Close dialog" onClick={onClose}>
          <X size={19} />
        </button>
        <Badge color="lavender">A quick look</Badge>
        <h2 id="modal-title">Your team, moving in one direction.</h2>
        <p>Northstar brings plans, conversations and progress into one clear workspace. This preview is a sample interaction for the Week 1 component library.</p>
        <Button onClick={onClose}>Sounds good</Button>
      </section>
    </div>
  );
}
