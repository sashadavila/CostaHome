import { ArrowLeft, MapPin } from "lucide-react";
import { Link } from "react-router";

import Navbar from "../../components/Navbar/Navbar";
import { touristPlaces } from "../../data/touristPlaces";

import "./TourismPage.css";

function TourismPage() {
  return (
    <>
      <Navbar />

      <main className="tourism-page">
        <section className="tourism-page__hero">
          <div className="container">
            <Link className="tourism-page__back" to="/">
              <ArrowLeft size={18} />
              Volver al inicio
            </Link>

            <span className="section-eyebrow">
              Guía turística
            </span>

            <h1>
              Qué hacer en San Clemente del Tuyú
            </h1>

            <p>
              Conocé algunos de los principales paseos, espacios naturales y
              actividades que podés disfrutar durante tu estadía.
            </p>
          </div>
        </section>

        <section className="tourism-page__places">
          <div className="container">
            <div className="tourism-page__grid">
              {touristPlaces.map((place) => (
                <article
                  className="tourism-page-card"
                  key={place.id}
                >
                  <img
                    src={place.image}
                    alt={place.name}
                  />

                  <div className="tourism-page-card__content">
                    <span>
                      <MapPin size={15} />
                      {place.category}
                    </span>

                    <h2>{place.name}</h2>

                    <p>{place.shortDescription}</p>

                    <p className="tourism-page-card__pending">
                      Próximamente vas a encontrar información completa,
                      recomendaciones y ubicación.
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default TourismPage;