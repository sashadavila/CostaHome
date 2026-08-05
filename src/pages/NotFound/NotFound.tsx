import { Link } from "react-router";
import "./NotFound.css";

function NotFound() {
    return (
        <main>
            <section>
                <div className="container">
                    <h1 className="section-title">Página no encontrada</h1>

                    <Link className="button button-primary" to="/">
                        Volver al inicio
                    </Link>
                </div>
            </section>
        </main>
    );
}

export default NotFound;