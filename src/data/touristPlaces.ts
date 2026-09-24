import type { TouristPlace } from "../types/TouristPlace";

import termasMarinas from "../assets/images/tourism/termas3jpg.avif";
import mundoMarino from "../assets/images/tourism/mundomarino.jpg";
import pistaDeHielo from "../assets/images/tourism/pistadehielo.jpeg";
import taperaDeLopez from "../assets/images/tourism/tapera.jfif";
import puntaRasa from "../assets/images/tourism/puntaraza.jpg";

export const touristPlaces: TouristPlace[] = [
  {
    id: 1,
    name: "Termas Marinas",
    shortDescription:
      "Piscinas termales y espacios de relax rodeados de naturaleza.",
    image: termasMarinas,
    category: "Relax",
  },

  {
    id: 2,
    name: "Mundo Marino",
    shortDescription:
      "Una propuesta para disfrutar en familia y conocer diferentes especies marinas.",
    image: mundoMarino,
    category: "Familia",
  },

  {
    id: 3,
    name: "Pista de hielo",
    shortDescription:
      "Una propuesta diferente para divertirse durante la estadía.",
    image: pistaDeHielo,
    category: "Diversión",
  },

  {
    id: 4,
    name: "Vivero Cosme Argerich",
    shortDescription:
      "Bosque, senderos y naturaleza para recorrer en San Clemente del Tuyú.",
    image: mundoMarino,
    category: "Naturaleza",
  },

  {
    id: 5,
    name: "Tapera de López",
    shortDescription:
      "Un rincón histórico rodeado de naturaleza y tranquilidad.",
    image: taperaDeLopez,
    category: "Historia",
  },

  {
    id: 6,
    name: "Punta Rasa",
    shortDescription:
      "Un paisaje único donde se encuentran las aguas del Río de la Plata y el mar.",
    image: puntaRasa,
    category: "Paisaje",
  },
];