import { useState, useEffect } from "react";
// Importe o Swiper e seus módulos
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

// Importe os estilos do Swiper para o carrossel funcionar corretamente
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Suas imagens existentes
import frontImg1 from "@/assets/LavagemTecnica-Frontal.png";
import backImg1 from "@/assets/LavagemTecnica-Verso.png";
import frontImg2 from "@/assets/Polimento-Frontal.jpg";
import backImg2 from "@/assets/Polimento-Verso.jpg";

// --- IMAGENS DO PORTFÓLIO IMPORTADAS CORRETAMENTE ---
import portfolioImg1 from "@/assets/IMG_1.jpeg";
import portfolioImg2 from "@/assets/IMG_2.jpeg";
import portfolioImg3 from "@/assets/IMG_3.jpeg";
import portfolioImg4 from "@/assets/IMG_4.jpeg";
import portfolioImg5 from "@/assets/IMG_5.jpeg";
import portfolioImg6 from "@/assets/IMG_6.jpeg";
import portfolioImg7 from "@/assets/IMG_7.jpeg";
import portfolioImg8 from "@/assets/IMG_8.jpeg";
import portfolioImg9 from "@/assets/IMG_9.jpeg";
import portfolioImg10 from "@/assets/IMG_10.jpeg";
import portfolioImg11 from "@/assets/IMG_11.jpeg";
import portfolioImg12 from "@/assets/IMG_12.jpeg";
import portfolioImg13 from "@/assets/IMG_13.jpeg";
import portfolioImg14 from "@/assets/IMG_14.jpeg";
import portfolioImg15 from "@/assets/IMG_15.jpeg";
import portfolioImg16 from "@/assets/IMG_16.jpeg";
import portfolioImg17 from "@/assets/IMG_17.jpeg";
import portfolioImg18 from "@/assets/IMG_18.jpeg";


// Array com as imagens importadas para o carrossel
const portfolioImages = [
  portfolioImg1,
  portfolioImg2,
  portfolioImg3,
  portfolioImg4,
  portfolioImg5,
  portfolioImg6,
  portfolioImg7,
  portfolioImg8,
  portfolioImg9,
  portfolioImg10,
  portfolioImg11,
  portfolioImg12,
  portfolioImg13,
  portfolioImg14,
  portfolioImg15,
  portfolioImg16,
  portfolioImg17,
  portfolioImg18,
];


type Service = {
  id: string;
  title: string;
  description: string;
};


