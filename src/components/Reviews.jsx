import React from "react";
import { REVIEWS } from "../data/content.js";
import { StarIcon } from "./Icons.jsx";

export function Reviews() {
  return (
    <section id="reviews" className="reviews">
      <p className="t-label reviews__eyebrow">SWEET WORDS, CLOSE TO HOME</p>
      <h2 className="t-heading reviews__heading">Loved Across Coimbatore</h2>

      <div className="reviews__grid">
        {REVIEWS.map((review) => (
          <article key={review.id} className="review-card">
            <div
              className="stars"
              aria-label={`${review.rating} out of 5 stars`}
            >
              {Array.from({ length: review.rating }).map((_, idx) => (
                <StarIcon key={idx} />
              ))}
            </div>
            <p className="t-body review-card__quote">{review.quote}</p>
            <p className="t-body review-card__author">{review.author}</p>
            <p className="t-label">{review.area}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
