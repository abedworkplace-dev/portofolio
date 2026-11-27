import { useEffect } from "react";
import { BsStars } from "react-icons/bs";
import {
  FiDownload,
  FiCheck,
  FiClock,
  FiShield,
  FiLayers,
  FiArrowLeft,
  FiArrowRight,
  FiCalendar,
  FiCode,
} from "react-icons/fi";
import {
  FaWhatsapp,
  FaEnvelope,
  FaPhoneVolume,
  FaLocationDot,
  FaCircleCheck,
} from "react-icons/fa6";
import "./DevisProfitio.css";

// Ajustez librement les lignes et montants ci-dessous si besoin
const PRESTATIONS = [
  {
    label: "Analyse des besoins et conception de la solution",
    amount: 90000,
  },
  {
    label: "Développement de la plateforme web et de son interface responsive",
    amount: 90000,
  },
  {
    label: "Développement backend, API et base de données",
    amount: 100000,
  },
  {
    label: "Gestion des produits et des stocks",
    amount: 50000,
  },
  {
    label:
      "Modules ventes, dépenses, utilisateurs, rapports & déploiement",
    amount: 170000,
  },
];

const FONCTIONNALITES = [
  {
    title: "Dashboard & statistiques",
    items: [
      "Vue globale des activités commerciales",
      "Suivi du chiffre d'affaires, dépenses et bénéfices",
      "Indicateurs clés de performance",
      "Visualisation des ventes et évolutions",
    ],
  },
  {
    title: "Gestion des produits & stocks",
    items: [
      "Ajout, modification et suppression de produits",
      "Gestion des catégories",
      "Suivi des niveaux de stock & alertes de stock faible",
      "Historique des mouvements de stock",
    ],
  },
  {
    title: "Gestion des ventes",
    items: [
      "Enregistrement et suivi des ventes",
      "Détail des articles vendus",
      "Calcul des montants",
      "Historique des transactions",
    ],
  },
  {
    title: "Gestion des dépenses",
    items: [
      "Enregistrement des dépenses",
      "Catégorisation des dépenses",
      "Suivi des dépenses et impact sur les résultats",
    ],
  },
  {
    title: "Gestion des utilisateurs",
    items: [
      "Authentification et sécurisation des accès",
      "Gestion des comptes utilisateurs",
      "Gestion des rôles et permissions de base",
    ],
  },
  {
    title: "Rapports & analyses",
    items: [
      "Synthèse des ventes et dépenses",
      "Analyse des performances",
      "Consultation des données par période",
      "Rapports récapitulatifs",
    ],
  },
  {
    title: "Interface & accessibilité",
    fullWidth: true,
    items: [
      "Interface responsive adaptée à tous les écrans",
      "Utilisation fluide sur smartphone, tablette et ordinateur",
      "Navigation intuitive et expérience utilisateur optimisée",
    ],
  },
];

const TECHNOLOGIES = [
  { group: "Frontend", value: "React.js, Vite, JavaScript" },
  { group: "Backend", value: "Node.js, Express.js" },
  { group: "Base de données", value: "MySQL ou PostgreSQL" },
  { group: "API", value: "API REST" },
  { group: "Versionnement", value: "Git / GitHub" },
  { group: "Déploiement", value: "Hébergement web / cloud adapté" },
];

const PLANNING = [
  { step: "01", phase: "Analyse et cadrage", duration: "3 à 5 jours" },
  { step: "02", phase: "Conception UI/UX", duration: "5 à 7 jours" },
  {
    step: "03",
    phase: "Développement frontend & backend",
    duration: "3 à 4 semaines",
  },
  { step: "04", phase: "Tests, corrections et validation", duration: "5 à 7 jours" },
  { step: "05", phase: "Déploiement et livraison", duration: "2 à 3 jours" },
];

const PAIEMENTS = [
  {
    step: "Étape 1 • Démarrage",
    pct: "40%",
    amount: "200 000 FCFA",
    desc: "À la validation du devis et au démarrage du projet",
  },
  {
    step: "Étape 2 • Avancement",
    pct: "30%",
    amount: "150 000 FCFA",
    desc: "À la présentation de la version intermédiaire",
  },
  {
    step: "Étape 3 • Clôture",
    pct: "30%",
    amount: "150 000 FCFA",
    desc: "À la livraison finale de la plateforme",
  },
];

