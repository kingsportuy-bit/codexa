"use client";

import Navbar from "../components/Navbar";
import { Hero } from "../components/Hero";
import { KodebixLanding } from "../components/KodebixLanding";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <KodebixLanding />
      <Footer />
    </main>
  );
}
