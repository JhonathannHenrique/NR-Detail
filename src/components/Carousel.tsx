import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// 1. IMAGENS IMPORTADAS
// Imagens para Desktop
import imgCarrousel0 from "@/assets/bannerPlano-PC.png";
import imgCarrousel1 from "@/assets/BannerLavacao-pc.png";
import imgCarrousel2 from "@/assets/BannerPolimento-pc.png";
// Imagens para Celular
import imgCarrousel3 from "@/assets/bannerPlano-cell.png";
import imgCarrousel4 from "@/assets/BannerLavacao-Celular.png";
import imgCarrousel5 from "@/assets/BannerPolimento-Celular.png";

// ===============================================================
// COMPONENTE CAROUSEL (ALTERAÇÕES FEITAS AQUI)
// Ele apenas renderiza as imagens que recebe via props.
// ===============================================================
const Carousel = ({ images = [] }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Reseta o slide para o primeiro quando a lista de imagens muda
  useEffect(() => {
    setCurrentSlide(0);
  }, [images]);

  // Se a lista de imagens ainda não foi carregada (estado inicial)
  if (!Array.isArray(images) || images.length === 0) {
    return (
      // Cor de fundo do placeholder alterada para preto
      <section
        style={{ backgroundColor: "#000000" }}
        className="relative w-full h-[70vh] mt-20"
      >
        {/* Renderiza um placeholder vazio enquanto determina o tamanho da tela */}
      </section>
    );
  }

  const totalSlides = images.length;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  return (
    // Cor de fundo principal do carrossel alterada para preto
    <section
      style={{ backgroundColor: "#000000" }}
      className="relative w-full h-[70vh] mt-20 overflow-hidden"
    >
      <div
        className="flex transition-transform ease-out duration-500 h-full"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {images.map((imgSrc, index) => (
          <img
            key={index}
            src={imgSrc}
            alt={`Slide ${index + 1}`}
            className="w-full h-full object-contain flex-shrink-0"
          />
        ))}
      </div>

      {/* Botões e indicadores continuam os mesmos */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
      >
        <ChevronLeft className="h-6 w-6 text-gray-700" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
      >
        <ChevronRight className="h-6 w-6 text-gray-700" />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};


// ===============================================================
// COMPONENTE DE DEMONSTRAÇÃO (NENHUMA ALTERAÇÃO NECESSÁRIA AQUI)
// ===============================================================
const CarouselDemonstracao = () => {
  // 2. Definimos as duas listas de imagens
  const desktopImages = [imgCarrousel0, imgCarrousel1, imgCarrousel2];
  const mobileImages = [imgCarrousel3, imgCarrousel4, imgCarrousel5];

  // 3. Criamos um estado para guardar a lista de imagens correta
  const [imagesToDisplay, setImagesToDisplay] = useState([]);

  // 4. Usamos useEffect para verificar o tamanho da tela
  useEffect(() => {
    const handleResize = () => {
      // Usamos 768px como o ponto de quebra (padrão 'md' do Tailwind)
      if (window.innerWidth >= 768) {
        setImagesToDisplay(desktopImages);
      } else {
        setImagesToDisplay(mobileImages);
      }
    };

    // Executa a função uma vez no carregamento inicial
    handleResize();

    // Adiciona o "ouvinte" para quando o tamanho da janela mudar
    window.addEventListener("resize", handleResize);

    // 5. Função de limpeza: remove o "ouvinte" quando o componente sair da tela
    return () => window.removeEventListener("resize", handleResize);
  }, []); // O array vazio [] garante que este efeito rode apenas uma vez (na montagem)

  return (
    <div className="w-full overflow-x-hidden">
      {/* O Carrossel agora recebe a lista de imagens do nosso estado */}
      <Carousel images={imagesToDisplay} />
    </div>
  );
};

export default CarouselDemonstracao;