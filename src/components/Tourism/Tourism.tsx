import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

import { touristPlaces } from "../../data/touristPlaces";

import "./Tourism.css";

function Tourism() {
  return (
    <section className="tourism" id="turismo">
      <div className="container">
        <div className="tourism__header">
          <div>
            <span className="section-eyebrow">
              Descubrí San Clemente
            </span>

            <h2 className="section-title">
              Actividades y lugares para conocer
            </h2>

            <p className="section-description">
              Opciones para disfrutar en familia, en pareja o con amigos
              durante tu estadía.
            </p>
          </div>

          <Link className="tourism__view-all" to="/turismo">
            Ver guía completa
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="tourism__grid">
          {touristPlaces.map((place) => (
            <Link
              className="tourism-card"
              to="/turismo"
              key={place.id}
              aria-label={`Conocer más sobre ${place.name}`}
            >
              <img
                className="tourism-card__image"
                src={place.image}
                alt={place.name}
              />

              <div className="tourism-card__overlay" />

              <div className="tourism-card__content">
                <span className="tourism-card__category">
                  {place.category}
                </span>

                <h3>{place.name}</h3>

                <p>{place.shortDescription}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Tourism;