import apartmentOneCover from "../assets/images/departments/alojamiento-1/azalaportada.jpg";
import apartmentTwoCover from "../assets/images/departments/alojamiento-2/azala2portada.jpg";
import apartmentThreeCover from "../assets/images/departments/alojamiento-3/ninoportada.jpeg";
import apartmentFourCover from "../assets/images/departments/alojamiento-4/heminport.jpeg";
import apartmentFiveCover from "../assets/images/departments/alojamiento-5/latomasitaportada.jpeg";

import type { Apartment } from "../types/Apartment";

export const apartments: Apartment[] = [
  {
    id: 1,
    name: "Azala 1",
    slug: "alojamiento-1",
    location: "San Clemente del Tuyú",
    capacity: 4,
    amenities: ["Wi-Fi", "Cocina equipada", "Televisión"],
    mainImage: apartmentOneCover,
    gallery: [],
    shortDescription:
      "Descripción breve del alojamiento. Este contenido se reemplazará más adelante.",
  },

  {
    id: 2,
    name: "Azala 2",
    slug: "alojamiento-2",
    location: "San Clemente del Tuyú",
    capacity: 5,
    amenities: ["Wi-Fi", "Parrilla", "Estacionamiento"],
    mainImage: apartmentTwoCover,
    gallery: [],
    shortDescription:
      "Descripción breve del alojamiento. Este contenido se reemplazará más adelante.",
  },

  {
    id: 3,
    name: "Nino",
    slug: "alojamiento-3",
    location: "San Clemente del Tuyú",
    capacity: 3,
    amenities: ["Cocina", "Patio", "Televisión"],
    mainImage: apartmentThreeCover,
    gallery: [],
    shortDescription:
      "Descripción breve del alojamiento. Este contenido se reemplazará más adelante.",
  },

  {
    id: 4,
    name: "Herminda",
    slug: "alojamiento-4",
    location: "San Clemente del Tuyú",
    capacity: 6,
    amenities: ["Wi-Fi", "Balcón", "Parrilla"],
    mainImage: apartmentFourCover,
    gallery: [],
    shortDescription:
      "Descripción breve del alojamiento. Este contenido se reemplazará más adelante.",
  },

  {
    id: 5,
    name: "La Tomasita 1",
    slug: "alojamiento-5",
    location: "San Clemente del Tuyú",
    capacity: 4,
    amenities: ["Wi-Fi", "Cocina equipada", "Patio"],
    mainImage: apartmentFiveCover,
    gallery: [],
    shortDescription:
      "Descripción breve del alojamiento. Este contenido se reemplazará más adelante.",
  },

  {
    id: 6,
    name: "La Tomasita 2",
    slug: "alojamiento-6",
    location: "San Clemente del Tuyú",
    capacity: 4,
    amenities: ["Wi-Fi", "Cocina equipada", "Patio"],
    mainImage: apartmentFiveCover,
    gallery: [],
    shortDescription:
      "Descripción breve del alojamiento. Este contenido se reemplazará más adelante.",
  },
];