/* Lia Darts League: standalone signup page */

const ROSTER_URL = "https://guidinglight-vets.github.io/darts-league/data/league.json";

const $ = (sel) => document.querySelector(sel);

function setMsg(text, cls) {
  const msg = $("#signup-msg");
  msg.textContent = text;
  msg.className = "signup-msg " + (cls || "");
}

function initSignup() {
  const form = $("#signup-form");

  /* Relay endpoint, base64 to keep the address out of plain-text scrapes. */
  form.action = "https://formsubmit.co/" + atob("eWFzaHVhLmJyb29tZmllbGRAZ21haWwuY29t");

  const params = new URLSearchParams(window.location.search);
  if (params.get("joined") === "1") {
    setMsg("You're on the list! The full league page, with teams and schedule, drops once signups close. 🎯", "ok");
    history.replaceState(null, "", window.location.pathname + "#signup");
  }

  form.addEventListener("submit", () => {
    const name = $("#player-name").value.trim();
    const subject = $("#signup-subject");
    if (subject && name) subject.value = "Darts league signup: " + name;
    setMsg("Sending your name down the lane...", "");
  });
}

/* Pull the published roster from the league repo so every signup email
   carries the list of prior signups, and the page can show who's in. */
async function primeRoster() {
  const note = $("#roster-note");
  try {
    const res = await fetch(ROSTER_URL + "?v=" + Date.now());
    if (!res.ok) throw new Error("HTTP " + res.status);
    const d = await res.json();
    const players = Array.isArray(d.players) ? d.players : [];

    const prev = $("#prev-signups");
    if (players.length) {
      prev.value = players.length + " already on the roster: " + players.join(", ");
    } else {
      prev.value = "none yet, this is the first signup";
    }

    if (!players.length) {
      note.textContent = "No names on the board yet. Be the first.";
      return;
    }
    note.textContent =
      players.length === 1
        ? "1 neighbor is already in."
        : players.length + " neighbors are already in.";
    const list = $("#roster");
    list.innerHTML = "";
    players.forEach((p) => {
      const li = document.createElement("li");
      li.textContent = p;
      list.appendChild(li);
    });
  } catch (err) {
    console.error("Roster unavailable:", err);
    note.textContent = "Could not load the list right now. Sign up anyway, it still counts.";
  }
}

initSignup();
primeRoster();
