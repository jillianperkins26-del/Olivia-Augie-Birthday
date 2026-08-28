/* ==========================================================================
   THE BIRTHDAY SOCIAL — site behavior
   ========================================================================== */

/* --------------------------------------------------------------------------
   1) RSVP FORM ENDPOINT
   --------------------------------------------------------------------------
   To receive RSVP submissions, connect a free Formspree form and paste
   your form ID below. Full step-by-step instructions are in README.md.

   Example: if Formspree gives you https://formspree.io/f/mabcwxyz
   then set FORM_ENDPOINT = "https://formspree.io/f/mabcwxyz";
-------------------------------------------------------------------------- */
const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";


/* --------------------------------------------------------------------------
   2) PARTY DATE/TIME — used by the live countdown
   -------------------------------------------------------------------------- */
const PARTY_DATE = new Date("2026-09-11T18:30:00-05:00"); // Sept 11, 6:30 PM, Central Time


/* ---------------------- countdown ---------------------- */
function updateCountdown() {
  const now = new Date();
  const diff = PARTY_DATE - now;

  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");
  const caption = document.getElementById("countdownCaption");

  if (diff <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minsEl.textContent = "00";
    secsEl.textContent = "00";
    caption.textContent = "It's party time! 🎉";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minsEl.textContent = String(mins).padStart(2, "0");
  secsEl.textContent = String(secs).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);


/* ---------------------- mini nav on scroll ---------------------- */
const miniNav = document.getElementById("miniNav");
const heroEl = document.querySelector(".hero");

const navObserver = new IntersectionObserver(
  ([entry]) => {
    miniNav.classList.toggle("visible", !entry.isIntersecting);
  },
  { threshold: 0.15 }
);
if (heroEl) navObserver.observe(heroEl);


/* ---------------------- scroll reveal ---------------------- */
const revealTargets = document.querySelectorAll(
  ".detail-card, .rsvp-card, .location-card, .final-title, .final-sub, .final-cta .btn, .section-title, .section-sub"
);
revealTargets.forEach((el) => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealTargets.forEach((el) => revealObserver.observe(el));


/* ---------------------- RSVP form submission ---------------------- */
const rsvpForm = document.getElementById("rsvpForm");
const rsvpConfirm = document.getElementById("rsvpConfirm");
const rsvpSubmitBtn = document.getElementById("rsvpSubmitBtn");
const formError = document.getElementById("formError");

if (rsvpForm) {
  rsvpForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    formError.classList.remove("visible");

    if (FORM_ENDPOINT.includes("YOUR_FORM_ID")) {
      formError.textContent =
        "RSVPs aren't connected yet — the site owner needs to add a Formspree form ID in js/script.js (see README.md).";
      formError.classList.add("visible");
      return;
    }

    rsvpSubmitBtn.disabled = true;
    rsvpSubmitBtn.querySelector(".btn-text").textContent = "SENDING...";

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(rsvpForm),
      });

      if (response.ok) {
        rsvpForm.hidden = true;
        rsvpConfirm.hidden = false;
      } else {
        throw new Error("Form submission failed");
      }
    } catch (err) {
      formError.textContent =
        "Oops — something went wrong. Please try again, or text/call us directly.";
      formError.classList.add("visible");
    } finally {
      rsvpSubmitBtn.disabled = false;
      rsvpSubmitBtn.querySelector(".btn-text").textContent = "SEND RSVP";
    }
  });
}
