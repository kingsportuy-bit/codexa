"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { KodebixLogo } from "./KodebixLogo";
import { useChatWidget } from "./ChatWidget";
import { useMotionMode } from "./MotionMode";

export function Hero() {
  const { open: openContact } = useChatWidget();
  const { reduced } = useMotionMode();
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || reduced) return;

    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .fromTo("[data-hero-build]", { autoAlpha: 0, y: 38 }, { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.1 })
        .fromTo(".network-line", { scaleX: 0, autoAlpha: 0 }, { scaleX: 1, autoAlpha: 1, duration: 1.2, stagger: 0.16 }, 0.12)
        .fromTo(".network-node", { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.55, stagger: 0.12 }, 0.35);
    }, hero);

    return () => context.revert();
  }, [reduced]);

  return (
    <section id="inicio" ref={heroRef} className="hero-section">
      <div className="hero-network" aria-hidden="true">
        <span className="network-node node-a" />
        <span className="network-node node-b" />
        <span className="network-node node-c" />
        <span className="network-line line-a" />
        <span className="network-line line-b" />
      </div>

      <div className="hero-content">
        <p className="hero-eyebrow" data-hero-build>KODEBIX · Productos digitales</p>
        <div className="hero-wordmark-build" data-hero-build><KodebixLogo className="hero-wordmark" priority /></div>
        <h1 data-hero-build>
          Convertimos operaciones dispersas
          <span> en procesos claros.</span>
        </h1>
        <p className="hero-copy" data-hero-build>
          Creamos productos para negocios que coordinan clientes, conversaciones,
          agendas, pedidos y equipos todos los días.
        </p>

        <div className="hero-actions" data-hero-build>
          <a href="#productos" className="primary-cta">
            Conocer los productos <ArrowDown aria-hidden="true" />
          </a>
          <button type="button" onClick={openContact} className="secondary-cta">
            Contanos cómo trabajás <ArrowUpRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className="hero-footnote" data-hero-build>BARBEROX · SPORTEX · futuros productos</p>
    </section>
  );
}
