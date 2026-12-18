/*
 * Menu unique du réveillon de la Saint-Sylvestre.
 * Pour une autre année : changer le texte ci-dessous, la date de fin
 * et remplacer public/menu-du-31-la-marine.pdf.
 */

export const reveillon = {
  kicker: "Restaurant La Marine",
  occasion: "Réveillon de la Saint-Sylvestre",
  title: "Menu du 31",
  details: ["Jeudi 31 décembre", "Dîner à 20h", "110 € par personne"],
  courses: [
    { label: "Pour commencer", dish: "Coupe de champagne & amuse-bouche" },
    { label: "Entrée 1", dish: "Cappuccino de châtaigne et foie gras, noisettes torréfiées" },
    {
      label: "Entrée 2",
      dish: "Tartare de bar et clémentine, mousse citron vert, vinaigrette exotique",
    },
    {
      label: "Plat",
      dish: "Noix de Saint-Jacques snackées, girolles aux herbes, bisque crémeuse de langoustine, écrasé de pommes de terre à l’huile de homard",
    },
    { label: "L’instant givré", dish: "Chouchen & sorbet pomme Granny Smith" },
    { label: "Fromages", dish: "Assortiment de fromages bretons" },
    {
      label: "Dessert",
      dish: "Coque chocolat, marmelade exotique, mousse passion & glace vanille Bourbon",
    },
  ],
  toast: "Trinquons ensemble à 2027 !",
  phone: "02 97 50 09 81",
  address: "20 quai de l’Océan · 56170 Quiberon",
  pdf: "/menu-du-31-la-marine.pdf",
};

/** Le bouton de la carte et le pop-up disparaissent d'eux-mêmes après le réveillon. */
const END = new Date("2027-01-01T03:00:00+01:00");

export function isReveillonActive(now = new Date()) {
  return now < END;
}

/** Mémorise que le visiteur a déjà vu le pop-up (une seule fois par appareil). */
export const POPUP_SEEN_KEY = "la-marine:reveillon-2026-vu";
