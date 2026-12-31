import { useState } from "react";
import { Link, Route, Switch, useLocation } from "wouter";
import { Home, BookOpen, Layers, PencilLine, Timer } from "lucide-react";
import { startLogin } from "./auth";
import { lessons, words, exercises, test, type Question } from "./data";

const nav = [
  ["/", "Akèy", Home], ["/leson", "Leson", BookOpen], ["/vokabile", "Vokabilè", Layers],
  ["/egzesis", "Egzèsis", PencilLine], ["/tes", "Tès", Timer],
] as const;

function Quiz({ title, items, graded }: { title: string; items: Question[]; graded?: boolean }) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  if (i === items.length)
    return (
      <section className="card mint">
        <h1>{graded ? `Nòt ou: ${score}/${items.length}` : "Bon travay!"}</h1>
        <button onClick={() => { setI(0); setScore(0); }}>Rekòmanse</button>
      </section>
    );
  const item = items[i];
  return (
    <section>
      <h1>{title}</h1>
      <p>Kesyon {i + 1} sou {items.length}</p>
      <div className="card">
        <h2>{item.q}</h2>
        {item.options.map((o, n) => (
          <button key={o} disabled={pick !== null}
            className={"option" + (pick !== null && n === item.answer ? " good" : pick === n ? " bad" : "")}
            onClick={() => { setPick(n); if (n === item.answer) setScore(score + 1); }}>{o}</button>
        ))}
        {pick !== null && (
          <>
            <p role="status">{pick === item.answer ? "Ou jwenn li!" : `Ou prèske la. Repons lan se “${item.options[item.answer]}”.`}</p>
            <button className="cta" onClick={() => { setI(i + 1); setPick(null); }}>Kontinye</button>
          </>
        )}
      </div>
    </section>
  );
}

const Dashboard = () => (
  <>
    <header className="hero">
      <h1>Yon ti pa chak jou, se sa k ap fè w pale angle.</h1>
      <Link href="/leson" className="button cta">Kontinye aprann</Link>
    </header>
    <p>Done sa yo se yon demonstrasyon. Pwogrè w poko sove.</p>
    <div className="grid">
      <div className="card mint"><h2>Nivo 1</h2><progress value={40} max={100} /><p>40% fini</p></div>
      <div className="card yellow"><h2>3 jou youn dèyè lòt</h2><p className="dots">● ● ●</p></div>
      <div className="card lav"><h2>Pwochen etap</h2><p>{lessons[1].title}</p></div>
    </div>
  </>
);

const Lessons = () => (
  <section>
    <h1>Leson kout</h1>
    {lessons.map((l) => (
      <details key={l.title} className="card">
        <summary>{l.title} (nivo {l.level})</summary>
        <p>{l.text}</p><p lang="en"><b>{l.example}</b></p>
      </details>
    ))}
  </section>
);

const Vocabulary = () => (
  <section>
    <h1>Vokabilè</h1>
    <div className="grid">
      {words.map((w) => (
        <article key={w.en} className="card lav">
          <h2 lang="en">{w.en}</h2><p>{w.ht}</p><p lang="en">{w.ex}</p>
          <button disabled>Tande (byento)</button>
        </article>
      ))}
    </div>
  </section>
);

export default function App() {
  const [path] = useLocation();
  return (
    <div className="shell">
      <nav>
        <strong className="logo"><span>A</span> Anglè</strong>
        {nav.map(([href, label, Icon]) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : undefined}><Icon size={20} />{label}</Link>
        ))}
        <button className="login" onClick={startLogin}>Konekte</button>
      </nav>
      <main>
        <Switch>
          <Route path="/" component={Dashboard} />
          <Route path="/leson" component={Lessons} />
          <Route path="/vokabile" component={Vocabulary} />
          <Route path="/egzesis"><Quiz key="e" title="Egzèsis" items={exercises} /></Route>
          <Route path="/tes"><Quiz key="t" title="Tès rapid" items={test} graded /></Route>
          <Route><h1>Paj sa a pa egziste.</h1><Link href="/">Tounen nan akèy</Link></Route>
        </Switch>
        <footer className="contact">
          <h2>Kontakte nou</h2>
          <p><a href="tel:+50935836661">+509 3583 6661</a></p>
          <p><a href="tel:+50938616116">+509 3861 6116</a></p>
          <address>Fleurenceau, Saint-Marc, Ayiti</address>
        </footer>
      </main>
    </div>
  );
}
