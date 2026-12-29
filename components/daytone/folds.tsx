// Questions folded into one line each, so all of them are seen at once. The answers are in the page either way, for
// search engines. `first` leaves the first one open.
export type Asked = [question: string, answer: React.ReactNode];

export const Folds = ({ asked, first }: { asked: Asked[]; first?: boolean }) => (
  <>
    {asked.map(([question, answer], n) => (
      <details key={question} className="glass" open={first && n === 0}>
        <summary><h3>{question}</h3><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10" /><path className="up" d="M8 3v10" /></svg></summary>
        <p>{answer}</p>
      </details>
    ))}
  </>
);
