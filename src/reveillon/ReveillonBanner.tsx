import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { isReveillonActive, reveillon } from "./menu";
import "./ReveillonBanner.css";

/* Encart de la page Carte qui mène au menu du réveillon. */
export default function ReveillonBanner() {
  if (!isReveillonActive()) return null;

  return (
    <motion.div
      className="container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link to="/reveillon" className="rv-banner">
        <svg viewBox="0 0 24 24" className="rv-banner-star rv-banner-star--a" aria-hidden>
          <path d="M12 0C12.9 7.6 16.4 11.1 24 12C16.4 12.9 12.9 16.4 12 24C11.1 16.4 7.6 12.9 0 12C7.6 11.1 11.1 7.6 12 0Z" />
        </svg>
        <svg viewBox="0 0 24 24" className="rv-banner-star rv-banner-star--b" aria-hidden>
          <path d="M12 0C12.9 7.6 16.4 11.1 24 12C16.4 12.9 12.9 16.4 12 24C11.1 16.4 7.6 12.9 0 12C7.6 11.1 11.1 7.6 12 0Z" />
        </svg>

        <div className="rv-banner-text">
          <span className="rv-banner-occasion">{reveillon.occasion}</span>
          <strong className="rv-banner-title">{reveillon.title}</strong>
          <span className="rv-banner-details">
            <span>{reveillon.details[0]}</span> · <span>{reveillon.details[2]}</span>
          </span>
        </div>

        <span className="rv-banner-cta">
          Découvrir le menu <span aria-hidden>→</span>
        </span>
      </Link>
    </motion.div>
  );
}
