import { useEffect, useState } from "react";
import {
  ArrowDown,
  CalendarDays,
  MapPin,
} from "lucide-react";

import hero1 from "../../assets/images/hero/hero1.jpeg";
import hero2 from "../../assets/images/hero/hero2.jpeg";
import hero3 from "../../assets/images/hero/hero3.jpeg";

import "./Hero.css";

const BOOKING_URL = "https://www.booking.com/";

const heroImages = [hero1, hero2, hero3];

function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentImage((previousImage) =>
        previousImage === heroImages.length - 1
          ? 0
          : previousImage + 1
      );
    }, 5500);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="hero" id="inicio">
      {/* IMÁGENES DE FONDO */}
      <div className="hero__backgrounds" aria-hidden="true">
        {heroImages.map((image, index) => (
          <div
            key={image}
            className={`hero__background ${
              index === currentImage ? "hero__background--active" : ""
            }`}
            style={{
              backgroundImage: `url(${image})`,
            }}
          />
        ))}
      </div>

      {/* CAPA OSCURA */}
      <div className="hero__overlay" />

      {/* CONTENIDO */}
      <div className="hero__container container">
        <div className="hero__content fade-up">
          <span className="hero__eyebrow">
            <MapPin size={17} />
            San Clemente del Tuyú
          </span>

          <h1 className="hero__title">
            Tu lugar para disfrutar y descansar junto al mar
          </h1>

          <p className="hero__description">
            Conocé nuestros cinco alojamientos ubicados en diferentes zonas de
            San Clemente del Tuyú y encontrá el departamento ideal para tus
            vacaciones.
          </p>

          <div className="hero__actions">
            <a
              className="button hero__primary-button"
              href="#alojamientos"
            >
              Ver alojamientos
              <ArrowDown size={19} />
            </a>

            <a
              className="button hero__secondary-button"
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <CalendarDays size={19} />
              Consultar disponibilidad
            </a>
          </div>

          <div className="hero__features">
            <div className="hero__feature">
              <strong>5</strong>
              <span>Alojamientos diferentes</span>
            </div>

            <div className="hero__feature">
              <strong>San Clemente</strong>
              <span>Diferentes ubicaciones</span>
            </div>

            <div className="hero__feature">
              <strong>Atención directa</strong>
              <span>Consultas personalizadas</span>
            </div>
          </div>
        </div>
      </div>

      {/* INDICADORES DEL SLIDER */}
      <div className="hero__dots" aria-label="Imágenes destacadas">
        {heroImages.map((_, index) => (
          <button
            key={index}
            type="button"
            className={`hero__dot ${
              index === currentImage ? "hero__dot--active" : ""
            }`}
            onClick={() => setCurrentImage(index)}
            aria-label={`Mostrar imagen ${index + 1}`}
          />
        ))}
      </div>

      {/* SCROLL */}
      <a
        className="hero__scroll"
        href="#presentacion"
        aria-label="Continuar hacia la presentación"
      >
        <span>Conocé más</span>
        <ArrowDown size={20} />
      </a>
    </section>
  );
}

export default Hero;