import { useState, type FormEvent } from "react";
import type { Route } from "./+types/home";

const phone = "243995847163";
const whatsapp = (message: string) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

const services = [
  { number: "01", icon: "✳", title: "Marketing digital", text: "Des stratégies et campagnes pensées pour développer votre visibilité et attirer les bons clients." },
  { number: "02", icon: "◈", title: "Contenu & réseaux sociaux", text: "Des contenus cohérents, une présence active et une communauté qui reconnaît votre marque." },
  { number: "03", icon: "✎", title: "Identité visuelle & design", text: "Une image de marque claire, des visuels soignés et des supports qui inspirent confiance." },
  { number: "04", icon: "⌘", title: "Sites web & plateformes", text: "Des expériences web rapides, accessibles et adaptées à vos objectifs commerciaux." },
  { number: "05", icon: "▣", title: "Applications Android", text: "Des applications utiles et intuitives pour rapprocher vos services de vos utilisateurs." },
  { number: "06", icon: "✧", title: "IA & automatisation", text: "Des workflows intelligents pour réduire les tâches répétitives et gagner du temps." },
];

const steps = [
  ["01", "Échange", "Nous clarifions votre besoin, votre public et le résultat attendu."],
  ["02", "Stratégie", "Nous définissons une direction, les priorités et un plan réaliste."],
  ["03", "Création", "Nous concevons, développons et ajustons la solution."],
  ["04", "Livraison", "Vous recevez un résultat documenté et les prochaines étapes."],
];

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Armand Katalayi Digital Studio — Stratégie, design & technologie" },
    { name: "description", content: "Studio digital indépendant à Kinshasa : marketing digital, création de contenu, design, sites web, applications Android et automatisation IA." },
    { name: "keywords", content: "Armand Katalayi, studio digital, Kinshasa, marketing digital, design, développement web, Android, intelligence artificielle" },
    { property: "og:title", content: "Armand Katalayi Digital Studio" },
    { property: "og:description", content: "Le digital bien pensé. Des résultats qui comptent." },
    { property: "og:type", content: "website" },
  ];
}

