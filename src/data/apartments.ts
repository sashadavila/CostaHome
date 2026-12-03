
import apartmentOneCover from "../assets/images/departments/alojamiento-1/azalaportada.jpg";
import apartmentTwoCover from "../assets/images/departments/alojamiento-2/azala2portada.jpg";
import apartmentThreeCover from "../assets/images/departments/alojamiento-3/ninoportada.jpeg";
import apartmentFourCover from "../assets/images/departments/alojamiento-4/heminport.jpeg";
import apartmentFiveCover from "../assets/images/departments/alojamiento-5/latomasitaportada.jpeg";

// =========================================
// AZALA 1
// =========================================

import azala1_1 from "../assets/images/departments/alojamiento-1/azala1(1).jpeg";
import azala1_2 from "../assets/images/departments/alojamiento-1/azala1(2).jpeg";
import azala1_3 from "../assets/images/departments/alojamiento-1/azala1(3).jpeg";
import azala1_4 from "../assets/images/departments/alojamiento-1/azala1(4).jpeg";
import azala1_5 from "../assets/images/departments/alojamiento-1/azala1(5).jpeg";
import azala1_6 from "../assets/images/departments/alojamiento-1/azala1(6).jpeg";
import azala1_7 from "../assets/images/departments/alojamiento-1/azala1(7).jpeg";
import azala1_8 from "../assets/images/departments/alojamiento-1/azala1(8).jpeg";
import azala1_9 from "../assets/images/departments/alojamiento-1/azala1(9).jpeg";
import azala1_10 from "../assets/images/departments/alojamiento-1/azala1(10).jpeg";

// =========================================
// AZALA 2
// =========================================

import azala2_1 from "../assets/images/departments/alojamiento-2/azala2(1).jpeg";
import azala2_2 from "../assets/images/departments/alojamiento-2/azala2(2).jpeg";
import azala2_3 from "../assets/images/departments/alojamiento-2/azala2(3).jpeg";
import azala2_4 from "../assets/images/departments/alojamiento-2/azala2(4).jpeg";
import azala2_5 from "../assets/images/departments/alojamiento-2/azala2(5).jpeg";
import azala2_6 from "../assets/images/departments/alojamiento-2/azala2(6).jpeg";
import azala2_7 from "../assets/images/departments/alojamiento-2/azala2(7).jpeg";
import azala2_8 from "../assets/images/departments/alojamiento-2/azala2(8).jpeg";
import azala2_9 from "../assets/images/departments/alojamiento-2/azala2(9).jpeg";
import azala2_10 from "../assets/images/departments/alojamiento-2/azala2(10).jpeg";

// =========================================
// NINO
// =========================================

import nino_1 from "../assets/images/departments/alojamiento-3/nino(1).jpeg";
import nino_2 from "../assets/images/departments/alojamiento-3/nino(2).jpeg";
import nino_3 from "../assets/images/departments/alojamiento-3/nino(3).jpeg";
import nino_4 from "../assets/images/departments/alojamiento-3/nino(4).jpeg";
import nino_5 from "../assets/images/departments/alojamiento-3/nino(5).jpeg";

// =========================================
// HERMINDA
// =========================================

import herminda_1 from "../assets/images/departments/alojamiento-4/herminda(1).jpeg";
import herminda_2 from "../assets/images/departments/alojamiento-4/herminda(2).jpeg";
import herminda_3 from "../assets/images/departments/alojamiento-4/herminda(3).jpeg";
import herminda_4 from "../assets/images/departments/alojamiento-4/herminda(5).jpeg";
import herminda_5 from "../assets/images/departments/alojamiento-4/herminda(4).jpeg";
import herminda_6 from "../assets/images/departments/alojamiento-4/herminda(6).jpeg";
import herminda_7 from "../assets/images/departments/alojamiento-4/herminda(7).jpeg";

// =========================================
// LA TOMASITA
// =========================================

import toma_1 from "../assets/images/departments/alojamiento-5/latomasita(1).jpeg";
import toma_2 from "../assets/images/departments/alojamiento-5/latomasita(4).jpeg";
import toma_3 from "../assets/images/departments/alojamiento-5/latomasita(2).jpeg";
import toma_4 from "../assets/images/departments/alojamiento-5/latomasita(3).jpeg";
import toma_5 from "../assets/images/departments/alojamiento-5/latomasita(5).jpeg";
import toma_6 from "../assets/images/departments/alojamiento-5/latomasita(6).jpeg";

import type { Apartment } from "../types/Apartment";

