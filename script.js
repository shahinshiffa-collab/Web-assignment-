/* ==========================================================================
   CampusPulse — Online Campus Club & Activity Portal
   Author: Shahin Shifa • SRM TRP Engineering College
   Themes: Burgundy (Default) | Obsidian | Pearl
   ========================================================================== */

const defaultClubs = [
  {
    id: 1,
    name: "AI & Machine Learning Guild",
    category: "Technical & AI",
    members: 95,
    lead: "Ananya R (CSE AI&ML)",
    schedule: "Wednesdays, 4:00 PM • AI Lab",
    tags: "Deep Learning, Kaggle, LLMs",
    sdgAligned: true,
    description: "Weekly paper reading, Kaggle sprints, and applied machine learning prototypes."
  },
  {
    id: 2,
    name: "Web & Open-Source Collective",
    category: "Technical & AI",
    members: 110,
    lead: "Karthik M (CSE)",
    schedule: "Thursdays, 3:45 PM • CSE Lab 2",
    tags: "HTML5, Bootstrap 5, JavaScript, GitHub",
    sdgAligned: true,
    description: "Build responsive web apps, contribute to GitHub repositories, and host UI/UX bootcamps."
  },
  {
    id: 3,
    name: "Campus Innovation & Patent Cell",
    category: "Innovation & R&D",
    members: 64,
    lead: "Divya S (AI&DS)",
    schedule: "Fridays, 3:30 PM • Innovation Hub",
    tags: "IoT, Prototyping, Patents, Hackathons",
    sdgAligned: true,
    description: "Ideation labs, IoT hardware prototyping, and mentoring for national-level hackathons."
  },
  {
    id: 4,
    name: "Cybersecurity & Cloud Forum",
    category: "Innovation & R&D",
    members: 58,
    lead: "Praveen K (IT)",
    schedule: "Tuesdays, 4:00 PM • IT Lab",
    tags: "CTF, Cloud Security, Linux, Networking",
    sdgAligned: true,
    description: "Capture-the-Flag (CTF) challenges, cloud architecture labs, and secure coding clinics."
  },
  {
    id: 5,
    name: "Lens & Media Arts Club",
    category: "Cultural",
    members: 48,
    lead: "Meera V (CSE)",
    schedule: "Saturdays, 10:00 AM • Media Studio",
    tags: "Photography, Filmmaking, Motion Design",
    sdgAligned: false,
    description: "Campus event coverage, short film production, graphic design, and photography walks."
  },
  {
    id: 6,
    name: "TRP Athletics & Fitness Union",
    category: "Sports",
    members: 45,
    lead: "Vignesh P (IT)",
    schedule: "Mon–Fri, 6:30 AM • Main Ground",
    tags: "Track, Badminton, Conditioning",
    sdgAligned: false,
    description: "Inter-department tournaments, morning conditioning sessions, and annual sports meet."
  }
];

const eventsData = [
  {
    id: 101,
    title: "SDG 9.5 Smart Campus Hackathon",
    club: "Campus Innovation & Patent Cell",
    date: "Dec 12, 2026",
    time: "9:00 AM – 5:00 PM",
    venue: "Main Auditorium",
    seats: 60,
    countdownTarget: "2026-12-12T09:00:00"
  },
  {
    id: 102,
    title: "Liquid Glass UI & Bootstrap 5 Sprint",
    club: "Web & Open-Source Collective",
    date: "Dec 16, 2026",
    time: "2:00 PM – 4:30 PM",
    venue: "CSE Lab 2",
    seats: 45
  },
  {
    id: 103,
    title: "Intro to Neural Networks Workshop",
    club: "AI & Machine Learning Guild",
    date: "Dec 19, 2026",
    time: "10:00 AM – 1:00 PM",
    venue: "Seminar Hall B",
    seats: 50
  },
  {
    id: 104,
    title: "Campus Capture-the-Flag (CTF)",
    club: "Cybersecurity & Cloud Forum",
    date: "Dec 22, 2026",
    time: "1:30 PM – 4:30 PM",
    venue: "IT Innovation Lab",
    seats: 40
  }
];

// Safe Storage Helpers
function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// App State
let customClubs = loadStorage("cp_customClubs", []);
let joinedClubs = loadStorage("cp_joinedClubs", []);
let rsvpEvents = loadStorage("cp_rsvpEvents", []);
let activeCategory = "All";
let islandTimer = null;

const getAllClubs = () => [...defaultClubs, ...customClubs];

