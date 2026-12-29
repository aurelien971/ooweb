import { ThinIcon, type Thin } from "./thin";

// Why pick it: four short reasons in a row, each under a thin icon. A task asks before it sends, orders or pays until its owner
// turns that off. "55" is explained in app/(daytone)/page.tsx.
const WHY: [icon: Thin, what: string][] = [
  ["down", "Up to 55× cheaper"], ["loop", "Unlimited tasks"], ["yes", "Asks before it sends"], ["lock", "Files stay on your Mac"],
];

export const Reasons = () => (
  <ul className="reasons">{WHY.map(([icon, what]) => <li key={icon}><ThinIcon name={icon} />{what}</li>)}</ul>
);
