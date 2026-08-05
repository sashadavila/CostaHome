import Apartments from "../../components/Apartments/Apartments";
import Benefits from "../../components/Benefits/Benefits";
import Hero from "../../components/Hero/Hero";
import Navbar from "../../components/Navbar/Navbar";
import Reviews from "../../components/Reviews/Reviews";
import Tourism from "../../components/Tourism/Tourism";

import "./Home.css";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <section
          id="presentacion"
          className="home-introduction"
        >
          <div className="container">
            <span className="section-eyebrow">
              Alojamientos en San Clemente del Tuyú
            </span>

            <h2 className="section-title">
              Encontrá el alojamiento ideal para tus vacaciones
            </h2>

            <p className="section-description">
              Contamos con cinco alojamientos ubicados en diferentes puntos de
              San Clemente del Tuyú. Cada opción está pensada para disfrutar
              una estadía cómoda, tranquila y cerca de los principales
              atractivos de la ciudad.
            </p>
          </div>
        </section>

        <Apartments />

        <Benefits />

        <Reviews />

        <Tourism />

        <section id="contacto">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">
                Contactanos
              </span>

              <h2 className="section-title">
                ¿Listo para tu próxima escapada?
              </h2>

              <p className="section-description">
                Consultá disponibilidad y elegí el alojamiento que mejor se
                adapte a tu viaje.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;