import Navbar from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactTrigger } from "@/components/ContactTrigger";

export default function ContactoPage() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <section className="flex min-h-[82svh] items-center px-6 pb-24 pt-36">
        <div className="mx-auto w-full max-w-5xl">
          <p className="section-kicker">Contacto</p>
          <h1 className="mt-6 max-w-4xl font-[var(--font-outfit)] text-5xl font-medium leading-[0.98] tracking-[-0.055em] text-white md:text-8xl">
            Contanos cómo funciona hoy tu operación.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/58">
            No hace falta llegar con una solución definida. Empecemos por entender dónde se dispersa la información y qué necesita seguimiento.
          </p>
          <ContactTrigger className="primary-cta mt-10" />
        </div>
      </section>
      <Footer />
    </main>
  );
}
