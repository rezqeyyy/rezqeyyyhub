'use client';
// A letter in four steps. Nothing is sent from here: the last step opens the visitor's own mail app.
import { useEffect, useRef, useState } from 'react';
import { site } from '../data/site';
import { css, Pic, Tile } from './ui';

const REASONS = ['An internship', 'A freelance project', 'Building something together', 'A question about a project', 'Something else'];
const STEPS = ['Reason', 'Message', 'You', 'Check'];
const POSES = [['about', 'Cartoon Asan framing you with his fingers'], ['code', 'Cartoon Asan typing on his laptop'], ['phone', 'Cartoon Asan pointing at his phone'], ['design', 'Cartoon Asan winking']];

export function Inquire() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState({ reason: '', text: '', name: '', mail: '' });
  const [err, setErr] = useState('');
  const [said, setSaid] = useState('Copy the text');
  const head = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  useEffect(() => { if (first.current) { first.current = false; return; } head.current?.focus({ preventScroll: true }); }, [step]);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setF({ ...f, [k]: e.target.value }); setErr(''); };
  const go = (n: number) => { setErr(''); setStep(n); };
  const next = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1 && f.text.trim().length < 10) return setErr('Write at least a short sentence, so I know what it is about.');
    if (step === 2 && !f.name.trim()) return setErr('What should I call you?');
    if (step === 2 && !/^\S+@\S+\.\S+$/.test(f.mail.trim())) return setErr('That address doesn’t look complete. I need it to write back.');
    go(step + 1);
  };
  const subject = `${f.reason || 'Hello'}, from ${f.name.trim() || 'your website'}`;
  const body = `Hi Asan,\n\n${f.text.trim()}\n\n${f.name.trim()}\n${f.mail.trim()}`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(`To: ${site.email}\nSubject: ${subject}\n\n${body}`); setSaid('Copied!'); } catch { setSaid('Select it above'); }
    setTimeout(() => setSaid('Copy the text'), 2200);
  };
  const TITLES = ['What brings you here?', 'Tell me a bit more', 'And who are you?', 'Looks good?'];
  return (
    <section className="ask frame" aria-label="Write to me">
      <form className="ask__form" onSubmit={next} noValidate>
        <div className="ask__steps"><p>Step {step + 1} of 4, {STEPS[step].toLowerCase()}</p><span style={css({ '--p': (step + 1) / 4 })} aria-hidden="true" /></div>
        <h1 ref={head} tabIndex={-1} key={step}>{TITLES[step]}</h1>
        {step === 0 && <div className="ask__list">{REASONS.map((r) => <button key={r} type="button" aria-pressed={f.reason === r} onClick={() => { setF({ ...f, reason: r }); go(1); }}>{r}</button>)}</div>}
        {step === 1 && <label><span>{f.reason === 'An internship' ? 'Which team, when does it start, and what would I do?' : 'What is it about?'}</span><textarea rows={6} value={f.text} onChange={set('text')} aria-invalid={!!err} aria-describedby="ask-err" /></label>}
        {step === 2 && <><label><span>Your name</span><input value={f.name} onChange={set('name')} autoComplete="name" aria-invalid={!!err && !f.name.trim()} aria-describedby="ask-err" /></label><label><span>Your email</span><input type="email" value={f.mail} onChange={set('mail')} autoComplete="email" aria-invalid={!!err && !!f.name.trim()} aria-describedby="ask-err" /></label></>}
        {step === 3 && <div className="ask__letter"><p><strong>{subject}</strong></p><p>{body}</p></div>}
        <p className="ask__err" id="ask-err" role="alert">{err}</p>
        <div className="row">
          {step > 0 && <Tile onClick={() => go(step - 1)}>Back</Tile>}
          {(step === 1 || step === 2) && <button className="btn btn--accent" type="submit">Next</button>}
          {step === 3 && <><Tile className="btn--accent" href={`mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}>Open in my mail app</Tile><Tile onClick={copy}>{said}</Tile></>}
        </div>
        <p className="ask__note">{step === 3 ? 'You press send yourself, in your own mail app. This site keeps nothing.' : <>Rather skip the steps? Write to <a className="link" href={`mailto:${site.email}`}>{site.email}</a></>}</p>
      </form>
      <div className="ask__fig" key={POSES[step][0]}><Pic name={`asan-${POSES[step][0]}`} alt={POSES[step][1]} sizes="(max-width: 767px) 60vw, 38vw" eager /></div>
    </section>
  );
}
