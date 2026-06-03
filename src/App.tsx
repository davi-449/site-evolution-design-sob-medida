import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  Phone, 
  MapPin, 
  Star, 
  Check, 
  Compass, 
  ChevronRight, 
  Menu, 
  X, 
  Clock, 
  Award, 
  Shield, 
  ChevronDown
} from 'lucide-react';

// Contact & Social Config
const WHATSAPP_NUMBER = "5511986495071";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Olá,%20vi%20o%20site%20e%20gostaria%20de%20solicitar%20um%20projeto%20sob%20medida%20da%20Evolution%20Design!`;
const PHONE_DISPLAY = "(11) 98649-5071";
const ADDRESS_FULL = "Rua Antonio Pedrozelli, 144 - Centro, Diadema - SP, 09910-030";

// Google Maps URL with lat/long
const MAPS_LAT = "-23.692223";
const MAPS_LONG = "-46.631966";
const MAPS_IFRAME_SRC = `https://maps.google.com/maps?q=${MAPS_LAT},${MAPS_LONG}&z=15&output=embed`;

// Portfolio Images configuration (strictly following the premium URL format)
const portfolioItems = [
  {
    title: "Cozinha Walnut Minimalista",
    subtitle: "MDF Naval & Puxadores Ocultos",
    query: "luxury+minimalist+walnut+kitchen+cabinets+modern+interior",
    desc: "Acabamento fosco com veios de madeira contínuos, ferragens austríacas com amortecimento total."
  },
  {
    title: "Closet Master Walk-In",
    subtitle: "Vidro Refletivo & Led Interno",
    query: "premium+custom+walk+in+closet+wood+wardrobe+dressing+room",
    desc: "Organização milimétrica com gavetas aveludadas e iluminação quente embutida automatizada."
  },
  {
    title: "Home Office Executive",
    subtitle: "Arquitetura Organizada & Ergonomia",
    query: "luxury+architectural+home+office+bespoke+wood+desk",
    desc: "Mesa suspensa com passa-cabos invisível, painel ripado acústico e nichos decorativos premium."
  },
  {
    title: "Home Theater Premium",
    subtitle: "Painel Ripado & Laca Italiana",
    query: "luxury+wood+slat+panel+tv+wall+modern+living+room",
    desc: "Integração total de aparelhos e fiação com painel estruturado em madeira natural."
  },
  {
    title: "Sala de Banho Spa",
    subtitle: "Mármore & Madeira Protegida",
    query: "modern+bathroom+floating+vanity+wood+marble",
    desc: "Gabinete flutuante resistente a vapor constante, acabamento selado contra umidade."
  }
];

// Reusable Motion Reveal Wrapper
const FadeInWhenVisible = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
};

