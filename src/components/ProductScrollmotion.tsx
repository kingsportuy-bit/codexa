"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, MessageCircle, Scissors, Shirt } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useChatWidget } from "./ChatWidget";
import { useMotionMode } from "./MotionMode";

const barberoxAgenda = [
  ["09:00", "Corte + barba", "Confirmado"],
  ["11:30", "Corte", "Confirmado"],
  ["16:30", "Barba", "Por comenzar"],
];

const sportexStages = ["Nuevo", "En calificación", "Cotizado", "Seña validada"];

export function ProductScrollmotion() {
  const rootRef = useRef<HTMLElement>(null);
  const { open: openContact } = useChatWidget();
  const { reduced } = useMotionMode();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    root.dataset.reducedMotion = reduced ? "true" : "false";
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(min-width: 901px)", () => {
      const barberox = root.querySelector<HTMLElement>(".product-world-barberox");
      const sportex = root.querySelector<HTMLElement>(".product-world-sportex");
      if (!barberox || !sportex) return;

      const bxPieces = barberox.querySelectorAll<HTMLElement>("[data-motion-piece]");
      const sxPieces = sportex.querySelectorAll<HTMLElement>("[data-motion-piece]");
      const bxInterface = barberox.querySelector<HTMLElement>(".barberox-product-ui");
      const sxInterface = sportex.querySelector<HTMLElement>(".sportex-product-ui");
      const stage = root.querySelector<HTMLElement>(".product-motion-stage");

      gsap.set(sportex, { autoAlpha: 0, pointerEvents: "none" });
      gsap.set(bxPieces, { autoAlpha: 0, y: 62 });
      gsap.set(sxPieces, { autoAlpha: 0, y: 62 });
      if (bxInterface) gsap.set(bxInterface, { clipPath: "inset(0 100% 0 0)", x: 72, scale: 0.94 });
      if (sxInterface) gsap.set(sxInterface, { clipPath: "inset(0 0 0 100%)", x: 72, scale: 0.94 });

      gsap.fromTo(
        root.querySelectorAll(".products-motion-intro > *"),
        { autoAlpha: 0, y: 44 },
        {
          autoAlpha: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.8,
          scrollTrigger: { trigger: ".products-motion-intro", start: "top 78%", once: true },
        },
      );

      const timeline = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: ".product-motion-stage",
          start: "top top",
          end: "+=340%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => stage?.style.setProperty("--motion-progress", String(self.progress)),
        },
      });

      timeline
        .to(bxPieces, { autoAlpha: 1, y: 0, stagger: 0.085, duration: 0.72 })
        .to(bxInterface, { clipPath: "inset(0 0% 0 0)", x: 0, scale: 1, duration: 1 }, "<0.18")
        .to(barberox, { "--grid-shift": "28px", duration: 0.8 }, "<")
        .to({}, { duration: 0.58 })
        .to(barberox, { autoAlpha: 0, xPercent: -10, scale: 0.97, duration: 0.72, ease: "power2.in" })
        .set(barberox, { pointerEvents: "none" })
        .set(sportex, { pointerEvents: "auto" })
        .fromTo(sportex, { autoAlpha: 0, xPercent: 10, scale: 1.03 }, { autoAlpha: 1, xPercent: 0, scale: 1, duration: 0.8 })
        .to(sxPieces, { autoAlpha: 1, y: 0, stagger: 0.085, duration: 0.82 }, "<0.16")
        .to(sxInterface, { clipPath: "inset(0 0 0 0%)", x: 0, scale: 1, duration: 1.05 }, "<0.16")
        .to(sportex, { "--grid-shift": "28px", duration: 0.8 }, "<")
        .to({}, { duration: 0.58 });
    });

    media.add("(max-width: 900px)", () => {
      root.querySelectorAll<HTMLElement>("[data-motion-piece]").forEach((piece) => {
        gsap.from(piece, {
          autoAlpha: 0,
          y: 28,
          duration: 0.55,
          ease: "power2.out",
          scrollTrigger: { trigger: piece, start: "top 92%", once: true },
        });
      });
    });

    return () => media.revert();
  }, [reduced]);

  return (
    <section id="productos" ref={rootRef} className="products-scrollmotion">
      <header className="products-motion-intro">
        <p className="section-kicker">Productos KODEBIX</p>
        <h2>Dos productos. Dos operaciones reales.</h2>
        <p>Desplazate para entrar en cada sistema.</p>
      </header>

      <div className="product-motion-stage">
        <div className="product-scroll-cue" aria-hidden="true">
          <span>Scroll</span><i />
        </div>
        <article className="product-world product-world-barberox">
          <div className="product-world-shell">
            <div className="product-world-copy">
              <div className="world-label" data-motion-piece>
                <Scissors aria-hidden="true" /> Gestión integral para barberías
              </div>

              <div className="barberox-lockup" data-motion-piece>
                <Image src="/barberox-mark.png" width={512} height={512} alt="" aria-hidden="true" />
                <div><span>Producto KODEBIX</span><strong>BARBEROX</strong></div>
              </div>

              <h3 data-motion-piece>WhatsApp, agenda y operación en un mismo lugar.</h3>
              <p data-motion-piece>
                BARBEROX conecta la conversación del cliente con turnos, servicios,
                profesionales y seguimiento. La barbería ve qué pasó, qué sigue y
                cuándo necesita intervenir una persona.
              </p>

              <ul className="world-benefits" data-motion-piece>
                <li><Check aria-hidden="true" /> Agenda, reagenda y cancelaciones</li>
                <li><Check aria-hidden="true" /> Lista de espera ante horarios ocupados</li>
                <li><Check aria-hidden="true" /> Clientes, equipo, caja y métricas en panel</li>
                <li><Check aria-hidden="true" /> Control humano sobre cada conversación</li>
              </ul>

              <div className="world-actions" data-motion-piece>
                <Link href="/barberox">Conocer BARBEROX <ArrowUpRight aria-hidden="true" /></Link>
                <button type="button" onClick={openContact}>Hablar con KODEBIX</button>
              </div>
            </div>

            <div className="barberox-product-ui" aria-label="Vista conceptual de BARBEROX">
              <div className="bx-chat" data-motion-piece>
                <header><span className="bx-avatar">B</span><div><strong>BARBEROX</strong><small>Atención conectada</small></div></header>
                <div className="bx-message bx-message-client"><MessageCircle aria-hidden="true" /> ¿Tenés hora mañana después de las 16?</div>
                <div className="bx-message bx-message-system">Tengo 16:00, 16:30 y 17:00 disponibles.</div>
                <div className="bx-message bx-message-client">16:30 perfecto</div>
                <div className="bx-message bx-message-system">Turno confirmado · mañana 16:30</div>
              </div>

              <div className="bx-agenda" data-motion-piece>
                <header><span>Agenda de hoy</span><strong>3 turnos</strong></header>
                {barberoxAgenda.map(([time, service, state]) => (
                  <div className="bx-appointment" key={time}>
                    <time>{time}</time><span><strong>{service}</strong><small>{state}</small></span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <span className="world-index" aria-hidden="true">01 / 02</span>
        </article>

        <article className="product-world product-world-sportex">
          <div className="product-world-shell">
            <div className="product-world-copy">
              <div className="world-label" data-motion-piece>
                <Shirt aria-hidden="true" /> Sistema operativo para indumentaria deportiva
              </div>

              <div className="sportex-lockup" data-motion-piece>
                <span className="sportex-logo-frame"><Image src="/sportex-logo.png" width={1920} height={1080} alt="SPORTEX" /></span>
                <span>Producto KODEBIX</span>
              </div>

              <h3 data-motion-piece>Del primer mensaje a la entrega, sin perder el pedido.</h3>
              <p data-motion-piece>
                SPORTEX transforma conversaciones, señas y decisiones en un recorrido
                visible para ventas, diseño y producción. Cada responsable recibe la
                información vigente y la próxima acción del pedido.
              </p>

              <ul className="world-benefits" data-motion-piece>
                <li><Check aria-hidden="true" /> Hoy, Leads, Pedidos y Clientes</li>
                <li><Check aria-hidden="true" /> Conversación, etapa y próxima acción juntas</li>
                <li><Check aria-hidden="true" /> Diseño, producción y entrega conectados</li>
                <li><Check aria-hidden="true" /> Historial, evidencia y decisiones auditables</li>
              </ul>

              <div className="world-actions" data-motion-piece>
                <button type="button" onClick={openContact}>Conocer SPORTEX <ArrowUpRight aria-hidden="true" /></button>
              </div>
            </div>

            <div className="sportex-product-ui" aria-label="Vista conceptual de SPORTEX">
              <nav data-motion-piece aria-label="Módulos SPORTEX">
                <strong>OPERACIÓN</strong>
                <span>Hoy</span><span className="is-active">Leads</span><span>Pedidos</span><span>Clientes</span>
              </nav>
              <div className="sx-workspace">
                <header data-motion-piece><div><small>Mesa comercial</small><strong>Oportunidades activas</strong></div><span>Próxima acción visible</span></header>
                <div className="sx-pipeline" data-motion-piece>
                  {sportexStages.map((stage, index) => (
                    <div key={stage}><small>{String(index + 1).padStart(2, "0")}</small><strong>{stage}</strong></div>
                  ))}
                </div>
                <div className="sx-detail" data-motion-piece>
                  <div><small>CONVERSACIÓN</small><p>Necesitamos camisetas personalizadas para el plantel.</p></div>
                  <div><small>PEDIDO</small><strong>Equipo completo</strong><span>Diseño pendiente</span></div>
                  <div className="sx-next"><small>SIGUE</small><strong>Confirmar talles y colores</strong></div>
                </div>
              </div>
            </div>
          </div>
          <span className="world-index" aria-hidden="true">02 / 02</span>
        </article>
      </div>
    </section>
  );
}
