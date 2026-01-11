
import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Instagram, MapPin, Send, MessageCircle, ArrowRight, Play, CheckCircle, Info, X, Menu, Users, GraduationCap, Award, Star, Heart, Ear, BookOpen } from 'lucide-react';
import { 
  EXPERT_NAME, 
  EXPERT_TITLE, 
  EXPERT_CREDENTIALS, 
  LOCATION, 
  WHATSAPP_LINK, 
  INSTAGRAM_LINK, 
  MAIN_IMAGES, 
  QUIZ_QUESTIONS,
  GALLERY_DATA 
} from './constants';
import { AppState } from './types';

export default function App() {
  const [appState, setAppState] = useState<AppState | 'choice'>('choice');
  const [quizStep, setQuizStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const testimonialsRef = useRef<HTMLDivElement>(null);

  // Logo Oficial
  const LOGO_URL = MAIN_IMAGES.logo;

  // Extrai categorias únicas excluindo 'Depoimentos' e 'Execução de Procedimentos' do "logradouro superior" da galeria
  const categories = Array.from(new Set(
    GALLERY_DATA
      .filter(i => i.category !== 'Depoimentos' && i.category !== 'Execução de Procedimentos')
      .map(item => item.category)
  ));
  
  // Define a primeira categoria como padrão
  const [selectedCategory, setSelectedCategory] = useState(categories[0] || '');

  // Filtra as fotos da galeria baseada na categoria selecionada
  const filteredGallery = GALLERY_DATA.filter(item => item.category === selectedCategory);

  const startQuiz = () => setAppState('quiz');
  const goToSite = () => setAppState('landing');
  
  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);
    
    if (quizStep < QUIZ_QUESTIONS.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      setIsAnalyzing(true);
      setTimeout(() => {
        setIsAnalyzing(false);
        setAppState('result');
      }, 3000);
    }
  };

  const scrollTestimonials = (direction: 'left' | 'right') => {
    if (testimonialsRef.current) {
      const scrollAmount = 300;
      testimonialsRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const buildWhatsAppMessage = (type: 'default' | 'quiz' | 'otomodelacao_curso') => {
    if (type === 'otomodelacao_curso') return encodeURIComponent('Olá Dra. Carol, tenho interesse na Mentoria VIP de Otomodelação. Gostaria de saber mais sobre as vagas limitadas do curso.');
    if (type === 'quiz') {
       const message = `Olá Dra. Carol! Realizei a avaliação no site. Meus objetivos:\n${answers.map((a, i) => `- ${QUIZ_QUESTIONS[i].text}: ${a}`).join('\n')}`;
       return encodeURIComponent(message);
    }
    return encodeURIComponent('Olá Dra. Carol, gostaria de saber mais sobre seus procedimentos.');
  };

  const handleSendWhatsApp = (type: 'default' | 'quiz' | 'otomodelacao_curso' = 'default') => {
    window.open(`${WHATSAPP_LINK}${buildWhatsAppMessage(type)}`, '_blank');
  };

  const handleNavClick = (id: string, category?: string) => {
    setIsMenuOpen(false);
    if (category) {
      setSelectedCategory(category);
    }
    
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const offset = 90;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }, 50);
  };

  // Renderiza o fundo elegante para as telas de transição
  const ExpertBackground = () => (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute inset-0 bg-neutral-900/85 z-10"></div>
      <img src={MAIN_IMAGES.authority1} className="w-full h-full object-cover grayscale opacity-30" alt="" />
    </div>
  );

  if (appState === 'choice') {
    return (
      <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-neutral-900 p-4 lg:p-6 overflow-hidden">
        <ExpertBackground />
        
        <div className="relative z-10 w-full max-w-sm text-center flex flex-col items-center space-y-4 animate-in fade-in zoom-in duration-700">
          <div className="space-y-1">
            <h1 className="text-2xl lg:text-3xl font-bold text-white serif tracking-tight">Dra. {EXPERT_NAME}</h1>
            <p className="text-amber-400 text-[9px] font-bold uppercase tracking-[0.4em]">{EXPERT_TITLE}</p>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-amber-500/10 rounded-full blur-[60px] group-hover:bg-amber-500/20 transition duration-700"></div>
            <div className="relative w-64 h-64 lg:w-80 lg:h-80 transform hover:scale-105 transition duration-500">
               <img 
                 src={MAIN_IMAGES.logo} 
                 className="w-full h-full object-contain filter brightness-110 contrast-110" 
                 alt="Dra. Carol da Rosa Logo" 
                 style={{ mixBlendMode: 'lighten' }}
               />
            </div>
          </div>
          
          <div className="space-y-2.5 w-full">
            <button 
              onClick={startQuiz}
              className="w-full py-4 bg-amber-600 text-white font-black rounded-xl shadow-xl flex items-center justify-center gap-3 transition-all active:scale-95 hover:bg-amber-700 group border border-amber-500/30 text-xs tracking-wider"
            >
              <CheckCircle size={16} className="text-white group-hover:scale-110 transition" />
              INICIAR AVALIAÇÃO PERSONALIZADA
            </button>
            <button 
              onClick={() => handleSendWhatsApp('otomodelacao_curso')}
              className="w-full py-4 bg-neutral-800/80 backdrop-blur-sm text-amber-400 font-bold rounded-xl shadow-lg flex items-center justify-center gap-3 transition-all active:scale-95 hover:bg-neutral-700 border border-amber-500/10 text-xs tracking-wider"
            >
              <GraduationCap size={16} />
              MENTORIA VIP (PROFISSIONAIS)
            </button>
            <button 
              onClick={goToSite}
              className="w-full py-4 bg-white text-neutral-900 font-bold rounded-xl shadow-lg flex items-center justify-center gap-3 transition-all active:scale-95 hover:bg-neutral-100 border border-neutral-200 text-xs tracking-wider"
            >
              ACESSAR SITE DIRETAMENTE
            </button>
            <button 
              onClick={() => handleSendWhatsApp('default')}
              className="w-full py-4 bg-emerald-600 text-white font-bold rounded-xl shadow-lg flex items-center justify-center gap-3 transition-all active:scale-95 hover:bg-emerald-700 border border-emerald-500/30 text-xs tracking-wider"
            >
              <MessageCircle size={16} />
              WHATSAPP DA DOUTORA
            </button>
          </div>
          
          <p className="text-neutral-500 text-[8px] font-bold uppercase tracking-[0.4em] pt-2">Sua beleza em mãos experientes</p>
        </div>
      </div>
    );
  }

  if (appState === 'quiz') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-white/95 backdrop-blur-2xl">
        <ExpertBackground />
        <div className="w-full max-w-md relative z-10 bg-white p-8 rounded-[3rem] shadow-2xl animate-in slide-in-from-bottom-10 duration-500 flex flex-col items-center border border-neutral-100">
          <div className="relative mb-6">
             <div className="absolute inset-0 bg-amber-400/20 rounded-full blur-xl animate-pulse"></div>
             <div className="relative w-24 h-24 rounded-3xl border-2 border-amber-400/50 overflow-hidden shadow-2xl -rotate-2 transform hover:rotate-0 transition duration-500">
                <img src={MAIN_IMAGES.hero} alt={EXPERT_NAME} className="w-full h-full object-cover" />
             </div>
          </div>

          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-neutral-800 serif">Dra. {EXPERT_NAME}</h2>
            <p className="text-[10px] text-amber-600 font-bold uppercase tracking-widest">Avaliação Exclusiva</p>
          </div>

          {isAnalyzing ? (
            <div className="text-center py-10 w-full space-y-6">
              <p className="text-xl font-bold text-neutral-800">Analisando Perfil...</p>
              <div className="relative w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
                <div className="absolute top-0 left-0 h-full bg-amber-500 animate-[loading_3s_ease-in-out]"></div>
              </div>
            </div>
          ) : (
            <div className="space-y-4 w-full">
              <h3 className="text-lg font-bold text-neutral-900 mb-6 leading-tight min-h-[3rem] serif italic">
                {QUIZ_QUESTIONS[quizStep].text}
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {QUIZ_QUESTIONS[quizStep].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(option)}
                    className="w-full py-4 px-6 text-left rounded-2xl border border-neutral-200 bg-white hover:border-amber-400 hover:bg-amber-50 active:scale-[0.98] transition-all duration-200"
                  >
                    <span className="text-sm font-semibold text-neutral-700">{option}</span>
                  </button>
                ))}
              </div>
              <button 
                onClick={goToSite}
                className="w-full text-center mt-6 text-neutral-400 text-[10px] font-bold uppercase tracking-[0.3em] hover:text-neutral-600 transition"
              >
                PULAR PARA O SITE
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (appState === 'result') {
    return (
      <div className="min-h-screen bg-neutral-900 flex flex-col items-center justify-center p-6 text-white overflow-hidden relative">
        <ExpertBackground />
        <div className="max-w-md w-full space-y-8 relative z-10 animate-in fade-in duration-1000 text-center">
          <div className="relative w-48 h-48 mx-auto">
             <div className="absolute inset-0 bg-amber-500/30 rounded-full blur-[40px] animate-pulse"></div>
             <div className="relative z-10 w-full h-full rounded-full border-4 border-amber-400 p-1 overflow-hidden shadow-2xl">
                <img src={MAIN_IMAGES.hero} alt={EXPERT_NAME} className="w-full h-full object-cover rounded-full" />
             </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-black tracking-[0.3em] uppercase text-[10px] text-amber-400">Perfil Compatível. Você é a Paciente ideal.</h2>
            <h1 className="text-2xl lg:text-3xl font-bold leading-tight serif italic">
               Com base nas suas respostas, o Método da <span className="text-amber-400">Dra. {EXPERT_NAME}</span> entrega a naturalidade que você procura.
            </h1>
          </div>

          <div className="flex flex-col gap-3 pt-4">
            <button 
              onClick={() => handleSendWhatsApp('quiz')}
              className="w-full bg-emerald-500 text-white font-black py-5 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition-all active:scale-95 btn-pulse"
            >
              1 - ENVIAR MINHA AVALIAÇÃO À DRA.
            </button>
            <button 
              onClick={() => handleSendWhatsApp('default')}
              className="w-full bg-amber-600 text-white font-bold py-5 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition-all active:scale-95"
            >
              2 - CHAMAR NO WHATSAPP SEM COMPROMISSO
            </button>
            <button onClick={goToSite} className="w-full bg-white/10 text-white/70 font-bold py-4 rounded-2xl border border-white/10">
              3 - NÃO ENVIAR E CONTINUAR NO SITE
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Premium Header */}
      <nav className="fixed top-0 left-0 w-full z-[80] bg-white/95 backdrop-blur-md border-b border-neutral-100 transition-all duration-500 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
            <div className="w-12 h-12 overflow-hidden">
               <img src={LOGO_URL} className="w-full h-full object-contain" alt="Logo Carol da Rosa" style={{ mixBlendMode: 'multiply' }} />
            </div>
            <div className="leading-none">
              <span className="text-lg font-bold text-neutral-900 serif tracking-tight">Carol da Rosa</span>
              <p className="text-[10px] text-amber-600 font-bold uppercase tracking-widest mt-0.5">Harmonização</p>
            </div>
          </div>
          
          <div className="hidden lg:flex gap-10 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
             <button onClick={() => handleNavClick('sobre')} className="hover:text-amber-600 transition-colors">Sobre Mim</button>
             <button onClick={() => handleNavClick('resultados')} className="hover:text-amber-600 transition-colors">Prova Visual</button>
             <button onClick={() => handleNavClick('otomodelacao')} className="hover:text-amber-600 transition-colors flex items-center gap-1.5">Otomodelação VIP <Ear size={12} /></button>
             <button onClick={() => handleNavClick('onde')} className="hover:text-amber-600 transition-colors">Onde nos Encontrar</button>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2 text-neutral-900">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-b border-neutral-100 animate-in slide-in-from-top duration-300">
            <div className="flex flex-col p-8 gap-6 text-[11px] font-bold uppercase tracking-[0.3em] text-neutral-600">
               <button onClick={() => handleNavClick('sobre')} className="text-left">Sobre Mim</button>
               <button onClick={() => handleNavClick('resultados')} className="text-left">Prova Visual</button>
               <button onClick={() => handleNavClick('otomodelacao')} className="text-left">Mentoria Otomodelação</button>
               <button onClick={() => handleNavClick('onde')} className="text-left">Onde nos Encontrar</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 lg:px-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
          <div className="w-full lg:w-1/2 order-2 lg:order-1 text-center lg:text-left space-y-8 relative z-10">
            <div className="inline-block px-4 py-2 bg-amber-50 rounded-full">
               <span className="text-[10px] font-bold text-amber-600 uppercase tracking-[0.2em]">{EXPERT_CREDENTIALS}</span>
            </div>
            <h1 className="text-5xl lg:text-8xl font-bold leading-[0.95] text-neutral-900 serif">
               Eu sou a <br/>
               <span className="text-amber-600">Carol da Rosa</span>
            </h1>
            <p className="text-lg lg:text-xl text-neutral-500 max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium">
               Realçando sua beleza com naturalidade, segurança e a técnica internacional que você merece.
            </p>
            <div className="flex flex-col gap-4 pt-4">
              <button 
                onClick={() => handleSendWhatsApp('default')}
                className="w-full lg:w-fit bg-neutral-900 text-white px-12 py-6 rounded-2xl text-lg font-bold shadow-2xl hover:bg-neutral-800 transition-all flex items-center justify-center gap-3"
              >
                AGENDAR CONSULTA NO WHATSAPP
                <ArrowRight size={20} className="text-amber-500" />
              </button>
              <p className="text-neutral-400 text-xs italic">Sem compromisso</p>
            </div>
          </div>
          <div className="w-full lg:w-1/2 order-1 lg:order-2 relative">
             <div className="relative w-full aspect-[4/5] max-w-lg mx-auto rounded-[4rem] overflow-hidden shadow-2xl border-8 border-neutral-50 rotate-1">
                <img src={MAIN_IMAGES.hero} alt={EXPERT_NAME} className="w-full h-full object-cover transform scale-105" />
             </div>
          </div>
        </div>
      </section>

      {/* Video Presentation Section */}
      <section className="py-24 px-6 bg-neutral-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/2">
             <div className="relative aspect-video lg:aspect-[4/5] rounded-[3rem] overflow-hidden shadow-3xl bg-neutral-200 group">
                <video 
                  src={MAIN_IMAGES.presentationVideo} 
                  className="w-full h-full object-cover" 
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls 
                  poster={MAIN_IMAGES.authority2}
                />
             </div>
          </div>
          <div className="w-full lg:w-1/2 space-y-8">
             <h2 className="text-3xl lg:text-5xl font-bold leading-tight serif italic text-neutral-900">
                Descubra como a beleza pode ser realçada com técnica, sensibilidade e propósito.
             </h2>
             <p className="text-lg text-neutral-500 leading-relaxed font-medium">
               Resultados naturais e transformadores. Aperte o play e sinta a diferença de ser cuidada por quem entende que sua beleza é única, e merece atenção especial.
             </p>
             <button 
               onClick={() => handleSendWhatsApp('default')}
               className="bg-emerald-500 text-white px-10 py-5 rounded-2xl font-bold flex items-center gap-3 shadow-xl hover:bg-emerald-600 transition btn-pulse"
             >
               CLIQUE AQUI PARA SABER MAIS
               <MessageCircle size={20} />
             </button>
          </div>
        </div>
      </section>

      {/* Authority Section (Quem Sou Eu) */}
      <section id="sobre" className="py-24 px-6 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 space-y-10">
            <h2 className="text-4xl lg:text-6xl font-bold text-neutral-900 serif italic">Quem sou eu</h2>
            <div className="space-y-6 text-lg text-neutral-600 font-medium">
               <p>
                 Me chamo Carol da Rosa e sou apaixonada pela arte do rejuvenescimento. Minha trajetória é marcada pela busca incessante da excelência, com certificação internacional.
               </p>
               <p>
                 Não acredito em fórmulas prontas. Cada rosto conta uma história e meu trabalho é garantir que essa história seja contada com elegância e viço.
               </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {[
                 { title: "Avaliação Honestíssima", desc: "Clareza absoluta em cada indicação." },
                 { title: "Atendimento Comigo", desc: "Do início ao fim, você é cuidada por mim." },
                 { title: "Técnica Internacional", desc: "Protocolos AdventHealth NC EUA." },
                 { title: "Segurança Total", desc: "Ambiente e materiais de altíssimo padrão." }
               ].map((item, i) => (
                 <div key={i} className="flex gap-4 p-5 bg-neutral-50 rounded-2xl border border-neutral-100">
                    <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-amber-600">
                       <CheckCircle size={20} />
                    </div>
                    <div>
                       <p className="font-bold text-neutral-900">{item.title}</p>
                       <p className="text-xs text-neutral-500">{item.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>
          <div className="order-1 lg:order-2">
             <div className="grid grid-cols-2 gap-4 h-[400px] lg:h-[500px]">
                <img src={MAIN_IMAGES.authority1} className="w-full h-full object-cover rounded-[2rem] lg:rounded-[3rem] shadow-xl" alt="Carol Authority 1" />
                <img src={MAIN_IMAGES.authority2} className="w-full h-full object-cover rounded-[2rem] lg:rounded-[3rem] shadow-xl" alt="Carol Authority 2" />
             </div>
          </div>
        </div>
      </section>

      {/* Prova Visual Gallery */}
      <section id="resultados" className="py-24 px-6 bg-neutral-50 scroll-mt-24">
        <div className="max-w-7xl mx-auto text-center mb-16 space-y-4">
          <span className="text-[10px] font-bold text-amber-600 uppercase tracking-[0.3em]">Resultados Reais</span>
          <h2 className="text-4xl lg:text-6xl font-bold serif italic">Prova Visual</h2>
          
          <div className="flex flex-wrap justify-center gap-2 pt-8">
             {categories.map((cat) => (
               <button
                 key={cat}
                 onClick={() => setSelectedCategory(cat)}
                 className={`px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                   selectedCategory === cat 
                   ? 'bg-neutral-900 text-white shadow-xl scale-105' 
                   : 'bg-white text-neutral-400 border border-neutral-200 hover:border-amber-400 hover:text-amber-600'
                 }`}
               >
                 {cat}
               </button>
             ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {filteredGallery.map((item) => (
            <div key={item.id} className="group relative overflow-hidden rounded-3xl bg-neutral-200 shadow-md transition-all duration-500 break-inside-avoid">
              <img 
                src={item.url} 
                className="w-full h-auto object-cover transform group-hover:scale-110 transition duration-700" 
                alt={item.category} 
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/40 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                 <span className="text-[10px] font-bold text-white uppercase tracking-widest">{item.category}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center text-neutral-400 text-[10px] font-bold uppercase tracking-widest">
           Resultados podem variar de pessoa para pessoa.
        </div>
      </section>

      {/* Otomodelação Mentoria Highlight Section */}
      <section id="otomodelacao" className="py-24 px-6 bg-neutral-900 text-white relative overflow-hidden scroll-mt-24">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <img src={MAIN_IMAGES.authority1} className="w-full h-full object-cover" alt="" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-amber-50 rounded-full border border-amber-500/30">
              <GraduationCap size={20} className="text-amber-500" />
              <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Vagas Limitadas • Para Profissionais</span>
            </div>
            <h2 className="text-4xl lg:text-7xl font-bold serif italic leading-tight">
              Mentoria VIP em <br/> 
              <span className="text-amber-500">Otomodelação</span>
            </h2>
            <p className="text-xl text-neutral-400 font-medium">
              Aprenda o método exclusivo da Dra. Carol da Rosa e transforme sua carreira com uma das técnicas mais lucrativas e seguras do mercado. Domine a harmonia das orelhas sem cirurgia.
            </p>
            <ul className="space-y-4">
              {[
                { icon: <BookOpen size={20}/>, text: "Técnica 100% sem cortes e extremamente segura" },
                { icon: <Users size={20}/>, text: "Mentoria VIP individual ou em pequenos grupos" },
                { icon: <Award size={20}/>, text: "Certificação com autoridade internacional" },
                { icon: <Info size={20}/>, text: "Suporte pós-curso e gestão de resultados premium" }
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-neutral-300">
                  <span className="text-amber-500">{item.icon}</span>
                  <span className="font-semibold">{item.text}</span>
                </li>
              ))}
            </ul>
            <div className="pt-6">
              <button 
                onClick={() => handleSendWhatsApp('otomodelacao_curso')}
                className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white px-12 py-6 rounded-2xl text-xl font-bold shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-3"
              >
                QUERO MINHA VAGA NA MENTORIA
                <ArrowRight size={24} />
              </button>
              <p className="text-amber-500/80 text-xs mt-4 font-bold uppercase tracking-widest text-center lg:text-left">Atenção: Poucas vagas disponíveis por turma.</p>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="relative aspect-[3/4] rounded-[4rem] overflow-hidden border-4 border-amber-500/20 shadow-2xl rotate-2">
              <img src={MAIN_IMAGES.authority2} className="w-full h-full object-cover" alt="Mentoria Carol da Rosa" />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10">
                 <p className="text-2xl font-bold serif italic text-amber-500">"Sua evolução profissional começa onde o medo termina."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos Section */}
      <section id="depoimentos" className="py-20 px-6 bg-white overflow-hidden scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-12 gap-8">
            <h2 className="text-4xl lg:text-5xl font-bold serif italic text-neutral-900">Comentários de Pacientes</h2>
            <div className="flex gap-3">
              <button onClick={() => scrollTestimonials('left')} className="w-12 h-12 rounded-full border border-neutral-200 flex items-center justify-center hover:bg-neutral-900 hover:text-white transition"><ChevronLeft size={24} /></button>
              <button onClick={() => scrollTestimonials('right')} className="w-12 h-12 rounded-full border border-neutral-200 flex items-center justify-center hover:bg-neutral-900 hover:text-white transition"><ChevronRight size={24} /></button>
            </div>
          </div>

          <div ref={testimonialsRef} className="flex gap-6 overflow-x-auto pb-8 snap-x no-scrollbar scroll-smooth">
            {GALLERY_DATA.filter(i => i.category === 'Depoimentos').map((item) => (
              <div key={item.id} className="min-w-[280px] md:min-w-[340px] snap-start">
                <div className="rounded-3xl overflow-hidden shadow-lg border border-neutral-50 bg-neutral-50 p-1">
                   <img src={item.url} className="w-full h-auto rounded-2xl" alt="Feedback Paciente" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section id="onde" className="py-24 px-6 bg-neutral-50 scroll-mt-24">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/2 h-[450px] rounded-[4rem] overflow-hidden shadow-3xl border-8 border-white group relative">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13969.5857212558!2d-49.638573!3d-29.112151!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95221980839e5535%3A0xc3f60f0653f50875!2sSombrio%2C%20SC!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
               className="w-full h-full border-0 grayscale hover:grayscale-0 transition duration-700"
               allowFullScreen
               loading="lazy"
             ></iframe>
          </div>
          <div className="w-full lg:w-1/2 space-y-10 text-center lg:text-left">
             <h2 className="text-4xl lg:text-7xl font-bold serif italic">Onde nos encontrar</h2>
             <p className="text-xl text-neutral-500 font-medium italic">Estamos em {LOCATION}, prontos para receber você em um espaço de paz e transformação.</p>
             <button 
               onClick={() => handleSendWhatsApp('default')}
               className="bg-emerald-500 text-white px-10 py-5 rounded-2xl font-bold flex items-center gap-3 shadow-xl hover:bg-emerald-600 transition mx-auto lg:mx-0"
             >
               AGENDAR MINHA VISITA
               <MessageCircle size={20} />
             </button>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-32 px-6 bg-neutral-900 text-white text-center">
        <div className="max-w-4xl mx-auto space-y-12">
          <h2 className="text-4xl lg:text-7xl font-bold serif italic leading-tight">Sua melhor versão <br/> está a um clique.</h2>
          <button 
            onClick={() => handleSendWhatsApp('default')}
            className="w-full sm:w-auto bg-emerald-500 text-white px-16 py-7 rounded-2xl text-2xl font-black shadow-2xl hover:bg-emerald-600 transition btn-pulse"
          >
            QUERO MEU HORÁRIO
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 bg-white border-t border-neutral-100">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-12">
           <div className="flex flex-col items-center gap-2">
              <div className="w-20 h-20 overflow-hidden mb-2">
                 <img src={LOGO_URL} className="w-full h-full object-contain" alt="Logo Footer" style={{ mixBlendMode: 'multiply' }} />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 serif tracking-tight">Carol da Rosa</h3>
              <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-[0.3em]">{EXPERT_TITLE}</p>
           </div>
           
           <div className="flex gap-6">
              <a href={INSTAGRAM_LINK} target="_blank" className="text-neutral-400 hover:text-amber-600 transition"><Instagram size={28} /></a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleSendWhatsApp('default'); }} className="text-neutral-400 hover:text-emerald-500 transition"><MessageCircle size={28} /></a>
           </div>

           <div className="text-center">
              <p className="signature text-5xl text-neutral-900 opacity-80">Carol da Rosa</p>
              <p className="text-[10px] text-neutral-300 font-medium uppercase tracking-widest mt-4">{LOCATION} • 2024</p>
           </div>
        </div>
      </footer>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
