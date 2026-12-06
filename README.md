# NR Detailer

Landing page de uma estética automotiva em Joinville/SC, com tabela de serviços, agendamento online pelo Google Agenda e mapa da unidade.

**Acesse:** https://nrdetailer.com.br

## Sobre o projeto

Página única feita para a NR Detailer reunir, em um só lugar, os serviços, a diferença entre os pacotes e o agendamento. Cada serviço abre a agenda do Google Agenda correspondente dentro da própria página, e as tabelas comparativas mostram o que está incluso em cada nível de lavagem, higienização e polimento.

## Funcionalidades

- **Banner rotativo** com imagens diferentes para computador e celular (troca automática a partir de 768 px de largura).
- **Lista de serviços** com a duração de cada um (Lavagem Comum, Plus e Detalhada, Polimento Comercial e Técnico, Higienização e Polimento + Higienização).
- **Agendamento online**: ao clicar em um serviço, abre um modal com a agenda de horários do Google Agenda daquele serviço.
- **Detalhes técnicos em abas** (Lavagem, Higienização, Polimento): tabela comparativa no computador e carrossel de cartões no celular, indicando o que está incluso em cada pacote.
- **Galeria de trabalhos** em carrossel com efeito coverflow e modal de portfólio em tela cheia.
- **Faixas animadas** com rolagem infinita entre as seções.
- **Mapa da unidade** com Leaflet e OpenStreetMap, com interações liberadas só depois do primeiro clique (evita prender a rolagem da página).
- **Cabeçalho que se esconde** ao rolar para baixo e volta ao rolar para cima.
- **Rodapé** com atalhos para WhatsApp e Instagram.

## Tecnologias

- React 18 + TypeScript
- Vite
- Tailwind CSS e componentes shadcn/ui (Radix UI)
- Swiper (carrosséis e galeria)
- Leaflet (mapa)
- lucide-react e react-icons (ícones)
- React Router
- Google Agenda (páginas de agendamento incorporadas)
- Deploy na Vercel

## Como rodar localmente

Pré-requisito: Node.js 18 ou superior.

```bash
git clone https://github.com/JhonathannHenrique/NR-Detail.git
cd NR-Detail
npm install
npm run dev       # servidor de desenvolvimento em http://localhost:8080
```

Outros comandos:

```bash
npm run build     # gera a versão de produção em dist/
npm run preview   # serve a build localmente
npm run lint      # ESLint
```

O projeto não usa variáveis de ambiente.

## Estrutura de pastas

```
src/
├── assets/          # banners, logo e fotos do portfólio
├── components/
│   ├── Header.tsx   # cabeçalho fixo que se esconde ao rolar
│   ├── Carousel.tsx # banner rotativo (desktop e mobile)
│   ├── Services.tsx # serviços, agendamento, tabelas e galeria
│   ├── Location.tsx # mapa e horários
│   ├── Footer.tsx   # redes sociais e créditos
│   └── ui/          # componentes shadcn/ui
├── pages/           # Index (página única) e NotFound
└── App.tsx          # rotas
```

## Autor

**Jhonathan Henrique** · [jhonathanhenrique.com.br](https://jhonathanhenrique.com.br) · [LinkedIn](https://www.linkedin.com/in/jhonathannhenrique/)
