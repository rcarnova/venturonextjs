/**
 * Icone di "Prima facciamo emergere. Poi diamo forma.": tratto nero e una sola
 * forma gialla, la parte che emerge. Decorative: il titolo accanto dice già tutto.
 */
const YELLOW = "#E6FF3D";

const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg
    viewBox="5 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-16 h-16 text-foreground"
    aria-hidden="true"
    focusable="false"
  >
    {children}
  </svg>
);

/** Un percorso a tappe, con l'arrivo in evidenza. */
export const PathIcon = () => (
  <Icon>
    <path d="M14 53h26a10 10 0 0 0 0-20H24a10 10 0 0 1 0-20h16" />
    <circle cx="10" cy="53" r="4" fill="#fff" />
    <circle cx="32" cy="33" r="4" fill="#fff" />
    <circle cx="49" cy="13" r="9" fill={YELLOW} />
  </Icon>
);

/** Due voci che si sovrappongono. */
export const VoicesIcon = () => (
  <Icon>
    <path d="M6 8h36v24H20l-8 8v-8H6z" />
    <path d="M24 24h34v24h-6v8l-8-8H24z" fill={YELLOW} />
    <path d="M32 33h18M32 40h11" />
  </Icon>
);

/** Il cartellino di chi lavora in azienda. */
export const BadgeIcon = () => (
  <Icon>
    <path d="M10 2l13 21L36 2" />
    <rect x="6" y="18" width="34" height="44" rx="4" fill="#fff" />
    <path d="M18 25h10" />
    <circle cx="23" cy="39" r="6" fill={YELLOW} />
    <path d="M13 55a10 7 0 0 1 20 0" />
  </Icon>
);

/** Un libro aperto, da tenere in mano. */
export const BookIcon = () => (
  <Icon>
    <path d="M32 18v36c-6-5-15-6-26-6V11c11 0 20 2 26 7z" />
    <path d="M32 18v36c6-5 15-6 26-6V11c-11 0-20 2-26 7z" fill={YELLOW} />
    <path d="M13 21c5 .3 9 1.2 12 2.5M13 30c5 .3 9 1.2 12 2.5" />
  </Icon>
);
