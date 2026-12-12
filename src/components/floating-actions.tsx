"use client";

import { MessageCircle } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useContactPathChooser } from "@/components/contact-path-chooser";
import { useMagnetic } from "@/hooks/use-magnetic";
import { calicapContact } from "@/lib/calicap-contact";

const IDLE_MS = 5000;

export function FloatingActions() {
  const { openChooser } = useContactPathChooser();
  const mag = useMagnetic({ enabled: false, strength: 10 });
  const [callVisible, setCallVisible] = useState(true);
  const hoveringRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  const scheduleHide = useCallback(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      if (!hoveringRef.current) setCallVisible(false);
    }, IDLE_MS);
  }, []);

  const showCall = useCallback(() => {
    setCallVisible(true);
    scheduleHide();
  }, [scheduleHide]);

  useEffect(() => {
    showCall();
    const opts: AddEventListenerOptions = { passive: true };
    const events = ["pointermove", "pointerdown", "scroll", "keydown", "touchstart", "wheel"] as const;
    events.forEach((event) => window.addEventListener(event, showCall, opts));
    return () => {
      events.forEach((event) => window.removeEventListener(event, showCall));
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [showCall]);

  const visibilityClass = callVisible
    ? "translate-y-0 opacity-100"
    : "pointer-events-none translate-y-3 opacity-0";

  const holdVisible = () => {
    hoveringRef.current = true;
    setCallVisible(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
  };

  const releaseVisible = () => {
    hoveringRef.current = false;
    scheduleHide();
  };

  return (
    <div className="floating-actions pointer-events-none fixed z-[650] flex shrink-0 flex-col items-end gap-2">
      <a
        href={calicapContact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`floating-actions-btn pointer-events-auto shrink-0 transition-all duration-300 ease-out ${visibilityClass}`}
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        onPointerEnter={holdVisible}
        onPointerLeave={releaseVisible}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
      </a>
      <button
        type="button"
        ref={mag.ref as never}
        style={mag.style}
        onPointerMove={mag.onPointerMove as never}
        onClick={openChooser}
        className={`floating-actions-btn floating-actions-btn-primary pointer-events-auto shrink-0 transition-all duration-300 ease-out ${visibilityClass}`}
        aria-label="Tell us your problem"
        title="Tell us your problem"
        onPointerEnter={holdVisible}
        onPointerLeave={() => {
          mag.onPointerLeave();
          releaseVisible();
        }}
      >
        <MessageCircle className="h-5 w-5" strokeWidth={1.75} aria-hidden />
      </button>
    </div>
  );
}