const clubsContainer = document.getElementById("clubsContainer");
const eventsContainer = document.getElementById("eventsContainer");
const clubSearch = document.getElementById("clubSearch");

const joinModal = new bootstrap.Modal(document.getElementById("joinModal"));
const detailsModal = new bootstrap.Modal(document.getElementById("detailsModal"));
const proposeModal = new bootstrap.Modal(document.getElementById("proposeModal"));
const passModal = new bootstrap.Modal(document.getElementById("passModal"));

// Top-Center Morphing Dynamic Island
function showIsland(message) {
  const island = document.getElementById("dynamicIsland");
  document.getElementById("islandMsg").textContent = message;
  island.classList.add("show");
  clearTimeout(islandTimer);
  islandTimer = setTimeout(() => island.classList.remove("show"), 2600);
}

// Sliding Pill Thumb Utility
function positionThumb(containerEl, thumbEl, activeSelector, offsetPx) {
  const activeBtn = containerEl.querySelector(activeSelector);
  if (!activeBtn || !thumbEl) return;
  const wrapped = containerEl.scrollHeight > activeBtn.offsetHeight + 24;
  if (wrapped) {
    thumbEl.style.opacity = "0";
    return;
  }
  thumbEl.style.opacity = "1";
  thumbEl.style.width = `${activeBtn.offsetWidth}px`;
  thumbEl.style.transform = `translateX(${activeBtn.offsetLeft - offsetPx}px)`;
}

// 3-Option Theme Pill Switcher (Burgundy | Obsidian | Pearl)
function applyTheme(themeId, announce = false) {
  const valid = ["burgundy", "obsidian", "pearl"].includes(themeId) ? themeId : "burgundy";
  document.body.setAttribute("data-theme", valid);
  saveStorage("cp_theme", valid);

  document.querySelectorAll(".theme-opt").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.themeTarget === valid);
  });

  positionThumb(
    document.getElementById("themeSwitcher"),
    document.getElementById("themeThumb"),
    ".theme-opt.active",
    4
  );

  if (announce) {
    const names = { burgundy: "Deep Burgundy Pro", obsidian: "Obsidian Titanium", pearl: "Pearl White" };
    showIsland(`Theme: ${names[valid]}`);
  }
}

document.querySelectorAll(".theme-opt").forEach((btn) => {
  btn.addEventListener("click", () => applyTheme(btn.dataset.themeTarget, true));
});

// Render Clubs
function renderClubs() {
  const query = clubSearch.value.trim().toLowerCase();
  const clubs = getAllClubs();
  const filtered = clubs.filter((club) => {
    const matchesCat = activeCategory === "All" || club.category === activeCategory;
    const matchesQ =
      club.name.toLowerCase().includes(query) ||
      club.description.toLowerCase().includes(query) ||
      club.category.toLowerCase().includes(query) ||
      (club.tags && club.tags.toLowerCase().includes(query));
    return matchesCat && matchesQ;
  });

  document.getElementById("clubCountLabel").textContent = `Showing ${filtered.length} of ${clubs.length} clubs`;

  if (filtered.length === 0) {
    clubsContainer.innerHTML = `
      <div class="col-12">
        <div class="liquid-tile p-5 text-center text-muted-glass">
          <i class="bi bi-search fs-3 d-block mb-2"></i>
          No clubs found matching "${escapeHTML(clubSearch.value)}".
        </div>
      </div>`;
    return;
  }

  clubsContainer.innerHTML = filtered
    .map((club) => {
      const isJoined = joinedClubs.some((item) => item.clubId === club.id);
      const displayMembers = club.members + (isJoined ? 1 : 0);

      return `
        <div class="col-md-6 col-lg-4">
          <div class="liquid-tile rim-trace tilt-card h-100 p-4 d-flex flex-column">
            <div class="d-flex justify-content-between align-items-center mb-3 gap-2">
              <span class="cat-chip">${escapeHTML(club.category)}</span>
              ${club.sdgAligned ? '<span class="sdg-chip">SDG 9.5</span>' : ""}
            </div>
            <h5 class="fw-bold mb-2">${escapeHTML(club.name)}</h5>
            <p class="small text-muted-glass flex-grow-1 mb-3">${escapeHTML(club.description)}</p>
            <div class="small text-muted-glass mb-4 d-flex flex-column gap-1">
              <div><i class="bi bi-person me-2 accent-icon"></i>${escapeHTML(club.lead)}</div>
              <div><i class="bi bi-people me-2 accent-icon"></i>${displayMembers} Members</div>
            </div>
            <div class="d-flex gap-2">
              <button type="button" class="btn btn-liquid-clear btn-sm rounded-pill px-3 py-2" data-view-club="${club.id}">
                Details
              </button>
              ${
                isJoined
                  ? `<button type="button" class="btn btn-liquid-success btn-sm rounded-pill flex-grow-1 py-2" data-pass-club="${club.id}">
                       <i class="bi bi-wallet2 me-1"></i>View Pass
                     </button>`
                  : `<button type="button" class="btn btn-liquid-primary btn-sm rounded-pill flex-grow-1 py-2 ripple-btn" data-join-club="${club.id}">
                       Join Club
                     </button>`
              }
            </div>
          </div>
        </div>`;
    })
    .join("");
}

