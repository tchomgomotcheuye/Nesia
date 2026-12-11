"use client";

import { useState } from "react";

import Image from "next/image";

import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Globe2,
  GraduationCap,
  Languages,
  Plane,
  Compass,
  CheckCircle2,
  MessageCircle,
  MoveRight,
  BookOpen,
  Users,
  Target,
  ShieldCheck,
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
  Clock3,
  Sparkles,
} from "lucide-react";

/* =========================================
   CONFIGURATION
========================================= */

const navigation = [
  { label: "Accueil", href: "#accueil" },
  { label: "À propos", href: "#apropos" },
  { label: "Nos services", href: "#services" },
  { label: "Destinations", href: "#destinations" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    number: "01",
    title: "Immigration & mobilité",
    description:
      "Bénéficiez d'une orientation et d'un accompagnement adaptés à votre projet de mobilité internationale.",
    icon: Globe2,
    tag: "Mobilité internationale",
  },
  {
    number: "02",
    title: "Études à l'étranger",
    description:
      "Explorez les opportunités académiques internationales et construisez votre parcours d'études.",
    icon: GraduationCap,
    tag: "Études internationales",
  },
  {
    number: "03",
    title: "Formation linguistique",
    description:
      "Développez vos compétences linguistiques grâce à un apprentissage adapté à vos objectifs.",
    icon: Languages,
    tag: "Apprentissage",
  },
  {
    number: "04",
    title: "Préparation TCF Canada",
    description:
      "Préparez-vous aux épreuves du TCF Canada grâce à un accompagnement pédagogique structuré.",
    icon: BookOpen,
    tag: "Certification linguistique",
  },
];

const advantages = [
  {
    icon: Target,
    title: "Accompagnement personnalisé",
    description:
      "Chaque projet est étudié en fonction du profil et des objectifs du candidat.",
  },
  {
    icon: ShieldCheck,
    title: "Une approche responsable",
    description:
      "Une orientation claire et des informations adaptées à chaque démarche.",
  },
  {
    icon: Users,
    title: "Proximité avec nos clients",
    description:
      "Un accompagnement humain fondé sur l'écoute et la compréhension des besoins.",
  },
];

const steps = [
  {
    number: "01",
    title: "Présentez votre projet",
    description:
      "Expliquez-nous vos ambitions, votre parcours et vos objectifs.",
  },
  {
    number: "02",
    title: "Échangeons ensemble",
    description:
      "Nos échanges permettent de mieux comprendre vos besoins et vos possibilités.",
  },
  {
    number: "03",
    title: "Construisons votre parcours",
    description:
      "Identifiez les démarches et les solutions adaptées à votre situation.",
  },
  {
    number: "04",
    title: "Avançons ensemble",
    description:
      "Bénéficiez d'un accompagnement dans les différentes étapes de votre projet.",
  },
];

const destinations = [
  {
    country: "Canada",
    subtitle: "Études, immigration et mobilité",
    image:
      "https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1200&q=85",
    label: "Destination phare",
  },
  {
    country: "Chine",
    subtitle: "Opportunités académiques et bourses",
    image:
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1200&q=85",
    label: "Études internationales",
  },
];

/* =========================================
   HEADER
========================================= */

