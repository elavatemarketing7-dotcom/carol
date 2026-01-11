
import React from 'react';
import { GalleryItem, Question } from './types';

export const EXPERT_NAME = "Carol da Rosa";
export const EXPERT_TITLE = "Harmonização e Rejuvenescimento";
export const EXPERT_CREDENTIALS = "Certificada pela AdventHealth NC 🇺🇸";
export const LOCATION = "Sombrio-SC";
export const WHATSAPP_LINK = "https://api.whatsapp.com/send?1=pt_BR&phone=5548999641137&text=";
export const INSTAGRAM_LINK = "https://www.instagram.com/dra.caroldarosa/";

export const MAIN_IMAGES = {
  hero: "https://i.imgur.com/pLLrR4S.png",
  authority1: "https://i.imgur.com/J7rENrL.png",
  authority2: "https://i.imgur.com/wxOu5R1.png",
  presentationVideo: "https://i.imgur.com/GvPfVHE.mp4",
  logo: "https://i.imgur.com/dXlJPnx.jpeg"
};

export const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Qual é o seu principal objetivo hoje?",
    options: ["Harmonização Facial", "Rejuvenescimento", "Correção de Melasma", "Otomodelação"]
  },
  {
    id: 2,
    text: "Você já realizou algum procedimento estético anteriormente?",
    options: ["Sim, e amei os resultados", "Sim, mas não foi o que esperava", "Nunca realizar o"]
  },
  {
    id: 3,
    text: "O que você mais valoriza em um procedimento?",
    options: ["Naturalidade acima de tudo", "Mudanças marcantes", "Segurança e Técnica", "Preço acessível"]
  },
  {
    id: 4,
    text: "Você é profissional da área da saúde e busca especialização?",
    options: ["Sim, busco a Mentoria VIP (Otomodelação)", "Não, busco apenas realizar um procedimento"]
  },
  {
    id: 5,
    text: "Qual a sua maior insegurança atual?",
    options: ["Lábios sem volume", "Flacidez/Rugas", "Manchas na pele", "Formato das orelhas"]
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  // Boca
  { id: 'b1', url: "https://i.imgur.com/q2snWWU.png", category: "Boca" },
  { id: 'b2', url: "https://i.imgur.com/BEMm7ZA.png", category: "Boca" },
  { id: 'b3', url: "https://i.imgur.com/bS4WU35.png", category: "Boca" },
  { id: 'b4', url: "https://i.imgur.com/WmJnkuS.png", category: "Boca" },
  { id: 'b5', url: "https://i.imgur.com/e0dB4I7.png", category: "Boca" },
  { id: 'b6', url: "https://i.imgur.com/s26buoE.png", category: "Boca" },
  
  // Otomodelação
  { id: 'o1', url: "https://i.imgur.com/LlSaOXL.png", category: "Otomodelação" },
  { id: 'o2', url: "https://i.imgur.com/hZhwNyk.png", category: "Otomodelação" },
  { id: 'o3', url: "https://i.imgur.com/YWcUtD8.png", category: "Otomodelação" },
  { id: 'o4', url: "https://i.imgur.com/admBBAv.png", category: "Otomodelação" },
  { id: 'o5', url: "https://i.imgur.com/VKflIxw.png", category: "Otomodelação" },
  { id: 'o6', url: "https://i.imgur.com/Ys4hrDs.png", category: "Otomodelação" },
  
  // Harmonização
  { id: 'h1', url: "https://i.imgur.com/COA5SQ4.png", category: "Harmonização" },
  { id: 'h2', url: "https://i.imgur.com/jjp8OrE.png", category: "Harmonização" },
  { id: 'h3', url: "https://i.imgur.com/JREqz8T.png", category: "Harmonização" },
  { id: 'h4', url: "https://i.imgur.com/hn9XzEN.png", category: "Harmonização" },
  { id: 'h5', url: "https://i.imgur.com/g3oY9QS.png", category: "Harmonização" },
  { id: 'h6', url: "https://i.imgur.com/sTSjeGl.png", category: "Harmonização" },
  { id: 'h7', url: "https://i.imgur.com/dkS7KJe.png", category: "Harmonização" },
  { id: 'h8', url: "https://i.imgur.com/kXFD8RZ.png", category: "Harmonização" },
  { id: 'h9', url: "https://i.imgur.com/IZFqyfe.png", category: "Harmonização" },
  
  // Melasma
  { id: 'm1', url: "https://i.imgur.com/sNZv0K6.png", category: "Melasma" },
  { id: 'm2', url: "https://i.imgur.com/Dr3WWYF.png", category: "Melasma" },
  { id: 'm3', url: "https://i.imgur.com/KLz9rSq.png", category: "Melasma" },
  { id: 'm4', url: "https://i.imgur.com/SXMgVWY.png", category: "Melasma" },
  { id: 'm5', url: "https://i.imgur.com/Gq3lUKS.png", category: "Melasma" },
  { id: 'm6', url: "https://i.imgur.com/dcn52JQ.png", category: "Melasma" },
  { id: 'm7', url: "https://i.imgur.com/WpIQJQh.png", category: "Melasma" },
  
  // Flacidez dos olhos
  { id: 'e1', url: "https://i.imgur.com/acYyAqH.png", category: "Flacidez Olhos" },
  { id: 'e2', url: "https://i.imgur.com/cf9xtQI.png", category: "Flacidez Olhos" },
  { id: 'e3', url: "https://i.imgur.com/WLE1Fre.png", category: "Flacidez Olhos" },
  { id: 'e4', url: "https://i.imgur.com/98TRx52.png", category: "Flacidez Olhos" },
  { id: 'e5', url: "https://i.imgur.com/vej3vWI.png", category: "Flacidez Olhos" },
  
  // Execução de Procedimentos
  { id: 'hc1', url: "https://i.imgur.com/gg2sP5C.png", category: "Execução de Procedimentos" },
  { id: 'hc2', url: "https://i.imgur.com/mrmvMsN.png", category: "Execução de Procedimentos" },
  { id: 'hc3', url: "https://i.imgur.com/wuL7BN3.png", category: "Execução de Procedimentos" },
  { id: 'hc4', url: "https://i.imgur.com/1ptleWJ.png", category: "Execução de Procedimentos" },
  { id: 'hc5', url: "https://i.imgur.com/4mm66bV.png", category: "Execução de Procedimentos" },
  { id: 'hc6', url: "https://i.imgur.com/zyLG6gN.png", category: "Execução de Procedimentos" },
  { id: 'hc7', url: "https://i.imgur.com/bXmc8lq.png", category: "Execução de Procedimentos" },
  { id: 'hc8', url: "https://i.imgur.com/8KU4HTk.png", category: "Execução de Procedimentos" },
  { id: 'hc9', url: "https://i.imgur.com/abFoJYX.png", category: "Execução de Procedimentos" },
  
  // Depoimentos (Área de Comentários)
  { id: 'c1', url: "https://i.imgur.com/JOMsMc7.png", category: "Depoimentos" },
  { id: 'c2', url: "https://i.imgur.com/EgMwppZ.png", category: "Depoimentos" },
  { id: 'c3', url: "https://i.imgur.com/vz5o6eM.png", category: "Depoimentos" },
  { id: 'c4', url: "https://i.imgur.com/EgMwppZ.png", category: "Depoimentos" },
  { id: 'c5', url: "https://i.imgur.com/6qCC2Nr.png", category: "Depoimentos" },
  { id: 'c6', url: "https://i.imgur.com/k1kNuUH.png", category: "Depoimentos" },
];
