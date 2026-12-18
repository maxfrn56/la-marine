import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import ReveillonMenu, { Sparkles } from "./ReveillonMenu";
import { isReveillonActive, POPUP_SEEN_KEY, reveillon } from "./menu";
import { useReservation } from "../reservations/context";
import "./ReveillonPopup.css";

function alreadySeen() {
  try {
    return localStorage.getItem(POPUP_SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    localStorage.setItem(POPUP_SEEN_KEY, "1");
  } catch {
    /* navigation privée : le pop-up pourra simplement réapparaître */
  }
}

/*
 * Pop-up d'accueil : s'ouvre une fois le preloader terminé, une seule fois
 * par appareil, et plus du tout après le réveillon.
 */
export default function ReveillonPopup({ started }: { started: boolean }) {
  const [visible, setVisible] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { open: openBooking } = useReservation();

  useEffect(() => {
    if (!started || !isReveillonActive() || alreadySeen()) return;
    const timer = setTimeout(() => {
      setVisible(true);
      markSeen();
    }, 1600);
    return () => clearTimeout(timer);
  }, [started]);

  useEffect(() => {
    if (!visible) return;
    document.documentElement.classList.add("reveillon-open");
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setVisible(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("reveillon-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [visible]);

  const close = () => setVisible(false);

  return createPortal(
    <AnimatePresence>
      {visible && (
        <motion.div
          className="rv-popup"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rv-popup-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, delay: 0.1 } }}
          transition={{ duration: 0.45 }}
        >
          <div className="rv-popup-backdrop" onClick={close} />

          <motion.div
            className="rv-popup-card"
            data-lenis-prevent
            initial={{ opacity: 0, y: 50, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Sparkles />

            <button
              ref={closeRef}
              type="button"
              className="rv-popup-close"
              onClick={close}
              aria-label="Fermer"
            >
              <span />
              <span />
            </button>

            <ReveillonMenu compact titleId="rv-popup-title">
              <div className="rv-popup-actions">
                <button
                  type="button"
                  className="rv-popup-btn rv-popup-btn--gold"
                  onClick={() => {
                    close();
                    openBooking();
                  }}
                >
                  Réserver ma table
                </button>
                <Link to="/reveillon" className="rv-popup-btn rv-popup-btn--ghost" onClick={close}>
                  Voir le menu
                </Link>
                <a className="rv-popup-pdf" href={reveillon.pdf} download="Menu-du-31-La-Marine.pdf">
                  Télécharger le menu en PDF
                </a>
              </div>
            </ReveillonMenu>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
