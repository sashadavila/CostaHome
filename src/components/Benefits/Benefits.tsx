import {
  BadgeCheck,
  BedDouble,
  HeartHandshake,
  MapPin,
  Star,
  Waves,
} from "lucide-react";

import "./Benefits.css";

const benefits = [
  {
    id: 1,
    title: "Cerca de la playa",
    description:
      "Alojamientos ubicados en distintos puntos de San Clemente para que disfrutes el mar y la ciudad.",
    icon: Waves,
  },
  {
    id: 2,
    title: "Totalmente equipados",
    description:
      "Espacios preparados con todo lo necesario para una estadía cómoda, práctica y tranquila.",
    icon: BedDouble,
  },
  {
    id: 3,
    title: "Opciones para cada viaje",
    description:
      "Departamentos para parejas, familias y grupos, con diferentes capacidades y comodidades.",
    icon: BadgeCheck,
  },
  {
    id: 4,
    title: "Atención personalizada",
    description:
      "Acompañamiento directo antes, durante y después de la estadía para resolver cualquier consulta.",
    icon: HeartHandshake,
  },
  {
    id: 5,
    title: "Diferentes ubicaciones",
    description:
      "Elegí el alojamiento que mejor se adapte a la zona que querés conocer y a tu forma de viajar.",
    icon: MapPin,
  },
  {
    id: 6,
    title: "Experiencias recomendadas",
    description:
      "Las opiniones de nuestros huéspedes reflejan el compromiso con una estadía agradable.",
    icon: Star,
  },
];

function Benefits() {
  return (
    <section className="benefits">
      <div className="benefits__container container">
        <div className="section-header">
          <span className="section-eyebrow">
            Tu estadía, más simple
          </span>

          <h2 className="section-title">
            ¿Por qué elegir nuestros alojamientos?
          </h2>

          <p className="section-description">
            Diferentes opciones para disfrutar San Clemente del Tuyú con
            comodidad, buena ubicación y atención directa.
          </p>
        </div>

        <div className="benefits__grid">
          {benefits.map(({ id, title, description, icon: Icon }) => (
            <article className="benefit-card" key={id}>
              <div className="benefit-card__icon">
                <Icon size={28} strokeWidth={1.8} />
              </div>

              <h3 className="benefit-card__title">
                {title}
              </h3>

              <p className="benefit-card__description">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Benefits;