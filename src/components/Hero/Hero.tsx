import { ArrowDown, CalendarDays, MapPin } from "lucide-react";

import "./Hero.css";

const BOOKING_URL = "https://www.booking.com/";

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero__overlay" />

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
            <a className="button hero__primary-button" href="#alojamientos">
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