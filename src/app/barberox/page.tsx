import { ArrowLeft, ArrowUpRight, Check, Scissors } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const contactUrl = "https://wa.me/message/TJKNS7LTAVVGN1";

const capabilities = [
  ["Agenda y turnos", "Organiza la actividad diaria desde una superficie de gestión."],
  ["Servicios y profesionales", "Conecta la oferta de la barbería con quienes la realizan."],
  ["Cambios con reglas", "Contempla agendar, reagendar y cancelar sin perder el contexto."],
  ["Seguimiento operativo", "Incluye lista de espera, recordatorios y próximas acciones."],
];

export default function BarberoxPage() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <section className="px-6 pb-24 pt-36 md:pb-32 md:pt-44">
        <div className="mx-auto max-w-6xl">
          <Link href="/#productos" className="inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-white">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Volver a productos
          </Link>

          <div className="mt-14 grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#8cb9ff]">
                <Scissors className="h-5 w-5" aria-hidden="true" /> Un producto KODEBIX
              </div>
              <h1 className="mt-7 font-[var(--font-outfit)] text-6xl font-semibold tracking-[-0.06em] text-white sm:text-7xl md:text-8xl">
                BARBEROX
              </h1>
              <p className="mt-7 max-w-xl text-xl leading-relaxed text-white/65">
                La operación de tu barbería, en un sistema conectado.
              </p>
              <p className="mt-5 max-w-xl leading-7 text-white/50">
                BARBEROX integra agenda, servicios, profesionales y seguimiento de clientes mediante un núcleo de negocio y superficies de gestión.
              </p>
              <a href={contactUrl} target="_blank" rel="noreferrer" className="primary-cta mt-9">
                Hablar sobre mi barbería <ArrowUpRight aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/[0.035] p-5 shadow-2xl shadow-black/30 md:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5 text-xs uppercase tracking-[0.13em] text-white/45">
                <span>Operación diaria</span><span className="text-[#8cb9ff]">Control humano</span>
              </div>
              <div className="mt-4 grid gap-3">
                {capabilities.map(([title, text]) => (
                  <article key={title} className="rounded-2xl border border-white/[0.08] bg-[#071426]/70 p-5">
                    <div className="flex items-start gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#6ca8ff]" aria-hidden="true" />
                      <div><h2 className="font-semibold text-white/90">{title}</h2><p className="mt-2 text-sm leading-6 text-white/48">{text}</p></div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <div>
            <p className="section-kicker">El problema</p>
            <h2 className="mt-5 font-[var(--font-outfit)] text-4xl font-medium tracking-[-0.04em] text-white md:text-6xl">
              El día no debería depender de recordar cada conversación.
            </h2>
          </div>
          <div className="self-end text-lg leading-8 text-white/58">
            <p>Turnos, cambios, servicios y seguimiento necesitan compartir una misma lógica operativa.</p>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:py-32">
        <div className="contact-panel mx-auto max-w-6xl">
          <p className="section-kicker">Conversemos sobre la operación</p>
          <h2>¿Querés ordenar el trabajo diario de tu barbería?</h2>
          <p>Contanos cómo manejan hoy los turnos, los cambios y el seguimiento.</p>
          <a href={contactUrl} target="_blank" rel="noreferrer" className="primary-cta">
            Contarnos cómo trabajan <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
