import { Lights } from "./macbook";

// The Daytone app as it looks on a Mac, measured from the real one: its own Mac font, the sidebar on the left, one screen
// on the right. Everything the film shows happens in this one window. Phones keep the window and lose the sidebar.
const GLYPHS = {
  home: "M4 11.5 12 5l8 6.500M6 10v9h4v-5h4v5h4v-9",
  plus: "M12 5v14M5 12h14",
  x: "M6 6l12 12M18 6 6 18",
  clock: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.500H8.500",
  file: "M7 4h7l4 4v12H6V5a1 1 0 0 1 1-1zM14 4v4h4",
  calendar: "M5 5.500h14a1 1 0 0 1 1 1V18a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 18V6.500a1 1 0 0 1 1-1zM4 9.500h16M8 13h.01M12 13h.01M16 13h.01M8 16h.01M12 16h.01",
  gear: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 3.500v2.200M12 18.300v2.200M3.500 12h2.200M18.300 12h2.200M6 6l1.600 1.600M16.400 16.400 18 18M18 6l-1.600 1.600M7.600 16.400 6 18M12 5.700a6.300 6.300 0 1 0 0 12.600 6.300 6.300 0 0 0 0-12.600z",
  bell: "M6 16.500c1.300-1.500 1.500-3 1.500-6a4.500 4.500 0 0 1 9 0c0 3 .2 4.500 1.500 6zM10.200 19.300a2 2 0 0 0 3.600 0",
  mic: "M12 4a2.500 2.500 0 0 1 2.500 2.500v5a2.500 2.500 0 0 1-5 0v-5A2.500 2.500 0 0 1 12 4zM6.500 11.500a5.500 5.500 0 0 0 11 0M12 17v3M9.500 20h5",
  right: "m10 7 5 5-5 5",
  left: "m14 7-5 5 5 5",
  side: "M5 6h14v12H5zM9.500 6v12M6.800 9h1M6.800 11.500h1",
};
export const Glyph = ({ name }: { name: keyof typeof GLYPHS }) => <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={GLYPHS[name]} /></svg>;

const ROWS: [string, keyof typeof GLYPHS][] = [["Home", "home"], ["New task", "plus"], ["Schedule", "clock"], ["Files", "file"], ["Calendar", "calendar"]];

// The logo with a hand that goes round: slowly on New task, a lap at a time while it thinks
export const Watch = ({ fast }: { fast?: boolean }) => (
  <span className={fast ? "d-watch fast" : "d-watch"}><img src="/daytone/ring.svg" alt="" /><img src="/daytone/hand.svg" alt="" /></span>
);

export function AppWindow({ at, task, note, live, sub, children }: { at?: string; task?: string; note?: string; live?: boolean; sub?: { name: string; on?: boolean; live?: boolean }; children: React.ReactNode }) {
  return (
    <div className="d-app">
      <div className="d-side">
        <Lights />
        <Glyph name="side" />
        <img className="d-logo" src="/daytone/wordmark-small-on-light.svg" alt="" />
        {ROWS.map(([name, icon]) => <span key={name} className={name === (at ?? (task ? "" : "New task")) ? "d-row on" : "d-row"}><Glyph name={icon} />{name}</span>)}
        {task && (
          <>
            <span className="d-head">Recent tasks</span>
            <span className={at || sub?.on ? "d-row d-task" : "d-row d-task on"}><span>{task}{note && <small>{note}</small>}</span>{live && <i />}</span>
            {sub && <span className={sub.on ? "d-row d-task d-under on" : "d-row d-task d-under"}><b>↳</b><span>{sub.name}</span>{sub.live && <i />}</span>}
            <span className="d-row d-all">All tasks<Glyph name="right" /></span>
          </>
        )}
        <span className="d-row"><Glyph name="gear" />Settings</span>
      </div>
      <div className="d-main">{children}</div>
    </div>
  );
}
