import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PageTransition from "../components/PageTransition";
import ReveillonMenu, { Sparkles } from "../reveillon/ReveillonMenu";
import { reveillon } from "../reveillon/menu";
import { useReservation } from "../reservations/context";
import "./ReveillonPage.css";

const ease = [0.16, 1, 0.3, 1] as const;

export default function ReveillonPage() {
  const { open } = useReservation();

  return (
    <PageTransition>
      <div className="reveillon-page">
        <Sparkles />

        <div className="container reveillon-page-inner">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7, ease }}
          >
            <Link to="/carte" className="reveillon-back">
              <span aria-hidden>←</span> Retour à la carte
            </Link>
          </motion.div>

          <motion.article
            className="reveillon-sheet"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 1, ease }}
          >
            <ReveillonMenu as="h1" />
          </motion.article>

          <motion.div
            className="reveillon-actions"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.8, ease }}
          >
            <button type="button" className="reveillon-btn reveillon-btn--gold" onClick={open}>
              Réserver ma table
            </button>
            <a
              className="reveillon-btn reveillon-btn--ghost"
              href={reveillon.pdf}
              download="Menu-du-31-La-Marine.pdf"
            >
              Télécharger le menu <small>PDF</small>
            </a>
          </motion.div>

          <motion.p
            className="reveillon-contact"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.8 }}
          >
            <span>Réservation sur le site ou par téléphone</span>
            <a href={`tel:${reveillon.phone.replace(/\s/g, "")}`}>{reveillon.phone}</a>
            <small>{reveillon.address}</small>
          </motion.p>
        </div>
      </div>
    </PageTransition>
  );
}
