import { useState } from "react";
import { motion } from "framer-motion";
import { profile } from "./content";

const trips = [
  { id: "F01", time: "09:10", to: "Mandwa", delay: 2 },
  { id: "F02", time: "09:30", to: "Elephanta", delay: 3 },
  { id: "F03", time: "10:15", to: "Mandwa", delay: 16 },
  { id: "F04", time: "10:40", to: "Elephanta", delay: 1 },
];

function Delays() {
  const [limit, setLimit] = useState(10);
  const flagged = trips.filter((t) => t.delay > limit);
  return (
    <>
      <label htmlFor="limit">
        Flag delays over <b>{limit} min</b>
      </label>
      <div className="delay-bars" aria-hidden="true">
        {trips.map((t) => (
          <span key={t.id} className={t.delay > limit ? "flagged" : ""}>
            {t.delay}m<div style={{ height: t.delay * 2 + 3 }} />
            {t.id}
          </span>
        ))}
      </div>
      <input
        id="limit"
        type="range"
        min="0"
        max="18"
        value={limit}
        onChange={(e) => setLimit(Number(e.target.value))}
      />
      <output htmlFor="limit">
        {flagged.length
          ? "Flagged · " + flagged.map((t) => t.id).join(" · ")
          : "No delays above this limit"}
      </output>
    </>
  );
}

function Lookup() {
  const [id, setId] = useState(trips[0].id);
  const [result, show] = useState(null);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        show(trips.find((t) => t.id === id));
      }}
    >
      <label htmlFor="trip">Look up a departure</label>
      <div className="request">
        <code>GET /trips/</code>
        <select
          id="trip"
          value={id}
          onChange={(e) => {
            setId(e.target.value);
            show(null);
          }}
        >
          {trips.map((t) => (
            <option key={t.id}>{t.id}</option>
          ))}
          <option>F99</option>
        </select>
        <button>Send →</button>
      </div>
      <output>
        {result === null
          ? "Try F99 to see how a missing trip is handled."
          : result
          ? "200 OK · " + result.to + " at " + result.time
          : "404 · No sailing found for " + id}
      </output>
    </form>
  );
}

function Ticket() {
  const [theme, setTheme] = useState("Lagoon");
  const trip = trips[0];
  return (
    <>
      <div className={"boarding " + theme}>
        <small>
          {trip.id} · {trip.time}
        </small>
        <strong>Gateway → {trip.to}</strong>
      </div>
      <div className="paints" role="group" aria-label="Ticket palette">
        {["Lagoon", "Sunset", "Ink"].map((t) => (
          <button
            key={t}
            className={t}
            aria-pressed={theme === t}
            onClick={() => setTheme(t)}
          >
            {t}
          </button>
        ))}
      </div>
    </>
  );
}

function Sailings() {
  const [port, setPort] = useState("All");
  const rows = trips.filter((t) => port === "All" || t.to === port);
  return (
    <>
      <label>
        Destination{" "}
        <select value={port} onChange={(e) => setPort(e.target.value)}>
          {["All", ...new Set(trips.map((t) => t.to))].map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </label>
      <ul className="sailings">
        {rows.map((t) => (
          <li key={t.id}>
            <code>{t.id}</code>
            <span>{t.to}</span>
            {t.time}
          </li>
        ))}
      </ul>
      <output>
        {rows.length} of {trips.length} sailings
      </output>
    </>
  );
}

function Agents() {
  const [port, setPort] = useState("Mandwa");
  const [step, advance] = useState(0);
  const matches = trips.filter((t) => t.to === port && t.time < "10:00");
  const trip = matches[0];
  const messages = [
    "Select a destination to start.",
    "Intake agent · " + port + ", before 10:00",
    "Search agent · " +
      matches.length +
      " match out of " +
      trips.length +
      " sailings",
    "Reply agent · Take " + trip.id + " to " + port + " at " + trip.time + ".",
  ];
  return (
    <>
      <label>
        Destination{" "}
        <select
          value={port}
          onChange={(e) => {
            setPort(e.target.value);
            advance(0);
          }}
        >
          {[...new Set(trips.map((t) => t.to))].map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </label>
      <output>{messages[step]}</output>
      <button onClick={() => advance((step + 1) % messages.length)}>
        {["Start →", "Find trips →", "Get reply →", "Reset ↺"][step]}
      </button>
    </>
  );
}

function Recovery() {
  const [step, advance] = useState(0);
  const stages = [
    ["Offline", "Health check failed · 503", "Restart container"],
    ["Starting", "Container restarted · awaiting check", "Check service"],
    ["Online", "200 OK · " + trips.length + " sailings loaded", "Reset ↺"],
  ];
  const [status, message, action] = stages[step];
  return (
    <>
      <strong className={"service stage-" + step}>{status}</strong>
      <output>{message}</output>
      <button onClick={() => advance((step + 1) % stages.length)}>
        {action}
      </button>
    </>
  );
}

const demos = {
  agents: Agents,
  recovery: Recovery,
  delays: Delays,
  lookup: Lookup,
  ticket: Ticket,
  sailings: Sailings,
};

export default function Skills() {
  const [stop, select] = useState(0);
  const { name, tools, description, demo, groups } = profile.skills[stop];
  const Demo = demos[demo];
  return (
    <section id="skills">
      <h2>
        Skills <span>✳</span>
      </h2>
      <p>
        Pick a stop to explore my skills and try a task with a sample ferry
        timetable.
      </p>
      <div
        className="crossing"
        style={{ "--stops": profile.skills.length }}
        role="group"
        aria-label="Skill categories"
      >
        <motion.svg
          className="ferry"
          aria-hidden="true"
          viewBox="0 0 80 50"
          initial={false}
          animate={{ left: ((stop + 0.5) * 100) / profile.skills.length + "%" }}
          transition={{ type: "spring", stiffness: 95, damping: 16 }}
        >
          <path fill="#f7ac56" d="M9 28 46 4 71 28Z" />
          <path
            fill="#fff9eb"
            stroke="currentColor"
            strokeWidth="1.5"
            d="M9 28 46 4 40 32Z"
          />
          <path fill="#e85316" d="M1 20 40 32 79 20 60 45 22 45Z" />
          <path fill="#af380b" d="M40 32 79 20 60 45 23 45Z" />
        </motion.svg>
        {profile.skills.map(({ name, short }, i) => (
          <button
            key={name}
            aria-label={name}
            aria-pressed={stop === i}
            aria-controls="toolkit"
            onClick={() => select(i)}
          >
            <span>{name}</span>
            <span className="compact">{short}</span>
          </button>
        ))}
      </div>
      <div id="toolkit">
        <motion.div
          key={name}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div aria-live="polite">
            <small>
              Stop 0{stop + 1} · {name}
            </small>
            <h3>{tools}</h3>
            <p>{description}</p>
          </div>
          <div className="demo">
            <Demo />
          </div>
        </motion.div>
        <details key={demo} className="skill-list">
          <summary>More skills in {name}</summary>
          <dl>
            {Object.entries(groups).map(([label, items]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </section>
  );
}
