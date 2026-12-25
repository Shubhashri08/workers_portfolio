import { waveHeight } from "./FooterWave";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import "./crumb.css";

const remarks = [
  ["sip", "I’m Crumb. She codes. I handle coffee."],
  ["squish", "That was my last good corner."],
  ["wave", "Ooh, a cursor. Is it house-trained?"],
  ["sip", "Decaf? In this economy?"],
  ["wave", "I found a bug. We’re friends now."],
  ["squish", "Do I look like a button? …Fair."],
];

function Biscuit() {
  return (
    <svg
      viewBox="0 0 76 76"
      aria-hidden="true"
      stroke="#113938"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g fill="#ff7437">
        <g className="foot">
          <path d="M31 49l-3 17" />
          <path d="M31 73H13Q9 63 24 62Q33 61 31 73Z" />
        </g>
        <g className="foot other">
          <path d="M45 49l3 17" />
          <path d="M45 73H63Q67 63 52 62Q43 61 45 73Z" />
        </g>
      </g>
      <g className="biscuit">
        <path
          fill="#ffdfaa"
          d="M29 9Q38 -1 47 9Q60 6 61 19Q73 26 65 37Q68 49 55 51Q49 63 38 56Q26 63 20 51Q7 49 11 37Q3 26 15 19Q16 6 29 9Z"
        />
        <path
          fill="#fff1ce"
          stroke="none"
          d="M29 11Q38 2 46 11Q57 9 59 20Q69 27 62 35Q62 45 52 46Q47 55 37 50Q28 55 23 47Q12 45 14 36Q6 27 17 20Q18 9 29 11Z"
        />
        <path stroke="#d79758" d="M22 19l1 1m26-5 1 1M26 46l1 1M38 11h1" />
        <g className="face">
          <path stroke="#ef966c" strokeWidth="3.5" d="M20 36h4m28 0h4" />
          <path className="eyes" strokeWidth="4.5" d="M30 25v6m16-6v6" />
          <path className="grin" fill="none" d="M34 37q5 5 10-2" />
        </g>
        <g className="arm">
          <path fill="none" d="M13 36Q3 40 6 51" />
          <circle cx="7" cy="52" r="4.6" fill="#fff6dc" />
        </g>
        <g className="coffee">
          <path d="M62 36q11 3 7 14" fill="none" />
          <path d="M65 43q11 0 4 7h-5" fill="#fff6dc" />
          <path d="M52 41h15l-2 12H54Z" fill="#419e93" />
          <ellipse
            cx="59.5"
            cy="41"
            rx="7.5"
            ry="2.1"
            fill="#60361d"
            stroke="#fff6dc"
            strokeWidth="1.3"
          />
          <path d="M54 46q-9-2-5 5l6 1Z" fill="#fff6dc" />
        </g>
      </g>
    </svg>
  );
}

const clamp = (v, max) => Math.max(0, Math.min(v, max));

