import { useEffect, useRef, useState } from "react";

/*
 * EmailOctopus embedded form ("Basic" inline form in the CodeWRX EmailOctopus account).
 * It's loaded inside a same-origin iframe so its own stylesheet can't clash with the site,
 * then restyled to match. If the form ever needs replacing, change the ID below.
 */
const EMAILOCTOPUS_FORM_ID = "f805d6c4-f19a-11f1-9be0-116183753e71";
const CONTACT_EMAIL = "codewrxai@gmail.com";

const FORM_CSS = `
  html, body { margin: 0; padding: 0; background: transparent !important; color: #eef0ff; color-scheme: normal;
    font-family: Inter, system-ui, -apple-system, Segoe UI, sans-serif; }
  .inline-container, .form-container, .emailoctopus-form-wrapper { background: transparent !important; padding: 0 !important; margin: 0 !important; max-width: none !important; }
  .main-form { display: flex !important; gap: 10px; flex-wrap: wrap; align-items: stretch; }
  .main-form > div { flex: 1 1 260px; margin: 0 !important; }
  .emailoctopus-form-row { margin: 0 !important; }
  input[type=email], input[type=text]:not([tabindex="-1"]) {
    width: 100%; box-sizing: border-box; height: 56px !important; padding: 0 20px !important;
    border-radius: 999px !important; border: 1px solid rgba(255,255,255,.22) !important;
    background: rgba(255,255,255,.06) !important; color: #eef0ff !important; font-size: 16px !important;
    outline: none; box-shadow: none !important;
  }
  input[type=email]::placeholder { color: #8f94bd; }
  input[type=email]:focus { border-color: #6ff9ff !important; }
  input[type=submit] {
    flex: 0 0 auto; width: auto !important; height: 56px !important; padding: 0 30px !important; margin: 0 !important;
    border: 0 !important; border-radius: 999px !important; cursor: pointer; color: #fff !important;
    font: 600 17px Inter, system-ui, sans-serif !important;
    background: linear-gradient(100deg, #43aff3, #5d5ecf 55%, #c935f6) !important;
    box-shadow: 0 8px 30px rgba(93,94,207,.45) !important;
  }
  input[type=submit]:hover { filter: brightness(1.08); }
  .emailoctopus-success-message { color: #6ff9ff !important; font-size: 18px; font-weight: 600; text-align: center; margin: 8px 0 !important; }
  .emailoctopus-error-message { color: #ff6b8b !important; font-size: 15px; text-align: center; }
  .mastfoot, .mastfoot a, .mastfoot p { color: #6f749b !important; font-size: 12px !important; background: transparent !important; }
  label { color: #a3a8cc !important; }
  @media (max-width: 480px) { input[type=submit] { flex: 1 1 100%; } }
`;

const FORM_DOC = `<!doctype html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap" rel="stylesheet">
</head><body>
<script async src="https://eomail5.com/form/${EMAILOCTOPUS_FORM_ID}.js" data-form="${EMAILOCTOPUS_FORM_ID}"></script>
<style id="cdwrx-overrides">${FORM_CSS}</style>
<script>
  // keep our overrides last, and give the button the site's wording
  new MutationObserver(function () {
    var o = document.getElementById('cdwrx-overrides');
    if (o && o !== document.head.lastElementChild) document.head.appendChild(o);
    var b = document.querySelector('input[type=submit]');
    if (b && b.value !== 'Join the waitlist') b.value = 'Join the waitlist';
    var e = document.querySelector('input[type=email]');
    if (e && !e.placeholder) e.placeholder = 'you@example.com';
  }).observe(document.documentElement, { childList: true, subtree: true });
</script>
</body></html>`;

/* ---------- pieces ---------- */