function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-100">
      <div className="max-w-[1400px] mx-auto px-5 lg:px-12 h-[82px] flex items-center justify-between">
        {/* LOGO */}

        <a href="#accueil" className="flex items-center gap-3">
          <Image
            src="/nesia-logo.jpg"
            alt="NESIA Consulting"
            width={170}
            height={170}
            priority
            className="w-[115px] h-[66px] object-contain"
          />
        </a>

        {/* DESKTOP NAVIGATION */}

        <nav className="hidden lg:flex items-center gap-9">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[13px] font-semibold text-slate-600 hover:text-[#C99A45] transition-colors duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* DESKTOP CTA */}

        <div className="hidden lg:flex items-center gap-5">
          <a
            href="tel:+237680893177"
            className="text-sm font-semibold text-[#092653] flex items-center gap-2"
          >
            <Phone size={16} />
            +237 680 89 31 77
          </a>

          <a
            href="#contact"
            className="bg-[#092653] text-white px-6 py-3.5 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-[#C99A45] transition-all duration-300"
          >
            Parlons de votre projet
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* MOBILE BUTTON */}

        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="lg:hidden text-[#092653]"
          aria-label="Ouvrir le menu"
        >
          {mobileMenu ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {/* MOBILE MENU */}

      {mobileMenu && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-6 py-7 shadow-xl">
          <nav className="flex flex-col gap-6">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenu(false)}
                className="font-semibold text-[#092653]"
              >
                {item.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMobileMenu(false)}
              className="bg-[#092653] text-white text-center py-4 rounded-full"
            >
              Parlons de votre projet
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

/* =========================================
   HERO
========================================= */

function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-[760px] lg:min-h-[850px] flex items-center overflow-hidden bg-[#092653] pt-24"
    >
      {/* BACKGROUND IMAGE */}

      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=2200&q=90"
          alt="Voyage et mobilité internationale"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071C3B]/95 via-[#092653]/80 to-[#092653]/30" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#092653]/70 via-transparent to-transparent" />
      </div>

      {/* CONTENT */}

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 w-full py-24">
        <div className="max-w-[850px]">
          {/* BADGE */}

          <div className="inline-flex items-center gap-3 border border-white/25 bg-white/10 backdrop-blur-md rounded-full px-5 py-2.5 mb-9">
            <span className="w-2 h-2 rounded-full bg-[#D9A64C]" />

            <span className="text-white/90 text-[11px] md:text-xs font-semibold tracking-[2px] uppercase">
              NESIA CONSULTING · DOUALA
            </span>
          </div>

          {/* TITLE */}

          <h1 className="text-white text-[43px] md:text-[64px] lg:text-[82px] leading-[1.06] font-semibold tracking-tight">
            Votre avenir
            <br />
            commence
            <span className="text-[#D9A64C] italic font-serif"> ici.</span>
          </h1>

          {/* DESCRIPTION */}

          <p className="text-white/80 text-base md:text-lg leading-8 max-w-[630px] mt-8">
            Vos ambitions méritent un accompagnement à la hauteur. Construisons
            ensemble votre projet d'études, de formation et de mobilité
            internationale.
          </p>

          {/* BUTTONS */}

          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <a
              href="#services"
              className="group bg-[#D9A64C] hover:bg-white text-[#092653] px-8 py-4 rounded-full font-bold text-sm flex items-center justify-center gap-3 transition-all duration-300"
            >
              Découvrir nos services
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>

            <a
              href="#contact"
              className="border border-white/50 hover:bg-white hover:text-[#092653] text-white px-8 py-4 rounded-full font-semibold text-sm flex items-center justify-center gap-3 transition-all duration-300"
            >
              Parlons de votre projet
              <ArrowUpRight size={18} />
            </a>
          </div>

          {/* BOTTOM INFORMATION */}

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mt-16 pt-8 border-t border-white/20">
            <div className="flex items-center gap-3 text-white/80 text-sm">
              <Globe2 size={19} className="text-[#D9A64C]" />
              Mobilité internationale
            </div>

            <div className="flex items-center gap-3 text-white/80 text-sm">
              <GraduationCap size={21} className="text-[#D9A64C]" />
              Études à l'étranger
            </div>

            <div className="flex items-center gap-3 text-white/80 text-sm">
              <Languages size={19} className="text-[#D9A64C]" />
              Formation linguistique
            </div>
          </div>
        </div>
      </div>

      {/* DECORATIVE LABEL */}

      <div className="hidden xl:flex absolute right-12 bottom-16 items-center gap-4 rotate-[-90deg] origin-right">
        <div className="w-12 h-px bg-[#D9A64C]" />

        <span className="text-white/70 text-[10px] tracking-[4px] uppercase">
          Explore · Learn · Achieve
        </span>
      </div>
    </section>
  );
}

/* =========================================
   TRUST BAR
========================================= */

