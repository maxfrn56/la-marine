import { Fragment, type ReactNode } from "react";
import { reveillon } from "./menu";
import "./ReveillonMenu.css";

/* Étoiles dorées à quatre branches, placées comme sur l'affiche. */
const stars = [
  { x: 6, y: 7, s: 30 },
  { x: 14, y: 13, s: 13 },
  { x: 90, y: 6, s: 26 },
  { x: 93, y: 16, s: 18 },
  { x: 82, y: 11, s: 11 },
  { x: 5, y: 47, s: 10 },
  { x: 94, y: 52, s: 13 },
  { x: 7, y: 67, s: 10 },
  { x: 8, y: 86, s: 22 },
  { x: 91, y: 88, s: 30 },
  { x: 86, y: 70, s: 10 },
  { x: 15, y: 92, s: 11 },
  { x: 84, y: 93, s: 10 },
];

const dots = [
  { x: 19, y: 7 }, { x: 11, y: 22 }, { x: 84, y: 8 }, { x: 87, y: 20 },
  { x: 6, y: 31 }, { x: 93, y: 35 }, { x: 7, y: 41 }, { x: 94, y: 44 },
  { x: 6, y: 58 }, { x: 93, y: 61 }, { x: 12, y: 82 }, { x: 81, y: 89 },
  { x: 6, y: 93 }, { x: 92, y: 83 }, { x: 18, y: 96 }, { x: 91, y: 95 },
];

export function Sparkles() {
  return (
    <div className="rv-sparkles" aria-hidden>
      {stars.map((star, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="rv-star"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.s,
            animationDelay: `${(i * 0.73) % 4}s`,
          }}
        >
          <path d="M12 0C12.9 7.6 16.4 11.1 24 12C16.4 12.9 12.9 16.4 12 24C11.1 16.4 7.6 12.9 0 12C7.6 11.1 11.1 7.6 12 0Z" />
        </svg>
      ))}
      {dots.map((dot, i) => (
        <i key={i} className="rv-dot" style={{ left: `${dot.x}%`, top: `${dot.y}%` }} />
      ))}
    </div>
  );
}

type Props = {
  /** Version resserrée pour le pop-up. */
  compact?: boolean;
  /** Titre en h1 sur la page dédiée, en h2 dans le pop-up. */
  as?: "h1" | "h2";
  titleId?: string;
  /** Boutons affichés sous le toast (pop-up). */
  children?: ReactNode;
};

export default function ReveillonMenu({ compact = false, as: Title = "h2", titleId, children }: Props) {
  return (
    <div className={`rv-menu ${compact ? "rv-menu--compact" : ""}`}>
      <header className="rv-head">
      <span className="rv-kicker">{reveillon.kicker}</span>
      <p className="rv-occasion">
        <span>{reveillon.occasion}</span>
      </p>
      <Title className="rv-title" id={titleId}>
        {reveillon.title}
      </Title>
      <p className="rv-details">
        {reveillon.details.map((detail, i) => (
          <Fragment key={detail}>
            {i > 0 && <i aria-hidden> · </i>}
            <span>{detail}</span>
          </Fragment>
        ))}
      </p>
      </header>

      <ol className="rv-courses">
        {reveillon.courses.map((course) => (
          <li key={course.label}>
            <span className="rv-course-label">{course.label}</span>
            <p className="rv-course-dish">{course.dish}</p>
          </li>
        ))}
      </ol>

      <footer className="rv-foot">
        <p className="rv-toast">{reveillon.toast}</p>
        {children}
      </footer>
    </div>
  );
}