function WaitlistForm() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(140);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    let ro: ResizeObserver | undefined;
    const hook = () => {
      const doc = el.contentDocument;
      if (!doc?.body) return;
      const fit = () => setHeight(Math.max(90, doc.documentElement.scrollHeight));
      ro?.disconnect();
      ro = new ResizeObserver(fit);
      ro.observe(doc.body);
      fit();
    };
    el.addEventListener("load", hook);
    hook();
    return () => {
      el.removeEventListener("load", hook);
      ro?.disconnect();
    };
  }, []);

  return (
    <div className="eo-host">
      <iframe
        ref={frame}
        title="Join the CodeWRX waitlist"
        srcDoc={FORM_DOC}
        style={{ height }}
        className="eo-frame"
      />
      <noscript>
        <a className="btn btn-primary btn-lg" href={`mailto:${CONTACT_EMAIL}?subject=CodeWRX%20waitlist`}>
          Join the waitlist
        </a>
      </noscript>
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    ["Games", "#games"],
    ["How it works", "#how"],
    ["Platform", "#platform"],
    ["Pricing", "#pricing"],
    ["Team", "#team"],
  ];
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="nav-brand" aria-label="CodeWRX home">
          <img src="/media/logo-wordmark.png" alt="CodeWRX" />
        </a>
        <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Main">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="btn btn-primary btn-sm" href="#waitlist" onClick={() => setOpen(false)}>
            Join the waitlist
          </a>
        </nav>
        <button
          className="nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <video
            className="spinner"
            src="/media/cdwrx-spinner.mp4"
            poster="/media/cdwrx-spinner-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
          <p className="eyebrow">Prompt-to-game</p>
          <h1>
            Describe your game.
            <br />
            <span className="grad">Play it in your browser.</span>
          </h1>
          <p className="lead">
            CodeWRX turns your ideas into real 3D, multiplayer games. AI agents do the technical work
            while you stay in control, and anyone can play with a link: no launcher, no download.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary btn-lg" href="#waitlist">
              Join the waitlist
            </a>
            <a className="btn btn-ghost btn-lg" href="#games">
              See what it makes
            </a>
          </div>
        </div>
        <div className="hero-shot">
          <img
            src="/media/ui-build.jpg"
            alt="The CodeWRX game builder: a chat with the AI on the left and the live racing game on the right"
          />
        </div>
      </div>
    </section>
  );
}