// Render Events
function renderEvents() {
  eventsContainer.innerHTML = eventsData
    .map((ev) => {
      const isRsvped = rsvpEvents.includes(ev.id);
      const seatsLeft = ev.seats - (isRsvped ? 1 : 0);
      return `
        <div class="col-md-6">
          <div class="liquid-tile rim-trace tilt-card h-100 p-4 d-flex flex-column justify-content-between">
            <div>
              <div class="d-flex justify-content-between align-items-center mb-3 gap-2">
                <span class="cat-chip">${ev.club}</span>
                <span class="small text-muted-glass">${seatsLeft} seats left</span>
              </div>
              <h5 class="fw-bold mb-2">${ev.title}</h5>
              <div class="small text-muted-glass d-flex flex-wrap gap-3 mb-3">
                <span><i class="bi bi-calendar3 me-1 accent-icon"></i>${ev.date}</span>
                <span><i class="bi bi-clock me-1 accent-icon"></i>${ev.time}</span>
                <span><i class="bi bi-geo-alt me-1 accent-icon"></i>${ev.venue}</span>
              </div>
              ${
                ev.countdownTarget
                  ? `<div class="countdown-box mb-4">
                       <i class="bi bi-stopwatch-fill accent-icon"></i>
                       <span>Starts in: <strong id="hackathonCountdown">--d : --h : --m : --s</strong></span>
                     </div>`
                  : `<div class="mb-4"></div>`
              }
            </div>
            <button type="button"
                    class="btn btn-sm rounded-pill px-4 py-2 align-self-start ripple-btn ${isRsvped ? "btn-liquid-success" : "btn-liquid-primary"}"
                    data-rsvp-event="${ev.id}">
              <i class="bi ${isRsvped ? "bi-check2-circle" : "bi-calendar-plus"} me-1"></i>
              ${isRsvped ? "Seat Reserved (Tap to Cancel)" : "RSVP Now"}
            </button>
          </div>
        </div>`;
    })
    .join("");

  updateCountdown();
}

// Live Hackathon Countdown
function updateCountdown() {
  const el = document.getElementById("hackathonCountdown");
  if (!el) return;
  const target = new Date("2026-12-12T09:00:00").getTime();
  const diff = target - Date.now();

  if (diff <= 0) {
    el.textContent = "Event Live Now!";
    return;
  }

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, "0");
  const m = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0");
  const s = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
  el.textContent = `${d}d : ${h}h : ${m}m : ${s}s`;
}

setInterval(updateCountdown, 1000);

// Render My Activity Drawer & Live Stats
function renderMyActivity() {
  const myClubsList = document.getElementById("myClubsList");
  const myEventsList = document.getElementById("myEventsList");

  myClubsList.innerHTML = joinedClubs.length
    ? joinedClubs
        .map(
          (item) => `
          <div class="activity-item d-flex justify-content-between align-items-center gap-2">
            <div>
              <div class="fw-semibold small">${escapeHTML(item.clubName)}</div>
              <div class="text-muted-glass" style="font-size: 0.76rem;">
                ${escapeHTML(item.studentName)} &bull; ${escapeHTML(item.dept)}
              </div>
            </div>
            <div class="d-flex gap-1">
              <button type="button" class="btn btn-sm btn-liquid-primary rounded-pill px-3" data-pass-club="${item.clubId}">
                Pass
              </button>
              <button type="button" class="btn btn-sm btn-liquid-clear rounded-pill px-2" data-leave-club="${item.clubId}" title="Leave Club">
                <i class="bi bi-x-lg"></i>
              </button>
            </div>
          </div>`
        )
        .join("")
    : `<p class="text-muted-glass small">You haven't joined any clubs yet.</p>`;

  myEventsList.innerHTML = rsvpEvents.length
    ? rsvpEvents
        .map((id) => {
          const ev = eventsData.find((e) => e.id === id);
          if (!ev) return "";
          return `
            <div class="activity-item d-flex justify-content-between align-items-center gap-2">
              <div>
                <div class="fw-semibold small">${ev.title}</div>
                <div class="text-muted-glass" style="font-size: 0.76rem;">${ev.date} &bull; ${ev.venue}</div>
              </div>
              <button type="button" class="btn btn-sm btn-liquid-clear rounded-pill px-3" data-rsvp-event="${ev.id}">
                Cancel
              </button>
            </div>`;
        })
        .join("")
    : `<p class="text-muted-glass small">No event RSVPs yet.</p>`;

  const clubs = getAllClubs();
  document.getElementById("activityBadge").textContent = joinedClubs.length + rsvpEvents.length;
  document.getElementById("statClubs").textContent = clubs.length;
  document.getElementById("statMembers").textContent =
    clubs.reduce((sum, c) => sum + c.members, 0) + joinedClubs.length;
}

