"use client";
import { useEffect } from 'react';
import { Clock } from "lucide-react";
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Corrige o problema com os ícones padrão do Leaflet no React
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const Location = () => {
  const localizacao = {
    nome: "Unidade",
    endereco: "R. Sebastião da Silva, 86 - Jarivatuba",
    lat: -26.33710,
    lon: -48.79901   
  };

  useEffect(() => {
    // Garante que o código só rode no navegador
    if (typeof window !== 'undefined') {
      const mapContainer = document.getElementById('map');
      
      // Limpa o container do mapa antes de inicializar para evitar duplicatas
      if (mapContainer && mapContainer.childElementCount === 0) {
        const map = L.map('map', {
          scrollWheelZoom: false,
          dragging: false,
          touchZoom: false,
          doubleClickZoom: false,
          boxZoom: false,
          keyboard: false,
        }).setView([localizacao.lat, localizacao.lon], 16);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

        L.marker([localizacao.lat, localizacao.lon]).addTo(map).openPopup();

        // Reabilita interações após o primeiro clique no mapa
        map.once('click', () => {
          map.scrollWheelZoom.enable();
          map.dragging.enable();
          map.touchZoom.enable();
          map.doubleClickZoom.enable();
          map.boxZoom.enable();
          map.keyboard.enable();
        });
      }
    }
  }, []);

  return (
    // Fundo da seção em preto
    <section className="py-16 bg-black">
      <div className="container mx-auto px-6">
        {/* Título da Seção com a nova cor e border-radius */}
        <div className="bg-[#00a2c9] text-center py-4 mb-12 rounded-[16px]">
          <h2 className="text-2xl font-bold text-white">Onde nos encontrar?</h2>
        </div>

        {/* Mapa com border-radius */}
        <div className="max-w-4xl mx-auto mb-8">
          <div id="map" className="h-96 w-full rounded-[16px] border shadow-soft"></div>
        </div>

        {/* Endereço e Horários */}
        <div className="text-center space-y-6">
          <div>
            <h3 className="text-white font-semibold text-lg mb-2">Endereço</h3>
            <p className="text-gray-300">R. Sebastião da Silva, 86 - Jarivatuba, Joinville - SC</p>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Horários de Atendimento</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-3">
                <Clock className="h-5 w-5 text-[#00a2c9]" />
                <span className="text-gray-300">De Segunda a Sábado: das 8h às 18h</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;