function Games() {
  const games = [
    {
      name: "Apex Sunday",
      tag: "Arcade time-trial racer",
      text: "A 1970s-poster-style racer with drifting, boost, lap timing, menus and a garage, all running live in the browser.",
      a: "/media/game-apex-title.jpg",
      b: "/media/game-apex-drive.jpg",
    },
    {
      name: "Vector Riot",
      tag: "Neon twin-stick shooter",
      text: "Ten waves of geometry in a sealed neon arena, with ship inertia, dash, shields and a full title screen.",
      a: "/media/game-vector-title.jpg",
      b: "/media/game-vector-play.jpg",
    },
  ];
  return (
    <section className="section" id="games">
      <div className="wrap">
        <p className="eyebrow">Made with CodeWRX</p>
        <h2>Real games, built by prompting</h2>
        <p className="section-lead">
          Not one-shot demos. Full games with menus, physics, HUDs and polish, made on the platform.
        </p>
        <div className="games">
          {games.map((g) => (
            <article className="game" key={g.name}>
              <div className="game-pair">
                <img src={g.a} alt={`${g.name} title screen`} loading="lazy" />
                <img src={g.b} alt={`${g.name} gameplay`} loading="lazy" />
              </div>
              <div className="game-text">
                <span className="tag">{g.tag}</span>
                <h3>{g.name}</h3>
                <p>{g.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function How() {
  const steps = [
    {
      n: "01",
      title: "Describe it",
      text: "Tell CodeWRX what you want: a drift racer, a neon arena shooter, a physics playground. Or start from a template.",
    },
    {
      n: "02",
      title: "Shape it together",
      text: "Agents build scenes, physics, levels, UI and effects while you watch the game run. Ask for changes in plain language.",
    },
    {
      n: "03",
      title: "Share a link",
      text: "Your game runs natively in the browser. Send a link and friends are playing together in seconds.",
    },
  ];
  return (
    <section className="section alt" id="how">
      <div className="wrap">
        <p className="eyebrow">How it works</p>
        <h2>From idea to playable in one conversation</h2>
        <div className="steps">
          {steps.map((s) => (
            <div className="step" key={s.n}>
              <span className="step-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Platform() {
  const features = [
    ["You stay in control", "Direct physics, levels, systems, animation, UI and particles. No black-box game you can't change."],
    ["Live preview", "Chat on one side, your game running on the other. See every change the moment it lands."],
    ["Real, editable code", "Clean TypeScript you can read, diff and edit, with Code, Diff and Preview views built in."],
    ["Starter templates", "Arcade racing, third-person adventure, first-person explorer, physics playground or a blank canvas."],
    ["Bring your work", "Import a chat, a folder or a Git repo and keep building where you left off."],
    ["Built for the web", "Babylon.js, Havok physics and WebGL2 / WebGPU: high-end 3D with no plug-ins."],
  ];
  return (
    <section className="section" id="platform">
      <div className="wrap">
        <p className="eyebrow">The platform</p>
        <h2>A real game studio, in a chat</h2>
        <div className="platform">
          <div className="platform-shots">
            <img src="/media/ui-home.jpg" alt="CodeWRX home screen: Build a 3D web game" loading="lazy" />
            <img src="/media/ui-code.jpg" alt="CodeWRX code view with generated TypeScript" loading="lazy" />
          </div>
          <div className="features">
            {features.map(([t, d]) => (
              <div className="feature" key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Audience() {
  const who = [
    ["Creators & hobbyists", "Anyone who has dreamt of making a game. No engine to learn first."],
    ["Students & educators", "Learn how games work by building one, and see the code behind every change."],
    ["Designers, developers & studios", "Prototype in hours, then keep the code. Power features for real production."],
  ];
  return (
    <section className="section alt">
      <div className="wrap">
        <p className="eyebrow">Who it's for</p>
        <h2>If you can describe it, you can build it</h2>
        <div className="who">
          {who.map(([t, d]) => (
            <div className="card" key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="section" id="pricing">
      <div className="wrap pricing">
        <div>
          <p className="eyebrow">Pricing</p>
          <h2>Start free. Pay only for what you build.</h2>
          <p className="section-lead">
            CodeWRX runs on AI credits, so you pay for the work the agents actually do, with no
            subscription required to get started. Publishing and hosting plans are coming for
            creators who want to share their games with the world.
          </p>
        </div>
        <ul className="ticks">
          <li>Free trial to build your first game</li>
          <li>Top-tier AI models from day one, so your first game is a great one</li>
          <li>Credits priced transparently from real usage</li>
          <li>Publishing and hosting for your games: coming soon</li>
        </ul>
      </div>
    </section>
  );
}

function Team() {
  const people = [
    ["Ziad Seirafi", "Founder & CEO", "Founded Cosmic Forces in 2015, shipping Goosebumps games with Sony on every major platform. VFX on Oscar-nominated and winning teams. Founder of Game Gauntlet."],
    ["Mackey Kinard", "Co-founder & Lead Engineer", "Author of the Babylon Toolkit extension for Babylon.js, the engine technology behind CodeWRX."],
    ["Habib Abi-Rached", "Co-founder & CTO", "Ph.D. in computer engineering. Machine learning, computer vision and 3D graphics at GE Research, NASA and Ford."],
  ];
  return (
    <section className="section alt" id="team">
      <div className="wrap">
        <p className="eyebrow">Team</p>
        <h2>Built by game makers and engine builders</h2>
        <div className="who">
          {people.map(([n, r, d]) => (
            <div className="card person" key={n}>
              <div className="avatar">
                {n
                  .split(" ")
                  .map((s) => s[0])
                  .join("")}
              </div>
              <h3>{n}</h3>
              <p className="role">{r}</p>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Waitlist() {
  return (
    <section className="section waitlist" id="waitlist">
      <div className="waitlist-bg" aria-hidden="true">
        <img src="/media/game-apex-drive.jpg" alt="" loading="lazy" />
      </div>
      <div className="wrap waitlist-inner">
        <p className="eyebrow">Early access</p>
        <h2>Be first to build with CodeWRX</h2>
        <p className="section-lead">
          We're opening trials in waves. Join the waitlist and we'll email you when your spot is
          ready, plus the occasional update on new features and games.
        </p>
        <WaitlistForm />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <img src="/media/logo-wordmark.png" alt="CodeWRX" className="footer-logo" />
        <div className="footer-links">
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <a href="#waitlist">Join the waitlist</a>
        </div>
        <p className="footer-copy">© 2026 CodeWRX. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Games />
        <How />
        <Platform />
        <Audience />
        <Pricing />
        <Team />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
