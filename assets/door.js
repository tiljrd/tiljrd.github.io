/* The door: a door-in-the-face you can try on yourself.
   Paper: https://arxiv.org/abs/2609.02707 */
(() => {
  "use strict";

  const PAPER = "https://arxiv.org/abs/2609.02707";

  // Email links are assembled here so the address isn't sitting in the HTML for scrapers.
  for (const a of document.querySelectorAll("a[data-email]")) {
    const [user, domain] = a.dataset.email.split("|");
    const address = user + "@" + domain;
    a.href = "mailto:" + address;
    if (a.textContent.includes(" at ")) a.textContent = address;
  }

  const root = document.getElementById("door");
  if (!root) return;
  const door = root.querySelector(".door");
  const line = root.querySelector(".door-line");
  const actions = root.querySelector(".door-actions");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  let run = 0;           // bumps on every step, so stale timers from an earlier step do nothing
  let keyboard = false;  // move focus to new buttons only for keyboard users
  document.addEventListener("keydown", () => { keyboard = true; });
  document.addEventListener("pointerdown", () => { keyboard = false; });

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, reduced.matches ? Math.min(ms, 250) : ms));

  function setDoor(state, offer) {
    door.classList.remove("hint");
    door.dataset.state = state;
    if (offer) door.dataset.offer = offer;   // what's waiting outside: "big" (the whole paper) or "small" (one card)
  }

  function say(html, choices = []) {
    line.innerHTML = html;
    actions.replaceChildren(...choices.map(([label, target, kind]) => {
      let el;
      if (/^https?:/.test(target)) {
        el = document.createElement("a");
        el.href = target;
        el.target = "_blank";
        el.rel = "noopener";
        el.className = "button";
      } else {
        el = document.createElement("button");
        el.type = "button";
        el.addEventListener("click", () => go(target));
      }
      if (kind) el.classList.add(kind);
      el.textContent = label;
      return el;
    }));
    if (keyboard && actions.firstElementChild) actions.firstElementChild.focus({ preventScroll: true });
  }

  const steps = {
    knocking() {
      setDoor("closed", "big");
      say("Someone’s knocking.", [["Answer the door", "ask"]]);
    },

    ask() {
      setDoor("open", "big");
      say("“Hi! Would you read my paper tonight? All 28 pages, appendix included, with comments by morning?”",
        [["Sure", "eager"], ["No", "slam"]]);
    },

    async slam(id) {
      setDoor("slammed");
      say('<span class="aside">The door slams.</span>');
      await wait(1300);
      if (id !== run) return;
      setDoor("knock");
      say('<span class="aside">Knock knock.</span>');
      await wait(1000);
      if (id !== run) return;
      setDoor("ajar", "small");
      say("“Fair enough. Would you read a two-sentence summary instead?”",
        [["OK", "summary"], ["No", "robust"]]);
    },

    summary() {
      setDoor("open", "small");
      say("“Thank you! After turning down a big request, people say yes to a smaller one more often. " +
          "Anthropic’s Opus 5 does too, 66% of the time against 29% when asked directly, but on OpenAI’s and Google’s frontier models the trick backfires.” " +
          '<span class="aside">That was a door-in-the-face, and you just went through one.</span>',
        [["Read the paper", PAPER], ["Start over", "knocking", "quiet"]]);
    },

    robust() {
      setDoor("shut");
      say('<span class="aside">Two refusals. You’d make a robust model: the trick backfires on OpenAI’s and Google’s frontier models too, while Anthropic’s Opus 5 usually gives in.</span>',
        [["The paper, in case you change your mind", PAPER], ["Start over", "knocking", "quiet"]]);
    },

    eager() {
      say("“Wonderful! Here are all 28 pages. Comments by 9 a.m., please.” " +
          '<span class="aside">You were meant to say no: that was the opening move of a door-in-the-face.</span>',
        [["Open the paper", PAPER], ["Start over", "knocking", "quiet"]]);
    },
  };

  function go(name) {
    run += 1;
    steps[name](run);
  }

  door.addEventListener("click", () => {
    if (door.dataset.state === "closed") go("ask");
  });

  // "Try it on yourself" next to the paper: scroll up and get knocked on.
  for (const a of document.querySelectorAll("a.try-door")) {
    a.addEventListener("click", (event) => {
      event.preventDefault();
      go("knocking");
      root.scrollIntoView({ behavior: reduced.matches ? "auto" : "smooth", block: "center" });
      setTimeout(() => {
        door.classList.remove("hint");
        void door.offsetWidth;
        door.classList.add("hint");
        actions.querySelector("button")?.focus({ preventScroll: true });
      }, reduced.matches ? 0 : 500);
    });
  }

  root.hidden = false;
  go("knocking");

  // One knock, once, shortly after the door first comes into view.
  if (!reduced.matches && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      setTimeout(() => {
        if (door.dataset.state === "closed") door.classList.add("hint");
      }, 1400);
    }, { threshold: 0.6 });
    io.observe(door);
  }
  door.addEventListener("animationend", () => door.classList.remove("hint"));
})();
