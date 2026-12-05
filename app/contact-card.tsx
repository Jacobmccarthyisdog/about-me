"use client";

import { useId, useRef, useState } from "react";
import { profile } from "@/lib/about";

export function ContactCard({ children, className }: {
  children: React.ReactNode;
  className?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");

  const close = () => dialogRef.current?.close();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("Email copied");
    } catch {
      setCopyStatus("Select the address above to copy it");
    }
  };

  return (
    <>
      <button
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className={className}
        onClick={() => {
          dialogRef.current?.showModal();
          setIsOpen(true);
        }}
        ref={triggerRef}
        type="button"
      >
        {children}
      </button>
      <dialog
        aria-labelledby={titleId}
        className="contact-card"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onClose={() => {
          setIsOpen(false);
          setCopyStatus("");
          triggerRef.current?.focus();
        }}
        ref={dialogRef}
      >
        <div className="contact-card-content">
          <button className="contact-card-close" onClick={close} type="button" aria-label="Close contact card">×</button>
          <h2 id={titleId}>Let&apos;s connect.</h2>
          <p>Have something you want to figure out together?</p>
          <span className="contact-card-email">{profile.email}</span>
          <div className="contact-card-actions">
            <button onClick={copyEmail} type="button">Copy email</button>
            <a href={profile.linkedin} rel="noreferrer" target="_blank">LinkedIn</a>
          </div>
          <p aria-live="polite" className="contact-card-status">{copyStatus}</p>
        </div>
      </dialog>
    </>
  );
}
