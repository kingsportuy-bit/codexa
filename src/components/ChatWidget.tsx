"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ArrowRight, X } from "lucide-react";
import { useLenis } from "./SmoothScroll";
import { KodebixLogo } from "./KodebixLogo";

const contactUrl = "https://wa.me/message/TJKNS7LTAVVGN1";

type ContactContextValue = { open: () => void };
const ChatWidgetContext = createContext<ContactContextValue>({ open: () => undefined });

export const useChatWidget = () => useContext(ChatWidgetContext);

export function ChatWidgetProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ChatWidgetContext.Provider value={{ open: () => setIsOpen(true) }}>
      {children}
      {isOpen && <FullscreenContact onClose={() => setIsOpen(false)} />}
    </ChatWidgetContext.Provider>
  );
}

const steps = [
  {
    key: "product",
    prompt: "¿Qué producto querés conocer?",
    placeholder: "BARBEROX, SPORTEX o contanos tu operación",
    autocomplete: "off",
  },
  {
    key: "need",
    prompt: "¿Qué parte del trabajo querés ordenar?",
    placeholder: "Conversaciones, agenda, pedidos, equipo...",
    autocomplete: "off",
  },
  {
    key: "name",
    prompt: "¿Cómo te llamás?",
    placeholder: "Tu nombre",
    autocomplete: "name",
  },
] as const;

function FullscreenContact({ onClose }: { onClose: () => void }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [value, setValue] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [closing, setClosing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const done = stepIndex >= steps.length;
  const step = done ? null : steps[stepIndex];

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(onClose, 320);
  }, [onClose]);

  useEffect(() => {
    lenis.stop();
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        "button:not([disabled]), a[href], input:not([disabled])",
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      lenis.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [close, lenis]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [stepIndex]);

  const summary = useMemo(
    () => [answers.product, answers.need].filter(Boolean).join(" · "),
    [answers],
  );

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!step || !value.trim()) return;
    setAnswers((current) => ({ ...current, [step.key]: value.trim() }));
    setValue("");
    setStepIndex((current) => current + 1);
  };

  return (
    <div
      ref={dialogRef}
      className={`contact-dialog ${closing ? "is-closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-dialog-title"
    >
      <div className="contact-dialog-atmosphere" aria-hidden="true" />
      <button type="button" className="contact-dialog-close" onClick={close} aria-label="Cerrar contacto">
        <X aria-hidden="true" />
      </button>

      <div className="contact-dialog-content">
        <KodebixLogo className="contact-dialog-logo" />

        {!done && step ? (
          <>
            <p className="contact-dialog-progress">
              {String(stepIndex + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
            </p>
            <h2 id="contact-dialog-title" key={step.prompt}>{step.prompt}</h2>
            <form onSubmit={submit} className="contact-dialog-form">
              <label className="sr-only" htmlFor="contact-answer">{step.prompt}</label>
              <input
                id="contact-answer"
                ref={inputRef}
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder={step.placeholder}
                autoComplete={step.autocomplete}
              />
              <button type="submit" aria-label="Continuar" disabled={!value.trim()}>
                <ArrowRight aria-hidden="true" />
              </button>
            </form>
            <p className="contact-dialog-help">Enter para continuar · Esc para cerrar</p>
          </>
        ) : (
          <div className="contact-dialog-complete">
            <p className="contact-dialog-progress">LISTO PARA CONVERSAR</p>
            <h2 id="contact-dialog-title">Gracias{answers.name ? `, ${answers.name}` : ""}.</h2>
            <p>Continuemos por WhatsApp para conocer tu operación y mostrarte el producto correcto.</p>
            {summary && <small>{summary}</small>}
            <a href={contactUrl} target="_blank" rel="noreferrer" onClick={close}>
              Abrir WhatsApp <ArrowRight aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