function TrustBar() {
  return (
    <section className="bg-white border-b border-slate-100">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-9">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            {
              icon: Plane,
              title: "Mobilité",
              text: "Internationale",
            },
            {
              icon: GraduationCap,
              title: "Études",
              text: "À l'étranger",
            },
            {
              icon: BookOpen,
              title: "Préparation",
              text: "TCF Canada",
            },
            {
              icon: Languages,
              title: "Formation",
              text: "Linguistique",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-center md:justify-start gap-4"
            >
              <div className="w-12 h-12 bg-[#F5F7FA] rounded-2xl flex items-center justify-center text-[#C99A45]">
                <item.icon size={23} />
              </div>

              <div>
                <p className="text-[#092653] font-bold text-sm">{item.title}</p>

                <p className="text-slate-500 text-xs mt-1">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================
   ABOUT
========================================= */

function About() {
  return (
    <section
      id="apropos"
      className="py-24 lg:py-32 bg-[#F8FAFC] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* IMAGE SIDE */}

          <div className="relative">
            <div className="relative h-[440px] md:h-[570px] rounded-[30px] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
                alt="Accompagnement et conseil"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* FLOATING CARD */}

            <div className="absolute -bottom-8 -right-3 md:-right-8 bg-white shadow-2xl rounded-2xl p-6 md:p-8 max-w-[260px]">
              <div className="w-12 h-12 bg-[#F8F3E9] rounded-full flex items-center justify-center mb-4">
                <Compass size={24} className="text-[#C99A45]" />
              </div>

              <p className="text-[#092653] font-bold text-lg leading-snug">
                Votre projet, notre engagement.
              </p>

              <p className="text-slate-500 text-sm mt-2 leading-6">
                Un accompagnement pensé autour de vos ambitions.
              </p>
            </div>

            {/* DECORATION */}

            <div className="absolute -top-5 -left-5 w-24 h-24 border-[10px] border-[#C99A45]/30 rounded-full -z-0" />
          </div>

          {/* TEXT SIDE */}

          <div className="pt-5 lg:pt-0">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-[2px] bg-[#C99A45]" />

              <span className="uppercase text-[#C99A45] font-bold text-xs tracking-[3px]">
                À propos de NESIA
              </span>
            </div>

            <h2 className="text-[#092653] text-4xl md:text-5xl lg:text-[55px] leading-[1.13] font-semibold tracking-tight">
              Les grandes ambitions commencent par
              <span className="text-[#C99A45] font-serif italic">
                {" "}
                les bonnes décisions.
              </span>
            </h2>

            <p className="text-slate-500 text-base leading-8 mt-8">
              NESIA Consulting accompagne les personnes qui souhaitent donner
              une nouvelle dimension à leur avenir grâce aux opportunités de
              formation, d'études et de mobilité internationale.
            </p>

            <p className="text-slate-500 text-base leading-8 mt-4">
              Notre approche repose sur l'écoute, l'orientation et
              l'accompagnement de chaque personne dans la construction de son
              projet.
            </p>

            {/* ADVANTAGES */}

            <div className="mt-9 space-y-5">
              {advantages.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#C99A45]">
                    <item.icon size={21} />
                  </div>

                  <div>
                    <h3 className="text-[#092653] font-bold text-sm">
                      {item.title}
                    </h3>

                    <p className="text-slate-500 text-sm mt-1 leading-6">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#services"
              className="inline-flex items-center gap-3 text-[#092653] font-bold text-sm mt-10 group"
            >
              En savoir plus sur NESIA
              <ArrowRight
                size={19}
                className="text-[#C99A45] group-hover:translate-x-2 transition-transform"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================
   SERVICES
========================================= */

function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* SECTION HEADER */}

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div className="max-w-[750px]">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-[2px] bg-[#C99A45]" />

              <span className="text-[#C99A45] uppercase text-xs font-bold tracking-[3px]">
                Nos domaines d'expertise
              </span>
            </div>

            <h2 className="text-[#092653] text-4xl md:text-5xl lg:text-[58px] leading-tight font-semibold tracking-tight">
              Des solutions adaptées à vos
              <span className="text-[#C99A45] font-serif italic">
                {" "}
                ambitions.
              </span>
            </h2>
          </div>

          <p className="text-slate-500 max-w-[380px] leading-7 text-sm">
            De la formation linguistique à la mobilité internationale, découvrez
            les services proposés par NESIA Consulting.
          </p>
        </div>

        {/* SERVICE CARDS */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service) => (
            <div
              key={service.number}
              className="group relative bg-[#F8FAFC] border border-slate-100 rounded-[25px] p-7 md:p-8 hover:bg-[#092653] hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
            >
              {/* NUMBER */}

              <div className="flex items-center justify-between mb-12">
                <span className="text-slate-300 group-hover:text-white/30 font-semibold text-sm">
                  {service.number}
                </span>

                <div className="w-14 h-14 rounded-2xl bg-white group-hover:bg-[#C99A45] flex items-center justify-center text-[#C99A45] group-hover:text-white transition-all duration-300 shadow-sm">
                  <service.icon size={26} />
                </div>
              </div>

              <span className="text-[#C99A45] text-[10px] uppercase tracking-[1.5px] font-bold">
                {service.tag}
              </span>

              <h3 className="text-[#092653] group-hover:text-white font-bold text-xl mt-3 leading-snug transition-colors">
                {service.title}
              </h3>

              <p className="text-slate-500 group-hover:text-white/65 text-sm leading-7 mt-5 transition-colors">
                {service.description}
              </p>

              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 text-[#092653] group-hover:text-[#D9A64C] font-bold text-sm transition-colors"
              >
                En savoir plus
                <ArrowUpRight size={17} />
              </a>
            </div>
          ))}
        </div>

        {/* BOTTOM CTA */}

        <div className="mt-12 flex flex-col md:flex-row items-center justify-between bg-[#F8F3E9] rounded-[25px] p-8 md:px-12 gap-6">
          <div>
            <h3 className="text-[#092653] text-xl md:text-2xl font-bold">
              Vous avez un projet particulier ?
            </h3>

            <p className="text-slate-500 text-sm mt-2">
              Échangeons sur vos objectifs et vos besoins.
            </p>
          </div>

          <a
            href="#contact"
            className="shrink-0 bg-[#092653] text-white rounded-full px-8 py-4 flex items-center gap-3 font-semibold text-sm hover:bg-[#C99A45] transition-all"
          >
            Nous contacter
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* =========================================
   DESTINATIONS
========================================= */

function Destinations() {
  return (
    <section id="destinations" className="py-24 lg:py-32 bg-[#092653]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="max-w-[750px] mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-10 h-[2px] bg-[#D9A64C]" />

            <span className="text-[#D9A64C] uppercase text-xs font-bold tracking-[3px]">
              Ouvrez vos horizons
            </span>
          </div>

          <h2 className="text-white text-4xl md:text-5xl lg:text-[58px] font-semibold leading-tight">
            Le monde offre des possibilités.
            <span className="text-[#D9A64C] font-serif italic">
              {" "}
              Explorez-les.
            </span>
          </h2>

          <p className="text-white/60 text-base leading-8 mt-6 max-w-[600px]">
            Découvrez les opportunités internationales et construisez un projet
            qui correspond à vos aspirations.
          </p>
        </div>

        {/* DESTINATION CARDS */}

        <div className="grid md:grid-cols-2 gap-7">
          {destinations.map((destination) => (
            <div
              key={destination.country}
              className="group relative h-[400px] md:h-[500px] rounded-[28px] overflow-hidden"
            >
              <Image
                src={destination.image}
                alt={`Destination ${destination.country}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-110 transition-transform duration-1000"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#061A36] via-[#061A36]/20 to-transparent" />

              <div className="absolute top-7 left-7">
                <span className="bg-white/15 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-[1.5px]">
                  {destination.label}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="text-white text-4xl md:text-5xl font-semibold">
                      {destination.country}
                    </h3>

                    <p className="text-white/70 mt-3 text-sm">
                      {destination.subtitle}
                    </p>
                  </div>

                  <a
                    href="#contact"
                    aria-label={`En savoir plus sur ${destination.country}`}
                    className="w-14 h-14 rounded-full bg-[#D9A64C] text-[#092653] flex items-center justify-center hover:bg-white transition-all"
                  >
                    <ArrowUpRight size={24} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================
   PROCESS
========================================= */

function Process() {
  return (
    <section className="py-24 lg:py-32 bg-[#F8FAFC]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="text-center max-w-[750px] mx-auto mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-10 h-[2px] bg-[#C99A45]" />

            <span className="text-[#C99A45] uppercase text-xs font-bold tracking-[3px]">
              Notre méthode
            </span>

            <span className="w-10 h-[2px] bg-[#C99A45]" />
          </div>

          <h2 className="text-[#092653] text-4xl md:text-5xl lg:text-[55px] font-semibold leading-tight">
            Chaque projet commence par
            <span className="text-[#C99A45] font-serif italic">
              {" "}
              une première étape.
            </span>
          </h2>

          <p className="text-slate-500 mt-6 leading-8">
            Nous vous accompagnons progressivement dans la construction de votre
            projet, de la première prise de contact à son évolution.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              <div className="flex items-center justify-between mb-8">
                <span className="text-[52px] font-semibold text-[#092653]/10 leading-none">
                  {step.number}
                </span>

                {index !== 3 && (
                  <MoveRight
                    size={25}
                    className="hidden lg:block text-[#C99A45]"
                  />
                )}
              </div>

              <div className="w-12 h-1 bg-[#C99A45] mb-6" />

              <h3 className="text-[#092653] text-xl font-bold">{step.title}</h3>

              <p className="text-slate-500 text-sm leading-7 mt-4">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================
   CTA SECTION
========================================= */

function CallToAction() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="relative overflow-hidden rounded-[35px] bg-[#092653] px-8 py-16 md:px-16 md:py-20">
          {/* DECORATIVE CIRCLES */}

          <div className="absolute -right-20 -top-40 w-[450px] h-[450px] border border-white/10 rounded-full" />

          <div className="absolute -right-5 -top-24 w-[320px] h-[320px] border border-white/10 rounded-full" />

          <div className="absolute right-20 -bottom-48 w-[350px] h-[350px] bg-[#C99A45]/10 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-[750px]">
            <div className="flex items-center gap-3 mb-7">
              <Sparkles size={20} className="text-[#D9A64C]" />

              <span className="text-[#D9A64C] uppercase text-xs font-bold tracking-[3px]">
                Votre avenir commence ici
              </span>
            </div>

            <h2 className="text-white text-4xl md:text-6xl font-semibold leading-[1.1]">
              Et si votre prochaine grande aventure commençait aujourd'hui ?
            </h2>

            <p className="text-white/65 text-base leading-8 mt-7 max-w-[580px]">
              Parlez-nous de vos ambitions. Ensemble, explorons les possibilités
              qui s'offrent à vous.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <a
                href="#contact"
                className="bg-[#D9A64C] text-[#092653] px-8 py-4 rounded-full flex items-center justify-center gap-3 font-bold text-sm hover:bg-white transition-all"
              >
                Démarrer mon projet
                <ArrowRight size={19} />
              </a>

              <a
                href="https://wa.me/237680893177"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/30 text-white px-8 py-4 rounded-full flex items-center justify-center gap-3 font-semibold text-sm hover:bg-white hover:text-[#092653] transition-all"
              >
                <MessageCircle size={19} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================
   FOOTER
========================================= */

function Footer() {
  return (
    <footer id="contact" className="bg-[#061A36] text-white pt-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-14 pb-16">
          {/* BRAND */}

          <div>
            <div className="bg-white rounded-xl inline-block p-2 mb-7">
              <Image
                src="/nesia-logo.jpg"
                alt="NESIA Consulting"
                width={150}
                height={150}
                className="w-[125px] h-auto object-contain"
              />
            </div>

            <p className="text-white/55 text-sm leading-7 max-w-[290px]">
              Votre partenaire pour vos projets d'études, de formation et de
              mobilité internationale.
            </p>

            <div className="flex gap-3 mt-7">
              {[Facebook, Instagram, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#contact"
                  aria-label="Réseau social NESIA"
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:bg-[#C99A45] hover:text-[#092653] transition-all"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* NAVIGATION */}

          <div>
            <h3 className="text-white font-bold mb-7">Navigation</h3>

            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-white/55 text-sm hover:text-[#D9A64C] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* SERVICES */}

          <div>
            <h3 className="text-white font-bold mb-7">Nos services</h3>

            <div className="flex flex-col gap-4">
              {services.map((service) => (
                <a
                  key={service.number}
                  href="#services"
                  className="text-white/55 text-sm hover:text-[#D9A64C] transition-colors"
                >
                  {service.title}
                </a>
              ))}
            </div>
          </div>

          {/* CONTACT */}

          <div>
            <h3 className="text-white font-bold mb-7">Contactez-nous</h3>

            <div className="flex flex-col gap-6">
              <div className="flex gap-4">
                <MapPin size={19} className="text-[#D9A64C] shrink-0" />

                <p className="text-white/55 text-sm leading-6">
                  Douala, Cameroun
                </p>
              </div>

              <a
                href="tel:+237680893177"
                className="flex gap-4 text-white/55 text-sm hover:text-white"
              >
                <Phone size={19} className="text-[#D9A64C] shrink-0" />
                +237 680 89 31 77
              </a>

              <a
                href="https://wa.me/237680893177"
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-4 text-white/55 text-sm hover:text-white"
              >
                <MessageCircle size={19} className="text-[#D9A64C] shrink-0" />
                Discuter sur WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM FOOTER */}

        <div className="border-t border-white/10 py-7 flex flex-col md:flex-row justify-between items-center gap-5">
          <p className="text-white/40 text-xs text-center">
            © {new Date().getFullYear()} NESIA Consulting. Tous droits réservés.
          </p>

          <p className="text-white/40 text-xs">Votre avenir commence ici.</p>
        </div>
      </div>
    </footer>
  );
}

/* =========================================
   FLOATING WHATSAPP
========================================= */

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/237680893177"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter NESIA sur WhatsApp"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
    >
      <MessageCircle size={27} />
    </a>
  );
}

/* =========================================
   HOME PAGE
========================================= */

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Header />

      <Hero />

      <TrustBar />

      <About />

      <Services />

      <Destinations />

      <Process />

      <CallToAction />

      <Footer />

      <WhatsAppButton />
    </main>
  );
}
