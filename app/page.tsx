const contactHref =
  "mailto:wilberamos@proton.me?subject=FlowSprint%20project%20brief";

const packages = [
  {
    eyebrow: "Launch page sprint",
    price: "$349",
    timing: "72-hour delivery",
    description:
      "A sharp one-page website that explains the offer, builds trust, and gives visitors one obvious next step.",
    features: [
      "Positioning and page structure",
      "Responsive implementation",
      "Technical SEO essentials",
      "Contact flow and deployment",
      "One focused revision",
    ],
  },
  {
    eyebrow: "Automation sprint",
    price: "$499",
    timing: "5-day delivery",
    description:
      "One repetitive business process turned into a reliable workflow with clear inputs, outputs, and failure handling.",
    features: [
      "One production workflow",
      "Up to three integrations",
      "Webhooks and API connections",
      "Logging and failure paths",
      "Handoff notes and one revision",
    ],
  },
];

const process = [
  {
    number: "01",
    title: "Send the bottleneck",
    text: "Share the page, process, or manual task that is slowing revenue down.",
  },
  {
    number: "02",
    title: "Approve a fixed scope",
    text: "You receive a short deliverable list, one price, and one delivery date.",
  },
  {
    number: "03",
    title: "Review the working result",
    text: "The first version arrives ready to test, followed by one focused revision.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header shell">
        <a className="brand" href="#top" aria-label="FlowSprint home">
          <span className="brand-mark" aria-hidden="true">
            F/
          </span>
          FlowSprint
        </a>
        <nav aria-label="Primary navigation">
          <a href="#offers">Offers</a>
          <a href="#process">Process</a>
          <a className="nav-cta" href={contactHref}>
            Send a brief
          </a>
        </nav>
      </header>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="kicker">Web + automation delivery sprints</p>
          <h1>
            Ship one <em>revenue-moving</em> system this week.
          </h1>
          <p className="hero-lede">
            Fixed-scope websites and automations for founders who need a working
            result, not another open-ended project.
          </p>
          <div className="hero-actions">
            <a className="button primary" href={contactHref}>
              Start with a brief <span aria-hidden="true">↗</span>
            </a>
            <a className="button secondary" href="#offers">
              See fixed prices
            </a>
          </div>
          <ul className="trust-row" aria-label="Service guarantees">
            <li>Clear scope</li>
            <li>One owner</li>
            <li>Working handoff</li>
          </ul>
        </div>

        <div className="system-card" aria-label="Example delivery workflow">
          <div className="system-topline">
            <span>SPRINT / LIVE</span>
            <span className="status-dot">ON TRACK</span>
          </div>
          <div className="system-title">
            <span className="system-icon" aria-hidden="true">
              ↯
            </span>
            <div>
              <small>Current objective</small>
              <strong>Launch a better conversion path</strong>
            </div>
          </div>
          <div className="workflow" aria-hidden="true">
            <div className="node node-input">
              <span>INPUT</span>
              <strong>Lead arrives</strong>
            </div>
            <div className="connector" />
            <div className="node node-action">
              <span>ACTION</span>
              <strong>Qualify + route</strong>
            </div>
            <div className="connector" />
            <div className="node node-output">
              <span>OUTPUT</span>
              <strong>Follow-up sent</strong>
            </div>
          </div>
          <div className="system-footer">
            <span>Brief</span>
            <b>→</b>
            <span>Build</span>
            <b>→</b>
            <span>Review</span>
            <b>→</b>
            <span>Ship</span>
          </div>
        </div>
      </section>

      <section className="signal-strip" aria-label="Service principles">
        <div className="shell signal-grid">
          <p>
            <strong>SMALL SCOPE</strong>
            Less coordination. Faster proof.
          </p>
          <p>
            <strong>VISIBLE PROGRESS</strong>
            One objective and one finish line.
          </p>
          <p>
            <strong>USEFUL HANDOFF</strong>
            Own the result when the sprint ends.
          </p>
        </div>
      </section>

      <section className="offers shell section" id="offers">
        <div className="section-heading">
          <p className="kicker">Two ways to move now</p>
          <h2>Pick the bottleneck. Fix it.</h2>
          <p>
            Each sprint is priced once, scoped before work begins, and designed
            to produce something you can use immediately.
          </p>
        </div>
        <div className="pricing-grid">
          {packages.map((item, index) => (
            <article className={index === 1 ? "price-card featured" : "price-card"} key={item.eyebrow}>
              <div className="price-card-head">
                <p>{item.eyebrow}</p>
                {index === 1 && <span>OPERATIONS</span>}
              </div>
              <div className="price-line">
                <strong>{item.price}</strong>
                <small>one-time</small>
              </div>
              <p className="timing">{item.timing}</p>
              <p className="description">{item.description}</p>
              <ul>
                {item.features.map((feature) => (
                  <li key={feature}>
                    <span aria-hidden="true">✓</span> {feature}
                  </li>
                ))}
              </ul>
              <a className="card-link" href={contactHref}>
                Request this sprint <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="process-wrap" id="process">
        <div className="process shell section">
          <div className="section-heading compact">
            <p className="kicker">No ceremony</p>
            <h2>From bottleneck to shipped.</h2>
          </div>
          <div className="process-grid">
            {process.map((step) => (
              <article key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta shell section">
        <p className="kicker">A useful first message is enough</p>
        <h2>What should be working by next week?</h2>
        <p>
          Send the current situation, desired outcome, and any deadline. You will
          get a direct answer on fit, scope, price, and timing.
        </p>
        <a className="button primary large" href={contactHref}>
          Email the brief <span aria-hidden="true">↗</span>
        </a>
        <small>No subscription. No sales call required.</small>
      </section>

      <footer className="shell">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">F/</span>
          FlowSprint
        </a>
        <p>Fixed-scope delivery for focused teams.</p>
        <a href="mailto:wilberamos@proton.me">wilberamos@proton.me</a>
      </footer>
    </main>
  );
}