// Custom Accordion Component (shadcn-like manual design)
const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-zinc-800 py-4 transition-all duration-300">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left py-2 font-display text-lg font-medium text-zinc-100 hover:text-gold-400 transition-colors"
      >
        <span>{question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="text-gold-500"
        >
          <ChevronDown size={20} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-zinc-400 mt-2 text-sm leading-relaxed pb-4">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Main Landing Page Component
const LandingPage = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0E1012] selection:bg-gold-500 selection:text-chumbo-900 relative">
      
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-radial-luxury opacity-40 pointer-events-none" />
      <div className="absolute top-[40%] right-1/4 w-[600px] h-[600px] bg-radial-luxury opacity-30 pointer-events-none" />

      {/* Header / Premium Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-4">
          <nav className="glass-panel rounded-full px-6 py-4 flex items-center justify-between border border-white/5 shadow-2xl">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <span className="text-xl sm:text-2xl font-bold font-display tracking-tight text-white group-hover:text-gold-400 transition-colors">
                EVOLUTION<span className="text-gold-500 font-light"> DESIGN</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#diferenciais" className="text-sm font-medium text-zinc-300 hover:text-gold-400 transition-colors">Diferenciais</a>
              <a href="#bento-local" className="text-sm font-medium text-zinc-300 hover:text-gold-400 transition-colors">Dominância Local</a>
              <a href="#portfolio" className="text-sm font-medium text-zinc-300 hover:text-gold-400 transition-colors">Portfólio</a>
              <a href="#processo" className="text-sm font-medium text-zinc-300 hover:text-gold-400 transition-colors">Como Trabalhamos</a>
              <a href="#faq" className="text-sm font-medium text-zinc-300 hover:text-gold-400 transition-colors">Perguntas</a>
            </div>

            {/* CTA Button */}
            <div className="hidden md:flex items-center gap-4">
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold-500 hover:bg-gold-600 text-chumbo-900 font-bold px-5 py-2.5 rounded-full text-sm transition-all duration-300 shadow-lg shadow-gold-500/10 hover:shadow-gold-500/25 flex items-center gap-2 group"
              >
                <span>Orçamento WhatsApp</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-zinc-100 p-1 hover:text-gold-400 transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </nav>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="absolute top-20 left-4 right-4 z-40 md:hidden glass-panel rounded-3xl p-6 border border-white/5 shadow-2xl flex flex-col gap-4"
            >
              <a 
                href="#diferenciais" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-zinc-300 hover:text-gold-400 transition-colors py-2 border-b border-zinc-800"
              >
                Diferenciais
              </a>
              <a 
                href="#bento-local" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-zinc-300 hover:text-gold-400 transition-colors py-2 border-b border-zinc-800"
              >
                Dominância Local
              </a>
              <a 
                href="#portfolio" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-zinc-300 hover:text-gold-400 transition-colors py-2 border-b border-zinc-800"
              >
                Portfólio
              </a>
              <a 
                href="#processo" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-zinc-300 hover:text-gold-400 transition-colors py-2 border-b border-zinc-800"
              >
                Como Trabalhamos
              </a>
              <a 
                href="#faq" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-zinc-300 hover:text-gold-400 transition-colors py-2"
              >
                Perguntas
              </a>

              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold-500 hover:bg-gold-600 text-chumbo-900 font-bold px-5 py-3 rounded-full text-center text-sm transition-all duration-300 shadow-lg flex items-center justify-center gap-2 mt-4"
              >
                <Phone size={16} />
                <span>Iniciar Atendimento</span>
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 4. HERO SECTION (Locked to h-screen / max-h-screen, Side-by-Side) */}
      <section className="relative h-screen max-h-screen min-h-[600px] flex items-center justify-center pt-24 pb-8 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full h-full flex flex-col justify-center">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center h-full max-h-[85vh]">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 flex flex-col justify-center text-left">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <div className="inline-flex items-center gap-2 bg-gold-950/30 border border-gold-500/25 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-gold-400 shadow-inner">
                  <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
                  Móveis Sob Medida de Luxo
                </div>
                
                {/* H1 limited to text-4xl on mobile, text-5xl on desktop */}
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display leading-[1.1] tracking-tight text-white">
                  A Única Marcenaria da{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-gold-500 to-amber-300">
                    Rua Antonio Pedrozelli
                  </span>{" "}
                  que entrega Padrão Europeu em{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400">
                    Diadema
                  </span>
                </h1>

                <p className="text-zinc-400 text-sm sm:text-base lg:text-lg font-light leading-relaxed max-w-xl">
                  Projetamos e produzimos mobiliários com acabamento cirúrgico de alto padrão. Usamos exclusivamente MDF 100% naval e ferragens com garantia vitalícia. Transforme seu imóvel com designs arquitetônicos exclusivos.
                </p>

                {/* Direct CTA and Contact info */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
                  <a 
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gold-500 hover:bg-gold-600 text-chumbo-900 font-bold px-8 py-4 rounded-full text-base transition-all duration-300 shadow-xl shadow-gold-500/10 hover:shadow-gold-500/30 flex items-center justify-center gap-3 group"
                  >
                    <span>Falar com Especialista</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
                  </a>
                  
                  <a 
                    href="#portfolio"
                    className="border border-zinc-700 hover:border-gold-500/50 bg-white/5 hover:bg-white/10 text-white font-medium px-8 py-4 rounded-full text-base transition-all duration-300 text-center"
                  >
                    Ver Nosso Portfólio
                  </a>
                </div>

                {/* Subtext info */}
                <div className="flex items-center gap-6 pt-4 text-xs text-zinc-500 border-t border-zinc-800/80 max-w-md">
                  <div className="flex items-center gap-1.5">
                    <Check size={14} className="text-gold-500" />
                    <span>MDF Naval de Alta Densidade</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check size={14} className="text-gold-500" />
                    <span>Ferragens Alemãs (BLUM)</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Dynamic Image container with the Floating Review Card */}
            <div className="lg:col-span-6 relative h-full flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full h-[320px] sm:h-[450px] lg:h-[80%] rounded-2xl overflow-hidden shadow-2xl border border-white/5"
              >
                {/* Hero image with search query */}
                <img 
                  src="/images/img_1.png" 
                  alt="Evolution Design Cozinha Sob Medida Alto Padrão" 
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />

                {/* Overlay gradient to keep text readable */}
                <div className="absolute inset-0 bg-gradient-to-t from-chumbo-900/60 via-transparent to-transparent pointer-events-none" />

                {/* 5. FATOR "UAU" - GLASSMORPHISM REVIEW CARD OVER HERO */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="absolute bottom-6 left-6 right-6 sm:left-8 sm:right-auto sm:max-w-xs glass-panel px-5 py-4 rounded-xl border border-white/10 shadow-2xl flex flex-col gap-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex text-amber-400">
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                    </span>
                    <span className="text-sm font-bold text-white">5.0 / 5</span>
                  </div>
                  
                  <p className="text-xs text-zinc-300 leading-snug">
                    ⭐⭐⭐⭐⭐ 5.0 (Baseado em 11 avaliações no Google)
                  </p>
                  
                  <div className="flex items-center gap-2 pt-1 border-t border-white/5 mt-1">
                    {/* Simulated luxury avatars */}
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full bg-zinc-700 border border-chumbo-900 flex items-center justify-center text-[9px] font-bold text-white">R</div>
                      <div className="w-6 h-6 rounded-full bg-zinc-600 border border-chumbo-900 flex items-center justify-center text-[9px] font-bold text-white">A</div>
                      <div className="w-6 h-6 rounded-full bg-zinc-500 border border-chumbo-900 flex items-center justify-center text-[9px] font-bold text-white">M</div>
                    </div>
                    <span className="text-[10px] text-zinc-400 font-medium">Recomendado por arquitetos</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>

          </div>

        </div>
      </section>

      {/* Trust Metrics Bar */}
      <section className="relative z-10 py-12 border-y border-zinc-800/80 bg-chumbo-900/40 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold font-display text-gold-500">100%</h3>
              <p className="text-sm text-zinc-400 mt-1">MDF Naval Resistente a Umidade</p>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold font-display text-gold-500">10 Anos</h3>
              <p className="text-sm text-zinc-400 mt-1">Garantia Estrutural Completa</p>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold font-display text-gold-500">3D Real</h3>
              <p className="text-sm text-zinc-400 mt-1">Visualização Antes de Produzir</p>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold font-display text-gold-500">100%</h3>
              <p className="text-sm text-zinc-400 mt-1">Entrega no Prazo Contratual</p>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Features Section */}
      <section id="diferenciais" className="py-24 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-semibold tracking-wider text-gold-500 uppercase">Qualidade Incomparável</h2>
            <p className="mt-2 text-3xl sm:text-4xl font-extrabold font-display text-white">Diferenciais que definem a Evolution Design</p>
            <p className="mt-4 text-lg text-zinc-400">
              Não fazemos apenas móveis; construímos obras de arte arquitetônicas funcionais que valorizam seu imóvel em até 40%.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeInWhenVisible delay={0.1}>
              <div className="glass-card glass-card-hover p-8 rounded-2xl h-full flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gold-950/40 border border-gold-500/20 flex items-center justify-center text-gold-500 mb-6">
                    <Award size={24} />
                  </div>
                  <h3 className="text-xl font-bold font-display text-white mb-3">MDF Naval de Alta Densidade</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Esqueça móveis estufados pela umidade. Nossos projetos utilizam exclusivamente chapas navais especiais, garantindo imunidade a vapores e infiltrações, ideal para banheiros, cozinhas e lavanderias na Grande SP.
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-zinc-800 text-xs text-gold-400 font-semibold uppercase tracking-wider">
                  Durabilidade Suprema
                </div>
              </div>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.2}>
              <div className="glass-card glass-card-hover p-8 rounded-2xl h-full flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gold-950/40 border border-gold-500/20 flex items-center justify-center text-gold-500 mb-6">
                    <Compass size={24} />
                  </div>
                  <h3 className="text-xl font-bold font-display text-white mb-3">Montagem Cirúrgica e Ajuste a Laser</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Nossa equipe técnica interna faz medições a laser e cortes precisos computadorizados. Cada móvel é ajustado ao milímetro na sua parede, eliminando frestas grosseiras ou portas desalinhadas.
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-zinc-800 text-xs text-gold-400 font-semibold uppercase tracking-wider">
                  Engenharia de Precisão
                </div>
              </div>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.3}>
              <div className="glass-card glass-card-hover p-8 rounded-2xl h-full flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gold-950/40 border border-gold-500/20 flex items-center justify-center text-gold-500 mb-6">
                    <Shield size={24} />
                  </div>
                  <h3 className="text-xl font-bold font-display text-white mb-3">Ferragens Alemãs Blindadas</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Utilizamos dobradiças e corrediças importadas com amortecimento integrado que suportam mais de 200.000 ciclos de abertura. Suas portas e gavetas deslizarão com suavidade para sempre.
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-zinc-800 text-xs text-gold-400 font-semibold uppercase tracking-wider">
                  Mecânica Superior
                </div>
              </div>
            </FadeInWhenVisible>
          </div>
        </div>
      </section>

      {/* 6. BENTO BOX LOCAL DOMINANCE & GOOGLE MAPS */}
      <section id="bento-local" className="py-24 bg-chumbo-900/20 relative z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-semibold tracking-wider text-gold-500 uppercase">Foco e Atendimento Local</h2>
            <p className="mt-2 text-3xl sm:text-4xl font-extrabold font-display text-white">Liderança Consagrada em Diadema</p>
          </div>

          {/* Bento Box Structure */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Map Frame Card - Left Side (cols 7) */}
            <div className="lg:col-span-7 bg-[#121416] p-4 rounded-3xl border border-white/5 shadow-2xl flex flex-col justify-between min-h-[400px]">
              <div className="w-full h-full relative rounded-2xl overflow-hidden min-h-[300px] lg:min-h-[450px]">
                <iframe 
                  className="w-full h-full absolute inset-0 rounded-2xl shadow-xl border-0" 
                  loading="lazy" 
                  title="Evolution Design Endereço Google Maps"
                  src={MAPS_IFRAME_SRC}
                  allowFullScreen
                ></iframe>
              </div>
              <div className="mt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 px-2 text-xs text-zinc-400">
                <span className="flex items-center gap-1">
                  <MapPin size={14} className="text-gold-500" />
                  <span>Rua Antonio Pedrozelli, 144 - Centro, Diadema - SP</span>
                </span>
                <span className="text-gold-400 font-semibold">📍 Coordenadas: {MAPS_LAT}, {MAPS_LONG}</span>
              </div>
            </div>

            {/* Agressive Copy & Conversion Card - Right Side (cols 5) */}
            <div className="lg:col-span-5 glass-panel glass-card-accent p-8 rounded-3xl border border-gold-500/15 shadow-2xl flex flex-col justify-between">
              <div className="space-y-6">
                <div className="inline-block bg-gold-950/40 border border-gold-500/20 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-gold-400">
                  Avaliação Máxima 5.0
                </div>
                
                {/* Custom Heading */}
                <h3 className="text-2xl sm:text-3xl font-bold font-display text-white leading-tight">
                  Por que a <span className="text-gold-500">Evolution Design Sob Medida</span> domina o mercado em <span className="underline decoration-gold-500 underline-offset-4">Diadema</span>
                </h3>

                <p className="text-zinc-300 text-sm leading-relaxed">
                  Morar em Diadema exige entender o clima local e a necessidade de móveis que suportem variações térmicas e umidade da região metropolitana. Nossa sede na <strong>Rua Antonio Pedrozelli</strong> é um marco de atendimento VIP e compromisso regional.
                </p>

                <ul className="space-y-4 pt-2">
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-500 mt-0.5">
                      <Check size={12} />
                    </div>
                    <span className="text-zinc-300 text-sm">
                      <strong>Proximidade de Atendimento:</strong> Equipe de pós-venda rápida que atende Diadema, ABC e São Paulo em poucas horas.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-500 mt-0.5">
                      <Check size={12} />
                    </div>
                    <span className="text-zinc-300 text-sm">
                      <strong>Matéria-prima Certificada:</strong> MDF certificado e madeira de reflorestamento com tratamentos industriais de primeira linha.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-500 mt-0.5">
                      <Check size={12} />
                    </div>
                    <span className="text-zinc-300 text-sm">
                      <strong>Sem Intermediários:</strong> Da fábrica direto para a sua casa, eliminando taxas de terceirizados e lojas caras de shopping.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-8">
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-gold-500 hover:bg-gold-600 text-chumbo-900 font-bold px-6 py-4 rounded-full text-sm text-center transition-all duration-300 shadow-xl shadow-gold-500/10 flex items-center justify-center gap-2 group"
                >
                  <span>Agendar Visita Técnica Gratuita</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2.3 Interactive Showcase Portfolio */}
      <section id="portfolio" className="py-24 relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <h2 className="text-sm font-semibold tracking-wider text-gold-500 uppercase">Nosso Acervo</h2>
              <p className="mt-2 text-3xl sm:text-4xl font-extrabold font-display text-white">Galeria de Inspirações e Obras Concluídas</p>
            </div>
            <a 
              href={WHATSAPP_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-4 md:mt-0 text-sm font-medium text-gold-500 hover:text-gold-400 transition-colors flex items-center gap-1 group"
            >
              <span>Ver portfólio completo no WhatsApp</span>
              <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item, idx) => (
              <FadeInWhenVisible key={idx} delay={idx * 0.1}>
                <div className="glass-card rounded-2xl overflow-hidden group shadow-lg border border-white/5 flex flex-col h-full">
                  
                  {/* Image container */}
                  <div className="relative w-full h-[240px] overflow-hidden">
                    <img 
                      src={`/images/img_2.png`}
                      alt={item.title} 
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-chumbo-900/20 group-hover:bg-chumbo-900/0 transition-colors duration-500" />
                    
                    {/* Glass Tag */}
                    <div className="absolute top-4 left-4 glass-panel px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider text-gold-400 border border-gold-500/20">
                      {item.subtitle}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold font-display text-white mb-2">{item.title}</h3>
                      <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                    
                    <div className="pt-4 mt-6 border-t border-zinc-800/80 flex justify-between items-center text-xs">
                      <span className="text-zinc-500">Diadema, SP</span>
                      <a 
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gold-500 hover:text-gold-400 font-semibold flex items-center gap-1"
                      >
                        <span>Solicitar Orçamento</span>
                        <ChevronRight size={14} />
                      </a>
                    </div>
                  </div>

                </div>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Process Section */}
      <section id="processo" className="py-24 bg-chumbo-900/40 border-y border-zinc-800/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-semibold tracking-wider text-gold-500 uppercase">Método de Trabalho</h2>
            <p className="mt-2 text-3xl sm:text-4xl font-extrabold font-display text-white">Do Primeiro Contato ao Ajuste Final</p>
            <p className="mt-4 text-lg text-zinc-400">
              Garantimos excelência em cada etapa, sem prazos estendidos ou surpresas financeiras.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="relative p-6 rounded-2xl glass-card flex flex-col justify-between h-full border border-white/5">
              <div>
                <span className="text-5xl font-extrabold font-display text-gold-500/20 block mb-4">01</span>
                <h3 className="text-lg font-bold font-display text-white mb-2">Consultoria Inicial</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Agendamos uma reunião rápida no WhatsApp para entender seu projeto, planta e preferências estéticas de design.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-zinc-800 flex items-center gap-2 text-zinc-500 text-xs">
                <Clock size={14} className="text-gold-500" />
                <span>Em até 24h úteis</span>
              </div>
            </div>

            <div className="relative p-6 rounded-2xl glass-card flex flex-col justify-between h-full border border-white/5">
              <div>
                <span className="text-5xl font-extrabold font-display text-gold-500/20 block mb-4">02</span>
                <h3 className="text-lg font-bold font-display text-white mb-2">Desenho 3D Realista</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Nossos designers preparam um modelo 3D fotorrealista para você passear pelos cômodos virtuais e ajustar cada detalhe.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-zinc-800 flex items-center gap-2 text-zinc-500 text-xs">
                <Clock size={14} className="text-gold-500" />
                <span>Projetado ao milímetro</span>
              </div>
            </div>

            <div className="relative p-6 rounded-2xl glass-card flex flex-col justify-between h-full border border-white/5">
              <div>
                <span className="text-5xl font-extrabold font-display text-gold-500/20 block mb-4">03</span>
                <h3 className="text-lg font-bold font-display text-white mb-2">Produção Computadorizada</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Os cortes são executados em maquinários modernos com controle numérico, garantindo furos limpos e montagem exata.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-zinc-800 flex items-center gap-2 text-zinc-500 text-xs">
                <Clock size={14} className="text-gold-500" />
                <span>MDF 100% Naval Premium</span>
              </div>
            </div>

            <div className="relative p-6 rounded-2xl glass-card flex flex-col justify-between h-full border border-white/5">
              <div>
                <span className="text-5xl font-extrabold font-display text-gold-500/20 block mb-4">04</span>
                <h3 className="text-lg font-bold font-display text-white mb-2">Montagem e Entrega</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Nossos montadores próprios realizam a instalação cuidando do seu espaço e aplicando o ajuste fino nas ferragens.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-zinc-800 flex items-center gap-2 text-zinc-500 text-xs">
                <Clock size={14} className="text-gold-500" />
                <span>Limpeza e entrega prontas</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 relative">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold tracking-wider text-gold-500 uppercase">Esclareça Dúvidas</h2>
            <p className="mt-2 text-3xl font-extrabold font-display text-white">Dúvidas Frequentes</p>
          </div>

          <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/5 shadow-2xl space-y-2">
            <FAQItem 
              question="Qual o tempo médio de produção e entrega dos móveis planejados?" 
              answer="Nosso prazo médio contratual varia de 35 a 45 dias úteis após a aprovação final do projeto 3D realista. Cumprimos rigorosamente este cronograma sob pena de multa em contrato."
            />
            <FAQItem 
              question="Vocês trabalham com MDF comum (MDP) ou MDF Naval de alta densidade?" 
              answer="Utilizamos prioritariamente MDF 100% Naval nas áreas sujeitas a umidade (cozinhas, banheiros e lavanderias) e MDF de alta densidade revestido em todas as estruturas internas, garantindo extrema rigidez e não empenamento."
            />
            <FAQItem 
              question="Onde fica a loja física e como faço para ver os materiais pessoalmente?" 
              answer="Nossa marcenaria e escritório de atendimento ficam localizados na Rua Antonio Pedrozelli, 144 - Centro, Diadema - SP. Você pode agendar uma visita pelo WhatsApp para que nosso consultor mostre o catálogo completo de padrões de acabamento e testar a maciez das ferragens."
            />
            <FAQItem 
              question="Como funciona o suporte técnico e a garantia dos móveis?" 
              answer="Oferecemos 10 anos de garantia na parte estrutural de madeira e garantia vitalícia contra ferrugem e problemas nas corrediças e dobradiças importadas das marcas premium parceiras. Qualquer necessidade, basta acionar nossa equipe regional."
            />
            <FAQItem 
              question="Vocês realizam o projeto 3D antes de fechar o contrato de produção?" 
              answer="Sim! Nós agendamos a medição técnica e criamos o pré-projeto 3D para que você visualize como ficará o ambiente antes da contratação, alinhando as expectativas estéticas e orçamentárias."
            />
          </div>
        </div>
      </section>

      {/* Luxury Footer */}
      <footer className="bg-[#0A0B0D] border-t border-zinc-800 py-16 text-zinc-400 text-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            
            {/* Column 1: Info/Brand (cols 5) */}
            <div className="md:col-span-5 space-y-6">
              <span className="text-2xl font-bold font-display tracking-tight text-white">
                EVOLUTION<span className="text-gold-500 font-light"> DESIGN</span>
              </span>
              <p className="max-w-sm text-zinc-500 leading-relaxed">
                Móveis planejados sob medida com padrão europeu de acabamento. Exclusividade, sofisticação e precisão arquitetônica para os melhores lares da Grande São Paulo.
              </p>
              
              <div className="flex gap-4">
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 hover:border-gold-500/50 hover:bg-gold-500/10 flex items-center justify-center text-zinc-400 hover:text-gold-500 transition-all duration-300"
                  aria-label="WhatsApp"
                >
                  <Phone size={18} />
                </a>
              </div>
            </div>

            {/* Column 2: Navigation Links (cols 3) */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-sm font-bold font-display text-white uppercase tracking-wider">Acesso Rápido</h4>
              <ul className="space-y-2.5">
                <li><a href="#diferenciais" className="hover:text-gold-500 transition-colors">Diferenciais</a></li>
                <li><a href="#bento-local" className="hover:text-gold-500 transition-colors">Dominância Local</a></li>
                <li><a href="#portfolio" className="hover:text-gold-500 transition-colors">Portfólio</a></li>
                <li><a href="#processo" className="hover:text-gold-500 transition-colors">Como Trabalhamos</a></li>
                <li><a href="#faq" className="hover:text-gold-500 transition-colors">Dúvidas Frequentes</a></li>
              </ul>
            </div>

            {/* Column 3: Contact & Address (cols 4) */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="text-sm font-bold font-display text-white uppercase tracking-wider">Endereço e Contato</h4>
              <ul className="space-y-3.5 text-zinc-500">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-gold-500 flex-shrink-0 mt-0.5" />
                  <span>{ADDRESS_FULL}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-gold-500 flex-shrink-0" />
                  <a href={`tel:${WHATSAPP_NUMBER}`} className="hover:text-gold-500 transition-colors">{PHONE_DISPLAY}</a>
                </li>
                <li className="pt-2">
                  <a 
                    href={`https://maps.google.com/maps?q=${MAPS_LAT},${MAPS_LONG}`} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold-500 hover:text-gold-400 font-semibold underline underline-offset-4 flex items-center gap-1.5"
                  >
                    <span>Ver no Google Maps</span>
                    <ArrowRight size={14} />
                  </a>
                </li>
              </ul>
            </div>

          </div>

          <div className="mt-16 pt-8 border-t border-zinc-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-600">
            <p>© 2026 Evolution Design Sob Medida. Todos os direitos reservados.</p>
            <p>CNPJ: Sob Demida / Diadema SP</p>
          </div>
        </div>
      </footer>

    </div>
  );
};

// Simple App Routing wrapper
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
      </Routes>
    </Router>
  );
};

export default App;
