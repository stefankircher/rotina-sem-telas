import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Palette, Brain, PenTool, BookOpen, Lightbulb, Heart, 
  CheckCircle2, Download, Printer, Smile, Star,
  ChevronDown, ArrowRight, Instagram, ShieldCheck, Clock, Gift,
  Check, ArrowDown
} from 'lucide-react';

// --- Shared Components ---

const Button = ({ children, className = '', onClick, href, ...props }: any) => {
  const Component = href ? 'a' : 'button';
  return (
    <Component 
      href={href}
      onClick={onClick}
      {...props}
      className={`inline-flex items-center justify-center text-center text-white font-heading font-bold text-lg md:text-xl py-4 px-8 rounded-full transition-all transform hover:-translate-y-1 bg-emerald-500 hover:bg-emerald-600 shadow-[0_8px_20px_rgba(16,185,129,0.3)] hover:shadow-[0_10px_25px_rgba(16,185,129,0.4)] ${className}`}
    >
      {children}
    </Component>
  );
};

const Section = ({ children, className = '', id }: any) => (
  <section id={id} className={`py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto ${className}`}>
    {children}
  </section>
);

const SalesPopup = () => {
  const [visible, setVisible] = useState(false);
  const [sale, setSale] = useState({ name: '', city: '', plan: '' });

  useEffect(() => {
    const names = ["Juliana M.", "Carla S.", "Roberto A.", "Amanda T.", "Fernanda L.", "Mariana P.", "Ricardo V.", "Patricia B.", "Letícia R."];
    const cities = ["São Paulo/SP", "Rio de Janeiro/RJ", "Belo Horizonte/MG", "Curitiba/PR", "Brasília/DF", "Porto Alegre/RS", "Salvador/BA", "Florianópolis/SC"];
    
    const showPopup = () => {
      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomCity = cities[Math.floor(Math.random() * cities.length)];
      const isPremium = Math.random() > 0.3; // 70% chance of premium
      
      setSale({
        name: randomName,
        city: randomCity,
        plan: isPremium ? "Comprou o Premium" : "Comprou o Básico"
      });
      
      setVisible(true);
      
      setTimeout(() => {
        setVisible(false);
      }, 4000);
    };

    // Initial timeout
    const timeout = setTimeout(() => {
      showPopup();
      // Then interval every 16 seconds
      const interval = setInterval(showPopup, 16000);
      return () => clearInterval(interval);
    }, 3000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          style={{ position: 'fixed', zIndex: 9999, top: '16px' }}
          className="left-4 bg-white p-2.5 pr-4 rounded-2xl shadow-lg border border-slate-200 flex items-center gap-2.5 w-max max-w-[240px] md:max-w-xs pointer-events-none"
        >
          <div className="bg-emerald-500 rounded-full p-1 text-white flex-shrink-0">
            <Check className="w-3 h-3 md:w-3.5 md:h-3.5" />
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] md:text-sm text-slate-800"><strong className="font-bold">{sale.name}</strong></span>
            <span className="text-[9px] md:text-xs text-slate-500 font-medium leading-tight">{sale.city} • {sale.plan}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- Sections ---

const TopBanner = () => {
  const today = new Date().toLocaleDateString('pt-BR');
  return (
    <div className="bg-red-600 text-white text-center py-2 text-sm md:text-base font-bold px-4 w-full uppercase shadow-md relative z-20 opacity-95">
      OFERTA VÁLIDA SOMENTE HOJE, {today}
    </div>
  );
};

const HeaderLogo = () => (
  <div className="flex items-center justify-center gap-1.5 py-4 opacity-70">
    <div className="text-[14px]">📵</div>
    <span className="font-heading font-normal text-[14px] text-slate-700 tracking-tight">ROTINA SEM TELAS</span>
  </div>
);

const Hero = () => {
  return (
    <header className="relative pt-4 pb-10 md:pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="z-10 flex flex-col items-center"
      >
        <h1 className="text-4xl md:text-5xl lg:text-[54px] font-extrabold leading-[1.1] tracking-tight text-slate-900 mb-8 w-full">
          Em 7 dias, transforme o tempo de tela em <span className="text-primary-blue">momentos de aprendizado e diversão</span>
        </h1>
        
        <div className="w-full max-w-3xl mx-auto mb-8">
          <img 
            src="https://i.imgur.com/zYMR1dq.jpeg" 
            alt="Destaque" 
            className="w-full h-auto object-contain rounded-2xl shadow-sm" 
          />
        </div>
        
        <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-3xl font-medium leading-relaxed">
          Mais de 100 atividades prontas que ajudam seu filho a se divertir, aprender e desenvolver habilidades — <strong>enquanto vocês criam memórias juntos.</strong>
        </p>

        <div className="flex flex-col items-center w-full mt-2">
          <Button href="#oferta" className="w-full sm:w-auto px-12">
            QUERO O KIT AGORA
          </Button>
          <div className="flex items-center justify-center gap-1 mt-3 opacity-60">
            <CheckCircle2 className="w-3 h-3 text-slate-500" />
            <span className="text-[11px] text-slate-500 font-medium uppercase tracking-wider">Acesso imediato</span>
          </div>
        </div>
      </motion.div>
    </header>
  );
};

const Presentation = () => {
  const benefits = [
    { emoji: '🎨', title: 'Criatividade' },
    { emoji: '🧠', title: 'Raciocínio lógico' },
    { emoji: '✍️', title: 'Coordenação motora' },
    { emoji: '💡', title: 'Imaginação' },
  ];

  const carouselImages = [
    "https://i.imgur.com/69D9NNo.jpeg",
    "https://i.imgur.com/3vlWC1F.png",
    "https://i.imgur.com/FOnLxQW.png",
    "https://i.imgur.com/vjNEgHx.jpeg",
    "https://i.imgur.com/uVzQd3w.jpeg",
    "https://i.imgur.com/srqKTLj.jpeg",
    "https://i.imgur.com/epS7bJM.jpeg"
  ];

  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-7xl mx-4 sm:mx-6 md:mx-auto py-10 px-4 sm:px-6 md:px-8 overflow-hidden flex flex-col items-center">
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10 w-full">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 px-2">Veja algumas das <span className="text-primary-blue">atividades que seu filho vai amar fazer</span></h2>
          <p className="text-base sm:text-lg text-slate-600 px-2 lg:px-0">Atividades cuidadosamente pensadas para estimular o melhor do desenvolvimento infantil.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 md:gap-4 w-full max-w-4xl mx-auto mb-10 md:mb-12">
          {benefits.map((item, i) => (
            <div 
              key={i}
              className="flex items-center justify-center gap-3 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm transition-transform hover:scale-[1.02] w-full sm:w-[calc(50%-0.75rem)] lg:w-max min-w-[200px] box-border"
            >
              <div className="text-2xl md:text-3xl shrink-0 flex-none">{item.emoji}</div>
              <span className="font-heading font-semibold text-slate-800 text-[13px] sm:text-sm md:text-base leading-tight text-center">{item.title}</span>
            </div>
          ))}
        </div>

      {/* Infinite Carousel */}
      <div className="relative w-full overflow-hidden pb-4 max-w-full">
        <div className="flex w-max animate-[scroll_30s_linear_infinite] gap-4 px-4">
          {[...carouselImages, ...carouselImages, ...carouselImages].map((img, i) => (
             <div key={i} className="w-56 sm:w-64 flex-shrink-0">
                <img src={img} alt="Kids Activity" className="rounded-2xl object-cover aspect-[3/4] w-full shadow-md border-2 border-white pointer-events-none" />
             </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
};

const WhyItWorks = () => {
  return (
    <Section className="py-12">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
          Por que o <span className="text-primary-blue">Rotina Sem Telas</span> funciona tão bem?
        </h2>
        <p className="text-lg text-slate-600 md:px-12">
          Porque crianças precisam de estímulos reais. O excesso de telas reduz momentos importantes de descoberta e interação. O material entrega atividades simples que promovem:
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {[
          {
            title: "Menos dependência de telas",
            image: "https://i.imgur.com/W11CUyV.jpeg",
          },
          {
            title: "Mais criatividade e aprendizado",
            image: "https://i.imgur.com/X10B1BB.jpeg",
          },
          {
            title: "Mais conexão familiar",
            image: "https://i.imgur.com/T2iQh9j.jpeg",
          }
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center overflow-hidden w-full h-full">
            <div className="p-6 pb-6">
              <h3 className="text-xl font-bold font-heading text-slate-900">{item.title}</h3>
            </div>
            <div className="w-full flex-grow relative min-h-[200px]">
               <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center w-full px-6 mt-12 md:mt-16">
        <Button href="#oferta" className="w-full md:w-auto px-8 md:px-12 text-center text-sm md:text-lg">
          QUERO COMPRAR AGORA
        </Button>
      </div>
    </Section>
  );
};

const Bonuses = () => {
  const bonuses = [
    {
      title: "Caligrafia Divertida",
      desc: "Ajude seu filho a melhorar a escrita com atividades leves, visuais e estimulantes. Adeus ao tédio de treinar caligrafia.",
      image: "https://i.imgur.com/Dfl13TH.jpeg"
    },
    {
      title: "100 Histórias Para Ler",
      desc: "Fortaleça o vínculo familiar com contos curtos que desenvolvem a imaginação e a inteligência emocional do seu filho.",
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      title: "Alfabeto Lúdico",
      desc: "O aprendizado das letras de forma natural, através de jogos e desafios super divertidos e sem qualquer pressão.",
      image: "https://i.imgur.com/p65ds9q.jpeg"
    }
  ];

  return (
    <Section className="bg-[#f3ece3] !max-w-none px-4 sm:px-6 lg:px-8 relative py-16 overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10 w-full">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-red-600 text-white px-5 py-2 rounded-full mb-6 font-bold tracking-wider text-sm select-none shadow-sm">
            <Gift className="w-4 h-4 text-white" /> BÔNUS EXCLUSIVOS
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-slate-900 leading-normal md:leading-tight">Ao adquirir hoje, você recebe <span className="text-red-500">3 BÔNUS ESPECIAIS</span></h2>
        </div>

        <div className="flex flex-col gap-6">
          {bonuses.map((bonus, i) => (
            <div 
              key={i}
              className="bg-white p-4 md:p-6 rounded-3xl flex flex-col md:flex-row items-center gap-6 shadow-sm border border-slate-100"
            >
              <div className="w-full md:w-48 h-48 md:h-32 flex-shrink-0 overflow-hidden rounded-2xl relative shadow-md">
                 <div className="absolute top-2 left-2 bg-red-500 text-white font-bold px-3 py-1 text-[10px] rounded-full uppercase tracking-widest z-10 shadow-sm">
                  Grátis
                </div>
                <img src={bonus.image} alt={bonus.title} className="w-full h-full object-cover transition-transform hover:scale-105 duration-700" />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-xl md:text-2xl font-bold font-heading mb-2 text-slate-900 uppercase">
                  {bonus.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-sm md:text-base">{bonus.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

const SocialProof = () => {
  const wpImages = [
    "https://i.imgur.com/3d7UNbo.png", 
    "https://i.imgur.com/7Xu8Sp2.png",
    "https://i.imgur.com/zotxRRm.png",
    "https://i.imgur.com/ZiRErR1.png"
  ];

  return (
    <div className="w-full bg-slate-50 py-12 md:py-16 my-4 md:my-8 overflow-hidden rounded-[2rem] md:rounded-[3rem] mx-0 box-border">
      <div className="text-center w-full max-w-3xl mx-auto mb-8 md:mb-12 px-4 md:px-8 flex flex-col items-center">
        <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 mb-2 md:mb-4 text-center px-2">Quem confiou, <span className="text-primary-blue">aprovou:</span></h2>
        <div className="flex justify-center gap-1 mt-2 mb-2 md:mt-4 md:mb-4">
          {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-5 h-5 md:w-6 md:h-6 fill-accent-yellow text-accent-yellow" />)}
        </div>
      </div>

      <div className="relative w-full overflow-hidden pb-6 px-4">
        <div className="flex w-max animate-[scroll_30s_linear_infinite] gap-4 md:gap-6">
          {[...wpImages, ...wpImages].map((img, i) => (
             <div key={i} className="w-48 md:w-64 flex-shrink-0">
                <img src={img} alt="WhatsApp Testimonial" className="rounded-2xl object-cover h-80 md:h-[400px] w-full shadow-lg border-2 border-white pointer-events-none" />
             </div>
          ))}
        </div>
      </div>
      
      <div className="flex justify-center w-full px-6 mt-6 md:mt-8">
        <Button href="#oferta" className="w-full md:w-auto px-6 text-center text-sm md:text-lg max-w-xs md:max-w-none">
          QUERO AS ATIVIDADES AGORA
        </Button>
      </div>
    </div>
  );
};

const HowItWorks = () => {
  return (
    <Section className="py-8 md:py-12 pt-0 md:pt-4 w-full box-border">
      <div className="text-center max-w-3xl mx-auto mb-8 md:mb-14 px-4">
        <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 mb-2 md:mb-4">Começar é <span className="text-primary-blue">incrivelmente simples</span></h2>
      </div>

      <div className="flex flex-col md:flex-row justify-center items-center md:items-start gap-6 md:gap-6 relative max-w-5xl mx-auto px-2">
        
        {[
          { desc: "Receba o material completo assim que confirmar a compra" },
          { desc: "Escolha as atividades do dia e imprima, se achar melhor" },
          { desc: "Entregue para seu filho e veja a mágica acontecer" }
        ].map((step, i) => (
          <div key={i} className="flex-1 flex flex-col items-center text-center px-2 md:px-4 relative max-w-[280px] md:max-w-none">
            <div className="text-3xl md:text-5xl border border-slate-900 rounded-full w-16 h-16 md:w-24 md:h-24 flex items-center justify-center font-extrabold text-primary-blue mb-3 md:mb-4 font-heading z-10 shadow-sm bg-white">
              {i + 1}
            </div>
            <p className="text-sm md:text-base text-slate-700 font-bold leading-snug md:leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

const Offer = () => {
  return (
    <Section id="oferta" className="py-6 pt-2 pb-2">
      <div className="max-w-2xl mx-auto bg-[#0BA91C] rounded-[2rem] md:rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] overflow-hidden border border-green-600 flex flex-col mb-2">
        <div className="p-8 md:p-12 w-full">
          <h2 className="text-3xl font-black font-heading text-white mb-8 leading-tight text-center">Acesso completo ao Kit Rotina Sem Telas</h2>
          
          <ul className="flex flex-col gap-1.5 md:gap-2 w-full mt-4">
            {[
              "Mais de 100 atividades prontas",
              "Pintura, leitura e desafios educativos",
              "3 Bônus exclusivos inclusos hoje",
              "Acesso vitalício ao material",
              "Material digital com acesso imediato",
              "Imprima quantas vezes quiser na sua impressora",
              "Ideal para casa, viagens e rotina escolar"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-2.5 text-white py-1">
                <div className="bg-white rounded-full text-[#0BA91C] p-0.5 shrink-0 shadow-sm flex items-center justify-center">
                  <Check className="w-3 h-3 md:w-4 md:h-4 font-bold" />
                </div>
                <span className="font-medium text-[13px] md:text-sm leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
};

const Pricing = () => {
  return (
    <Section className="py-4 md:py-8 pb-2">
      <div className="text-center max-w-3xl mx-auto mb-6 md:mb-12">
        <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 mb-2 md:mb-4 font-heading px-2">Escolha como você quer começar</h2>
        <p className="text-lg text-slate-600">Escolha o plano que faz mais sentido para sua rotina.</p>
      </div>

      <div className="flex flex-col md:flex-row justify-center gap-6 md:gap-8 max-w-5xl mx-auto items-center md:items-stretch px-4">
        {/* Plano Básico */}
        <div className="w-full max-w-[280px] md:max-w-none flex-1 bg-slate-900 text-white rounded-2xl md:rounded-3xl p-6 md:p-8 border border-slate-700 shadow-xl flex flex-col relative pt-8 md:pt-12 items-center text-center mt-4 md:mt-0">
          <div className="absolute inset-0 overflow-hidden rounded-2xl md:rounded-3xl pointer-events-none z-0">
            <div className="absolute top-0 left-0 w-48 h-48 bg-emerald-500/5 blur-[50px] rounded-full"></div>
          </div>
          
          <h3 className="text-xl md:text-2xl font-bold text-white mb-2 relative z-10 font-heading">Plano Básico</h3>
          <p className="text-slate-400 mb-6 font-medium relative z-10">Para famílias que querem começar de forma simples.</p>
          
          <p className="text-red-500 font-bold line-through text-lg relative z-10 mb-1">De R$ 97,90</p>
          <p className="text-slate-300 font-medium relative z-10 text-sm tracking-wider uppercase">Por apenas</p>

          <div className="flex items-start justify-center gap-1 my-2 md:my-4 relative z-10">
             <span className="text-lg md:text-xl font-bold mt-1 md:mt-2 text-emerald-400">R$</span>
             <span className="text-5xl md:text-6xl font-extrabold tracking-tighter text-emerald-400">17</span>
          </div>

          <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8 flex-1 w-full text-left mt-2 md:mt-4 relative z-10 text-sm md:text-base">
            {[
              "110 dinâmicas prontas",
              "Acesso vitalício",
              "Garantia de 7 dias"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-slate-200 font-medium">{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex justify-center w-full relative z-10 mt-auto">
            <Button href="https://pay.kiwify.com.br/F0JR0oy" target="_blank" className="w-full text-sm md:text-base py-3 md:py-4 px-2">
              ASSINAR BÁSICO
            </Button>
          </div>
        </div>

        {/* Upsell Indicator between plans */}
        <div className="flex flex-col items-center justify-center my-4 md:my-0 md:mx-2 shrink-0 z-10 max-w-[240px]">
          <div className="bg-white text-slate-800 text-[10px] md:text-[11px] font-black px-3 py-1.5 md:py-2 rounded-full shadow border border-slate-200 uppercase tracking-widest text-center leading-snug">
            Ainda dá tempo de levar a melhor opção
          </div>
          <p className="text-slate-500 text-[11px] md:text-xs text-center mt-3 font-semibold leading-tight">
            O plano premium inclui mais dinâmicas, bônus exclusivos e suporte prioritário
          </p>
          <div className="mt-3 text-emerald-500 animate-bounce">
            <ArrowDown className="w-5 h-5 md:w-6 md:h-6 md:-rotate-90 transition-transform duration-300" />
          </div>
        </div>

        {/* Plano Premium */}
        <div className="w-full max-w-[280px] md:max-w-none flex-1 bg-slate-900 text-white rounded-2xl md:rounded-3xl p-6 md:p-8 border-[3px] md:border-4 border-emerald-500 shadow-xl flex flex-col relative transform md:-translate-y-4 pt-10 md:pt-14 items-center text-center mt-2 md:mt-0">
          <div className="absolute inset-0 overflow-hidden rounded-2xl md:rounded-3xl pointer-events-none z-0">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[50px] rounded-full"></div>
          </div>
          <div className="absolute top-0 left-0 w-full flex justify-center z-20">
            <div className="bg-emerald-500 text-white px-6 md:px-8 py-1.5 md:py-2 rounded-b-xl md:rounded-b-2xl text-[11px] md:text-sm font-extrabold uppercase tracking-widest shadow-lg">
              MAIS VENDIDO
            </div>
          </div>
          
          <h3 className="text-xl md:text-2xl font-bold text-amber-400 mb-2 relative z-10 font-heading mt-2 md:mt-4">Plano Premium</h3>
          <p className="text-slate-400 mb-6 font-medium relative z-10">A experiência completa para máxima imersão, diversão e aprendizado.</p>
          
          <p className="text-red-500 font-bold line-through text-lg relative z-10 mb-1">De R$ 197,00</p>
          <p className="text-slate-300 font-medium relative z-10 text-sm tracking-wider uppercase">Por apenas</p>

          <div className="flex items-start justify-center gap-1 my-2 md:my-4 relative z-10">
             <span className="text-lg md:text-xl font-bold mt-1 md:mt-2 text-emerald-400">R$</span>
             <span className="text-[4rem] md:text-[5rem] leading-none font-extrabold tracking-tighter text-emerald-400">37</span>
             <span className="text-lg md:text-xl font-bold mt-1 md:mt-2 text-emerald-400">,90</span>
          </div>

          <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8 flex-1 w-full text-left mt-2 md:mt-4 relative z-10 text-sm md:text-base">
            {[
              "110 dinâmicas prontas",
              "Acesso vitalício",
              "Garantia de 7 dias",
              "Desafios educativos completos",
              "3 bônus exclusivos liberados",
              "Atividades extras",
              "Suporte prioritário"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-slate-200 font-medium">{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex justify-center w-full relative z-10 mt-auto">
            <Button href="https://pay.kiwify.com.br/TSq6AbG" target="_blank" className="w-full text-base py-4 shadow-[0_5px_15px_rgba(16,185,129,0.3)]">
              ASSINAR PREMIUM
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
};

const Guarantee = () => {
  return (
    <Section className="py-4 pt-4 mt-0 mb-0 px-6 mx-4 md:mx-auto max-w-4xl text-center">
      <div className="flex justify-center mb-6 relative">
        <img 
          src="https://i.imgur.com/ZNYbPdL.png" 
          alt="Selo de 7 Dias de Garantia" 
          className="w-[138px] h-auto object-contain z-10 drop-shadow-xl" 
        />
      </div>
      
      <h2 className="text-3xl font-extrabold text-slate-900 mb-6 font-heading">Garantia Incondicional</h2>
      
      <div className="max-w-2xl mx-auto">
        <p className="text-lg text-slate-600 font-medium">
          Você tem <strong className="text-primary-blue">7 dias de garantia</strong>. Se o material não atender suas expectativas, basta solicitar o reembolso. Sem burocracia e sem enrolação.
        </p>
      </div>
    </Section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: "Serve pra qualquer idade?", a: "Sim! As atividades foram pensadas para crianças de 1 a 12 anos, e cada família adapta conforme a fase. Ou seja, você consegue entreter desde os pequenos até os mais crescidinhos — sem precisar de telas." },
    { q: "Posso usar em todos os dispositivos?", a: "Com certeza. O material é compatível com celular, tablet e computador. Você acessa onde for mais prático e nunca fica sem opções de brincadeira." },
    { q: "Preciso imprimir?", a: "Só se quiser. Você tem opções digitais que funcionam sem impressão e também materiais pra imprimir. Isso dá liberdade: brincar em qualquer lugar, seja em casa, na escola ou até numa viagem." },
    { q: "Preciso estar junto em todas as atividades?", a: "Não! O kit foi feito pra equilibrar tudo. Algumas atividades são pra você viver momentos em família, mas muitas outras seu filho faz sozinho, sem pedir celular e sem você virar recreador o dia todo." },
    { q: "Serve pra crianças com autismo ou TDAH?", a: "Sim. O conteúdo é inclusivo, pode ser adaptado, e já está sendo usado por famílias com crianças neurodivergentes, que estão vendo ótimos resultados de atenção, foco e alegria sem telas." },
    { q: "Posso compartilhar com outro responsável ou imprimir para escola?", a: "Sim! O acesso é vitalício e você pode imprimir ou compartilhar com quem quiser. É um investimento único que pode beneficiar não só seus filhos, mas também outras crianças próximas." }
  ];

  return (
    <Section className="bg-transparent !max-w-none pt-4 pb-16 px-4 md:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Dúvidas Frequentes</h2>
        </div>
        
        <div className="space-y-4 mb-12">
          {faqs.map((faq, i) => (
            <div key={i} className={`border ${openIndex === i ? 'border-primary-blue bg-white' : 'border-slate-200 bg-white'} rounded-2xl overflow-hidden transition-colors`}>
              <button 
                className="w-full text-left px-6 py-5 flex items-center justify-between font-bold font-heading"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="text-primary-blue text-lg">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform flex-shrink-0 ml-4 ${openIndex === i ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-slate-600 font-medium">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center w-full">
          <Button href="#oferta" className="w-full sm:w-auto px-8 md:px-12 text-sm md:text-lg">
            TIREI MINHAS DÚVIDAS, QUERO COMPRAR
          </Button>
        </div>
      </div>
    </Section>
  );
};

const Footer = () => (
  <footer className="bg-[#f3ece3] text-center py-8 text-slate-500 text-sm">
    <p>© {new Date().getFullYear()} Rotina Sem Telas. Todos os direitos reservados.</p>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-accent-yellow/30 bg-slate-50 flex flex-col relative overflow-x-hidden w-full max-w-[100vw]">
      <SalesPopup />
      <div className="bg-gradient-to-b from-[#f3ece3] to-white w-full">
        <TopBanner />
        <HeaderLogo />
        <Hero />
      </div>
      <Presentation />
      <WhyItWorks />
      <Bonuses />
      <SocialProof />
      <HowItWorks />
      <Offer />
      <Pricing />
      <Guarantee />
      <FAQ />
      <Footer />
    </div>
  );
}
