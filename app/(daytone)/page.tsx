import { Ask } from "@/components/daytone/ask";
import { Film } from "@/components/daytone/film";

// The whole site is this page: one thought a screen, in Aurelien's own voice. Every line has to be true for him.
export default function Home() {
  return (
    <main className="page">
      <section>
        <h1 className="logo">
          <picture>
            <source media="(prefers-color-scheme: dark)" srcSet="/daytone/wordmark-small-on-dark.svg" />
            <img src="/daytone/wordmark-small-on-light.svg" width="180" height="28" alt="Daytone" />
          </picture>
        </h1>
        <p>I made an app for my Mac.</p>
        <p>I show it a boring job once. Then it does that job for me, as many times as I like.</p>
      </section>

      <section>
        <p>It helped me apply for jobs.</p>
        <p>It sorted my entire inbox and told me which emails needed an answer.</p>
        <p>It does my weekly food shop.</p>
        <p>It turned my shoebox of receipts into one tidy list.</p>
        <p>It wrote to the owner of every flat I liked.</p>
        <p>It reads the news every morning and tells me the good bits.</p>
      </section>

      <section>
        <p>Watch how it worked for me.</p>
        <Film />
      </section>

      <section>
        <p>I get the answer any way I want it. I just ask.</p>
        <Ask />
      </section>

      <section>
        <p>It works on any website, and any app on my Mac.</p>
        <p>It will on yours too.</p>
      </section>

      <section>
        <p>It’s private. I won’t keep any of your stuff.</p>
        <p>If you don’t trust me, use your own API key. It’s also cheaper.</p>
      </section>

      <section className="last">
        <a className="get" href="/downloads/onlyonce.dmg" download>Try it on your Mac</a>
        <footer>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
        </footer>
      </section>
    </main>
  );
}
