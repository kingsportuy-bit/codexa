"use client";

import { useState } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

const websites = [
  { name: "ASESPRO Servicios", category: "Servicios para empresas y hogares", url: "https://asespro.com.uy/", image: "asespro-servicios.webp", color: "#ecb035", description: "Una presentación clara de cada servicio, con un recorrido directo hacia la consulta.", label: "Ver sitio web" },
  { name: "ASESPRO Inmobiliaria", category: "Inmobiliaria", url: "https://inmobiliaria.asespro.com.uy/", image: "asespro-inmobiliaria.webp", color: "#cf823c", description: "Propiedades, imágenes e información reunidas para acercar cada búsqueda a una consulta.", label: "Ver sitio web" },
  { name: "Spa Patricia Gianre", category: "Estética y bienestar", url: "https://demo.kodebix.com/spa-patricia-gianre-2/", image: "patricia.webp", color: "#bcb4d6", description: "Una experiencia visual que invita a conocer el espacio, explorar sus servicios y coordinar una visita.", label: "Explorar demo" },
];

export function Websites() {
  const [selected, setSelected] = useState(0);
  const site = websites[selected];
  return (
    <section id="webs" className="kb-websites kb-shell" aria-labelledby="websites-title">
      <div className="kb-web-heading">
        <h2 id="websites-title">Tu próxima consulta<br /><span>puede empezar en tu web.</span></h2>
        <p>Diseñamos sitios que expresan tu marca, muestran lo que hacés y hacen fácil dar el siguiente paso.</p>
      </div>
      <div className="kb-web-stage" style={{ "--site-color": site.color } as React.CSSProperties}>
        <div className="kb-browser">
          <div className="kb-browser-bar"><span aria-hidden="true"><i /><i /><i /></span><span>{new URL(site.url).hostname}</span><ExternalLink size={13} aria-hidden="true" /></div>
          <a className="kb-web-preview" href={site.url} target="_blank" rel="noreferrer" aria-label={`${site.label}: ${site.name}`}>
            <img key={site.image} src={`./assets/${site.image}`} alt={`Página de inicio de ${site.name}`} width="1440" height="1000" loading="lazy" />
            <span className="kb-preview-open">{site.label}<ArrowUpRight size={18} /></span>
          </a>
        </div>
        <div className="kb-web-detail" aria-live="polite" aria-atomic="true">
          <p>{site.category}</p><h3>{site.name}</h3><p>{site.description}</p>
          <a className="kb-link" href={site.url} target="_blank" rel="noreferrer">{site.label}<ArrowUpRight size={18} aria-hidden="true" /></a>
          <div className="kb-gallery-arrows"><button type="button" aria-label="Web anterior" onClick={() => setSelected((selected + websites.length - 1) % websites.length)}><ArrowLeft /></button><span>{selected + 1} / {websites.length}</span><button type="button" aria-label="Web siguiente" onClick={() => setSelected((selected + 1) % websites.length)}><ArrowRight /></button></div>
        </div>
      </div>
      <div className="kb-web-selector" aria-label="Sitios realizados">
        {websites.map((website, index) => <button key={website.name} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}><img src={`./assets/${website.image}`} width="240" height="160" alt="" loading="lazy" /><span>{website.name}<small>{index === 2 ? "Bienestar · Demo" : website.category}</small></span><ArrowUpRight size={17} aria-hidden="true" /></button>)}
      </div>
      <a className="kb-button kb-button-primary" href="https://wa.me/message/TJKNS7LTAVVGN1" target="_blank" rel="noreferrer">Quiero una web para mi negocio<ArrowUpRight aria-hidden="true" /></a>
    </section>
  );
}
