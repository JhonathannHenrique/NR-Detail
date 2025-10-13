import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import logo from "@/assets/LOGO-NR-HEADER.jpg"; // Certifique-se que o caminho do logo está correto

const Footer = () => {
  const handleLinkClick = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <footer className="bg-[#00a2c9] text-black">
      {/* Conteúdo Principal do Rodapé - Padding vertical reduzido de py-12 para py-8 */}
      <div className="text-center py-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            
            {/* Coluna do Logo (Esquerda) */}
            <div className="flex-shrink-0">
              {/* Altura do logo reduzida de h-16 para h-14 */}
              <img src={logo} alt="Logo da Empresa" className="h-14" />
            </div>

            {/* Coluna das Redes Sociais (Direita) */}
            <div className="text-center md:text-left">
              <h3 className="text-lg font-bold text-black mb-4">
                Nossas Redes Sociais
              </h3>
              <div className="flex justify-center md:justify-start gap-4">
                <button
                  onClick={() => handleLinkClick("https://wa.me/5547988209052")}
                  className="bg-green-500 p-3 rounded-full text-white hover:bg-green-600 transition-colors duration-300 cursor-pointer"
                  aria-label="Link para o WhatsApp"
                >
                  <FaWhatsapp className="h-5 w-5" />
                </button>

                <button
                  onClick={() => handleLinkClick("https://www.instagram.com/nr_detailer/")}
                  className="bg-pink-600 p-3 rounded-full text-white hover:bg-pink-700 transition-colors duration-300 cursor-pointer"
                  aria-label="Link para o Instagram"
                >
                  <FaInstagram className="h-5 w-5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Barra de Copyright - Padding vertical reduzido de py-4 para py-3 */}
      <div className="py-3 border-t border-black/20">
        <div className="container mx-auto px-6">
          <p className="text-center text-black text-sm">
            Todos os direitos Reservados 2025 © | Desenvolvido por{" "}
            <a
              href="https://www.linkedin.com/in/jhonathannhenrique/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold hover:underline hover:opacity-80 transition-opacity"
            >
              Jhonathan Henrique Geronimo
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;