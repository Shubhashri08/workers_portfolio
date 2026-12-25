import { useEffect, useState, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { playHorn } from "./horn";
import water from "./assets/sea.webp";
import boat from "./assets/pip.webp";

const lines = [
  "Mine now!",
  "Oh, you again.",
  "I’m fishing!",
  "Fine. One more.",
];
export default function Harbour() {
  const still = useReducedMotion();
  const [message, say] = useState("Psst, tap me!");
  const count = useRef(0),
    timeout = useRef(),
    audio = useRef(),
    nextHonk = useRef(0),
    scene = useRef();
  const dx = useMotionValue(0),
    dy = useMotionValue(0);
  const x = useSpring(dx, { stiffness: 90, damping: 18 }),
    y = useSpring(dy, { stiffness: 90, damping: 18 });
  const [sleep, setSleep] = useState(false);
  useEffect(() => {
    let idle;
    function wake() {
      setSleep(false);
      clearTimeout(idle);
      idle = setTimeout(() => setSleep(true), 24000);
    }
    function follow(e) {
      if (still || e.pointerType === "touch") return;
      const box = scene.current.getBoundingClientRect();
      if (box.bottom < 0) return;
      dx.set((e.clientX / window.innerWidth - 0.5) * 14);
      dy.set((e.clientY / window.innerHeight - 0.5) * 8);
      wake();
    }
    wake();
    try {
      if (localStorage.getItem("pip-visited")) reactTo("Back already?");
      localStorage.setItem("pip-visited", "yes");
    } catch {}
    window.addEventListener("pointermove", follow);
    window.addEventListener("pointerdown", wake);
    return () => {
      clearTimeout(idle);
      clearTimeout(timeout.current);
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("pointerdown", wake);
      audio.current?.close();
    };
  }, [still]);
  function reactTo(line) {
    setSleep(false);
    clearTimeout(timeout.current);
    say(line);
    timeout.current = setTimeout(() => say("Psst, tap me!"), 2600);
  }
  function honk() {
    reactTo("Beep beep!");
    if (!window.AudioContext) return;
    const ctx = (audio.current ??= new AudioContext());
    if (ctx.currentTime < (nextHonk.current || 0)) return;
    nextHonk.current = ctx.currentTime + 0.46;
    playHorn(ctx);
  }
  const stolen = message === lines[0];
  return (
    <div className="scene" ref={scene}>
      <motion.div className="landscape" style={{ x, y }}>
        <img
          className="sea"
          src={water}
          alt="Mumbai’s paper waterfront with the Gateway of India and Sea Link"
        />
        <div className="clouds" />
        <div className="waves" />
        <a className="post" href="#contact" aria-label="Visit the postbox" />
        <span className="road" />
        <button className="taxi" aria-label="Honk the taxi" onClick={honk} />
      </motion.div>
      <div className="route">
        <motion.button
          className={
            "pip " + (stolen ? "stolen " : "") + (sleep ? "asleep" : "")
          }
          aria-label="Play with Pip the kingfisher"
          onClick={() => reactTo(lines[count.current++ % lines.length])}
          whileTap={{ scale: 0.94 }}
          whileHover={{ scale: 1.045 }}
        >
          <span className="rock">
            <img src={boat} alt="" />
            <motion.i
              className="pupil"
              style={{ x: still ? 0 : x, y: still ? 0 : y }}
            />
            <span className="caption" aria-live="polite">
              {sleep ? "Zzz…" : message}
            </span>
            <svg viewBox="0 0 60 68" aria-hidden="true">
              <path
                d="M4 4L55 34L34 37L48 57L36 64L23 42L9 58Z"
                fill="white"
                stroke="#17282a"
                strokeWidth="5"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </motion.button>
      </div>
    </div>
  );
}
