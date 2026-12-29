import { Icon } from "./icon";

// The one button of the site: get the app, with the Apple logo so it is clear it is for a Mac
export const Get = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a className="get" href={href} download><Icon id="i-apple" className="apple" />{children}</a>
);