const LIVRABLES = [
  "Plateforme web PROFITIO fonctionnelle",
  "Interface responsive pour ordinateur, tablette et mobile",
  "Backend et API fonctionnels",
  "Base de données structurée",
  "Code source du projet",
  "Déploiement de la solution",
  "Documentation technique et guide d'utilisation",
  "Session de prise en main et présentation de la plateforme",
];

const CONDITIONS = [
  "Le présent devis couvre le développement de la première version fonctionnelle de PROFITIO selon le périmètre décrit.",
  "Toute fonctionnalité supplémentaire ou modification majeure non prévue dans ce devis fera l'objet d'une estimation complémentaire.",
  "Les coûts d'hébergement, nom de domaine, services tiers, licences ou abonnements éventuels ne sont pas inclus dans le présent montant.",
  "Une période de garantie corrective de 30 jours après livraison est prévue pour les anomalies liées aux fonctionnalités développées.",
  "Les évolutions futures, maintenance continue et nouvelles fonctionnalités feront l'objet d'un contrat ou devis distinct.",
];

const formatFCFA = (amount) =>
  `${new Intl.NumberFormat("fr-FR").format(amount)} FCFA`;

function DevisProfitio() {
  const totalAmount = PRESTATIONS.reduce((sum, item) => sum + item.amount, 0);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Devis N° DEV-2026-004 — PROFITIO | Abed-Négo Kodjaou";

    let robotsMeta = document.querySelector('meta[name="robots"]');
    const previousRobots = robotsMeta ? robotsMeta.getAttribute("content") : null;

    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.setAttribute("name", "robots");
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute("content", "noindex, nofollow, noarchive");

    return () => {
      document.title = previousTitle;
      if (robotsMeta && previousRobots) {
        robotsMeta.setAttribute("content", previousRobots);
      }
    };
  }, []);

  const handlePrintPdf = () => {
    window.print();
  };

  const whatsappUrl = `https://wa.me/2290168364255?text=${encodeURIComponent(
    "Bonjour Abed-Négo, j'ai consulté le devis N° DEV-2026-004 pour la plateforme PROFITIO (500 000 FCFA) et je souhaite valider le démarrage du projet."
  )}`;

  return (
    <div className="devis-page">
      {/* Barre de navigation supérieure (masquée à l'impression PDF) */}
      <div className="devis-topbar no-print">
        <div className="devis-topbar-inner">
          <a href="/" className="devis-brand-link" title="Retour au portfolio">
            <span className="devis-back-circle">
              <FiArrowLeft />
            </span>
            <span className="devis-brand-logo">
              <span>A</span>bed
            </span>
          </a>

          <div className="devis-topbar-actions">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="devis-btn devis-btn-outline"
            >
              <FiDownload />
              <span>Télécharger PDF</span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="devis-btn devis-btn-primary"
            >
              <span>Valider sur WhatsApp</span>
              <span className="devis-btn-circle">
                <FaWhatsapp />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Feuille principale du devis */}
      <main className="devis-container">
        <article className="devis-sheet">
          {/* En-tête Hero du devis */}
          <div className="devis-hero">
            <div className="devis-hero-dots" aria-hidden="true"></div>

            <div className="devis-hero-top">
              <span className="devis-badge">
                <BsStars /> Proposition commerciale
              </span>
              <span className="devis-ref-pill">DEVIS N° DEV-2026-004</span>
            </div>

            <div className="devis-hero-main">
              <div className="devis-hero-titles">
                <h1 className="devis-main-title">
                  Plateforme de gestion commerciale <span>PROFITIO</span>
                </h1>
                <p className="devis-subtitle">
                  Conception et développement d'une solution web complète,
                  moderne et accessible sur ordinateur, tablette et smartphone.
                </p>
              </div>

              <div className="devis-meta-card">
                <div className="devis-meta-item">
                  <span>
                    <FiCalendar /> Date d'émission
                  </span>
                  <strong>27 novembre 2026</strong>
                </div>
                <div className="devis-meta-item">
                  <span>
                    <FiClock /> Validité du devis
                  </span>
                  <strong>15 jours</strong>
                </div>
                <div className="devis-meta-item">
                  <span>Client</span>
                  <strong className="client-tag">PROFITIO</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="devis-body">
            {/* Prestataire & Client */}
            <section className="devis-parties">
              <div className="party-card">
                <span className="party-label">Prestataire</span>
                <h3>Abed-Négo Kodjaou</h3>
                <p className="party-role">Développeur Web & Mobile Full Stack</p>
                <div className="party-contacts">
                  <span>
                    <FaLocationDot /> Cotonou, Bénin
                  </span>
                  <a href="tel:+2290168364255">
                    <FaPhoneVolume /> +229 01 68 36 42 55
                  </a>
                  <a href="mailto:abnegko@gmail.com">
                    <FaEnvelope /> abnegko@gmail.com
                  </a>
                </div>
              </div>

              <div className="party-card party-card-client">
                <span className="party-label">Client</span>
                <h3>PROFITIO</h3>
                <p className="party-role">
                  Solution digitale dédiée aux PME, boutiques & commerces
                </p>
                <p className="party-note">
                  Centralisation des ventes, suivi des stocks, maîtrise des
                  dépenses et pilotage de la rentabilité au quotidien.
                </p>
              </div>
            </section>

            {/* Bandeau chiffres clés */}
            <section className="devis-summary-strip">
              <div className="summary-item">
                <span className="summary-label">Budget total</span>
                <strong className="summary-value highlight">
                  {formatFCFA(totalAmount)}
                </strong>
              </div>
              <div className="summary-item">
                <span className="summary-label">Délai estimé</span>
                <strong className="summary-value">
                  <FiClock /> 6 à 8 semaines
                </strong>
              </div>
              <div className="summary-item">
                <span className="summary-label">Acompte (40%)</span>
                <strong className="summary-value">200 000 FCFA</strong>
              </div>
              <div className="summary-item">
                <span className="summary-label">Garantie</span>
                <strong className="summary-value">
                  <FiShield /> 30 jours
                </strong>
              </div>
            </section>

            {/* 1. Présentation du projet */}
            <section className="devis-section">
              <div className="devis-section-head">
                <span className="section-num">01</span>
                <h2>Présentation du projet</h2>
              </div>
              <div className="devis-prose">
                <p>
                  <strong>PROFITIO</strong> est une plateforme numérique de
                  gestion commerciale destinée aux PME, boutiques et commerces.
                  Elle permettra aux entreprises de centraliser leurs activités,
                  de suivre leurs performances et de mieux contrôler leurs
                  opérations quotidiennes.
                </p>
                <p>
                  L'objectif est de concevoir et développer une solution
                  accessible sur ordinateur, tablette et smartphone, offrant une
                  interface intuitive, moderne et adaptée aux besoins des
                  commerçants.
                </p>
              </div>
            </section>

            {/* 2. Périmètre des prestations */}
            <section className="devis-section">
              <div className="devis-section-head">
                <span className="section-num">02</span>
                <h2>Périmètre des prestations</h2>
              </div>

              <div className="pricing-list">
                <div className="pricing-list-head">
                  <span>Désignation</span>
                  <span>Montant</span>
                </div>
                {PRESTATIONS.map((item, idx) => (
                  <div key={idx} className="pricing-row">
                    <span className="pricing-label">{item.label}</span>
                    <strong className="pricing-amount">
                      {formatFCFA(item.amount)}
                    </strong>
                  </div>
                ))}
                <div className="pricing-total-row">
                  <span>Total de la prestation</span>
                  <strong>{formatFCFA(totalAmount)}</strong>
                </div>
              </div>
            </section>

            {/* 3. Fonctionnalités incluses */}
            <section className="devis-section">
              <div className="devis-section-head">
                <span className="section-num">03</span>
                <h2>Fonctionnalités incluses</h2>
              </div>

              <div className="features-grid">
                {FONCTIONNALITES.map((feat, idx) => (
                  <div
                    key={idx}
                    className={`feature-card ${
                      feat.fullWidth ? "feature-card-wide" : ""
                    }`}
                  >
                    <h4>
                      <span className="feature-icon-box">
                        <FiLayers />
                      </span>
                      {feat.title}
                    </h4>
                    <ul>
                      {feat.items.map((line, i) => (
                        <li key={i}>
                          <FaCircleCheck className="check-icon" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Technologies envisagées */}
            <section className="devis-section">
              <div className="devis-section-head">
                <span className="section-num">04</span>
                <h2>Technologies envisagées</h2>
              </div>

              <div className="tech-grid">
                {TECHNOLOGIES.map((tech, idx) => (
                  <div key={idx} className="tech-pill-card">
                    <small>
                      <FiCode /> {tech.group}
                    </small>
                    <strong>{tech.value}</strong>
                  </div>
                ))}
              </div>
              <p className="devis-footnote">
                Le choix définitif des technologies et de l'architecture sera
                confirmé lors de la phase de cadrage.
              </p>
            </section>

            {/* 5. Planning prévisionnel */}
            <section className="devis-section">
              <div className="devis-section-head">
                <span className="section-num">05</span>
                <h2>Planning prévisionnel</h2>
              </div>

              <div className="planning-list">
                {PLANNING.map((item, idx) => (
                  <div key={idx} className="planning-row">
                    <div className="planning-left">
                      <span className="planning-step">{item.step}</span>
                      <span className="planning-phase">{item.phase}</span>
                    </div>
                    <span className="planning-duration">{item.duration}</span>
                  </div>
                ))}
                <div className="planning-total">
                  <span>Durée globale estimée</span>
                  <strong>6 à 8 semaines</strong>
                </div>
              </div>
              <p className="devis-footnote">
                Le calendrier commencera à compter de la validation du devis et
                de la réception de l'acompte.
              </p>
            </section>

            {/* 6. Modalités de paiement */}
            <section className="devis-section">
              <div className="devis-section-head">
                <span className="section-num">06</span>
                <h2>Modalités de paiement</h2>
              </div>

              <div className="payment-grid">
                {PAIEMENTS.map((pay, idx) => (
                  <div key={idx} className="payment-card">
                    <span className="payment-step">{pay.step}</span>
                    <div className="payment-top">
                      <span className="payment-pct">{pay.pct}</span>
                      <strong>{pay.amount}</strong>
                    </div>
                    <p>{pay.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 7. Livrables & 8. Conditions */}
            <section className="devis-two-cols">
              <div className="devis-section info-panel">
                <div className="devis-section-head">
                  <span className="section-num">07</span>
                  <h2>Livrables</h2>
                </div>
                <ul className="devis-checklist">
                  {LIVRABLES.map((item, idx) => (
                    <li key={idx}>
                      <FiCheck className="check-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="devis-section info-panel">
                <div className="devis-section-head">
                  <span className="section-num">08</span>
                  <h2>Conditions et précisions</h2>
                </div>
                <ul className="devis-bullets">
                  {CONDITIONS.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 9. Validation finale (sans bloc de signature client) */}
            <section className="devis-closing-card">
              <div className="closing-left">
                <span className="closing-badge">Montant total arrêté</span>
                <div className="closing-amount">{formatFCFA(totalAmount)}</div>
                <p className="closing-words">
                  Arrêté le présent devis à la somme de{" "}
                  <strong>cinq cent mille francs CFA</strong>.
                </p>
                <p className="closing-issuer">
                  Émis par <strong>Abed-Négo Kodjaou</strong> • Développeur Web
                  & Mobile Full Stack • Cotonou, Bénin
                </p>
              </div>

              <div className="closing-actions no-print">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="devis-btn devis-btn-primary devis-btn-lg"
                >
                  <span>Démarrer le projet sur WhatsApp</span>
                  <span className="devis-btn-circle">
                    <FiArrowRight />
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="devis-btn devis-btn-outline devis-btn-lg"
                >
                  <FiDownload />
                  <span>Enregistrer en PDF</span>
                </button>
              </div>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}

export default DevisProfitio;