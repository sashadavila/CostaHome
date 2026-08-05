import type { Review } from "../types/Review";

export const reviews: Review[] = [
  {
    id: 1,
    name: "Ligorria",
    country: "Argentina",
    score: 9,
    title: "Fantástico",
    comment:
      "La ubicación es excelente, con salida al mar. También destacamos la vista desde el departamento y la comodidad del lugar.",
    travelType: "Viaje en grupo",
    stayDate: "Marzo de 2026",
  },
  {
    id: 2,
    name: "Alejandra",
    country: "Argentina",
    score: 10,
    title: "Excepcional",
    comment:
      "Casa ideal para pasar unos días de descanso. Todo excelente, muy cómodo, a un paso de la playa y con una atención muy amable.",
    travelType: "Viaje en pareja",
    stayDate: "Marzo de 2026",
  },
  {
    id: 3,
    name: "Barraque",
    country: "Argentina",
    score: 10,
    title: "Excepcional",
    comment:
      "Todo excelente, a media cuadra del mar. La casa es súper cómoda y completa.",
    travelType: "Viaje en grupo",
    stayDate: "Febrero de 2026",
  },
  {
    id: 4,
    name: "Brenda",
    country: "Argentina",
    score: 9,
    title: "Fantástico",
    comment:
      "Lo que más nos gustó fue la cercanía al mar y la ubicación del alojamiento.",
    travelType: "Viaje en grupo",
    stayDate: "Febrero de 2026",
  },
  {
    id: 5,
    name: "Huésped de Booking",
    country: "Argentina",
    score: 10,
    title: "Excepcional",
    comment:
      "Todo muy lindo y en buen estado. Destacamos la predisposición del dueño, la tranquilidad del lugar y el espacio para disfrutar un asado.",
    travelType: "Viaje en grupo",
    stayDate: "Noviembre de 2025",
  },
  {
    id: 6,
    name: "Juan",
    country: "Argentina",
    score: 10,
    title: "Muy recomendable",
    comment:
      "La ubicación del departamento, a metros de la playa, fue uno de los puntos que más valoramos.",
    travelType: "Viaje en familia",
    stayDate: "Octubre de 2024",
  },
];

export const reviewHighlights = [
  "Excelente ubicación",
  "A pocos metros del mar",
  "Alojamientos cómodos",
  "Atención personalizada",
  "Espacios completos",
  "Ideal para descansar",
];