export default function Crumb() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const [line, say] = useState("");
  const [hidden, hide] = useState(false);
  const play = useRef(() => {});
  const count = useRef(0);

  useEffect(() => {
    if (hidden) return;
    const pet = ref.current,
      footer = document.querySelector("footer");
    let size, width, floor, x, y, drag, frame, timer, idle;
    let speedY = 0,
      dir = 1,
      previous = performance.now(),
      lastScroll = scrollY;
    let sleeping = false,
      hover = false,
      busy = false,
      docked = false,
      visited = false;
    function pose(name) {
      pet.dataset.pose = name;
    }
    function react(name, text, duration = 2550) {
      clearTimeout(timer);
      sleeping = false;
      busy = true;
      pose(name);
      say(text);
      timer = setTimeout(() => {
        busy = false;
        pose("");
        say("");
      }, duration);
    }
    function wake() {
      if (sleeping) {
        sleeping = false;
        react("sip", "I was just resting my pixels.");
      }
      clearTimeout(idle);
      idle = setTimeout(() => {
        if (drag || busy) return;
        sleeping = true;
        pose("sleep");
        say("Zzz…");
      }, 32000);
    }
    const wave = footer.querySelector(".footer-wave");
    let waveBox, footerTop;
    function surface() {
      if (!waveBox?.width) return footerTop;
      const u = (x + size / 2 - waveBox.left) / waveBox.width;
      return Math.min(
        innerHeight,
        waveBox.top + waveBox.height * waveHeight(u)
      );
    }
    function measure() {
      size = pet.offsetWidth || 56;
      width = document.documentElement.clientWidth || innerWidth;
      const rect = footer.getBoundingClientRect();
      footerTop = rect.height ? Math.min(innerHeight, rect.top) : innerHeight;
      waveBox = wave.getBoundingClientRect();
      if (x == null) x = width * 0.15;
      paint();
      const edge = surface();
      if (
        !docked &&
        !visited &&
        edge < innerHeight - 12 &&
        !busy &&
        !drag &&
        !sleeping
      ) {
        visited = true;
        react("wave", "Finally. A floor with a colour.");
      }
      docked = edge < innerHeight - 12;
    }
    function paint() {
      x = clamp(x, width - size);
      const grounded = y == null || (!drag && y === floor && !speedY);
      floor = Math.max(0, surface() - size);
      y = grounded ? floor : clamp(y, floor);
      pet.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      const half = Math.min(width / 2, 118);
      pet.style.setProperty(
        "--shift",
        Math.min(width - half, Math.max(half, x + size / 2)) -
          x -
          size / 2 +
          "px"
      );
      pet.classList.toggle("low-bubble", y < 90);
    }
    function step(time) {
      const dt = Math.min(0.045, (time - previous) / 1000);
      previous = time;
      const walking =
        !drag &&
        !busy &&
        !sleeping &&
        !hover &&
        !pet.matches(":focus-visible") &&
        !document.hidden;
      if (!drag && (y < floor || speedY)) {
        speedY += 1900 * dt;
        y += speedY * dt;
        if (y >= floor) {
          y = floor;
          speedY = speedY > 210 ? -speedY * 0.29 : 0;
        }
      } else if (walking) {
        x += dir * Math.min(46, width * 0.069) * dt;
        if (x >= width - size || x <= 0) dir = x <= 0 ? 1 : -1;
      }
      pet.classList.toggle("walking", walking && y === floor);
      paint();
      frame = requestAnimationFrame(step);
    }
    function move(e) {
      wake();
      if (drag && e.pointerId === drag.id) {
        const dx = e.clientX - drag.startX,
          dy = e.clientY - drag.startY;
        if (!drag.moved && Math.hypot(dx, dy) > 5) {
          drag.moved = true;
          react("lift", "My coffee has no lid!", 60000);
        }
        if (drag.moved) {
          x = drag.x + dx;
          y = drag.y + dy;
          paint();
        }
      }
      pet.style.setProperty(
        "--look",
        Math.max(-3, Math.min(3, (e.clientX - x - size / 2) / 38)) + "px"
      );
    }
    function down(e) {
      if (drag || e.button !== 0) return;
      wake();
      pet.setPointerCapture(e.pointerId);
      drag = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        x,
        y,
        moved: false,
      };
      speedY = 0;
    }
    let skip = false;
    function end(e) {
      if (!drag || drag.id !== e.pointerId) return;
      skip = drag.moved;
      drag = null;
      if (skip) {
        if (still) {
          y = floor;
          paint();
        }
        react("squish", "Gravity. Still in production.");
      }
      if (e.pointerType !== "mouse") hover = false;
      wake();
    }
    play.current = (e) => {
      if (skip && e.detail) {
        skip = false;
        return;
      }
      wake();
      react(...remarks[count.current++ % remarks.length]);
    };
    function scroll() {
      wake();
      measure();
      if (!busy && !drag && !docked && Math.abs(scrollY - lastScroll) > 130)
        react("wave", "Wait. My legs are decorative.");
      lastScroll = scrollY;
    }
    const events = [
      [
        pet,
        "pointerdown",
        (e) => {
          skip = false;
          down(e);
        },
      ],
      [
        pet,
        "pointerenter",
        (e) => {
          hover = e.pointerType === "mouse";
        },
      ],
      [
        pet,
        "pointerleave",
        () => {
          hover = false;
        },
      ],
      [pet, "pointerup", end],
      [pet, "pointercancel", end],
      [pet, "lostpointercapture", end],
      [window, "pointermove", move],
      [window, "keydown", wake],
      [window, "scroll", scroll],
      [window, "resize", measure],
    ];
    for (const [target, name, fn] of events) target.addEventListener(name, fn);
    const observer = window.ResizeObserver && new ResizeObserver(measure);
    observer?.observe(document.body);
    observer?.observe(footer);
    measure();
    wake();
    if (!still) frame = requestAnimationFrame(step);
    return () => {
      for (const [target, name, fn] of events)
        target.removeEventListener(name, fn);
      observer?.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      clearTimeout(idle);
    };
  }, [still, hidden]);

  return (
    <>
      <button
        className="crumb-toggle"
        onClick={() => {
          say("");
          hide(!hidden);
        }}
      >
        {hidden ? "Show" : "Hide"} Crumb
      </button>
      {!hidden && (
        <button
          ref={ref}
          className="crumb"
          aria-label="Play with Crumb"
          title="Tap or drag Crumb"
          onClick={(e) => play.current(e)}
        >
          <Biscuit />
          <span role="status">{line}</span>
        </button>
      )}
    </>
  );
}
