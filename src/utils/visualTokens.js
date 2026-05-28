export const ICON_TINTS = [
  'bg-teal-soft text-primary',
  'bg-blue-soft text-secondary',
  'bg-amber-soft text-warm',
  'bg-peach-soft text-[#D97B4A]',
];

export const TRUST_PILL_STYLES = [
  'bg-teal-soft text-primary border border-primary/10',
  'bg-blue-soft text-blue-dark border border-secondary/15',
  'bg-amber-soft text-graphite border border-warm/25',
  'bg-sky-soft text-secondary border border-secondary/15',
];

export function getIconTint(index) {
  return ICON_TINTS[index % ICON_TINTS.length];
}

export function getTrustPill(index) {
  return TRUST_PILL_STYLES[index % TRUST_PILL_STYLES.length];
}
