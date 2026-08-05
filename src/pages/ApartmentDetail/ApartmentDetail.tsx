import { useParams } from "react-router";
import "./ApartmentDetail.css";

function ApartmentDetail() {
    const { slug } = useParams();

    return (
        <main>
            <section>
                <div className="container">
                    <h1 className="section-title">Detalle del alojamiento</h1>

                    <p className="section-description">
                        Alojamiento seleccionado: {slug}
                    </p>
                </div>
            </section>
        </main>
    );
}

export default ApartmentDetail;