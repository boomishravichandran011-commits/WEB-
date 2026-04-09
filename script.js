/* =============================================
   PHOTOPHILO — Main JavaScript
   File: script.js
============================================= */

/* ---------------------------
   SMOOTH SCROLL HELPER
   Used by nav buttons via onclick="scrollTo('id')"
--------------------------- */
function scrollTo(sectionId) {
  const el = document.getElementById(sectionId);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* ---------------------------
   BOT DEMO RESPONSES
   Add / edit responses per bot here.
   Key = bot name, Value = array of reply strings.
--------------------------- */
const botResponses = {
  Aria: [
    "I can look into that for you! Could you share your account email?",
    "Great question. Our support team typically responds within 2 hours, but I can help you right now.",
    "I've flagged this issue for our team. In the meantime, here's a quick workaround…",
    "Your satisfaction is our priority. Let me resolve this for you right away.",
    "No worries at all! This is a common question — here's what you need to know.",
  ],
  Nova: [
    "Based on what you're looking for, I'd recommend our Pro plan — it's perfect for growing teams.",
    "Great choice! Shall I walk you through the pricing or set up a free trial?",
    "We've helped 500+ businesses like yours. Here's what typically works best…",
    "I can offer you an exclusive deal today. Interested in saving 30% on your first year?",
    "Let me pull up a personalised recommendation for you based on your needs.",
  ],
  Lyra: [
    "Love that topic! Here's a punchy intro: 'In 2025, AI isn't the future — it's the now.' Want me to continue?",
    "For that audience, I'd suggest a conversational tone with strong hooks. Let me draft something…",
    "Done! Here's your 3-part content series outline. Which section should I expand first?",
    "How about a bold headline: 'Why Your Competitors Are Already Using AI (And You Should Too)'?",
    "I can write that in under 30 seconds. Should I go casual or professional in tone?",
  ],
  Orion: [
    "Looking at the trend data, your peak traffic occurs on Tuesdays between 2–4 PM. Interesting pattern!",
    "Based on the numbers, your conversion rate dropped 12% last month — likely tied to the pricing change.",
    "I've analysed your dataset. The top performing segment is 25–34 year olds in urban areas.",
    "Key insight: your retention is excellent, but acquisition cost is 3× the industry average.",
    "Here's a summary: revenue is up 18% YoY, but cart abandonment increased by 6%. Want a deep-dive?",
  ],
  Helix: [
    "Found the bug! You're missing an `await` on line 42. Here's the corrected function…",
    "This can be optimised with memoization. Want me to refactor it for O(1) lookup?",
    "Your CI is failing because of an outdated Node version. Update to v20 LTS in your Dockerfile.",
    "Here's a clean implementation using the builder pattern — much more testable and scalable.",
    "Looks like a race condition. I'd wrap that in a mutex or use a promise queue to fix it.",
  ],
};

/* ---------------------------
   DEMO MODAL — STATE
--------------------------- */
let currentBot = '';

/* Open the demo modal for a given bot */
function openDemo(botName, greeting) {
  currentBot = botName;

  // Set modal title
  document.getElementById('modal-title').textContent = botName + ' Demo';

  // Clear chat and show greeting
  const area = document.getElementById('chat-area');
  area.innerHTML = '';
  appendBotMessage(area, greeting);

  // Show modal
  document.getElementById('modal').classList.add('open');

  // Focus input
  setTimeout(() => document.getElementById('chat-input').focus(), 100);
}

/* Close the demo modal */
function closeDemo() {
  document.getElementById('modal').classList.remove('open');
  document.getElementById('chat-input').value = '';
}

/* Send a chat message */
function sendChat() {
  const input = document.getElementById('chat-input');
  const msg = input.value.trim();
  if (!msg) return;

  const area = document.getElementById('chat-area');

  // Append user message
  appendUserMessage(area, msg);
  input.value = '';
  scrollChatToBottom(area);

  // Show typing indicator
  const typingEl = document.createElement('div');
  typingEl.className = 'chat-msg chat-bot typing';
  typingEl.id = 'typing-indicator';
  typingEl.textContent = 'Typing…';
  area.appendChild(typingEl);
  scrollChatToBottom(area);

  // Pick a random reply from the current bot's pool
  const pool = botResponses[currentBot] || botResponses['Aria'];
  const reply = pool[Math.floor(Math.random() * pool.length)];

  // Simulate typing delay (900–1300ms feels natural)
  const delay = 900 + Math.random() * 400;
  setTimeout(() => {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) indicator.remove();
    appendBotMessage(area, reply);
    scrollChatToBottom(area);
  }, delay);
}

/* DOM helpers */
function appendBotMessage(area, text) {
  const el = document.createElement('div');
  el.className = 'chat-msg chat-bot';
  el.textContent = text;
  area.appendChild(el);
}

function appendUserMessage(area, text) {
  const el = document.createElement('div');
  el.className = 'chat-msg chat-user';
  el.textContent = text;
  area.appendChild(el);
}

function scrollChatToBottom(area) {
  area.scrollTop = area.scrollHeight;
}

/* ---------------------------
   NAV — ACTIVE LINK HIGHLIGHT
   Highlights the nav link for the section
   currently in view using IntersectionObserver.
--------------------------- */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.classList.add('active');
          }
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((section) => observer.observe(section));

/* Add active link style (injected so it doesn't need changes in CSS) */
const activeStyle = document.createElement('style');
activeStyle.textContent = '.nav-links a.active { color: #fff; }';
document.head.appendChild(activeStyle);

/* ---------------------------
   SCROLL-IN ANIMATIONS
   Cards and steps fade + slide up when they
   enter the viewport for the first time.
--------------------------- */
const animTargets = document.querySelectorAll(
  '.feat-card, .bot-card, .step, .vision-mini, .dev-item'
);

// Set initial hidden state
animTargets.forEach((el) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

const scrollObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        scrollObserver.unobserve(entry.target); // animate once
      }
    });
  },
  { threshold: 0.12 }
);

animTargets.forEach((el) => scrollObserver.observe(el));

/* ---------------------------
   KEYBOARD SHORTCUT — ESC closes modal
--------------------------- */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDemo();
});

/* ---------------------------
   NAV — hide/show on scroll
   Hides nav on scroll down, shows on scroll up
   (optional — remove if you prefer always visible)
--------------------------- */
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  const currentY = window.scrollY;

  if (currentY > lastScrollY && currentY > 80) {
    // Scrolling down — hide nav
    nav.style.transform = 'translateY(-100%)';
    nav.style.transition = 'transform 0.3s ease';
  } else {
    // Scrolling up — show nav
    nav.style.transform = 'translateY(0)';
  }

  lastScrollY = currentY;
});