export const apartments: Apartment[] = [
  // =========================================
  // AZALA 1
  // =========================================

  {
    id: 1,
    name: "Azala 1",
    slug: "alojamiento-1",
    location: "San Clemente del Tuyú",
    capacity: 6,

    amenities: [
      "Cama matrimonial",
      "Cama marinera",
      "2 camas de una plaza",
      "2 baños",
      "Cocina comedor",
      "Sillón",
      "Parrilla",
      "Quincho",
      "Patio",
      "Se aceptan mascotas",
      "TV en habitaciones y living",
    ],

    mainImage: apartmentOneCover,

    gallery: [
      azala1_1,
      azala1_2,
      azala1_3,
      azala1_4,
      azala1_5,
      azala1_6,
      azala1_7,
      azala1_8,
      azala1_9,
      azala1_10,
    ],

    shortDescription:
      "Cómodo alojamiento para hasta 6 personas, ideal para disfrutar San Clemente del Tuyú en familia.",
  },

  // =========================================
  // AZALA 2
  // =========================================

  {
    id: 2,
    name: "Azala 2",
    slug: "alojamiento-2",
    location: "San Clemente del Tuyú",
    capacity: 6,

    amenities: [
      "Cama matrimonial",
      "Cama marinera",
      "2 camas de una plaza",
      "2 baños",
      "Cocina comedor",
      "Sillón",
      "Parrilla",
      "Quincho",
      "Patio",
      "Se aceptan mascotas",
      "TV en habitaciones y living",
    ],

    mainImage: apartmentTwoCover,

    gallery: [
      azala2_1,
      azala2_2,
      azala2_3,
      azala2_4,
      azala2_5,
      azala2_6,
      azala2_7,
      azala2_8,
      azala2_9,
      azala2_10,
    ],

    shortDescription:
      "Cómodo alojamiento para hasta 6 personas, ideal para disfrutar San Clemente del Tuyú en familia.",
  },

  // =========================================
  // NINO
  // =========================================

  {
    id: 3,
    name: "Nino",
    slug: "alojamiento-3",
    location: "San Clemente del Tuyú",
    capacity: 4,

    amenities: [
      "Cama matrimonial",
      "Sillón futón",
      "2 camas adicionales",
      "Baño",
      "Cocina",
      "Todo eléctrico",
      "TV en cocina y habitación",
      "Cochera",
      "Balcón",
      "Parrilla",
    ],

    mainImage: apartmentThreeCover,

    gallery: [
      nino_1,
      nino_2,
      nino_3,
      nino_4,
      nino_5,
    ],

    shortDescription:
      "Cómodo alojamiento para hasta 4 personas, con balcón, parrilla y cochera, ideal para disfrutar San Clemente del Tuyú.",
  },

  // =========================================
  // HERMINDA
  // =========================================

  {
    id: 4,
    name: "casa Nelly",
    slug: "alojamiento-4",
    location: "San Clemente del Tuyú",
    capacity: 5,

    amenities: [
      "3 habitaciones",
      "Cama matrimonial",
      "3 camas de una plaza",
      "2 baños",
      "Cocina independiente",
      "Comedor",
      "Sofá",
      "Patio delantero",
      "Patio trasero",
      "Parrilla",
      "Cochera",
    ],

    mainImage: apartmentFourCover,

    gallery: [
      herminda_1,
      herminda_2,
      herminda_3,
      herminda_4,
      herminda_5,
      herminda_6,
      herminda_7,
    ],

    shortDescription:
      "Amplio alojamiento de 3 habitaciones para hasta 5 personas, con dos patios, parrilla y cochera.",
  },

  // =========================================
  // LA TOMASITA 1
  // =========================================

  {
    id: 5,
    name: "La Tomasita 1",
    slug: "alojamiento-5",
    location: "San Clemente del Tuyú",
    capacity: 4,

    amenities: [
      "Habitación",
      "Cama matrimonial",
      "Cama marinera",
      "Cocina comedor",
      "Baño",
      "Patio trasero",
      "Parrilla",
      "Cochera",
    ],

    mainImage: apartmentFiveCover,

    gallery: [
      toma_1,
      toma_2,
      toma_3,
      toma_4,
      toma_5,
      toma_6,
    ],

    shortDescription:
      "Alojamiento para hasta 4 personas, con cocina comedor, patio con parrilla y cochera.",
  },

  // =========================================
  // LA TOMASITA 2
  // =========================================

  {
    id: 6,
    name: "La Tomasita 2",
    slug: "alojamiento-6",
    location: "San Clemente del Tuyú",
    capacity: 4,

    amenities: [
      "Habitación",
      "Cama matrimonial",
      "Cama marinera",
      "Cocina comedor",
      "Baño",
      "Patio trasero",
      "Parrilla",
      "Cochera",
    ],

    mainImage: apartmentFiveCover,

    gallery: [
      toma_1,
      toma_2,
      toma_3,
      toma_4,
      toma_5,
      toma_6,
    ],

    shortDescription:
      "Alojamiento para hasta 4 personas, con cocina comedor, patio con parrilla y cochera.",
  },
];
