"use client";
import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, EffectCoverflow, Navigation } from "swiper/modules";
import { Check, X } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";

// IMAGENS
import pg02 from "@/assets/pg 02.png";
import pg03 from "@/assets/pg 03.png";
import pg04 from "@/assets/pg 04.png";
import pg05 from "@/assets/pg 05.png";
import pg06 from "@/assets/pg 06.png";
import pg07 from "@/assets/pg 07.png";
import pg09 from "@/assets/pg 09.png";

const portfolioImages: any[] = [
  pg02, pg03, pg04, pg05, pg06, pg07, pg09
];

type Service = { 
  id: string; 
  title: string; 
  description: string; 
  calendarLink: string; 
};

const ServicesSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isPortfolioModalOpen, setIsPortfolioModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'lavagem' | 'higienizacao' | 'polimento'>('lavagem');

  const servicesData: Service[] = [
    { id: "lavagem-comum", title: "Lavagem Comum", description: "2 horas", calendarLink: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3j8tHxemtodEAcX1dzQHs64mWPHwBFV-DYVOZszXKsNAf3Vi43UHK28-yihcBOKs3yHQA5RcAl?gv=true" },
    { id: "lavagem-plus", title: "Lavagem Plus", description: "3 horas", calendarLink: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ0RDbpj9FWrKYw1RmmCWnJnMB_DFSn159b1PHCLj6NBgTfmxLjFJJKJShIbrFvEyeeU8S8VrvxD?gv=true" },
    { id: "lavagem-detalhada", title: "Lavagem Detalhada", description: "5 horas", calendarLink: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ09VF1QTnKA0ttgWOcKoRpYJ1XEt31yfze7_qZiokRuJDqUNFQoaMfxdD6ENf7rxsOurbx-J6Oy?gv=true" },
    { id: "polimento-comercial", title: "Polimento Comercial", description: "1 dia", calendarLink: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ24m4ym474vcZb3Z8iCIN4ULIueBoRqgfyLVO8Ng2kMyRt2SoJTPU4fXDH5duAtR0r7zLWQz2uT?gv=true" },
    { id: "polimento-tecnico", title: "Polimento Técnico", description: "1 dia", calendarLink: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3T9cDqDvhWz7ds0pdS0I0FYK3ejoR3Ufb1wgSNe3wNdWMtu5NB0s4AYrnLHsL8TIqiSdn0Pe-o?gv=true" },
    { id: "higienizacao", title: "Higienização", description: "2 dias", calendarLink: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3S6tugFZ01nO6x-Ii2PzxlrtYUOdaXNpUkGAVTCy9faEbnjlfVoOhtasAJ_ZDJn-BVPpj7z3Qn?gv=true" },
    { id: "polimento-e-higienizacao", title: "Polimento + Higienização", description: "3 dias", calendarLink: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ38ffZu_v2_M0kXFkPY2U2C-ElaH2OhcOQTKdP75FVBc8gJ_l90rF-PZcfHdsCqZngq2Czob_8p?gv=true" }
  ];

  const lavagemResumo = [
    { name: "Lavagem com Shampoo pH Neutro", s: true, c: true, d: true },
    { name: "Limpeza de Rodas e Caixas de Rodas", s: true, c: true, d: true },
    { name: "Secagem Técnica com Microfibra", s: true, c: true, d: true },
    { name: "Aplicação de Cera Protetora", s: false, c: true, d: true },
    { name: "Realce de Brilho e Proteção UV", s: false, c: true, d: true },
    { name: "Limpeza com Pincéis (Emblemas/Grades)", s: false, c: false, d: true },
    { name: "Revitalização de Plásticos Externos", s: false, c: false, d: true },
    { name: "Inspeção sob Iluminação Premium", s: false, c: false, d: true },
  ];

  const higienizacaoResumo = [
    { name: "Aspiração Completa de Bancos/Carpetes", c: true, p: true },
    { name: "Limpeza de Painel e Plásticos Internos", c: true, p: true },
    { name: "Limpeza de Saídas de Ar e Vidros", c: true, p: true },
    { name: "Extração Profissional de Sujeira", c: false, p: true },
    { name: "Limpeza Profunda do Teto", c: false, p: true },
    { name: "Higienização de Cintos de Segurança", c: false, p: true },
    { name: "Tratamento e Hidratação de Couro", c: false, p: true },
    { name: "Eliminação de Ácaros e Bactérias", c: false, p: true },
  ];

  const polimentoResumo = [
    { name: "Avaliação da Condição da Pintura", c: true, t: true },
    { name: "Correção de Riscos e Hologramas", c: true, t: true },
    { name: "Recuperação de Brilho e Cor", c: true, t: true },
    { name: "Medição de Espessura de Verniz", c: false, t: true },
    { name: "Correção em 3 Etapas (Corte/Refino/Lustro)", c: false, t: true },
    { name: "Nivelamento Controlado da Superfície", c: false, t: true },
    { name: "Resultado com Máxima Nitidez", c: false, t: true },
    { name: "Aplicação de Proteção Pós-Polimento", c: true, t: true },
  ];

  useEffect(() => {
    const modalIsOpen = isModalOpen || isPortfolioModalOpen;
    document.body.style.overflow = modalIsOpen ? 'hidden' : 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [isModalOpen, isPortfolioModalOpen]);

  return (
    <>
      <section className="py-16 bg-black overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="bg-[#00a2c9] text-center py-4 mb-12 rounded-2xl shadow-[0_0_20px_rgba(0,162,201,0.4)]">
            <h2 className="text-2xl font-bold text-white uppercase tracking-widest">Nossos Serviços</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 max-w-2xl mx-auto">
            {servicesData.map(service => (
              <div
                key={service.id}
                className="flex flex-row justify-between items-center p-5 rounded-2xl border border-gray-800 bg-gradient-to-br from-gray-900 to-black cursor-pointer transition-all hover:border-[#00a2c9] hover:shadow-[0_0_15px_rgba(0,162,201,0.3)] group"
                onClick={() => { setSelectedService(service); setIsModalOpen(true); }}
              >
                <h3 className="text-base md:text-xl font-bold text-white group-hover:text-[#00a2c9] transition-colors pr-4">{service.title}</h3>
                <div className="whitespace-nowrap px-3 py-1 rounded-full bg-gray-800 text-[#00a2c9] text-xs md:text-sm font-semibold border border-gray-700 group-hover:border-[#00a2c9]">{service.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Efeito de Scroll Infinito */}
        <div className="mt-20 relative w-full flex flex-col gap-0">
          <div className="w-[110%] -ml-[5%] bg-[#00a2c9] py-4 rotate-2 z-10 relative overflow-hidden border-y border-white/10">
            <div className="flex whitespace-nowrap animate-scroll-right">
              {[...Array(10)].map((_, i) => (
                <h2 key={i} className="text-white text-3xl md:text-5xl font-black mx-6 tracking-tighter italic">BRILHO QUE PROTEGE.</h2>
              ))}
            </div>
          </div>
          <div className="w-[110%] -ml-[5%] bg-white py-4 -rotate-2 mt-[-25px] z-20 relative overflow-hidden shadow-2xl">
            <div className="flex whitespace-nowrap animate-scroll-left">
              {[...Array(10)].map((_, i) => (
                <h2 key={i} className="text-[#00a2c9] text-3xl md:text-5xl font-black mx-6 tracking-tighter italic">CUIDADO QUE VALORIZA.</h2>
              ))}
            </div>
          </div>
        </div>

        {/* Tabelas de Detalhes Técnicos */}
        <div className="container mx-auto px-6 mt-24">
            {/* ... o código da tabela e tabs continua igual ao seu anterior ... */}
            <div className="text-center mb-10">
            <h3 className="text-3xl font-black text-white uppercase tracking-tighter italic">Detalhes Técnicos</h3>
          </div>

          <div className="flex justify-center gap-2 mb-12 bg-gray-900/50 p-1.5 rounded-full max-w-md mx-auto border border-gray-800">
            {(['lavagem', 'higienizacao', 'polimento'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3 rounded-full text-xs font-bold uppercase transition-all ${activeTab === tab ? 'bg-[#00a2c9] text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}
              >
                {tab === 'lavagem' && "Lavagem"}
                {tab === 'higienizacao' && "Higienização"}
                {tab === 'polimento' && "Polimento"}
              </button>
            ))}
          </div>

          <div className="md:hidden">
            <Swiper spaceBetween={20} slidesPerView={1} pagination={{ clickable: true }} modules={[Pagination]}>
              {(activeTab === 'lavagem' ? ['Simples', 'Com Cera', 'Detalhada'] : activeTab === 'higienizacao' ? ['Comum', 'Profunda'] : ['Comercial', 'Técnico']).map((title, idx) => (
                <SwiperSlide key={idx} className="!h-auto">
                  <div className="bg-gray-900/80 border border-gray-800 rounded-3xl p-6 mb-10">
                    <h4 className="text-[#00a2c9] font-black text-lg mb-4 uppercase italic border-b border-gray-800 pb-2">{title}</h4>
                    <ul className="space-y-4">
                      {(activeTab === 'lavagem' ? lavagemResumo : activeTab === 'higienizacao' ? higienizacaoResumo : polimentoResumo).map((f, i) => {
                        const isIncluded = activeTab === 'lavagem' ? (idx === 0 ? f.s : idx === 1 ? f.c : f.d) : activeTab === 'higienizacao' ? (idx === 0 ? f.c : f.p) : (idx === 0 ? f.c : f.t);
                        return (
                          <li key={i} className={`flex gap-3 text-sm ${isIncluded ? 'text-gray-200' : 'text-gray-700 opacity-40'}`}>
                            {isIncluded ? <Check size={18} className="text-[#00a2c9] shrink-0" /> : <X size={18} className="shrink-0" />}
                            <span className={isIncluded ? '' : 'line-through'}>{f.name}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className="hidden md:block overflow-x-auto bg-gray-900/30 rounded-3xl border border-gray-800 p-4">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="py-4 px-4 text-gray-400 font-medium">O que está incluso?</th>
                  {activeTab === 'lavagem' && ['Simples', 'Com Cera', 'Detalhada'].map(t => <th key={t} className="py-4 px-4 text-[#00a2c9] font-bold text-center uppercase text-xs">{t}</th>)}
                  {activeTab === 'higienizacao' && ['Comum', 'Profunda'].map(t => <th key={t} className="py-4 px-4 text-[#00a2c9] font-bold text-center uppercase text-xs">{t}</th>)}
                  {activeTab === 'polimento' && ['Comercial', 'Técnico'].map(t => <th key={t} className="py-4 px-4 text-[#00a2c9] font-bold text-center uppercase text-xs">{t}</th>)}
                </tr>
              </thead>
              <tbody>
                {(activeTab === 'lavagem' ? lavagemResumo : activeTab === 'higienizacao' ? higienizacaoResumo : polimentoResumo).map((f, i) => (
                  <tr key={i} className="border-b border-gray-900 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 text-gray-300 text-sm">{f.name}</td>
                    {activeTab === 'lavagem' && [f.s, f.c, f.d].map((val, idx) => <td key={idx} className="py-4 px-4 text-center">{val ? <Check className="inline text-[#00a2c9]" size={18} /> : <X className="inline text-gray-800" size={18} />}</td>)}
                    {activeTab === 'higienizacao' && [f.c, f.p].map((val, idx) => <td key={idx} className="py-4 px-4 text-center">{val ? <Check className="inline text-[#00a2c9]" size={18} /> : <X className="inline text-gray-800" size={18} />}</td>)}
                    {activeTab === 'polimento' && [f.c, f.t].map((val, idx) => <td key={idx} className="py-4 px-4 text-center">{val ? <Check className="inline text-[#00a2c9]" size={18} /> : <X className="inline text-gray-800" size={18} />}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* GALERIA - ESTILO QUADRADO E GRANDE (COMO NA IMAGEM) */}
        <div className="mt-24 w-full relative">
          <Swiper
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            loop={true}
            coverflowEffect={{ 
              rotate: 0, 
              stretch: 0, 
              depth: 150, 
              modifier: 2, 
              slideShadows: false 
            }}
            modules={[EffectCoverflow, Pagination]}
            className="w-full py-12"
            breakpoints={{
              320: { 
                slidesPerView: 1.15, // Quase tela cheia lateralmente
                spaceBetween: 10
              },
              768: { 
                slidesPerView: 3,
                spaceBetween: 30
              },
              1024: { 
                slidesPerView: 4,
                spaceBetween: 40
              }
            }}
          >
            {portfolioImages.map((image, index) => (
              <SwiperSlide key={index} className="flex justify-center items-center overflow-visible">
                <div className="portfolio-card w-full aspect-square relative group">
                  <img 
                    src={image.src || image} 
                    alt={`Portfólio ${index + 1}`} 
                    className="w-full h-full object-cover rounded-[2rem] border-2 border-gray-800 transition-all duration-500 group-[.swiper-slide-active]:border-[#00a2c9]" 
                  />
                  {/* Overlay de Brilho azul para o slide ativo */}
                  <div className="absolute inset-0 rounded-[2rem] shadow-[0_0_30px_rgba(0,162,201,0)] transition-all duration-500 group-[.swiper-slide-active]:shadow-[0_0_50px_rgba(0,162,201,0.5)] pointer-events-none"></div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="text-center mt-4 mb-10">
          <a onClick={() => setIsPortfolioModalOpen(true)} className="text-[#00a2c9] font-bold text-lg cursor-pointer hover:underline decoration-2 underline-offset-4">
            Clique aqui para ver o portfólio completo
          </a>
        </div>
      </section>

      <style>{`
        @keyframes scroll-left { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes scroll-right { 0% { transform: translateX(-50%); } 100% { transform: translateX(0); } }
        .animate-scroll-left { display: flex; width: fit-content; animation: scroll-left 65s linear infinite; }
        .animate-scroll-right { display: flex; width: fit-content; animation: scroll-right 65s linear infinite; }
        .swiper-pagination-bullet { background: #333 !important; opacity: 1; }
        .swiper-pagination-bullet-active { background: #00a2c9 !important; width: 25px; border-radius: 10px; }
        
        /* Ajuste de escala para o slide central */
        .swiper-slide {
          transition: transform 0.5s ease;
          transform: scale(0.85); /* Os slides laterais ficam menores */
        }
        .swiper-slide-active {
          transform: scale(1.05); /* O slide central fica maior */
          z-index: 10;
        }

        .portfolio-card {
            display: flex;
            align-items: center;
            justify-content: center;
        }
      `}</style>

      {/* MODAL AGENDA */}
      {isModalOpen && selectedService && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex justify-center items-center z-[9999] p-4" onClick={() => setIsModalOpen(false)}>
          <div className="bg-white rounded-2xl shadow-2xl relative w-full max-w-4xl h-[90vh] p-2 flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center pb-2 border-b p-2">
              <h4 className="text-lg font-bold text-gray-800 ml-2">Agendar: {selectedService.title}</h4>
              <button onClick={() => setIsModalOpen(false)} className="text-3xl font-light text-gray-500 hover:text-black pr-2">&times;</button>
            </div>
            <div className="flex-grow pt-2">
              <iframe src={selectedService.calendarLink} className="w-full h-full border-0 rounded-b-xl" title="Agenda Google"></iframe>
            </div>
          </div>
        </div>
      )}

      {/* MODAL PORTFÓLIO TELA CHEIA */}
      {isPortfolioModalOpen && (
        <div className="fixed inset-0 bg-black/95 flex justify-center items-center z-[9999] p-2 md:p-4" onClick={() => setIsPortfolioModalOpen(false)}>
          <div className="bg-gray-900 rounded-3xl shadow-2xl relative w-full max-w-6xl h-[85vh] md:h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-6 border-b border-gray-800">
              <h4 className="text-xl font-bold text-white uppercase italic">Portfólio Detalhado</h4>
              <button onClick={() => setIsPortfolioModalOpen(false)} className="text-4xl font-light text-gray-400 hover:text-white">&times;</button>
            </div>
            <div className="flex-grow overflow-hidden relative">
              <Swiper grabCursor={true} centeredSlides={true} slidesPerView={1} loop={true} navigation={true} pagination={{ clickable: true }} modules={[Pagination, Navigation]} className="w-full h-full">
                {portfolioImages.map((image, index) => (
                  <SwiperSlide key={index} className="flex justify-center items-center !h-full">
                    <img src={image.src || image} alt={`Portfólio ${index + 1}`} className="max-h-full max-w-full object-contain p-4" />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ServicesSection;
