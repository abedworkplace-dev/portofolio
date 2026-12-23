import { useState, useRef, useEffect } from 'react'
import './App.css'
import './responsive.css'
import { IoCodeSlashOutline } from "react-icons/io5";

import { HiMiniBars3BottomRight, HiXMark } from "react-icons/hi2";
import { FaLocationDot, FaPhoneVolume, FaLinkedin } from "react-icons/fa6";
import { TbBrandReactNative } from "react-icons/tb";
import { IoPhonePortraitOutline } from "react-icons/io5";
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { IoIosArrowRoundForward } from "react-icons/io";
import { CiGlobe } from "react-icons/ci";
import mixitup from "mixitup";
import { SiGit, SiGmail } from "react-icons/si";
import { FaTimes, FaChevronDown } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import Swal from 'sweetalert2';
import { GoArrowRight } from "react-icons/go";
import { MdLocationPin } from "react-icons/md";
import { BiSolidQuoteAltLeft } from "react-icons/bi";
import { IoStar } from "react-icons/io5";
import { BsStars } from "react-icons/bs";
import axios from "axios";
import {
  FiSmartphone,
  FiArrowRight,
  FiArrowUpRight,
  FiGrid,
  FiDownload,
  FiAward,
  FiZap,
  FiLayers,
  FiUsers,
  FiCheckCircle,
  FiPlus,
  FiClock
} from "react-icons/fi";

import {
  FaEnvelope,
  FaPaperPlane,
  FaWhatsapp
} from "react-icons/fa6";
import {
  FaCircleCheck
} from "react-icons/fa6";
import {
  LuPalette,
  LuMapPin,
  LuGraduationCap,
  LuBriefcase,
  LuTarget,
  LuUserCheck,
  LuLanguages
} from "react-icons/lu";
import { AiOutlineDatabase } from "react-icons/ai";
import {
  FaLock,
  FaLink,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaFacebookF,
  FaInstagram,
  FaHtml5,
  FaCss3Alt,
  FaJs
} from "react-icons/fa";
import {
  SiWordpress,
  SiReact,
  SiVite,
  SiVercel,
  SiGithub,
  SiPhp,
  SiExpress,
  SiNodedotjs,
  SiMysql,
  SiTailwindcss,
  SiExpo
} from "react-icons/si";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
