function updateUI() {
  renderClubs();
  renderEvents();
  renderMyActivity();
}

// Event Delegation
document.addEventListener("click", (e) => {
  // Ripple Shockwave
  const rBtn = e.target.closest(".ripple-btn");
  if (rBtn) {
    const rect = rBtn.getBoundingClientRect();
    const wave = document.createElement("span");
    wave.className = "ripple-wave";
    const size = Math.max(rect.width, rect.height);
    wave.style.width = wave.style.height = `${size}px`;
    wave.style.left = `${e.clientX - rect.left - size / 2}px`;
    wave.style.top = `${e.clientY - rect.top - size / 2}px`;
    rBtn.appendChild(wave);
    setTimeout(() => wave.remove(), 600);
  }

  const passBtn = e.target.closest("[data-pass-club]");
  if (passBtn) {
    const clubId = Number(passBtn.dataset.passClub);
    const membership = joinedClubs.find((item) => item.clubId === clubId);
    if (!membership) return;

    document.getElementById("passClubName").textContent = membership.clubName;
    document.getElementById("passStudentName").textContent = membership.studentName;
    document.getElementById("passDept").textContent = membership.dept;
    document.getElementById("passRegNo").textContent = membership.regNo || "814726104001";
    document.getElementById("passIdCode").textContent = `SRMTRP-26-${String(clubId).slice(-3).padStart(3, "0")}`;
    passModal.show();
    return;
  }

  const viewBtn = e.target.closest("[data-view-club]");
  if (viewBtn) {
    const club = getAllClubs().find((c) => c.id === Number(viewBtn.dataset.viewClub));
    if (!club) return;
    document.getElementById("detailCategory").textContent = club.category;
    document.getElementById("detailTitle").textContent = club.name;
    document.getElementById("detailDesc").textContent = club.description;
    document.getElementById("detailLead").textContent = club.lead;
    document.getElementById("detailSchedule").textContent = club.schedule || "Fridays, 4:00 PM • Campus Block A";
    document.getElementById("detailTags").textContent = club.tags || "Student Innovation, Collaboration";

    const detailJoinBtn = document.getElementById("detailJoinBtn");
    const isJoined = joinedClubs.some((item) => item.clubId === club.id);
    detailJoinBtn.disabled = isJoined;
    detailJoinBtn.textContent = isJoined ? "Already a Member" : "Join Club";
    detailJoinBtn.onclick = () => {
      detailsModal.hide();
      document.getElementById("modalClubId").value = club.id;
      document.getElementById("modalClubName").textContent = club.name;
      joinModal.show();
    };

    detailsModal.show();
    return;
  }

  const joinBtn = e.target.closest("[data-join-club]");
  if (joinBtn) {
    const club = getAllClubs().find((c) => c.id === Number(joinBtn.dataset.joinClub));
    if (!club) return;
    document.getElementById("modalClubId").value = club.id;
    document.getElementById("modalClubName").textContent = club.name;
    joinModal.show();
    return;
  }

  const leaveBtn = e.target.closest("[data-leave-club]");
  if (leaveBtn) {
    const clubId = Number(leaveBtn.dataset.leaveClub);
    joinedClubs = joinedClubs.filter((item) => item.clubId !== clubId);
    saveStorage("cp_joinedClubs", joinedClubs);
    updateUI();
    showIsland("Left club successfully");
    return;
  }

  const rsvpBtn = e.target.closest("[data-rsvp-event]");
  if (rsvpBtn) {
    const eventId = Number(rsvpBtn.dataset.rsvpEvent);
    if (rsvpEvents.includes(eventId)) {
      rsvpEvents = rsvpEvents.filter((id) => id !== eventId);
      showIsland("Event RSVP cancelled");
    } else {
      rsvpEvents.push(eventId);
      showIsland("Seat reserved for event");
    }
    saveStorage("cp_rsvpEvents", rsvpEvents);
    updateUI();
  }
});

