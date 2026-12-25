import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM, VirtualConsole } from "jsdom";
const page = readFileSync("PaperHarbour.html", "utf8");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
test("standalone bundles all assets", () => {
  assert(!page.includes("import.meta.url"));
  assert(!page.includes("./assets/"));
  assert.equal(
    new Set(page.match(/data:image\/webp;base64,[A-Za-z0-9+/=]+/g)).size,
    5
  );
});
for (const width of [390, 1440])
  test("React interactions in simulated DOM at " + width, async (t) => {
    const errors = [];
    const vc = new VirtualConsole();
    vc.on("jsdomError", (e) => errors.push(e.message.slice(0, 180)));
    const dom = new JSDOM(page, {
      url: "https://example.org",
      pretendToBeVisual: true,
      runScripts: "dangerously",
      virtualConsole: vc,
      beforeParse(w) {
        w.innerWidth = width;
        w.matchMedia = () => ({
          matches: width === 390,
          addListener() {},
          removeListener() {},
        });
        w.IntersectionObserver = class {
          observe() {}
          unobserve() {}
          disconnect() {}
        };
        w.HTMLDialogElement.prototype.showModal = function () {
          this.open = true;
        };
        w.HTMLDialogElement.prototype.close = function () {
          this.open = false;
          this.dispatchEvent(new w.Event("close"));
        };
      },
    });
    t.after(() => dom.window.close());
    const d = dom.window.document,
      $ = (s) => d.querySelector(s);
    const click = async (s) => {
      $(s).click();
      await wait(45);
    };
    await wait(180);
    assert.deepEqual(errors, []);
    assert.equal(d.querySelectorAll(".cards button").length, 4);
    for (const a of d.querySelectorAll('a[href^="#"]')) assert($(a.hash));
    await click(".pip");
    assert($(".stolen"));
    await click(".pip");
    assert(!$(".stolen"));
    await click(".taxi");
    assert.match($(".caption").textContent, /Beep/);
    assert(!$(".book"));
    assert($("#about img").src.startsWith("data:image/webp;base64,"));
    assert.equal($("#about h2").textContent, "A little about me");
    assert($(".crumb"));
    await click(".crumb");
    assert.match($(".crumb [role=status]").textContent, /coffee/);
    await click(".crumb");
    assert.equal($(".crumb").dataset.pose, "squish");
    await click(".crumb");
    assert.equal($(".crumb").dataset.pose, "wave");
    const pet = $(".crumb");
    pet.setPointerCapture = () => {};
    const pointer = (name, x, y) =>
      pet.dispatchEvent(
        new dom.window.MouseEvent(name, {
          bubbles: true,
          clientX: x,
          clientY: y,
        })
      );
    pointer("pointerdown", 100, 740);
    pointer("pointermove", 200, 440);
    assert.equal(pet.dataset.pose, "lift");
    pointer("pointerup", 200, 440);
    await wait(45);
    assert.match($(".crumb [role=status]").textContent, /Gravity/);
    $("footer").getBoundingClientRect = () => ({ top: 620, height: 148 });
    dom.window.dispatchEvent(new dom.window.Event("resize"));
    await wait(1000);
    assert.match(pet.style.transform, /564px/);
    const wave = $("footer .footer-wave");
    const center = parseFloat(pet.style.transform.split("(")[1]) + 28;
    for (const [fraction, level] of [
      [0.125, 520],
      [0.375, 552],
    ]) {
      wave.getBoundingClientRect = () => ({
        left: center - 400 * fraction,
        width: 400,
        top: 560,
        height: 60,
      });
      dom.window.dispatchEvent(new dom.window.Event("resize"));
      assert.equal(parseFloat(pet.style.transform.split(",")[1]), level);
    }
    await click(".crumb-toggle");
    assert(!$(".crumb"));
    await click(".crumb-toggle");
    assert($(".crumb"));
    await click("#roles summary");
    assert($("#roles details").open);
    await click(".cards button");
    assert.equal($("#heading").textContent, "NER Logistics");
    assert(
      $(
        '.resources a[href="https://silver-sniffle.shubhashri494.workers.dev/"]'
      )
    );
    await click("article button");
    assert.equal($("#heading").textContent, "JudicAI");
    assert($('.resources a[href="https://github.com/SujitSpark/JudicAi"]'));
    await click("article button");
    assert.equal($("#heading").textContent, "VIGRAH AI");
    assert($('.resources a[href="https://vigrah.shubhashri494.workers.dev/"]'));
    await click("article button");
    assert.equal($("#heading").textContent, "Docker Self-Healing");
    assert(
      $('.resources a[href="https://ieeexplore.ieee.org/document/11748774/"]')
    );
    assert(
      $('.resources a[href="https://github.com/shrutisubramanian/docker"]')
    );
    assert.match($(".credit").textContent, /IEEE/);
    await click("article button");
    assert.equal($("#heading").textContent, "NER Logistics");
    $("dialog").close();
    await wait(40);
    assert(!$("dialog"));
    const downloads = d.querySelectorAll("a[download]");
    assert.equal(downloads.length, 2);
    for (const link of downloads) {
      assert.equal(link.download, "Shubhashri_Sriram_Resume.pdf");
      assert(link.href.startsWith("data:application/pdf;base64,"));
      assert.deepEqual(
        Buffer.from(link.href.split(",")[1], "base64"),
        readFileSync("src/assets/" + link.download)
      );
    }
    assert.equal(d.querySelectorAll("#roles details").length, 2);
    assert(!$(".go"));
    const change = async (selector, value) => {
      const control = $(selector);
      const setter = Object.getOwnPropertyDescriptor(
        Object.getPrototypeOf(control),
        "value"
      ).set;
      setter.call(control, value);
      control.dispatchEvent(
        new dom.window.Event(control.tagName === "INPUT" ? "input" : "change", {
          bubbles: true,
        })
      );
      await wait(50);
    };
    const goTo = async (i) => {
      await click(".crossing button:nth-of-type(" + i + ")");
      assert.equal(
        $(".crossing button:nth-of-type(" + i + ")").getAttribute(
          "aria-pressed"
        ),
        "true"
      );
      assert(!$("#toolkit [aria-haspopup]"));
      assert(!$("dialog"));
    };
    assert.match($(".demo output").textContent, /F03/);
    await change("#limit", "18");
    assert.match($(".demo output").textContent, /No delays/);
    await change("#limit", "0");
    assert.match($(".demo output").textContent, /F01.*F02.*F03.*F04/);
    assert.match(
      $("#tagline").textContent,
      /AI Engineer exploring Generative AI, multi-agent systems, and intelligent applications\./
    );
    assert.equal($("#tagline strong").textContent, "AI Engineer");
    assert.equal(d.querySelectorAll("#about p").length, 3);
    assert.match($("#about").textContent, /one more feature won’t hurt/);
    assert.equal(d.querySelectorAll(".crossing button").length, 6);
    const groups = [
      "Grad-CAM",
      "semantic search",
      "Apache Kafka",
      "OSRM",
      "Google Cloud Platform",
      "Gradio",
    ];
    for (const [i, skill] of groups.entries()) {
      await goTo(i + 1);
      assert(!$(".skill-list").open);
      await click(".skill-list summary");
      assert($(".skill-list").open);
      assert($(".skill-list").textContent.includes(skill));
    }
    await goTo(2);
    await change(".demo select", "Elephanta");
    for (let i = 0; i < 3; i++) await click(".demo button");
    assert.match($(".demo output").textContent, /F02 to Elephanta at 09:30/);
    await goTo(5);
    await click(".demo button");
    await click(".demo button");
    assert.match($(".demo output").textContent, /200 OK/);
    await goTo(3);
    await click(".request button");
    assert.match($(".demo output").textContent, /200 OK.*Mandwa/);
    await change("#trip", "F99");
    await click(".request button");
    assert.match($(".demo output").textContent, /404/);
    await goTo(6);
    await click(".paints .Sunset");
    assert($(".boarding.Sunset"));
    await goTo(4);
    await change(".demo select", "Elephanta");
    assert.equal(d.querySelectorAll(".sailings li").length, 2);
    assert(!$(".sailings").textContent.includes("Mandwa"));
    await goTo(1);
    assert.equal($("#limit").value, "10");
    assert.equal($("footer > a").hash, "#top");
    assert.equal($("footer #contact h2").textContent, "Say hello.");
    assert.equal(d.querySelectorAll("footer #contact .links a").length, 3);
    assert.equal($("footer #contact .mail").hash, "#top");
    assert.equal(d.querySelectorAll("#contact").length, 1);
    assert.equal($("#contact a").href, "mailto:shubhashri494@gmail.com");
    assert.deepEqual(errors, []);
  });

test("taxi horn pairs two pitches for each blast and stops all oscillators", async () => {
  const { playHorn } = await import("../src/horn.js");
  const tones = [];
  const param = () => ({
    setValueAtTime(value) {
      this.initial = value;
    },
    linearRampToValueAtTime() {},
  });
  const node = () => ({ connect() {}, frequency: param(), gain: param() });
  playHorn({
    resume() {},
    currentTime: 0,
    createGain: node,
    createBiquadFilter: node,
    createOscillator() {
      const tone = {
        ...node(),
        start(t) {
          this.begin = t;
        },
        stop(t) {
          this.end = t;
        },
      };
      tones.push(tone);
      return tone;
    },
  });
  assert.deepEqual(
    tones.map((t) => t.begin),
    [0, 0, 0.18, 0.18]
  );
  assert.notEqual(tones[0].frequency.initial, tones[1].frequency.initial);
  assert(tones.every((t) => t.end > t.begin && t.end < 0.46));
  assert(tones[2].end - tones[2].begin > tones[0].end);
});