const ServicesSection = () => {
  const servicesData: Service[] = [
    { id: "lavagem-convencional", title: "Lavagem Convencional", description: "A partir de R$ 40,00" },
    { id: "lavagem-com_cera", title: "Lavagem + aplicação de cera", description: "A partir de R$ 70,00" },
    { id: "polimento-comercial", title: "Polimento Comercial", description: "A partir de R$ 300,00" },
    { id: "polimento-tecnico", title: "Polimento Técnico", description: "A partir de R$ 500,00" }
  ];
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPortfolioModalOpen, setIsPortfolioModalOpen] = useState(false); // Novo estado para o modal do portfólio
  const [isFlipped, setIsFlipped] = useState({ card1: false, card2: false });


  const handleFlip = (cardId: 'card1' | 'card2') => {
    setIsFlipped(prevState => ({ ...prevState, [cardId]: !prevState[cardId] }));
  };


  const googleCalendarLink = "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ3j8tHxemtodEAcX1dzQHs64mWPHwBFV-DYVOZszXKsNAf3Vi43UHK28-yihcBOKs3yHQA5RcAl?gv=true";


  useEffect(() => {
    // Gerencia o overflow do body para ambos os modais
    const modalIsOpen = isModalOpen || isPortfolioModalOpen;
    document.body.style.overflow = modalIsOpen ? 'hidden' : 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [isModalOpen, isPortfolioModalOpen]);


  const handleServiceClick = (service: Service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };


  const closeBookingModal = () => {
    setIsModalOpen(false);
  };


  // Funções para o novo modal de portfólio
  const openPortfolioModal = () => {
    setIsPortfolioModalOpen(true);
  };


  const closePortfolioModal = () => {
    setIsPortfolioModalOpen(false);
  };


  return (
    <>
      <section className="py-16 bg-black">
        <div className="container mx-auto px-6">
          <div className="bg-[#00a2c9] text-center py-4 mb-12 rounded-2xl">
            <h2 className="text-2xl font-bold text-white">Nossos Serviços</h2>
          </div>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {servicesData.map(service => (
              <div
                key={service.id}
                className="flex flex-col p-6 rounded-2xl shadow-md text-center cursor-pointer transition-all bg-gray-900 hover:shadow-xl hover:ring-2 hover:ring-[#00a2c9]"
                onClick={() => handleServiceClick(service)}
              >
                <h3 className="text-xl font-bold text-[#00a2c9] mb-2 flex-grow">{service.title}</h3>
                <p className="text-gray-300 font-semibold">{service.description}</p>
              </div>
            ))}
          </div>


          <div className="mt-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 md:gap-x-8 items-center">

              {/* === CARD 1 VIRÁVEL === */}
              <div className="aspect-[4/3] w-full md:w-5/6 mx-auto cursor-pointer group [perspective:1000px]" onClick={() => handleFlip('card1')}>
                <div
                  className={`relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] ${isFlipped.card1 ? "[transform:rotateY(180deg)]" : ""}`}
                >
                  <div className="absolute inset-0 [backface-visibility:hidden]">
                    <div className="w-full h-full rounded-lg overflow-hidden shadow-lg">
                      <img src={frontImg1} className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div className="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                    <div className="w-full h-full rounded-lg overflow-hidden shadow-lg">
                      <img src={backImg1} className="w-full h-full object-cover" />
                    </div>
                  </div>
                </div>
              </div>

              {/* === CARD 2 VIRÁVEL === */}
              <div className="aspect-[4/3] w-full md:w-5/6 mx-auto cursor-pointer group [perspective:1000px]" onClick={() => handleFlip('card2')}>
                <div
                  className={`relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] ${isFlipped.card2 ? "[transform:rotateY(180deg)]" : ""}`}
                >
                  <div className="absolute inset-0 [backface-visibility:hidden]">
                    <div className="w-full h-full rounded-lg overflow-hidden shadow-lg">
                      <img src={frontImg2} className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div className="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                    <div className="w-full h-full rounded-lg overflow-hidden shadow-lg">
                      <img src={backImg2} className="w-full h-full object-cover" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* === LINK PARA O PORTFÓLIO === */}
            <div className="text-center mt-12">
              <a
                onClick={openPortfolioModal}
                className="text-[#00a2c9] font-bold text-lg cursor-pointer hover:underline"
              >
                Veja aqui meu portfólio
              </a>
            </div>


          </div>
        </div>
      </section>


      {/* Modal de Agendamento */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-[9999] p-4"
          onClick={closeBookingModal}
        >
          <div
            className="bg-white rounded-lg shadow-2xl relative w-full max-w-4xl h-[90vh] p-2 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center pb-2 border-b">
              <h4 className="text-lg font-semibold text-gray-700 ml-2">Agendar: {selectedService?.title}</h4>
              <button onClick={closeBookingModal} className="text-2xl font-bold text-gray-600 hover:text-gray-900 pr-2">&times;</button>
            </div>
            <div className="flex-grow pt-2">
              <iframe
                src={googleCalendarLink}
                className="w-full h-full border-0 rounded-b-lg"
                title="Agendamento de Serviço no Google Calendar"
              >
                Carregando agenda...
              </iframe>
            </div>
          </div>
        </div>
      )}


      {/* === NOVO MODAL DE PORTFÓLIO (COM CORREÇÃO DE PADDING) === */}
      {isPortfolioModalOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-[9999] p-4"
          onClick={closePortfolioModal}
        >
          <div
            className="bg-gray-900 rounded-lg shadow-2xl relative w-full max-w-5xl h-[90vh] p-2 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center pb-2 border-b border-gray-700">
              <h4 className="text-lg font-semibold text-white ml-2">Nosso Portfólio</h4>
              <button onClick={closePortfolioModal} className="text-3xl font-bold text-gray-300 hover:text-white pr-2">&times;</button>
            </div>
            <div className="flex-grow pt-4 h-full w-full">
              <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={50}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                // CORREÇÃO APLICADA AQUI: Adicionamos 'pb-8'
                className="w-full h-full pb-8"
                style={{
                  '--swiper-navigation-color': '#00a2c9',
                  '--swiper-pagination-color': '#00a2c9',
                } as React.CSSProperties}
              >
                {portfolioImages.map((image, index) => (
                  <SwiperSlide key={index} className="flex justify-center items-center">
                    <img src={image} alt={`Portfólio ${index + 1}`} className="max-h-full max-w-full object-contain" />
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