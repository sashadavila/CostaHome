import { apartments } from "../../data/apartments";
import ApartmentCard from "../ApartmentCard/ApartmentCard";

import "./Apartments.css";

function Apartments() {
  return (
    <section className="apartments" id="alojamientos">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            Elegí tu estadía
          </span>

          <h2 className="section-title">
            Nuestros alojamientos
          </h2>

          <p className="section-description">
            Cinco opciones diferentes para disfrutar San Clemente del Tuyú.
            Próximamente vas a poder consultar toda la información de cada
            alojamiento.
          </p>
        </div>

        <div className="apartments__grid">
          {apartments.map((apartment) => (
            <ApartmentCard
              key={apartment.id}
              apartment={apartment}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Apartments;