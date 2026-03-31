"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

import WorkshopDetailContent from "@/components/workshops/workshop-detail-content";
import { workshopType } from "@/types/workshop";

function SessionDialog({
  session,
  open,
  onClose,
}: {
  session: workshopType | null;
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, open]);

  if (!open || !session) {
    return null;
  }

  const titleId = `workshop-dialog-title-${session.id}`;

  return (
    <div className="workshop-modal">
      <button
        type="button"
        onClick={onClose}
        className="workshop-modal-backdrop"
        aria-label={`Close ${session.title} details`}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="workshop-modal-panel"
      >
        <button
          type="button"
          onClick={onClose}
          className="press-flat absolute right-4 top-4 inline-flex size-9 items-center justify-center rounded-[8px] border border-[#111111] bg-white text-[#151515]"
          aria-label="Close dialog"
        >
          <X className="size-4" />
        </button>

        <WorkshopDetailContent workshop={session} titleId={titleId} />
      </div>
    </div>
  );
}

export default SessionDialog;
