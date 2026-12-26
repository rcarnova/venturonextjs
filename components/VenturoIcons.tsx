/**
 * Icone illustrative del sito: tratto nero e una sola forma gialla, la parte
 * che emerge. Una nuova icona segue la stessa regola: griglia 64, tratto 2,
 * disegno che parte da x=6, un solo giallo. Sotto i 40px non si leggono.
 * Decorative: il titolo accanto dice già tutto. Frecce, menu e pulsanti
 * restano di lucide-react.
 */
const YELLOW = "#E6FF3D";

type IconProps = { className?: string };
export type VenturoIcon = (p: IconProps) => JSX.Element;

const Icon = ({ className = "w-16 h-16 text-foreground", children }: IconProps & { children: React.ReactNode }) => (
  <svg
    viewBox="5 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    {children}
  </svg>
);

/** Un percorso a tappe, con l'arrivo in evidenza. */
export const PathIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M14 53h26a10 10 0 0 0 0-20H24a10 10 0 0 1 0-20h16" />
    <circle cx="10" cy="53" r="4" fill="#fff" />
    <circle cx="32" cy="33" r="4" fill="#fff" />
    <circle cx="49" cy="13" r="9" fill={YELLOW} />
  </Icon>
);

/** Due voci che si sovrappongono. */
export const VoicesIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M6 8h36v24H20l-8 8v-8H6z" />
    <path d="M24 24h34v24h-6v8l-8-8H24z" fill={YELLOW} />
    <path d="M32 33h18M32 40h11" />
  </Icon>
);

/** Il cartellino di chi lavora in azienda. */
export const BadgeIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M10 2l13 21L36 2" />
    <rect x="6" y="18" width="34" height="44" rx="4" fill="#fff" />
    <path d="M18 25h10" />
    <circle cx="23" cy="39" r="6" fill={YELLOW} />
    <path d="M13 55a10 7 0 0 1 20 0" />
  </Icon>
);

/** Un libro aperto, da tenere in mano. */
export const BookIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M32 18v36c-6-5-15-6-26-6V11c11 0 20 2 26 7z" />
    <path d="M32 18v36c6-5 15-6 26-6V11c-11 0-20 2-26 7z" fill={YELLOW} />
    <path d="M13 21c5 .3 9 1.2 12 2.5M13 30c5 .3 9 1.2 12 2.5" />
  </Icon>
);

/** Leggere tra le righe: l'analisi. */
export const LensIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="27" cy="27" r="20" />
    <circle cx="27" cy="27" r="9" fill={YELLOW} />
    <path d="M42 42l16 16" />
  </Icon>
);

/** Un gruppo. */
export const GroupIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="14" cy="24" r="6" />
    <circle cx="50" cy="24" r="6" />
    <path d="M6 50v-4a10 10 0 0 1 10-10M58 50v-4a10 10 0 0 0-10-10" />
    <circle cx="32" cy="17" r="8" fill={YELLOW} />
    <path d="M17 56v-6a15 15 0 0 1 30 0v6z" />
  </Icon>
);

/** Una persona. */
export const PersonIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="25" cy="18" r="10" fill={YELLOW} />
    <path d="M6 58v-6a19 17 0 0 1 38 0v6z" />
  </Icon>
);

/** Farsi riconoscere da chi sta sopra. */
export const StairsIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M6 58V46h16V34h16V22h18v36z" />
    <circle cx="47" cy="11" r="7" fill={YELLOW} />
  </Icon>
);

/** Le priorità su cui agire. */
export const TargetIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="32" cy="32" r="26" />
    <circle cx="32" cy="32" r="17" />
    <circle cx="32" cy="32" r="8" fill={YELLOW} />
  </Icon>
);

/** Un foglio scritto. */
export const SheetIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M6 6h28l12 12v40H6z" />
    <path d="M34 6v12h12" fill={YELLOW} />
    <path d="M15 28h22M15 37h22M15 46h13" />
  </Icon>
);

/** Ciò che orienta le decisioni. */
export const CompassIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="32" cy="32" r="26" />
    <path d="M43 21l-7 15-15 7 7-15z" fill={YELLOW} />
  </Icon>
);

/** Il futuro che si immagina. */
export const SunriseIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M16 44a16 16 0 0 1 32 0z" fill={YELLOW} />
    <path d="M6 44h52M16 54h32M32 10v8M10 22l6 5M54 22l-6 5" />
  </Icon>
);

/** Andare più a fondo. */
export const LayersIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M32 6l26 13-26 13L6 19z" fill={YELLOW} />
    <path d="M6 32l26 13 26-13M6 45l26 13 26-13" />
  </Icon>
);

/** I principi messi in pratica. */
export const CheckIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="32" cy="32" r="26" fill={YELLOW} />
    <path d="M20 33l9 9 16-19" />
  </Icon>
);

/** La voce raccolta nelle interviste. */
export const MicIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="17" y="5" width="18" height="32" rx="9" fill={YELLOW} />
    <path d="M7 28a19 19 0 0 0 38 0M26 47v12M16 59h20" />
  </Icon>
);

/** L'ascolto. */
export const EarIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M9 24a18 18 0 0 1 36 0c0 16-15 16-15 25a9 9 0 0 1-18 0" />
    <circle cx="27" cy="25" r="7" fill={YELLOW} />
    <path d="M51 12a24 24 0 0 1 0 24" />
  </Icon>
);

/** La mappa a tre colonne: ieri, oggi, domani. */
export const ColumnsIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M6 10h52v44H6z" />
    <path d="M41 10h17v44H41z" fill={YELLOW} />
    <path d="M24 10v44M11 20h8M11 28h8M29 20h7M46 20h7M46 28h7M46 36h7" />
  </Icon>
);

/** L'iniziativa che si accende. */
export const BoltIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M32 5L8 36h17l-5 23 25-32H28z" fill={YELLOW} />
  </Icon>
);

/** La palestra: allenarsi sul campo. */
export const DumbbellIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M22 32h20" />
    <rect x="12" y="16" width="10" height="32" fill={YELLOW} />
    <rect x="42" y="16" width="10" height="32" />
    <path d="M6 25v14M58 25v14M6 32h6M52 32h6" />
  </Icon>
);

/** Una pagina web. */
export const BrowserIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M6 10h52v44H6z" />
    <path d="M6 10h52v12H6z" fill={YELLOW} />
    <path d="M13 16h1M20 16h1M14 32h24M14 42h16" />
  </Icon>
);

/** Testo selezionato. */
export const SelectIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M6 22h36v18H6z" fill={YELLOW} />
    <path d="M6 12h46M12 31h24M6 52h30M50 24v28M45 20c3 0 5 1 5 4 0-3 2-4 5-4M45 56c3 0 5-1 5-4 0 3 2 4 5 4" />
  </Icon>
);

/** Testo incollato. */
export const PasteIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M18 11H6v47h42V11H36" />
    <rect x="18" y="5" width="18" height="12" fill={YELLOW} />
    <path d="M15 29h24M15 38h24M15 47h14" />
  </Icon>
);

/** Ciò che due persone condividono. */
export const OverlapIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="23" cy="32" r="17" />
    <circle cx="41" cy="32" r="17" />
    <path d="M32 17.6a17 17 0 0 1 0 28.8a17 17 0 0 1 0-28.8z" fill={YELLOW} />
  </Icon>
);

/** La casa, e il lavoro da lì. */
export const HouseIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M6 30L32 7l26 23M12 25v33h40V25" />
    <path d="M25 38h14v20H25z" fill={YELLOW} />
  </Icon>
);
