// Questions folded into one line each, so all of them are seen at once. The answers are in the page either way, for
// search engines.
export type Asked = [question: string, answer: React.ReactNode];

export const Folds = ({ asked }: { asked: Asked[] }) => (
  <>
    {asked.map(([question, answer]) => (
      <details key={question}>
        <summary><h3>{question}</h3><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10" /><path className="up" d="M8 3v10" /></svg></summary>
        <p>{answer}</p>
      </details>
    ))}
  </>
);
