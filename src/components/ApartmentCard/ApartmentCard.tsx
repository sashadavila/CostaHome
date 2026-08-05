import { MapPin, Users } from "lucide-react";
import { Link } from "react-router";

import type { Apartment } from "../../types/Apartment";

import "./ApartmentCard.css";

interface ApartmentCardProps {
  apartment: Apartment;
}

function ApartmentCard({ apartment }: ApartmentCardProps) {
  return (
    <article className="apartment-card">
      <Link
        className="apartment-card__image-wrapper"
        to={`/alojamientos/${apartment.slug}`}
        aria-label={`Ver ${apartment.name}`}
      >
        <img
          className="apartment-card__image"
          src={apartment.mainImage}
          alt={apartment.name}
        />

        <span className="apartment-card__badge">
          <MapPin size={15} />
          {apartment.location}
        </span>
      </Link>

      <div className="apartment-card__content">
        <div className="apartment-card__heading">
          <h3 className="apartment-card__title">
            <Link to={`/alojamientos/${apartment.slug}`}>
              {apartment.name}
            </Link>
          </h3>

          <span className="apartment-card__capacity">
            <Users size={17} />
            Hasta {apartment.capacity} personas
          </span>
        </div>

        <p className="apartment-card__description">
          {apartment.shortDescription}
        </p>

        <div className="apartment-card__amenities">
          {apartment.amenities.slice(0, 3).map((amenity) => (
            <span key={amenity}>{amenity}</span>
          ))}
        </div>

        <Link
          className="apartment-card__button"
          to={`/alojamientos/${apartment.slug}`}
        >
          Ver alojamiento
        </Link>
      </div>
    </article>
  );
}

export default ApartmentCard;