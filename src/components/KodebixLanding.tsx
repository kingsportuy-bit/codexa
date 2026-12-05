"use client";

import { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  MessageCircle,
  Route,
  UserRoundCheck,
} from "lucide-react";
import { ProductScrollmotion } from "./ProductScrollmotion";
import { useChatWidget } from "./ChatWidget";
import { useMotionMode } from "./MotionMode";

const sharedProblems = [
  {
    icon: MessageCircle,
    title: "Conversaciones conectadas",
    text: "La información cotidiana deja de quedar aislada del trabajo que genera.",
  },
  {
    icon: Route,
    title: "Próximas acciones visibles",
    text: "Cada persona puede entender qué pasó, qué sigue y quién necesita actuar.",
  },
  {
    icon: UserRoundCheck,
    title: "Control humano",
    text: "Las decisiones sensibles conservan reglas, evidencia y aprobación.",
  },
];

export function KodebixLanding() {
  const landingRef = useRef<HTMLDivElement>(null);
  const { open: openContact } = useChatWidget();
  const { reduced } = useMotionMode();

  useEffect(() => {
    const root = landingRef.current;
    if (!root) return;

    const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (reduced) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <div ref={landingRef}>
      <section id="problema" className="landing-section border-y border-white/[0.07]">
        <div className="landing-shell">
          <div className="section-heading" data-reveal>
            <p className="section-kicker">El problema compartido</p>
            <h2>
              Cuando la operación vive en chats, planillas y memoria,
              <span> seguir el trabajo se vuelve difícil.</span>
            </h2>
            <p>
              KODEBIX crea productos para dar estructura a la información diaria y
              convertir señales dispersas en procesos que se pueden entender.
            </p>
          </div>

          <div className="principle-grid">
            {sharedProblems.map(({ icon: Icon, title, text }, index) => (
              <article
                key={title}
                className="principle-card"
                data-reveal
                style={{ "--reveal-delay": `${index * 90}ms` } as React.CSSProperties}
              >
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProductScrollmotion />

      <section id="enfoque" className="landing-section border-y border-white/[0.07]">
        <div className="landing-shell approach-layout">
          <div className="section-heading" data-reveal>
            <p className="section-kicker">Cómo pensamos</p>
            <h2>
              El proceso real
              <span> primero.</span>
            </h2>
            <p>
              La tecnología acompaña el trabajo cotidiano. No reemplaza la lógica
              del negocio ni esconde las decisiones importantes.
            </p>
          </div>

          <ol className="approach-list">
            {[
              ["Entender", "Partir de cómo trabaja hoy el negocio."],
              ["Ordenar", "Definir información, responsables y estados."],
              ["Conectar", "Unir las superficies alrededor de una fuente clara."],
              ["Mejorar", "Observar el uso y ajustar con evidencia."],
            ].map(([title, text], index) => (
              <li key={title} data-reveal style={{ "--reveal-delay": `${index * 80}ms` } as React.CSSProperties}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><strong>{title}</strong><p>{text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contacto" className="landing-section contact-section">
        <div className="landing-shell contact-panel" data-reveal>
          <p className="section-kicker">Empecemos por entender</p>
          <h2>Contanos cómo funciona hoy tu operación.</h2>
          <p>
            No hace falta llegar con una solución definida. Queremos entender dónde
            se dispersa la información y qué necesita seguimiento.
          </p>
          <button type="button" onClick={openContact} className="primary-cta">
            Contanos cómo trabajás <ArrowUpRight aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
