import "./WhatsAppButton.css";

const WHATSAPP_NUMBER = "549XXXXXXXXXX";

const MESSAGE =
  "Hola, vi los alojamientos de CostaHome y quería consultar disponibilidad.";

function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    MESSAGE
  )}`;

  return (
    <a
      className="whatsapp-button"
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
      title="Consultar por WhatsApp"
    >
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="whatsapp-button__icon"
      >
        <path
          fill="currentColor"
          d="M16.04 3C8.86 3 3.02 8.82 3.02 15.98c0 2.29.6 4.53 1.74 6.5L3 29l6.7-1.76a13 13 0 0 0 6.33 1.61h.01c7.17 0 13.01-5.82 13.01-12.98C29.05 8.82 23.21 3 16.04 3Zm0 23.66h-.01a10.8 10.8 0 0 1-5.5-1.5l-.39-.23-3.98 1.04 1.06-3.87-.25-.4a10.77 10.77 0 0 1-1.66-5.72c0-5.95 4.84-10.79 10.81-10.79 5.96 0 10.8 4.84 10.8 10.79 0 5.95-4.84 10.78-10.88 10.78Zm5.93-8.08c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.52-.16-.74.16-.22.33-.85 1.06-1.04 1.28-.19.22-.38.25-.71.08-.32-.16-1.37-.5-2.61-1.61-.96-.86-1.61-1.92-1.8-2.25-.19-.32-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.57-.08-.16-.74-1.79-1.01-2.45-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.32-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.36c.16.22 2.3 3.51 5.57 4.92.78.34 1.38.54 1.86.69.78.25 1.49.21 2.05.13.62-.09 1.92-.78 2.19-1.54.27-.76.27-1.41.19-1.54-.08-.14-.3-.22-.62-.38Z"
        />
      </svg>

      <span className="whatsapp-button__tooltip">
        Consultanos por WhatsApp
      </span>
    </a>
  );
}

export default WhatsAppButton;