// Print / Save PDF Pass
document.getElementById("printPassBtn").addEventListener("click", () => window.print());

// Join Club Form
document.getElementById("joinClubForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const clubId = Number(document.getElementById("modalClubId").value);
  const club = getAllClubs().find((c) => c.id === clubId);
  if (!club) return;

  if (!joinedClubs.some((item) => item.clubId === clubId)) {
    joinedClubs.push({
      clubId,
      clubName: club.name,
      studentName: document.getElementById("studentName").value.trim(),
      regNo: document.getElementById("studentRegNo").value.trim(),
      dept: document.getElementById("studentDept").value
    });
    saveStorage("cp_joinedClubs", joinedClubs);
  }

  e.target.reset();
  document.getElementById("studentName").value = "Shahin Shifa";
  joinModal.hide();
  updateUI();
  showIsland(`Welcome to ${club.name}`);
});

// Propose New Club Form
document.getElementById("proposeClubForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const newClub = {
    id: Date.now(),
    name: document.getElementById("newClubName").value.trim(),
    category: document.getElementById("newClubCategory").value,
    lead: document.getElementById("newClubLead").value.trim(),
    description: document.getElementById("newClubDesc").value.trim(),
    sdgAligned: document.getElementById("newClubSdg").checked,
    members: 1,
    schedule: "Fridays, 4:00 PM • Campus Innovation Hub",
    tags: "New Student Initiative"
  };

  customClubs.push(newClub);
  saveStorage("cp_customClubs", customClubs);
  e.target.reset();
  document.getElementById("newClubLead").value = "Shahin Shifa";
  proposeModal.hide();
  updateUI();
  showIsland(`Launched "${newClub.name}"`);
});

// Category Filters & Search
document.querySelectorAll("#categoryFilters .segment-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#categoryFilters .segment-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    positionThumb(document.getElementById("categoryFilters"), document.getElementById("segmentThumb"), ".segment-btn.active", 5);
    renderClubs();
  });
});

clubSearch.addEventListener("input", renderClubs);

// iOS Sheet-Depth Scaling on Modal Open/Close
document.querySelectorAll(".modal").forEach((modalEl) => {
  modalEl.addEventListener("show.bs.modal", () => document.body.classList.add("sheet-active"));
  modalEl.addEventListener("hidden.bs.modal", () => {
    if (!document.querySelector(".modal.show")) document.body.classList.remove("sheet-active");
  });
});

// 3D Spatial Tilt + Magnetic CTA Gravity
document.addEventListener("mousemove", (e) => {
  const card = e.target.closest(".tilt-card");
  if (card) {
    const r = card.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -6;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  }

  const mag = e.target.closest(".magnetic");
  if (mag) {
    const r = mag.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.14;
    mag.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  }
});

document.addEventListener("mouseout", (e) => {
  const card = e.target.closest(".tilt-card");
  if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
  const mag = e.target.closest(".magnetic");
  if (mag && !mag.contains(e.relatedTarget)) mag.style.transform = "";
});

// Scroll Progress Hairline & 3D Z-Depth Unfold
window.addEventListener("scroll", () => {
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
  document.getElementById("scrollProgress").style.width = `${pct}%`;
}, { passive: true });

const zObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        zObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal-z").forEach((el) => zObserver.observe(el));

// Animated Counter Roll-Up on Load
function animateCounters() {
  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = Number(el.textContent) || Number(el.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 28));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = current;
      }
    }, 20);
  });
}

function syncAllThumbs() {
  positionThumb(document.getElementById("themeSwitcher"), document.getElementById("themeThumb"), ".theme-opt.active", 4);
  positionThumb(document.getElementById("categoryFilters"), document.getElementById("segmentThumb"), ".segment-btn.active", 5);
}

window.addEventListener("resize", syncAllThumbs);

// Initial Boot
applyTheme(loadStorage("cp_theme", "burgundy"), false);
updateUI();
animateCounters();
requestAnimationFrame(syncAllThumbs);
