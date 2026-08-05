import { useState } from "react";
import { Menu, X } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

import "./Navbar.css";

const BOOKING_URL = "https://www.booking.com/";
const INSTAGRAM_URL = "https://www.instagram.com/";

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <header className="navbar">
            <div className="navbar__container container">
                {/* LOGO */}
                <a
                    className="navbar__brand"
                    href="#inicio"
                    onClick={closeMenu}
                    aria-label="Ir al inicio"
                >
                    <span className="navbar__brand-name">CostaHome</span>

                    <span className="navbar__brand-description">
                        Alojamientos en San Clemente del Tuyú
                    </span>
                </a>

                {/* BOTÓN MOBILE */}
                <button
                    className="navbar__menu-button"
                    type="button"
                    aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                    aria-expanded={isMenuOpen}
                    onClick={() => setIsMenuOpen((currentValue) => !currentValue)}
                >
                    {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
                </button>

                {/* MENÚ */}
                <nav
                    className={`navbar__navigation ${isMenuOpen ? "navbar__navigation--open" : ""
                        }`}
                    aria-label="Navegación principal"
                >
                    <a href="#inicio" onClick={closeMenu}>
                        Inicio
                    </a>

                    <a href="#alojamientos" onClick={closeMenu}>
                        Alojamientos
                    </a>

                    <a href="#comentarios" onClick={closeMenu}>
                        Comentarios
                    </a>

                    <a href="#turismo" onClick={closeMenu}>
                        Qué hacer
                    </a>

                    <a href="#contacto" onClick={closeMenu}>
                        Contacto
                    </a>

                    {/* BOTONES */}
                    <div className="navbar__actions">
                        <a
                            className="navbar__instagram"
                            href={INSTAGRAM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                        >
                            <FaInstagram size={18} />
                            <span>Instagram</span>
                        </a>

                        <a
                            className="navbar__booking"
                            href={BOOKING_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Booking
                        </a>
                    </div>
                </nav>
            </div>
        </header>
    );
}

export default Navbar;