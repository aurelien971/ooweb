import { Rail } from "./rail";

// Something to read in short parts, with the same tabs down the left as the home page: blog posts and guides.
export type Part = { name: string; title: string; body: React.ReactNode }; // name: the few words in the tabs
const id = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function Article({ first = "Start", intro, parts }: { first?: string; intro?: React.ReactNode; parts: Part[] }) {
  return (
    <>
      <Rail reading stops={[["start", first], ...parts.map((p): [string, string] => [id(p.name), p.name])]} />
      <div className="article">
        {intro && <div className="intro">{intro}</div>}
        {parts.map((p) => <div key={p.name} id={id(p.name)} className="part"><h2>{p.title}</h2>{p.body}</div>)}
      </div>
    </>
  );
}
