import {
    ExternalLink,
    MapPin,
    Quote,
    Sparkles,
    Star,
    Users,
} from "lucide-react";

import {
    reviewHighlights,
    reviews,
} from "../../data/reviews";

import "./Reviews.css";

const BOOKING_URL = "https://www.booking.com/";

const averageScore =
    reviews.reduce((total, review) => total + review.score, 0) /
    reviews.length;

function Reviews() {
    return (
        <section className="reviews" id="comentarios">
            <div className="reviews__container container">
                <div className="section-header">
                    <span className="section-eyebrow">
                        Opiniones verificadas
                    </span>

                    <h2 className="section-title">
                        Lo que dicen nuestros huéspedes
                    </h2>

                    <p className="section-description">
                        Comentarios publicados por huéspedes que se alojaron en nuestros
                        departamentos y compartieron su experiencia en Booking.
                    </p>
                </div>

                <div className="reviews__summary">
                    <div className="reviews__score">
                        <span className="reviews__score-number">
                            {averageScore.toFixed(1).replace(".", ",")}
                        </span>

                        <span className="reviews__score-total">
                            / 10
                        </span>
                    </div>

                    <div className="reviews__summary-content">
                        <div className="reviews__stars" aria-label="Excelente puntuación">
                            {Array.from({ length: 5 }).map((_, index) => (
                                <Star
                                    key={index}
                                    size={21}
                                    fill="currentColor"
                                    strokeWidth={1.5}
                                />
                            ))}
                        </div>

                        <strong>Experiencias destacadas</strong>

                        <p>
                            Promedio calculado sobre los comentarios seleccionados que se
                            muestran en esta sección.
                        </p>
                    </div>

                    <div className="reviews__verified">
                        <Sparkles size={23} />

                        <div>
                            <strong>Opiniones reales</strong>
                            <span>Publicadas en Booking</span>
                        </div>
                    </div>
                </div>

                <div className="reviews__grid">
                    {reviews.map((review) => (
                        <article className="review-card" key={review.id}>
                            <div className="review-card__top">
                                <div className="review-card__person">
                                    <span className="review-card__avatar">
                                        {review.name.charAt(0).toUpperCase()}
                                    </span>

                                    <div>
                                        <strong>{review.name}</strong>

                                        <span>
                                            <MapPin size={13} />
                                            {review.country}
                                        </span>
                                    </div>
                                </div>

                                <span className="review-card__score">
                                    {review.score.toFixed(1).replace(".0", "")}
                                </span>
                            </div>

                            <Quote
                                className="review-card__quote-icon"
                                size={34}
                                strokeWidth={1.5}
                            />

                            <h3 className="review-card__title">
                                {review.title}
                            </h3>

                            <p className="review-card__comment">
                                “{review.comment}”
                            </p>

                            <div className="review-card__footer">
                                {review.travelType && (
                                    <span>
                                        <Users size={15} />
                                        {review.travelType}
                                    </span>
                                )}

                                {review.stayDate && (
                                    <span>{review.stayDate}</span>
                                )}
                            </div>
                        </article>
                    ))}
                </div>

                <div className="reviews__highlights">
                    <span className="reviews__highlights-title">
                        Lo más valorado:
                    </span>

                    <div className="reviews__highlights-list">
                        {reviewHighlights.map((highlight) => (
                            <span key={highlight}>
                                <Star size={15} fill="currentColor" />
                                {highlight}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="reviews__booking">
                    <p>
                        Consultá más información y opiniones de los alojamientos en
                        Booking.
                    </p>

                    <a
                        className="button button-booking"
                        href={BOOKING_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Ver en Booking
                        <ExternalLink size={18} />
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Reviews;