export default function Home() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", service: "Marketing digital", message: "" });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = [
      "Bonjour Armand, je souhaite discuter d’un projet.",
      `Nom : ${form.name}`,
      `E-mail : ${form.email}`,
      `Service : ${form.service}`,
      `Projet : ${form.message}`,
    ].join("\n");
    setSent(true);
    window.open(whatsapp(message), "_blank", "noopener,noreferrer");
  }

  return (
    <main>
      <div className="announcement"><span className="status-dot" /> Studio digital indépendant · Kinshasa, RDC <span className="announcement-right">Disponible pour de nouveaux projets <span aria-hidden="true">↗</span></span></div>
      <header className="site-header">
        <a className="brand" href="#accueil" aria-label="Armand Katalayi Digital Studio, accueil">
          <span className="brand-mark">AK<span>.</span></span>
          <span className="brand-name">ARMAND KATALAYI<small>DIGITAL STUDIO</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Navigation principale">
          <a href="#services">Services</a><a href="#approche">Notre approche</a><a href="#studio">Le studio</a><a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="#contact">Parlons de votre projet <span>↗</span></a>
        <a className="mobile-cta" href="#contact" aria-label="Contact">↗</a>
      </header>

      <section className="hero section-wrap" id="accueil">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> STRATÉGIE · CRÉATIVITÉ · TECHNOLOGIE</div>
          <h1>Le digital bien pensé.<br /><span>Des résultats</span><br />qui comptent.</h1>
          <p className="hero-description">Nous aidons les marques, les entreprises et les porteurs de projets à transformer leurs idées en expériences digitales utiles, cohérentes et mémorables.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">Démarrer un projet <span>↗</span></a>
            <a className="text-link" href="#services">Explorer nos services <span>↓</span></a>
          </div>
          <div className="hero-proof"><div className="proof-avatars"><span>A</span><span>K</span><span>+</span></div><p>Un interlocuteur engagé,<br /><strong>de l’idée à la réalisation.</strong></p></div>
        </div>
        <div className="hero-art" aria-label="Composition graphique abstraite" role="img">
          <div className="art-grid" />
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-core"><span>AK</span><small>IDEAS INTO IMPACT</small></div>
          <div className="art-tag tag-top"><span className="tag-dot" /> DIGITAL FIRST</div>
          <div className="art-tag tag-bottom">KINSHASA <span>·</span> EVERYWHERE</div>
          <div className="art-cross cross-one">✳</div><div className="art-cross cross-two">✧</div>
        </div>
      </section>

      <section className="trust-strip"><div className="trust-inner"><span>VOTRE PARTENAIRE POUR</span><strong>Visibilité</strong><i /> <strong>Image de marque</strong><i /> <strong>Solutions digitales</strong><i /> <strong>Automatisation</strong></div></section>

      <section className="services section-wrap" id="services">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> NOS EXPERTISES</div><h2>Les bons outils.<br /><span>La bonne direction.</span></h2></div><p>Un accompagnement transversal pour construire une présence digitale solide et faire avancer vos projets avec méthode.</p></div>
        <div className="service-grid">{services.map((service) => <article className="service-card" key={service.number}><div className="service-top"><span>{service.number}</span><span className="service-icon">{service.icon}</span></div><h3>{service.title}</h3><p>{service.text}</p><a href="#contact" aria-label={`Demander un devis pour ${service.title}`}>Discutons de votre besoin <span>↗</span></a></article>)}</div>
      </section>

      <section className="statement"><div className="statement-inner"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> NOTRE CONVICTION</div><p>La technologie n’est pas une fin. C’est un <em>levier</em> pour mieux communiquer, mieux servir et mieux entreprendre.</p><span className="statement-signature">ARMAND KATALAYI <span>— FONDATEUR</span></span></div><div className="statement-glow" /></section>

      <section className="approach section-wrap" id="approche"><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> NOTRE MÉTHODE</div><h2>De l’intention<br /><span>à l’impact.</span></h2></div><p>Un processus lisible, des échanges directs et des décisions prises en fonction de vos objectifs.</p></div><div className="steps-grid">{steps.map(([number,title,text]) => <article className="step" key={number}><span className="step-number">{number}</span><div className="step-line" /><h3>{title}</h3><p>{text}</p></article>)}</div></section>

      <section className="studio section-wrap" id="studio"><div className="studio-visual"><div className="studio-monogram">AK<span>.</span></div><div className="studio-caption">THINK CLEAR.<br />BUILD WITH PURPOSE.</div><div className="studio-ring" /></div><div className="studio-copy"><div className="eyebrow"><span className="eyebrow-line" /> LE STUDIO</div><h2>La vision d’un entrepreneur.<br /><span>La rigueur du digital.</span></h2><p>Armand Katalayi accompagne les entreprises, les marques et les porteurs d’idées dans leurs projets de communication et de transformation numérique. Une approche qui relie stratégie, création et technologie, avec une attention particulière portée à l’utilité et à la qualité d’exécution.</p><div className="studio-facts"><div><strong>Kinshasa</strong><span>Base opérationnelle</span></div><div><strong>Digital & créatif</strong><span>Domaines d’intervention</span></div></div><a className="text-link" href="#contact">Présenter votre projet <span>↗</span></a></div></section>

      <section className="contact" id="contact"><div className="contact-inner section-wrap"><div className="contact-copy"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> PASSER À L’ACTION</div><h2>Votre prochain projet<br />commence par <em>un échange.</em></h2><p>Décrivez votre besoin. Nous reviendrons vers vous pour discuter de la meilleure façon d’avancer.</p><div className="contact-direct"><span>CONTACT DIRECT</span><a href={whatsapp("Bonjour Armand, je souhaite discuter d’un projet.")}>WhatsApp <b>↗</b></a><a href="mailto:armandkatalayi1@gmail.com">E-mail <b>↗</b></a></div></div>
        <form className="contact-form" onSubmit={submit}><div className="form-heading"><strong>Parlons de votre projet</strong><span>Réponse via WhatsApp</span></div><label>Votre nom<input required minLength={2} value={form.name} onChange={(e) => setForm({...form,name:e.target.value})} placeholder="Comment vous appelez-vous ?" /></label><label>Votre adresse e-mail<input required type="email" value={form.email} onChange={(e) => setForm({...form,email:e.target.value})} placeholder="nom@entreprise.com" /></label><label>Service recherché<select value={form.service} onChange={(e) => setForm({...form,service:e.target.value})}>{services.map(s => <option key={s.number}>{s.title}</option>)}<option>Accompagnement de projet</option><option>Autre demande</option></select></label><label>Parlez-nous de votre besoin<textarea required minLength={10} rows={4} value={form.message} onChange={(e) => setForm({...form,message:e.target.value})} placeholder="Quel est votre objectif ? Quel résultat souhaitez-vous obtenir ?" /></label><button className="button button-primary form-submit" type="submit">Envoyer ma demande <span>↗</span></button>{sent && <p className="form-note" role="status">Votre demande a été préparée. Terminez l’envoi dans WhatsApp.</p>}<small className="privacy-note">Ce formulaire ouvre WhatsApp avec votre message. Aucune donnée n’est enregistrée sur ce site.</small></form>
      </div></section>

      <footer className="site-footer"><div className="footer-main"><a className="brand footer-brand" href="#accueil"><span className="brand-mark">AK<span>.</span></span><span className="brand-name">ARMAND KATALAYI<small>DIGITAL STUDIO</small></span></a><p>Le digital bien pensé.<br />Des résultats qui comptent.</p><div className="footer-social"><a href="https://www.instagram.com/armand_katalayi/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.youtube.com/@armand-katalayi" target="_blank" rel="noreferrer">YouTube ↗</a><a href="https://www.tiktok.com/@armand_katalayi" target="_blank" rel="noreferrer">TikTok ↗</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Armand Katalayi Digital Studio. Tous droits réservés.</span><span>Conçu à Kinshasa, RDC.</span><a href="#accueil">Retour en haut ↑</a></div></footer>
    </main>
  );
}
