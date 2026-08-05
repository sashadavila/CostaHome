import apartmentOneCover from "../assets/images/departments/alojamiento-1/azalaportada.jpg";
import apartmentTwoCover from "../assets/images/departments/alojamiento-2/azala2portada.jpg";

import type { Apartment } from "../types/Apartment";

export const apartments: Apartment[] = [
  {
    id: 1,
    name: "Alojamiento 1",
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
    name: "Alojamiento 2",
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
    name: "Alojamiento 3",
    slug: "alojamiento-3",
    location: "San Clemente del Tuyú",
    capacity: 3,
    amenities: ["Cocina", "Patio", "Televisión"],
    mainImage: apartmentOneCover,
    gallery: [],
    shortDescription:
      "Descripción breve del alojamiento. Este contenido se reemplazará más adelante.",
  },

  {
    id: 4,
    name: "Alojamiento 4",
    slug: "alojamiento-4",
    location: "San Clemente del Tuyú",
    capacity: 6,
    amenities: ["Wi-Fi", "Balcón", "Parrilla"],
    mainImage: apartmentOneCover,
    gallery: [],
    shortDescription:
      "Descripción breve del alojamiento. Este contenido se reemplazará más adelante.",
  },

  {
    id: 5,
    name: "Alojamiento 5",
    slug: "alojamiento-5",
    location: "San Clemente del Tuyú",
    capacity: 4,
    amenities: ["Wi-Fi", "Cocina equipada", "Patio"],
    mainImage: apartmentOneCover,
    gallery: [],
    shortDescription:
      "Descripción breve del alojamiento. Este contenido se reemplazará más adelante.",
  },
];