function App() {



  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  const [activeStack, setActiveStack] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const link1 = useRef(null)
  const link2 = useRef(null)
  const link3 = useRef(null)
  const link4 = useRef(null)
  const link5 = useRef(null)

  const [hasStarted, setHasStarted] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [organization, setOrganization] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [progress, setProgress] = useState(0);


  // Gestion du Preloader
  useEffect(() => {
    let pageLoaded = document.readyState === "complete";
    let t1, t2;

    const onLoad = () => {
      pageLoaded = true;
    };

    if (!pageLoaded) {
      window.addEventListener("load", onLoad);
    }

    const startTime = Date.now();
    const minDuration = 1400; // Durée minimale fluide (1.4s)

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const timeRatio = Math.min(elapsed / minDuration, 1);

      if (pageLoaded && timeRatio >= 1) {
        setProgress(100);
        clearInterval(interval);
        t1 = setTimeout(() => setIsFadingOut(true), 200);
        t2 = setTimeout(() => setIsLoading(false), 800);
      } else {
        const target = Math.min(Math.floor(timeRatio * 92), 92);
        setProgress((prev) => (target > prev ? target : prev));
      }
    }, 30);

    return () => {
      clearInterval(interval);
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  // Bloque le scroll pendant le chargement ou quand le menu mobile est ouvert
  useEffect(() => {
    if (menuOpen || isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [menuOpen, isLoading]);

  if (inView && !hasStarted) {
    setHasStarted(true);
  }

  // x / y en % — color = couleur officielle de la marque
  const STACKS_DATA = [
    { id: 1, name: "React.js", role: "Frontend", x: 32, y: 14, color: "#149ECA", icon: <SiReact /> },
    { id: 2, name: "Node.js", role: "Backend", x: 68, y: 14, color: "#5FA04E", icon: <SiNodedotjs /> },
    { id: 3, name: "React Native", role: "Mobile", x: 14, y: 36, color: "#149ECA", icon: <TbBrandReactNative /> },
    { id: 4, name: "MySQL", role: "Database", x: 86, y: 36, color: "#00758F", icon: <SiMysql /> },
    { id: 5, name: "PHP", role: "Backend", x: 14, y: 64, color: "#777BB3", icon: <SiPhp /> },
    { id: 6, name: "Express", role: "API / Framework", x: 86, y: 64, color: "#111111", icon: <SiExpress /> },
    { id: 7, name: "Tailwind CSS", role: "Styling / UI", x: 32, y: 86, color: "#06B6D4", icon: <SiTailwindcss /> },
    { id: 8, name: "Git", role: "Version Control", x: 68, y: 86, color: "#ce3c13", icon: <SiGit /> },
  ];

  const [visible, setVisible] = useState(false);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const wrapperRef = useRef(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const ro = new ResizeObserver(([entry]) =>
      setSize({
        w: entry.contentRect.width,
        h: entry.contentRect.height,
      })
    );
    ro.observe(el);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);

    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const cx = size.w / 2;
  const cy = size.h / 2;

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [menuOpen]);

  const handleMenuClick = (e, ref) => {
    e.preventDefault();
    setMenuOpen(false);
    setTimeout(() => {
      ref.current.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  // État pour le filtre portfolio
  const [filter, setFilter] = useState("all");

  const projectsData = [
    {
      id: 1,
      title: "Central Luxe",
      category: "web",
      categoryLabel: "Boutique en ligne",
      role: "Développement Full Stack",
      year: "2026",
      status: "En cours de développement",
      description: "Développement Full Stack d'une boutique de montres avec une interface moderne, un back-office d'administration et une API REST connectée à une base de données MySQL pour la gestion des produits et des commandes.",
      stacks: ["React.js", "Redux", "CSS", "Axios", "Node.js", "Express.js", "MySQL"],
      image: "/images/central-luxe.webp",
      link: "https://centrale-luxe.vercel.app/"
    },
    {
      id: 2,
      title: "Localia",
      category: "web",
      categoryLabel: "Plateforme Web",
      role: "Développement Full Stack",
      year: "2026",
      status: "En cours de développement",
      description: "Conception et développement d'une plateforme web moderne avec une interface fluide, une architecture structurée et des fonctionnalités adaptées aux besoins des utilisateurs.",
      stacks: ["React.js", "Node.js", "Express.js", "MySQL"],
      image: "/images/localia.webp",
      link: "https://localia-seven.vercel.app" // <-- Pense à mettre le vrai lien de Localia ici
    },
    {
      id: 3,
      title: "ICC Occitanie",
      category: "web",
      categoryLabel: "Plateforme Événementielle",
      role: "Développement web & Intégration UI",
      year: "2025",
      status: "En production",
      description: "Plateforme web complète avec agenda dynamique des rassemblements, streaming des cultes et système de réservation en ligne.",
      stacks: ["HTML5", "CSS3", "JavaScript", "PHP"],
      image: "/images/icc.webp",
      link: "https://iccoccitanie.com/"
    },
    {
      id: 4,
      title: "Médiatique International",
      category: "web",
      categoryLabel: "Cabinet Stratégique",
      role: "Développement web",
      year: "2025",
      status: "En ligne",
      description: "Site de référence pour un cabinet de conseil en influence et leadership stratégique auprès de décideurs internationaux.",
      stacks: ["HTML5", "CSS3", "JavaScript", "PHP"],
      image: "/images/mediatique.webp",
      link: "https://limegreen-tapir-822899.hostingersite.com/"
    },
    {
      id: 5,
      title: "One Piece Invest",
      category: "web",
      categoryLabel: "Corporate & Négoce",
      role: "Développement web & Intégration UI",
      year: "2025",
      status: "En production",
      description: "Portail institutionnel sécurisé pour un bureau d’achat et d’exportation de métaux précieux mettant en avant l'éthique et la traçabilité.",
      stacks: ["HTML5", "CSS3", "JavaScript", "PHP"],
      image: "/images/onepiece.webp",
      link: "https://onepieceinvest.com/"
    }
  ];

  const countAll = projectsData.length;
  const countWeb = projectsData.filter((p) => p.category === "web").length;
  const countMobile = projectsData.filter((p) => p.category === "mobile").length;

  const filteredProjects = filter === "all"
    ? projectsData
    : projectsData.filter((p) => p.category === filter);

  const [openProjectIds, setOpenProjectIds] = useState({});

  const toggleProjectDesc = (id) => {
    setOpenProjectIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };


  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    setIsSending(true);
    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

    try {
      const response = await axios.post(`${API_URL}/api/contact`, {
        name,
        email,
        organization,
        service,
        message: organization
          ? `Organisation : ${organization}\n\n${message}`
          : message,
      });

      if (response.data.success) {
        Swal.fire({
          title: "MESSAGE ENVOYÉ",
          text: "Merci ! Votre message a bien été envoyé, je vous répondrai dans les plus brefs délais.",
          icon: "success",
          confirmButtonText: "OK",
          background: "rgb(253, 245, 236)",
          color: "#101010",
          buttonsStyling: false,
          customClass: {
            confirmButton: "my-custom-btn",
          },
        });

        setName("");
        setEmail("");
        setOrganization("");
        setService("");
        setMessage("");
      }
    } catch (error) {
      const errMsg =
        error.response?.data?.message ||
        "Impossible d'envoyer le message pour le moment. Merci de réessayer !";

      Swal.fire({
        title: "ERREUR",
        text: errMsg,
        icon: "error",
        confirmButtonText: "OK",
        background: "rgb(253, 245, 236)",
        color: "#101010",
        buttonsStyling: false,
        customClass: {
          confirmButton: "my-custom-btn",
        },
      });
    } finally {
      setIsSending(false);
    }
  };



  // 1. À ajouter avec tes autres refs dans App()
  const visitNotifiedRef = useRef(false);

  // 2. À ajouter avec tes autres useEffect dans App()
  useEffect(() => {
    // Optionnel : décommente la ligne suivante pour ne pas recevoir de mail quand tu développes en local
    // if (import.meta.env.DEV) return;

    if (visitNotifiedRef.current || sessionStorage.getItem("visit_notified")) {
      return;
    }

    visitNotifiedRef.current = true;
    sessionStorage.setItem("visit_notified", "true");

    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

    axios
      .post(`${API_URL}/api/visit`, {
        page: window.location.href,
        referrer: document.referrer || "Accès direct",
        language: navigator.language || "Inconnue",
        platform: navigator.platform || "Inconnu",
        screen: `${window.screen.width}x${window.screen.height}`,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Inconnu",
        userAgent: navigator.userAgent,
      })
      .catch(() => {
        // On ignore silencieusement les erreurs pour ne pas impacter l'expérience visiteur
      });
  }, []);


  const LovableIcon = () => (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="lovableBrandGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1E52F1" />
          <stop offset="50%" stopColor="#EA8AAB" />
          <stop offset="100%" stopColor="#FE4230" />
        </linearGradient>
      </defs>
      <path
        d="M12 21C12 21 3 15.36 3 8.8C3 5.8 5.4 3.5 8.2 3.5C10 3.5 11.4 4.4 12 5.6C12.6 4.4 14 3.5 15.8 3.5C18.6 3.5 21 5.8 21 8.8C21 15.36 12 21 12 21Z"
        fill="url(#lovableBrandGrad)"
      />
    </svg>
  );

  const MARQUEE_SKILLS = [
    { name: "React.js", color: "#149ECA", icon: <SiReact /> },
    { name: "React Native", color: "#149ECA", icon: <TbBrandReactNative /> },
    { name: "Expo", color: "#1C2024", icon: <SiExpo /> },
    { name: "Lovable", color: "#FE4230", icon: <LovableIcon /> },
    { name: "Node.js", color: "#5FA04E", icon: <SiNodedotjs /> },
    { name: "Express.js", color: "#111111", icon: <SiExpress /> },
    { name: "MySQL", color: "#00758F", icon: <SiMysql /> },
    { name: "PHP", color: "#777BB3", icon: <SiPhp /> },
    { name: "JavaScript", color: "#EAB308", icon: <FaJs /> },
    { name: "HTML5", color: "#E34F26", icon: <FaHtml5 /> },
    { name: "CSS3", color: "#1572B6", icon: <FaCss3Alt /> },
    { name: "Tailwind CSS", color: "#06B6D4", icon: <SiTailwindcss /> },
    { name: "Vite", color: "#646CFF", icon: <SiVite /> },
    { name: "Git", color: "#F05032", icon: <SiGit /> },
    { name: "GitHub", color: "#181717", icon: <SiGithub /> },
  ];



  return (


    <div>
      {/*isLoading && (
        <div className={`preloader ${isFadingOut ? "fade-out" : ""}`} aria-hidden="true">
          <div className="preloader-glow"></div>

          <div className="preloader-content">
            <div className="preloader-logo">
              <span>A</span>bed<span className="preloader-dot">.</span>
            </div>

            <p className="preloader-subtitle">Développeur Web & Mobile</p>

            <div className="preloader-bar-wrap">
              <div
                className="preloader-bar-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <span className="preloader-percent">{progress}%</span>
          </div>
        </div>
      )*/}

      <header className={`${isScrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`.trim()}>
        <div className="container">
          <nav>
            {/* Logo image */}
            <a
              href="#top"
              className="logo"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              aria-label="Accueil - Abed"
            >
              <img
                src="/images/logo.png"
                alt="Logo Abed"
                className="logo-img logo-dark"
              />
              <img
                src="/images/logo-white.png"
                alt="Logo Abed"
                className="logo-img logo-white"
              />
            </a>

            {/* Liens de navigation */}
            <div className="links">
              <ul>
                <li><a href="#services" onClick={(e) => { e.preventDefault(); link1.current?.scrollIntoView({ behavior: "smooth" }) }}>Services</a></li>
                <li><a href="#about" onClick={(e) => { e.preventDefault(); link2.current?.scrollIntoView({ behavior: "smooth" }) }}>À propos</a></li>
                <li>
                  <a
                    href="#parcours"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById("parcours")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Parcours
                  </a>
                </li>
                <li><a href="#portfolio" onClick={(e) => { e.preventDefault(); link3.current?.scrollIntoView({ behavior: "smooth" }) }}>Portfolio</a></li>
                <li><a href="#contact" onClick={(e) => { e.preventDefault(); link5.current?.scrollIntoView({ behavior: "smooth" }) }}>Contact</a></li>
              </ul>
            </div>

            <div className="btn-menu">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); link5.current?.scrollIntoView({ behavior: "smooth" }) }}
                className="btn-primary"
              >
                Me contacter
              </a>

              {/*
              <a
                href="pdf/cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                download
              >
                Mon CV
              </a>
              */}

              <button
                className="btn-burger"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Menu"
              >
                {menuOpen ? <FaTimes className="i" /> : <HiMiniBars3BottomRight className="i" />}
              </button>
            </div>
          </nav>
        </div>

        {/* Menu mobile dropdown */}
        <div className={`mobile-dropdown-menu ${menuOpen ? 'active' : ''}`}>
          <div className="container">
            <div className="mobile-dropdown-content">
              <ul>
                <li><a href="#services" onClick={(e) => handleMenuClick(e, link1)}>Services</a></li>
                <li><a href="#about" onClick={(e) => handleMenuClick(e, link2)}>À propos</a></li>
                <li>
                  <a
                    href="#parcours"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById("parcours")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Parcours
                  </a>
                </li>
                <li><a href="#portfolio" onClick={(e) => handleMenuClick(e, link3)}>Portfolio</a></li>
                <li><a href="#contact" onClick={(e) => handleMenuClick(e, link5)}>Contact</a></li>
              </ul>

              <div className="mobile-dropdown-footer">
                <div className="mobile-dropdown-actions">
                  <a
                    href="#contact"
                    onClick={(e) => handleMenuClick(e, link5)}
                    className="btn-primary"
                  >
                    Me contacter
                  </a>
                  <a
                    href="pdf/cv.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    download
                  >
                    Télécharger mon CV
                  </a>
                </div>
                <div className="mobile-social">
                  <a href="https://www.linkedin.com/in/abed-négo-kodjaou" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
                  <a href=""><FaFacebookF /></a>
                  <a href="https://www.instagram.com/abeddev229/" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">


          <h1 className="hero-title">
            Je transforme vos idées
            <span> en solutions web et mobiles</span>
          </h1>

          <p className="hero-desc">
            Je conçois et développe des plateformes web, APIs et applications
            mobiles modernes pour transformer vos idées en outils fiables et
            performants.
          </p>

          <div className="hero-actions">
            <a
              href="https://wa.me/+2290168364255"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Discutons de votre projet
            </a>
            <a
              href="#portfolio"
              onClick={(e) => {
                e.preventDefault();
                link3.current?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-secondary"
            >
              Découvrir mon portfolio
            </a>
          </div>

          <div className="hero-features">
            <div className="hero-feature-item">
              <span className="hero-feature-icon">
                <IoCodeSlashOutline />
              </span>
              <div className="hero-feature-text">
                <h4>Développement</h4>
                <p>Web &amp; mobile</p>
              </div>
            </div>

            <span className="hero-feature-divider" aria-hidden="true"></span>

            <div className="hero-feature-item">
              <span className="hero-feature-icon">
                <LuPalette />
              </span>
              <div className="hero-feature-text">
                <h4>UI/UX Design</h4>
                <p>Interfaces intuitives</p>
              </div>
            </div>

            <span className="hero-feature-divider" aria-hidden="true"></span>

            <div className="hero-feature-item">
              <span className="hero-feature-icon">
                <FiZap />
              </span>
              <div className="hero-feature-text">
                <h4>Performance</h4>
                <p>Solutions optimisées</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BANDE PASSANTE SKILLS */}
      <section className="skills-marquee-section" aria-label="Compétences techniques">
        <div className="skills-marquee">
          <div className="skills-marquee-track">
            <div className="skills-marquee-group">
              {MARQUEE_SKILLS.map((skill, idx) => (
                <div className="skills-marquee-item" key={`s1-${idx}`}>
                  <span
                    className="skills-marquee-icon"
                    style={{ color: skill.color }}
                  >
                    {skill.icon}
                  </span>
                  <span className="skills-marquee-name">{skill.name}</span>
                </div>
              ))}
            </div>

            {/* Copie identique pour une boucle infinie fluide sans saut */}
            <div className="skills-marquee-group" aria-hidden="true">
              {MARQUEE_SKILLS.map((skill, idx) => (
                <div className="skills-marquee-item" key={`s2-${idx}`}>
                  <span
                    className="skills-marquee-icon"
                    style={{ color: skill.color }}
                  >
                    {skill.icon}
                  </span>
                  <span className="skills-marquee-name">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services" id="services" ref={link1}>
        <div className="container">
          <div className="services-header">
            <div className="title-content">
              <h2 className="title">
                Des solutions <span>sur mesure</span>
              </h2>
            </div>

            {/* Pagination placée à la fin de la ligne du titre */}
            <div className="services-pagination"></div>
          </div>

          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            grabCursor={true}
            rewind={true}
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              el: ".services-pagination",
              clickable: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 24,
              },
              1025: {
                slidesPerView: 3,
                spaceBetween: 32,
              },
            }}
            className="services-swiper"
          >
            {/* 01 - Développement Web */}
            <SwiperSlide>
              <article className="service-card-clean">
                <div className="service-media">
                  <img
                    src="/images/web.webp"
                    alt="Développement d'applications web"
                    loading="lazy"
                  />
                </div>

                <div className="service-meta">
                  <span className="service-num">01</span>
                  <span className="service-line" aria-hidden="true"></span>
                </div>

                <h3>Développement Web</h3>
                <p>
                  Conception et développement d’applications web complètes,
                  modernes et rapides, du frontend React jusqu’à
                  l’administration métier.
                </p>

                <a
                  href="#contact"
                  className="btn-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    setService("web");
                    link5.current?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Démarrer un projet web
                </a>
              </article>
            </SwiperSlide>

            {/* 02 - Développement Mobile */}
            <SwiperSlide>
              <article className="service-card-clean">
                <div className="service-media">
                  <img
                    src="/images/mobile.webp"
                    alt="Développement d'applications mobiles"
                    loading="lazy"
                  />
                </div>

                <div className="service-meta">
                  <span className="service-num">02</span>
                  <span className="service-line" aria-hidden="true"></span>
                </div>

                <h3>Développement Mobile</h3>
                <p>
                  Création d’applications mobiles fluides et intuitives sur
                  Android et iOS avec React Native, pensées pour offrir une
                  expérience optimale.
                </p>

                <a
                  href="#contact"
                  className="btn-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    setService("mobile");
                    link5.current?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Créer votre app
                </a>
              </article>
            </SwiperSlide>

            {/* 03 - UI/UX Integration */}
            <SwiperSlide>
              <article className="service-card-clean">
                <div className="service-media">
                  <img
                    src="/images/ui.webp"
                    alt="Intégration UI/UX"
                    loading="lazy"
                  />
                </div>

                <div className="service-meta">
                  <span className="service-num">03</span>
                  <span className="service-line" aria-hidden="true"></span>
                </div>

                <h3>UI/UX Integration</h3>
                <p>
                  Transformation fidèle et pixel-perfect de vos maquettes Figma
                  en interfaces modernes, responsives et agréables à parcourir.
                </p>

                <a
                  href="#contact"
                  className="btn-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    setService("uiux");
                    link5.current?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Intégrer votre design
                </a>
              </article>
            </SwiperSlide>

            {/* 04 - API & Backend */}
            <SwiperSlide>
              <article className="service-card-clean">
                <div className="service-media">
                  <img
                    src="/images/api.webp"
                    alt="API REST et architecture backend"
                    loading="lazy"
                  />
                </div>

                <div className="service-meta">
                  <span className="service-num">04</span>
                  <span className="service-line" aria-hidden="true"></span>
                </div>

                <h3>API &amp; Backend</h3>
                <p>
                  Architecture et développement d’APIs REST sécurisées (Node.js,
                  Express, PHP) connectées à des bases de données MySQL fiables.
                </p>

                <a
                  href="#contact"
                  className="btn-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    setService("api");
                    link5.current?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Concevoir votre API
                </a>
              </article>
            </SwiperSlide>
          </Swiper>
        </div>
      </section>

      {/* À PROPOS + PARCOURS FUSIONNÉS */}
      <section className="about-section" id="about" ref={link2}>
        <div className="container">
          {/* Partie 1 : Portrait + Présentation + Stats + Boutons */}
          <div className="about-grid">
            {/* Colonne Gauche : Cadre Figma sans fond + image remontée avec filtre bas */}
            <div className="about-visual">
              <div className="about-frame-box">
                <div className="about-frame-inner">
                  <img
                    src="/images/abed.webp"
                    alt="Kodjaou Abed-Négo"
                    className="about-frame-img"
                  />
                  <span className="about-frame-fade" aria-hidden="true"></span>
                </div>

                <span className="about-frame-border" aria-hidden="true"></span>

                <span className="frame-corner corner-tl" aria-hidden="true"></span>
                <span className="frame-corner corner-tr" aria-hidden="true"></span>
                <span className="frame-corner corner-bl" aria-hidden="true"></span>
                <span className="frame-corner corner-br" aria-hidden="true"></span>

                <div className="frame-cursor-wrap" aria-hidden="true">
                  <svg
                    className="frame-cursor-arrow"
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M20.5056 10.7754C21.1225 10.5355 21.431 10.4155 21.5176 10.2459C21.5926 10.099 21.5903 9.92446 21.5115 9.77954C21.4205 9.61226 21.109 9.50044 20.486 9.2768L4.59629 3.5728C4.0866 3.38983 3.83175 3.29835 3.66514 3.35605C3.52029 3.40621 3.40645 3.52004 3.35629 3.6649C3.29859 3.8315 3.39008 4.08635 3.57304 4.59605L9.277 20.4858C9.50064 21.1088 9.61246 21.4203 9.77973 21.5113C9.92465 21.5901 10.0991 21.5924 10.2461 21.5174C10.4157 21.4308 10.5356 21.1223 10.7756 20.5054L13.3724 13.8278C13.4194 13.707 13.4429 13.6466 13.4792 13.5957C13.5114 13.5506 13.5508 13.5112 13.5959 13.479C13.6468 13.4427 13.7072 13.4192 13.828 13.3722L20.5056 10.7754Z"
                      fill="#ce3c13"
                      stroke="#ffffff"
                      strokeWidth="1.4"
                    />
                  </svg>
                  <div className="frame-cursor-label">Design Premium</div>
                </div>
              </div>
            </div>

            {/* Colonne Droite : Titre adapté (Profil + Parcours) */}
            <div className="about-info">
              <h2 className="about-title">
                À propos de moi{" "}
                <span>et de mon parcours</span>
              </h2>

              <p className="about-lead">
                Je suis <strong>Kodjaou Abed-Négo</strong>, développeur web et
                mobile fullstack basé au Bénin. Chaque projet mérite une solution
                fiable, rapide et bien pensée. J’allie code propre, sens du
                détail UI/UX et architecture solide pour transformer vos idées en
                produits numériques durables.
              </p>

              <div className="about-stats-row">
                <div className="about-stat-item">
                  <div className="about-stat-top">
                    <span className="about-stat-icon">
                      <FiLayers />
                    </span>
                  </div>
                  <span className="about-stat-label">+6 Projets <br className='br-none' /> livrés</span>
                </div>

                <div className="about-stat-item">
                  <div className="about-stat-top">
                    <span className="about-stat-icon">
                      <FiUsers />
                    </span>
                  </div>
                  <span className="about-stat-label">4 Clients satisfaits</span>
                </div>

                <div className="about-stat-item">
                  <div className="about-stat-top">
                    <span className="about-stat-icon">
                      <FiCheckCircle />
                    </span>
                  </div>
                  <span className="about-stat-label">100% Code sur mesure</span>
                </div>
              </div>

              <div className="about-actions">
                <a
                  href="#contact"
                  className="btn-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    link5.current?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Travailler avec moi
                </a>

                <a
                  href="pdf/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  download
                >
                  Mon CV
                </a>
              </div>
            </div>
          </div>

          {/* Partie 2 : Parcours épinglé dans la même section */}
          <div className="journey-cards-grid" id="parcours">
            <svg
              className="journey-connectors"
              viewBox="0 0 1000 920"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Cadre 1 -> Cadre 2 */}
              <path
                d="M 425 125 C 505 125, 495 205, 575 205"
                stroke="rgba(206, 60, 19, 0.35)"
                strokeWidth="1.4"
              />
              {/* Cadre 2 -> Cadre 3 */}
              <path
                d="M 575 265 C 495 265, 505 440, 425 440"
                stroke="rgba(206, 60, 19, 0.35)"
                strokeWidth="1.4"
              />
              {/* Cadre 3 -> Cadre 4 */}
              <path
                d="M 425 505 C 505 505, 495 565, 575 565"
                stroke="rgba(206, 60, 19, 0.35)"
                strokeWidth="1.4"
              />
              {/* Cadre 4 -> Cadre 5 */}
              <path
                d="M 575 620 C 495 620, 505 785, 425 785"
                stroke="rgba(206, 60, 19, 0.35)"
                strokeWidth="1.4"
              />
            </svg>

            {/* 01 - Baccalauréat */}
            <article className="pin-card pin-card-1">
              <span className="pushpin" aria-hidden="true"></span>
              <div className="pin-card-inner">
                <div className="pin-card-head">
                  <span className="pin-num">01</span>
                  <div className="pin-company-badge">
                    <span>Porto-Novo</span>
                  </div>
                </div>
                <h3 className="pin-title">Baccalauréat Scientifique</h3>
                <span className="pin-meta">2021</span>
                <p className="pin-desc">
                  Obtention du Baccalauréat scientifique, point de départ de mon
                  orientation vers l’informatique, la logique algorithmique et
                  le génie logiciel.
                </p>
              </div>
            </article>

            {/* 02 - Licence HECM */}
            <article className="pin-card pin-card-2">
              <span className="pushpin" aria-hidden="true"></span>
              <div className="pin-card-inner">
                <div className="pin-card-head">
                  <span className="pin-num">02</span>
                  <div className="pin-company-badge">
                    <span>HECM Calavi</span>
                  </div>
                </div>
                <h3 className="pin-title">Licence Informatique &amp; Logiciel</h3>
                <span className="pin-meta">2021 – 2024</span>
                <p className="pin-desc">
                  Formation approfondie en algorithmique avancée, modélisation
                  (Merise / UML), programmation orientée objet et bases de
                  données.
                </p>
              </div>
            </article>

            {/* 03 - Stage PAA */}
            <article className="pin-card pin-card-3">
              <span className="pushpin" aria-hidden="true"></span>
              <div className="pin-card-inner">
                <div className="pin-card-head">
                  <span className="pin-num">03</span>
                  <div className="pin-company-badge">
                    <img
                      src="https://publicaffairsafrica.com/assets/img/logo/favicon.png"
                      alt="Logo PAA"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <span>Public affairs africa</span>
                  </div>
                </div>
                <h3 className="pin-title">Stage Développeur Web</h3>
                <span className="pin-meta">Mai 2025 – Déc 2025</span>
                <p className="pin-desc">
                  Intégration fidèle de maquettes Figma en interfaces modernes et
                  responsives, optimisation des performances et pratique Git en
                  équipe.
                </p>
              </div>
            </article>

            {/* 04 - Développeur Web Junior PAA */}
            <article className="pin-card pin-card-4">
              <span className="pushpin" aria-hidden="true"></span>
              <div className="pin-card-inner">
                <div className="pin-card-head">
                  <span className="pin-num">04</span>
                  <div className="pin-company-badge">
                    <img
                      src="https://publicaffairsafrica.com/assets/img/logo/favicon.png"
                      alt="Logo PAA"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <span>Public affairs africa</span>
                  </div>
                </div>
                <h3 className="pin-title">Développeur Web Junior</h3>
                <span className="pin-meta">Déc 2025 – Déc 2026</span>
                <p className="pin-desc">
                  Conception et maintenance d’applications web complètes,
                  développement d’APIs REST connectées à MySQL et collaboration
                  agile produit &amp; design.
                </p>
              </div>
            </article>

            {/* 05 - Cadre final Recruteurs / Entreprises */}
            <article className="pin-card pin-card-5 pin-card-finish">
              <span className="pushpin" aria-hidden="true"></span>
              <div className="pin-card-inner">
                <div className="pin-card-head">
                  <span className="pin-num">05</span>
                </div>
                <h3 className="pin-title">Soyez les prochains à m’engager</h3>
                <p className="pin-desc">
                  Vous recrutez un développeur web &amp; mobile fullstack
                  rigoureux, autonome et habitué au travail en équipe ? Je suis
                  prêt à rejoindre vos équipes techniques pour contribuer à vos
                  produits.
                </p>
                <div className="pin-finish-action">
                  <a
                    href="#contact"
                    className="btn-primary"
                    onClick={(e) => {
                      e.preventDefault();
                      link5.current?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Planifier un entretien
                  </a>

                  <a
                    href="pdf/cv.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    download
                  >
                    Mon CV
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="portfolio-section" id="portfolio" ref={link3}>
        <div className="container">
          <div className="portfolio-header">
            <div className="title-content">
              <h2 className="title">
                Des projets <span>conçus pour impacter</span>
              </h2>
            </div>

            <div className="portfolio-segmented-tabs">
              <button
                type="button"
                className={`tab-btn ${filter === "all" ? "active" : ""}`}
                onClick={() => setFilter("all")}
              >
                <span>Tous</span>
              </button>
              <button
                type="button"
                className={`tab-btn ${filter === "web" ? "active" : ""}`}
                onClick={() => setFilter("web")}
              >
                <span>Web</span>
              </button>
              <button
                type="button"
                className={`tab-btn ${filter === "mobile" ? "active" : ""}`}
                onClick={() => setFilter("mobile")}
              >
                <span>Mobile</span>
              </button>
            </div>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="portfolio-notch-grid">
              {filteredProjects.map((project) => {
                const isOpen = !!openProjectIds[project.id];

                return (
                  <article key={project.id} className="portfolio-notch-card">
                    {/* L'image + le bouton orange restent cliquables pour ouvrir le site */}
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="portfolio-notch-media"
                      aria-label={`Voir le projet ${project.title}`}
                    >
                      <img
                        src={project.image}
                        alt={`Aperçu de ${project.title}`}
                        loading="lazy"
                      />

                      {/* Encoche haut droite : Web/Mobile + technologie clé */}
                      <div className="portfolio-notch-top">
                        <span className="notch-pill notch-pill-accent">
                          {project.category === "web" ? "Web" : "Mobile"}
                        </span>
                        <span className="notch-pill">
                          {["React Native", "React.js", "Node.js", "PHP", "JavaScript"].find(
                            (tech) => project.stacks.includes(tech)
                          ) || project.stacks[0]}
                        </span>
                      </div>

                      {/* Encoche bas droite : bouton orange fixe */}
                      <div className="portfolio-notch-bottom" aria-hidden="true">
                        <span className="notch-arrow-circle">
                          <FiArrowRight />
                        </span>
                      </div>
                    </a>

                    {/* Cadre du titre cliquable pour afficher / masquer la description */}
                    <div
                      className={`portfolio-notch-body ${isOpen ? "is-open" : ""}`}
                      role="button"
                      tabIndex={0}
                      aria-expanded={isOpen}
                      onClick={() => toggleProjectDesc(project.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggleProjectDesc(project.id);
                        }
                      }}
                    >
                      <div className="portfolio-notch-body-head">
                        <h3 className="portfolio-notch-title">{project.title}</h3>

                        <div className="portfolio-notch-body-actions">
                          {project.status?.toLowerCase().includes("en cours") && (
                            <span className="portfolio-dev-badge">
                              <FiClock className="portfolio-dev-icon" aria-hidden="true" />
                              <span>Projet en cours de développement</span>
                            </span>
                          )}

                          <FiPlus
                            className="portfolio-notch-chevron"
                            aria-hidden="true"
                          />
                        </div>
                      </div>

                      <div className="portfolio-notch-desc-collapse">
                        <div className="portfolio-notch-desc-inner">
                          <p className="portfolio-notch-desc">{project.description}</p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="portfolio-empty">
              <p>Aucun projet mobile publié pour le moment.</p>
            </div>
          )}

          {/* Marquee confidentiel en une seule ligne */}
          <div className="portfolio-nda-marquee" aria-label="Projets d'entreprise sous confidentialité">
            <div className="portfolio-nda-track">
              <div className="portfolio-nda-group">
                <span className="portfolio-nda-item is-accent">
                  <FaLock className="portfolio-nda-lock" aria-hidden="true" />
                  Projets d’entreprise confidentiels
                </span>
                <span className="portfolio-nda-sep" aria-hidden="true">|</span>
                <span className="portfolio-nda-item">Back-offices</span>
                <span className="portfolio-nda-sep" aria-hidden="true">|</span>
                <span className="portfolio-nda-item">Sites institutionnels</span>
                <span className="portfolio-nda-sep" aria-hidden="true">|</span>
                <span className="portfolio-nda-item">Sites événementiels</span>
                <span className="portfolio-nda-sep" aria-hidden="true">|</span>
                <span className="portfolio-nda-item">Non exposables publiquement par contrat</span>
                <span className="portfolio-nda-sep" aria-hidden="true">|</span>
              </div>

              <div className="portfolio-nda-group" aria-hidden="true">
                <span className="portfolio-nda-item is-accent">
                  <FaLock className="portfolio-nda-lock" />
                  Projets d’entreprise confidentiels
                </span>
                <span className="portfolio-nda-sep">|</span>
                <span className="portfolio-nda-item">Back-offices</span>
                <span className="portfolio-nda-sep">|</span>
                <span className="portfolio-nda-item">Sites institutionnels</span>
                <span className="portfolio-nda-sep">|</span>
                <span className="portfolio-nda-item">Sites événementiels</span>
                <span className="portfolio-nda-sep">|</span>
                <span className="portfolio-nda-item">Non exposables publiquement par contrat</span>
                <span className="portfolio-nda-sep">|</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION 
      <div className="cta" ref={link5}>
        <div className="container">
          <h2>Alors avez-vous un super projet <br /> en tête ? <span>Discutons-en.</span></h2>
          <div className="btn-cta">
            <a href="https://wa.me/+2290168364255" target="_blank" rel="noopener noreferrer">Écrivez-moi sur WhatsApp</a>
            <a href="mailto:abnegko@gmail.com" className='a-black'>Laissez-moi un mail</a>
          </div>
        </div>
      </div>*/}


      {/* CONTACT */}
      <section className="contact-showcase-section" id="contact" ref={link5}>
        <div className="container">
          <div className="contact-unified-card">
            {/* Colonne Gauche : Photo pleine hauteur collée aux bords */}
            <div className="contact-photo-pane">
              <img
                src="/images/contact.webp"
                alt="Échange et prise de contact"
                className="contact-photo-img"
                loading="lazy"
              />
            </div>

            {/* Colonne Droite : Formulaire */}
            <div className="contact-form-pane">
              <div className='title-content'>
                <h2 className="title">
                  Discutons de votre <span>prochain projet</span>
                </h2>
              </div>


              <form onSubmit={handleSubmit} className="contact-box-form">
                <div className="contact-form-row-2">
                  <div className="contact-box-field">
                    <label htmlFor="name">Nom et prénoms</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Votre nom complet"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="contact-box-field">
                    <label htmlFor="contactInfo">Adresse e-mail</label>
                    <input
                      type="email"
                      id="contactInfo"
                      name="email"
                      placeholder="vous@exemple.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="contact-box-field">
                  <label htmlFor="service">Service souhaité</label>
                  <div className="contact-select-wrap">
                    <select
                      id="service"
                      name="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      required
                    >
                      <option value="" disabled>
                        Choisissez un service
                      </option>
                      <option value="web">Développement Web (React / Fullstack)</option>
                      <option value="mobile">Développement Mobile (React Native / iOS &amp; Android)</option>
                      <option value="api">API REST &amp; Architecture Backend (Node.js / MySQL)</option>
                      <option value="uiux">Intégration UI/UX Pixel-Perfect (Figma)</option>
                      <option value="autre">Recrutement / Autre projet</option>
                    </select>
                    <FaChevronDown className="contact-box-arrow" aria-hidden="true" />
                  </div>
                </div>

                <div className="contact-box-field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    placeholder="Décrivez votre projet en quelques lignes"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn-primary contact-box-submit"
                  disabled={isSending}
                >
                  {isSending ? "Envoi en cours..." : "Envoyer le message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container">
          {/* Ligne supérieure : Logo + Liens + Réseaux */}
          <div className="footer-top">
            <a
              href="#top"
              className="footer-logo-wrap"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              aria-label="Retour en haut"
            >
              <img
                src="/images/logo-white.png"
                alt="Logo Abed-Négo Kodjaou"
                className="footer-logo-img"
              />
            </a>

            <nav className="footer-nav" aria-label="Navigation pied de page">
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  link1.current?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Services
              </a>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  link2.current?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                À propos
              </a>
              <a
                href="#parcours"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("parcours")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Parcours
              </a>
              <a
                href="#portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  link3.current?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Portfolio
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  link5.current?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Contact
              </a>
            </nav>

            <div className="footer-socials">
              <a
                href="https://www.linkedin.com/in/abed-négo-kodjaou"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://www.instagram.com/abeddev229/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="https://wa.me/2290168364255"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
              <a href="#" aria-label="Email">
                <FaFacebookF />
              </a>
            </div>
          </div>

          {/* Ligne séparatrice + Copyright + Coordonnées */}
          <div className="footer-bottom-meta">
            <p className="footer-copy">
              © 2026 Abed-Négo Kodjaou. Tous droits réservés.
            </p>

            <div className="footer-direct-links">
              <a href="mailto:abnegko@gmail.com">abnegko@gmail.com</a>
              <a href="tel:+2290168364255">+229 01 68 36 42 55</a>
              <span>Cotonou, Bénin</span>
            </div>
          </div>

          {/* Grand nom en contour façon signature (comme sur la capture) */}
          <div className="footer-watermark" aria-hidden="true">
            ABED-NÉGO KODJAOU
          </div>
        </div>
      </footer>

    </div>
  )
}

export default App