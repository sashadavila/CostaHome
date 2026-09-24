import { useState } from "react";
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Car,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  Flame,
  House,
  PawPrint,
  Sofa,
  Sparkles,
  Tv,
  Users,
  Utensils,
  X,
} from "lucide-react";
import { Link, useParams } from "react-router";
import { apartments } from "../../data/apartments";
import "./ApartmentDetail.css";

function ApartmentDetail() {
  const { slug } = useParams();

  const apartment = apartments.find(
    (item) => item.slug === slug
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  if (!apartment) {
    return (
      <main className="apartment-detail apartment-detail--not-found">
        <div className="container">
          <h1>Alojamiento no encontrado</h1>

          <Link
            to="/"
            className="apartment-detail__back"
          >
            <ArrowLeft size={18} />
            Volver a alojamientos
          </Link>
        </div>
      </main>
    );
  }

  const images = [
    apartment.mainImage,
    ...apartment.gallery,
  ];console.log(
  apartment.name,
  apartment.gallery
);

  const selectedImage = images[selectedIndex];

  const goToPrevious = () => {
    setSelectedIndex((current) =>
      current === 0 ? images.length - 1 : current - 1
    );
  };

  const goToNext = () => {
    setSelectedIndex((current) =>
      current === images.length - 1 ? 0 : current + 1
    );
  };

  const getAmenityIcon = (amenity: string) => {
    const text = amenity.toLowerCase();

    if (
      text.includes("cama") ||
      text.includes("habitación") ||
      text.includes("habitaciones")
    ) {
      return BedDouble;
    }

    if (text.includes("baño")) {
      return Bath;
    }

    if (text.includes("cocina")) {
      return ChefHat;
    }

    if (
      text.includes("tv") ||
      text.includes("televisión")
    ) {
      return Tv;
    }

    if (text.includes("cochera")) {
      return Car;
    }

    if (text.includes("mascota")) {
      return PawPrint;
    }

    if (text.includes("parrilla")) {
      return Flame;
    }

    if (
      text.includes("patio") ||
      text.includes("balcón") ||
      text.includes("quincho")
    ) {
      return House;
    }

    if (
      text.includes("sillón") ||
      text.includes("sofá") ||
      text.includes("comedor")
    ) {
      return Sofa;
    }

    if (
      text.includes("eléctrico") ||
      text.includes("eléctrica")
    ) {
      return Utensils;
    }

    return Sparkles;
  };

  return (
    <>
      <main className="apartment-detail">
        <div className="container">
          <Link
            to="/#alojamientos"
            className="apartment-detail__back"
          >
            <ArrowLeft
              size={17}
              strokeWidth={1.8}
            />
            Volver a alojamientos
          </Link>

          <header className="apartment-detail__header">
            <div className="apartment-detail__heading">
              <span className="apartment-detail__eyebrow">
                Alojamiento · San Clemente del Tuyú
              </span>

              <h1 className="apartment-detail__title">
                {apartment.name}
              </h1>

              <p className="apartment-detail__location">
                <House
                  size={16}
                  strokeWidth={1.8}
                />
                {apartment.location}
              </p>
            </div>

            <div className="apartment-detail__capacity">
              <Users
                size={18}
                strokeWidth={1.8}
              />

              <span>
                Hasta {apartment.capacity} personas
              </span>
            </div>
          </header>

          <section className="apartment-gallery">
            <div className="apartment-gallery__frame">
              <div className="apartment-gallery__main">
                <button
                  type="button"
                  className="apartment-gallery__image-button"
                  onClick={() =>
                    setIsLightboxOpen(true)
                  }
                  aria-label="Ampliar fotografía"
                >
                  <img
                    src={selectedImage}
                    alt={`${apartment.name} - foto ${
                      selectedIndex + 1
                    }`}
                  />
                </button>

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="apartment-gallery__arrow apartment-gallery__arrow--prev"
                      onClick={goToPrevious}
                      aria-label="Fotografía anterior"
                    >
                      <ChevronLeft
                        size={25}
                        strokeWidth={1.8}
                      />
                    </button>

                    <button
                      type="button"
                      className="apartment-gallery__arrow apartment-gallery__arrow--next"
                      onClick={goToNext}
                      aria-label="Fotografía siguiente"
                    >
                      <ChevronRight
                        size={25}
                        strokeWidth={1.8}
                      />
                    </button>

                    <span className="apartment-gallery__counter">
                      {String(
                        selectedIndex + 1
                      ).padStart(2, "0")}{" "}
                      /{" "}
                      {String(images.length).padStart(
                        2,
                        "0"
                      )}
                    </span>
                  </>
                )}
              </div>

              {images.length > 1 && (
                <div className="apartment-gallery__thumbs">
                  {images.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      className={`apartment-gallery__thumb ${
                        selectedIndex === index
                          ? "apartment-gallery__thumb--active"
                          : ""
                      }`}
                      onClick={() =>
                        setSelectedIndex(index)
                      }
                      aria-label={`Ver foto ${
                        index + 1
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${apartment.name} - miniatura ${
                          index + 1
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>

          <section className="apartment-detail__content">
            <div className="apartment-detail__description">
              <span className="apartment-detail__eyebrow">
                Conocé el alojamiento
              </span>

              <h2>
                Un espacio pensado para disfrutar
              </h2>

              <p>
                {apartment.shortDescription}
              </p>

              <p>
                Encontrá todo lo necesario para disfrutar
                una estadía cómoda y relajada en San
                Clemente del Tuyú, ya sea para unas
                vacaciones en familia, una escapada o unos
                días de descanso junto al mar.
              </p>
            </div>

            <div className="apartment-detail__amenities">
              <span className="apartment-detail__eyebrow">
                Comodidades
              </span>

              <h2>
                Todo lo que necesitás
              </h2>

              <div className="amenities-grid">
                {apartment.amenities.map(
                  (amenity) => {
                    const Icon =
                      getAmenityIcon(amenity);

                    return (
                      <div
                        className="amenity-item"
                        key={amenity}
                      >
                        <div className="amenity-item__icon">
                          <Icon
                            size={21}
                            strokeWidth={1.7}
                          />
                        </div>

                        <div className="amenity-item__text">
                          <strong>{amenity}</strong>
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            </div>
          </section>

          <section className="apartment-detail__cta">
            <div>
              <span className="apartment-detail__eyebrow">
                Tu próxima estadía
              </span>

              <h2>
                ¿Te gustaría hospedarte acá?
              </h2>

              <p>
                Consultanos disponibilidad, tarifas y
                toda la información para organizar tu
                estadía.
              </p>
            </div>

            <a
              href="https://wa.me/549XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="apartment-detail__whatsapp"
            >
              Consultar por WhatsApp
            </a>
          </section>
        </div>
      </main>

      {isLightboxOpen && (
        <div
          className="apartment-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Galería de ${apartment.name}`}
          onClick={() =>
            setIsLightboxOpen(false)
          }
        >
          <button
            type="button"
            className="apartment-lightbox__close"
            onClick={() =>
              setIsLightboxOpen(false)
            }
            aria-label="Cerrar galería"
          >
            <X
              size={24}
              strokeWidth={1.8}
            />
          </button>

          <button
            type="button"
            className="apartment-lightbox__arrow apartment-lightbox__arrow--prev"
            onClick={(event) => {
              event.stopPropagation();
              goToPrevious();
            }}
            aria-label="Fotografía anterior"
          >
            <ChevronLeft size={30} />
          </button>

          <img
            className="apartment-lightbox__image"
            src={selectedImage}
            alt={`${apartment.name} - foto ${
              selectedIndex + 1
            }`}
            onClick={(event) =>
              event.stopPropagation()
            }
          />

          <button
            type="button"
            className="apartment-lightbox__arrow apartment-lightbox__arrow--next"
            onClick={(event) => {
              event.stopPropagation();
              goToNext();
            }}
            aria-label="Fotografía siguiente"
          >
            <ChevronRight size={30} />
          </button>

          <span className="apartment-lightbox__counter">
            {selectedIndex + 1} / {images.length}
          </span>
        </div>
      )}
    </>
  );
}

export default ApartmentDetail;