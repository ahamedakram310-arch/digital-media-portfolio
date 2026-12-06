/* ---- smooth video: while the video viewer is open, every background animation loop sleeps ---- */
(function () {
  const raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = (cb) =>
    raf((t) =>
      document.body && document.body.classList.contains("viewing") ? window.requestAnimationFrame(cb) : cb(t),
    );
})();
/* =====================================================================
   YOUR CONTENT - edit the DATA block. Replace picsum links with your own
   files (e.g. 'images/photo1.jpg') and VID with your own video (videos/clip1.mp4)
   ===================================================================== */
const VID =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";
const IMG = (k, i, w, h) => `https://picsum.photos/seed/${k}${i}/${w}/${h}`;
const mk = (k, names, o = {}) =>
  names.map((t, i) => ({
    t,
    img: IMG(k, i, o.w || 640, o.hs ? o.hs[i % o.hs.length] : o.h || 400),
    v: o.v ? VID : "",
  }));
/* ---- CONTACT (one place - used in the contact section, footer and WhatsApp link). Replace with your real details ---- */
const C = {
  email: "ahamedakram310@gmail.com",
  phone: "+91 85318 65679",
  bahrain: "+973 3816 3654",
};
const tel = (n) => "tel:" + n.replace(/[^+\d]/g, "");
const DATA = {
  reels: [
    // each reel = one project. ig = the Instagram reel link (plays inside the site). Optional: v:'videos/name.mp4' to use your own video file instead, img:'images/cover.jpg' for a cover photo.
    // Fill t (project), sub, obj (objective), role (your approach), del (deliverables), res (results - only add REAL numbers)
    {
      cat: "bridal",
      t: "Bridal Video 01",
      sub: "Bridal videos",
      img: "",
      v: "videos/reel1.mp4",
      ig: "https://www.instagram.com/reel/DcfIonfoe1s/",
    },
    {
      cat: "bridal",
      t: "Bridal Video 02",
      sub: "Bridal videos",
      img: "",
      v: "videos/reel2.mp4",
      ig: "https://www.instagram.com/reel/Ddc11MNymeh/",
    },
    {
      cat: "catering",
      t: "Catering Video 01",
      sub: "Catering videos",
      img: "",
      v: "videos/reel3.mp4",
      ig: "https://www.instagram.com/reel/DdNZLHFBlPt/",
    },
    {
      cat: "catering",
      t: "Catering Video 02",
      sub: "Catering videos",
      img: "",
      v: "videos/reel4.mp4",
      ig: "https://www.instagram.com/reel/DXeXbu8iHK2/",
    },
    {
      cat: "pro",
      t: "Professional Video 01",
      sub: "Professional videos",
      img: "",
      v: "videos/reel5.mp4",
      ig: "https://www.instagram.com/reel/DP5Fgwlj__D/",
    },
    {
      cat: "pro",
      t: "Professional Video 02",
      sub: "Professional videos",
      img: "",
      v: "videos/reel6.mp4",
      ig: "https://www.instagram.com/reel/Df49jRUyBG0/",
    },
    {
      cat: "pro",
      t: "Professional Video 03",
      sub: "Professional videos",
      img: "",
      v: "videos/reel7.mp4",
      ig: "https://www.instagram.com/reel/DeEqDVaSSEY/",
    },
  ],
  services: [
    // pts = list shown inside the card, desc = intro shown at the top of the page that opens
    {
      n: "Digital Marketing",
      slug: "digital-marketing",
      kind: "grid",
      c: "#3aa0ff",
      btn: "View campaigns",
      desc: "Digital marketing strategy, paid ad campaigns, SEO and performance-driven support to grow your business online.",
      pts: [
        "Paid Ads Campaigns",
        "SEO & Website Traffic",
        "Campaign Strategy",
        "Performance Reports",
      ],
      items: mk(
        "dm",
        [
          "Instagram Feed",
          "Story Series",
          "Ad Creative",
          "Festival Post",
          "Product Launch",
          "Carousel",
          "Offer Banner",
          "Reel Cover",
          "Web Banner",
        ],
        { w: 600, h: 750 },
      ),
    },
    {
      n: "Social Media Marketing",
      slug: "social-media-marketing",
      kind: "grid",
      c: "#a855f7",
      btn: "View content",
      desc: "Social media content planning, Instagram page management, Reels strategy and engaging posts that grow your audience.",
      pts: [
        "Instagram Page Management",
        "Post & Story Designs",
        "Reels & Viral Content",
        "Content Calendar",
      ],
      items: mk(
        "sm",
        [
          "Instagram Feed",
          "Story Series",
          "Reel Cover",
          "Festival Post",
          "Product Launch",
          "Carousel",
          "Offer Post",
          "Highlight Covers",
          "Content Calendar",
        ],
        { w: 600, h: 750 },
      ),
    },
    {
      n: "Graphic Design",
      slug: "graphic-design",
      kind: "grid",
      c: "#ef4444",
      btn: "View designs",
      desc: "Social media creatives, promotional posters, logos, brand identity and marketing materials.",
      pts: [
        "Social media creatives",
        "Promotional posters",
        "Brand identity design",
        "Marketing materials",
      ],
      items: mk(
        "br",
        [
          "Logo Suite",
          "Brand Kit",
          "Business Card",
          "Packaging",
          "Poster",
          "Social Kit",
          "Flyer",
          "Letterhead",
          "Menu",
        ],
        { w: 600, h: 750 },
      ),
    },
    {
      n: "Photography",
      slug: "photography",
      kind: "photo",
      c: "#22c55e",
      btn: "View photos",
      desc: "Business photography, event coverage and product visuals, carefully edited and retouched.",
      pts: [
        "Business photography",
        "Event coverage",
        "Product visuals",
        "Photo retouching",
      ],
      items: mk(
        "ph",
        [
          "Portrait",
          "Bridal",
          "Event Album",
          "Product",
          "Street",
          "Candid",
          "Family",
          "Fashion",
          "Nature",
        ],
        { w: 600, hs: [800, 600, 900, 700, 850, 650, 750, 900, 600] },
      ),
    },
    {
      n: "Videography",
      slug: "videography",
      kind: "video",
      c: "#f0b44a",
      btn: "View videos",
      desc: "Professional short-form video editing, promotional videos, branded Reels and creative storytelling.",
      pts: [
        "Wedding & Event shoots",
        "Reels & Promo Videos",
        "Cinematic Storytelling",
        "Colour Grading",
      ],
      items: mk(
        "vid",
        [
          "Wedding Film",
          "Event Highlights",
          "Promo Reel",
          "Brand Story",
          "Behind the Scenes",
          "Short Film",
          "Birthday Reel",
          "Product Ad",
          "Travel Vlog",
        ],
        { v: true },
      ),
    },
  ],
  tools: [
    // k = logo letters, c = logo colour
    {
      k: "Ps",
      n: "Photoshop",
      c: "#31a8ff" /*, video:'videos/photoshop.mp4' <- add a screen recording to play it as the background instead of the built-in animation */,
    },
    { k: "Lr", n: "Lightroom", c: "#74b9ff" },
    { k: "Pr", n: "Premiere Pro", c: "#9999ff" },
    { k: "Ae", n: "After Effects", c: "#d291ff" },
    { k: "Ai", n: "Illustrator", c: "#ff9a00" },
    { k: "Cv", n: "Canva", c: "#00c4cc" },
    { k: "Cc", n: "CapCut", c: "#ffffff" },
    // Gen AI group (g:"ai")
    { k: "Gp", n: "ChatGPT", c: "#10a37f", g: "ai" },
    { k: "Gm", n: "Gemini", c: "#4285f4", g: "ai" },
    { k: "Px", n: "Perplexity", c: "#20b8cd", g: "ai" },
    { k: "Cl", n: "Claude", c: "#d97757", g: "ai" },
  ],
  focus: [
    // the cards beside your photo in the hero (no numbers - add real numbers only if you can prove them)
    { t: "Instagram Reels", l: "Short-form video that connects" },
    { t: "Brand Visuals", l: "Posters, creatives & identity" },
    { t: "Social Media", l: "Planning, content & ads" },
  ],
  experience: [
    // ic = icon, t = title, d = description. optional: when:'2024 - Present' and org:'Company' show on the card once you add them
    {
      ic: "&#128247;",
      t: "Photography & Video",
      d: "Events, weddings, portraits and promotional films.",
      when: "",
      org: "",
    },
    {
      ic: "&#128241;",
      t: "Social Media Management",
      d: "Instagram page management, content publishing and growth.",
      when: "",
      org: "",
    },
    {
      ic: "&#128200;",
      t: "Digital Marketing",
      d: "Campaign creatives and website digital marketing for businesses.",
      when: "",
      org: "",
    },
    {
      ic: "&#127916;",
      t: "Video Editing & Reels",
      d: "Short-form edits, promotional videos and branded Instagram Reels.",
      when: "",
      org: "",
    },
    {
      ic: "&#127912;",
      t: "Graphic Design & Branding",
      d: "Social media creatives, posters, brand identity and marketing materials.",
      when: "",
      org: "",
    },
  ],
  journey: [
    // big word on the left = y, c = light colour. Replace with real dates only if you want them
    {
      y: "Foundation",
      tag: "Step 01",
      t: "Bachelor of Commerce (B.Com)",
      d: "The business foundation behind my creative work.",
      c: "#f0b44a",
    },
    {
      y: "Create",
      tag: "Step 02",
      t: "Photography & Videography",
      d: "Hands-on experience shooting events and people, and editing photographs.",
      c: "#e8863a",
    },
    {
      y: "Edit",
      tag: "Step 03",
      t: "Video Editing & Reels",
      d: "Short-form video editing, promotional videos and Instagram Reels.",
      c: "#58a6ff",
    },
    {
      y: "Grow",
      tag: "Step 04",
      t: "Social Media & Digital Marketing",
      d: "Instagram page management, content publishing and website digital marketing.",
      c: "#22c55e",
    },
    {
      y: "Today",
      tag: "Now",
      t: "Digital Marketing & Creative Content",
      d: "Combining strategy and creativity to help brands build a strong digital presence.",
      c: "#f0b44a",
    },
  ],
  testimonials: [
    // EMPTY = the section hides itself. Add REAL feedback like this: {n:'Client name', r:'Business / project', d:'"What they said"'},
  ],
  certificates: [
    // HOW TO ADD: put the file in the certificates folder, then add a line. Delete the SAMPLE lines.
    // {t:'Certificate name', org:'Issued by', year:'2025', img:'certificates/name.jpg'}   or use pdf:'certificates/name.pdf'
    {
      t: "Your Certificate Title",
      org: "Issuing organisation",
      year: "",
      img: "",
      pdf: "",
      sample: true,
    },
    {
      t: "Your Certificate Title",
      org: "Issuing organisation",
      year: "",
      img: "",
      pdf: "",
      sample: true,
    },
    {
      t: "Your Certificate Title",
      org: "Issuing organisation",
      year: "",
      img: "",
      pdf: "",
      sample: true,
    },
  ],
  brands: [
    // logos go in images/brands/ - just drop the file with the name below (png, jpg, webp or svg all work).
    // n = brand name, s = what you did for them, logo = file name without the extension. No logo file = initials are shown.
    { n: "NMB Catering", s: "Social media content & Reels", logo: "images/brands/nmb-catering" },
    { n: "Moto Shell", s: "Reels & promotional content", logo: "images/brands/motoshell" },
    { n: "Sunmoon Bridal", s: "Bridal videos & photography", logo: "images/brands/sunmoon-bridal" },
    { n: "Codetech Technology", s: "Professional videos & digital content", logo: "images/brands/codetech-technology" },
    { n: "Logo Designs", s: "Selected logo work", logo: "images/brands/logo-designs" },
  ],
  social: [
    { n: "Instagram", u: "https://instagram.com/" },
    // { n: "LinkedIn", u: "https://linkedin.com/" },
    { n: "WhatsApp", u: "https://wa.me/" + C.phone.replace(/\D/g, "") }, // +91 85318 65679
  ],
};
const $ = (s) => document.querySelector(s),
  card = (t, d, w) =>
    `<div class="card rv"><h3>${t}</h3>${w ? `<small class="cw">${w}</small>` : ""}<p>${d}</p></div>`;

/* ---------- render simple sections ---------- */
$("#doors").innerHTML = DATA.services
  .map(
    (s, i) =>
      `<article class="door svc rv" style="--c:${s.c}"><div class="svc-bg"><img src="${s.items[0].img}" alt="${s.n}" loading="lazy"></div><span class="svc-num">0${i + 1}</span><span class="svc-count">${s.items.length} ${s.kind === "video" ? "videos" : "works"}</span><div class="svc-panel"><h4>${s.n}</h4><ul>${s.pts.map((p) => `<li>${p}</li>`).join("")}</ul><span class="svc-btn">${s.btn} <i>&rarr;</i></span></div></article>`,
  )
  .join("");
const CATS = {
  bridal: { n: "Bridal", c: "#ff3d81" },
  catering: { n: "Catering", c: "#f59e0b" },
  pro: { n: "Professional", c: "#3aa0ff" },
};
const RC = ["#ff3d81", "#7c3aed", "#06b6d4", "#f59e0b", "#22c55e", "#ff6a3d", "#e11d48"];
$("#reels").innerHTML = DATA.reels
  .map(
    (r, i) =>
      `<div class="rcard" data-i="${i}" style="--rc:${(CATS[r.cat] || {}).c || RC[i % RC.length]}">${r.img ? `<img class="rc-img" src="${r.img}" alt="" loading="lazy">` : `<div class="poster"><i>&#9654;</i></div>`}${r.v ? `<video data-src="${r.v}" muted loop playsinline preload="none"></video>` : ""}<span class="rc-num">${String(i + 1).padStart(2, "0")}</span>${r.v ? `<span class="wmk">ahamedportfolio</span>` : ""}<span class="rc-tag">${(CATS[r.cat] || {}).n || "Reel"}</span><div class="rc-info"><b>${r.t}</b><small>${r.sub || "Instagram Reel"}</small><span class="wr" data-ig="${r.ig || ""}">&#9654; Watch reel</span></div></div>`,
  )
  .join("");
$("#rtot").textContent = String(DATA.reels.length).padStart(2, "0");
$("#exp").innerHTML = DATA.experience
  .map((e, i) => {
    const w = [e.org, e.when].filter(Boolean).join(" · ");
    return `<div class="xcard rv"><span class="xn">${String(i + 1).padStart(2, "0")}</span><span class="xi">${e.ic || "&#10022;"}</span><h3>${e.t}</h3>${w ? `<small class="cw">${w}</small>` : ""}<p>${e.d}</p><i class="xl"></i></div>`;
  })
  .join("");
$("#xdust").innerHTML = Array.from(
  { length: 14 },
  () =>
    `<i style="left:${Math.random() * 100}%;top:${20 + Math.random() * 80}%;font-size:${8 + Math.random() * 10}px;animation-delay:${-Math.random() * 10}s;animation-duration:${8 + Math.random() * 8}s">&#10022;</i>`,
).join("");
const SIC = {
  Instagram:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>',
  WhatsApp:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
};
$("#fsocial").innerHTML = $("#social").innerHTML = DATA.social
  .map((s) => `<a class="sic ${s.n.toLowerCase()}" href="${s.u}" target="_blank" rel="noopener" aria-label="${s.n}" title="${s.n}">${SIC[s.n] || s.n}</a>`)
  .join("");
$("#journey").innerHTML = DATA.journey
  .map(
    (j) =>
      `<div class="jitem"><small>${j.tag}</small><h3>${j.t}</h3><p>${j.d}</p></div>`,
  )
  .join("");
$("#dust").innerHTML = Array.from(
  { length: 34 },
  () =>
    `<i style="left:${Math.random() * 100}%;top:${30 + Math.random() * 70}%;animation-delay:${-Math.random() * 8}s;animation-duration:${6 + Math.random() * 6}s"></i>`,
).join("");

/* ---------- scroll reveal ---------- */
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.2 },
);
document.querySelectorAll(".rv,.rv-l,.rv-r").forEach((el) => io.observe(el));

/* ---------- preloader: isometric cube loader (8 outlined cubes slide apart and lock back together) ---------- */
(function () {
  const svg = document.getElementById("cubes");
  if (!svg) return;
  const NS = "http://www.w3.org/2000/svg",
    S = 38, A = S * 0.866, H = S * 0.5, T = 2400;
  const P = (x, y, z) => [((x - y) * A).toFixed(1), ((x + y) * H - z * S).toFixed(1)];
  const pts = (arr) => arr.map((p) => P(...p).join(",")).join(" ");
  const cubes = [];
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 2; j++)
      for (let k = 0; k < 2; k++) {
        const g = document.createElementNS(NS, "g");
        [
          [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], /* top   */
          [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]], /* left  */
          [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]], /* right */
        ].forEach((f) => {
          const p = document.createElementNS(NS, "polygon");
          p.setAttribute("points", pts(f));
          g.appendChild(p);
        });
        svg.appendChild(g);
        const n = i * 4 + j * 2 + k,
          axis = [(n + (i ^ j)) % 3],
          dir = [i ? 1 : -1, j ? 1 : -1, k ? 1 : -1];
        cubes.push({ g, i, j, k, axis: axis[0], sign: dir[axis[0]], delay: (n % 4) * 0.07 + (n > 3 ? 0.04 : 0), amp: 1 + (n % 3 === 0 ? 0.5 : 0) });
      }
  const ss = (x) => x * x * (3 - 2 * x);
  const t0 = performance.now();
  (function frame(now) {
    if (!document.getElementById("pre")) return;
    const c = ((now - t0) / T) % 1;
    cubes.forEach((q) => {
      let u = c - q.delay;
      u = u - Math.floor(u);
      const w = Math.max(0, Math.min(1, Math.min((u - 0.1) / 0.3, (0.85 - u) / 0.3)));
      const d = ss(w) * q.amp * q.sign, off = [0, 0, 0];
      off[q.axis] = d;
      q.x = q.i + off[0]; q.y = q.j + off[1]; q.z = q.k + off[2];
    });
    cubes.sort((a, b) => a.x + a.y + a.z - (b.x + b.y + b.z));
    cubes.forEach((q) => {
      const [px, py] = P(q.x - q.i, q.y - q.j, q.z - q.k), [bx, by] = P(q.i - 1, q.j - 1, q.k - 1);
      q.g.setAttribute("transform", `translate(${(+px + +bx).toFixed(1)} ${(+py + +by).toFixed(1)})`);
      svg.appendChild(q.g); /* re-append = painter's order by depth */
    });
    requestAnimationFrame(frame);
  })(performance.now());
})();

/* ---------- preloader: monogram, progress, curtain reveal ---------- */
setTimeout(() => $("#pre").classList.add("go"), 2500);
setTimeout(() => {
  $("#pre").classList.add("out");
  document.body.classList.add("ready");
}, 3200);
setTimeout(() => $("#pre").remove(), 4400);

/* ---------- lamp: light / dark (site starts dark) ---------- */
function toggleTheme() {
  document.body.classList.toggle("dark");
}
$("#lamp").onclick = () => {
  $("#lamp").classList.add("pull");
  setTimeout(() => $("#lamp").classList.remove("pull"), 300);
  toggleTheme();
};

/* ---------- viewer: photos / videos / reels with next + previous ---------- */
let vw = { list: [], i: 0, mode: "" },
  lastWheel = 0;
function drawViewer() {
  const m = vw.list[vw.i],
    n = vw.list.length;
  $("#lbc").className = vw.mode ? "m-" + vw.mode : "";
  $("#lbc").innerHTML =
    (m.v
      ? `<div class="vwrap${WATERMARK ? " vwm" : ""}"><video src="${m.v}" autoplay loop controlsList="nodownload noplaybackrate" disablePictureInPicture playsinline oncontextmenu="return false" onerror="igFallback(this)"></video>${VCTL}</div>`
      : m.ig && /instagram\.com\/(reel|p)\//.test(m.ig)
        ? `<iframe class="igf" src="${m.ig.replace(/\/?(\?.*)?$/, "/")}embed/" allowfullscreen scrolling="no" allow="autoplay; encrypted-media; fullscreen" loading="lazy" title="${m.t}"></iframe>`
        : `<img src="${m.img}" alt="">`) +
    `<p class="lcap">${m.t}<span>${vw.i + 1} / ${n}</span>${m.ig ? `<a href="${m.ig}" target="_blank">Open on Instagram &#8599;</a>` : ""}</p>`;
  setupControls();
  startViewerVideo();
}
function igFallback(v) {
  const m = vw.list[vw.i];
  if (!m || !m.ig) return;
  (v.closest(".vwrap") || v).outerHTML = `<iframe class="igf" src="${m.ig.replace(/\/?(\?.*)?$/, "/")}embed/" allowfullscreen scrolling="no" allow="autoplay; encrypted-media; fullscreen" title="${m.t}"></iframe>`;
}
// Show the "ahamedportfolio" watermark over videos on the site. Set to false if you already burned it into the files (see videos/add-watermark.bat)
const WATERMARK = true;
const IC = {
  play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',
  vol: '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>',
  mute: '<svg viewBox="0 0 24 24"><path d="M16.5 12a4.5 4.5 0 0 0-2.5-4v2.2l2.5 2.5V12zM19 12a7 7 0 0 1-.9 3.4l1.5 1.5A9 9 0 0 0 21 12a9 9 0 0 0-7-8.8v2.1A7 7 0 0 1 19 12zM4.3 3 3 4.3 7.7 9H3v6h4l5 4v-6.7l4.3 4.3c-.7.5-1.4.9-2.3 1.2v2.1a9 9 0 0 0 3.5-1.7l2.2 2.2 1.3-1.3L4.3 3zM12 5 9.9 6.9 12 9V5z"/></svg>',
  full: '<svg viewBox="0 0 24 24"><path d="M5 5h5v2H7v3H5V5zm9 0h5v5h-2V7h-3V5zM5 14h2v3h3v2H5v-5zm12 0h2v5h-5v-2h3v-3z"/></svg>',
  exit: '<svg viewBox="0 0 24 24"><path d="M8 5h2v5H5V8h3V5zm6 0h2v3h3v2h-5V5zM5 14h5v5H8v-3H5v-2zm9 0h5v2h-3v3h-2v-5z"/></svg>',
};
const VCTL = `<div class="vctl"><button class="vp" aria-label="Play / pause">${IC.pause}</button><input class="vs" type="range" min="0" max="1000" value="0" aria-label="Seek"><button class="vm" aria-label="Mute / unmute">${IC.vol}</button><button class="vf" aria-label="Full screen">${IC.full}</button></div>`;
function setupControls() {
  const w = $("#lbc .vwrap");
  if (!w) return;
  const v = w.querySelector("video"),
    p = w.querySelector(".vp"),
    sk = w.querySelector(".vs"),
    m = w.querySelector(".vm"),
    f = w.querySelector(".vf");
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  const sync = () => {
    p.innerHTML = v.paused ? IC.play : IC.pause;
    m.innerHTML = v.muted || v.volume === 0 ? IC.mute : IC.vol;
    f.innerHTML = fsEl() === w ? IC.exit : IC.full;
  };
  const toggle = () => (v.paused ? v.play().catch(() => {}) : v.pause());
  ["play", "pause", "volumechange"].forEach((ev) => v.addEventListener(ev, sync));
  v.addEventListener("timeupdate", () => {
    if (v.duration && !sk._drag) sk.value = (v.currentTime / v.duration) * 1000;
  });
  sk.addEventListener("input", () => {
    sk._drag = true;
    if (v.duration) v.currentTime = (sk.value / 1000) * v.duration;
  });
  sk.addEventListener("change", () => (sk._drag = false));
  p.onclick = toggle;
  v.onclick = toggle;
  m.onclick = () => {
    v.muted = !v.muted;
    if (!v.muted && v.volume === 0) v.volume = 1;
  };
  f.onclick = () => {
    if (fsEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else if (w.requestFullscreen) w.requestFullscreen().catch(() => {});
    else if (w.webkitRequestFullscreen) w.webkitRequestFullscreen();
    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); // iPhone Safari
  };
  ["fullscreenchange", "webkitfullscreenchange"].forEach((ev) => w.addEventListener(ev, sync));
  sync();
}
function startViewerVideo() {
  const v = $("#lbc video");
  if (!v) return;
  v.muted = false;
  v.play().catch(() => {
    v.muted = true; // browser blocked sound: start muted, viewer can unmute with the controls
    v.play().catch(() => {});
  });
}
function openViewer(list, i, mode) {
  vw = { list, i, mode };
  /* free the phone: hide + pause everything behind the viewer so the video gets all the power */
  document.body.classList.add("viewing");
  document.querySelectorAll("video").forEach((v) => {
    if (!v.closest("#lbc")) v.pause();
  });
  drawViewer();
  $("#lb").classList.add("on");
  startViewerVideo();
}
function stepViewer(d) {
  vw.i = (vw.i + d + vw.list.length) % vw.list.length;
  drawViewer();
}
function closeViewer() {
  $("#lb").classList.remove("on");
  $("#lbc").innerHTML = "";
  document.body.classList.remove("viewing");
  const rv = document.querySelector(".rcard.on video");
  if (rv) rv.play().catch(() => {});
}
$("#lbp").onclick = () => stepViewer(-1);
$("#lbn").onclick = () => stepViewer(1);
$("#lb").onclick = (e) => {
  if (e.target.id === "lb" || e.target.id === "lbx") closeViewer();
};
$("#lb").addEventListener(
  "wheel",
  (e) => {
    if (Date.now() - lastWheel < 650) return;
    lastWheel = Date.now();
    stepViewer(e.deltaY > 0 ? 1 : -1);
  },
  { passive: true },
);
let ty0 = 0;
$("#lb").addEventListener(
  "touchstart",
  (e) => {
    ty0 = e.touches[0].clientY;
  },
  { passive: true },
);
$("#lb").addEventListener("touchend", (e) => {
  const d = ty0 - e.changedTouches[0].clientY;
  if (Math.abs(d) > 60) stepViewer(d > 0 ? 1 : -1);
});
addEventListener("keydown", (e) => {
  if (!$("#lb").classList.contains("on")) return;
  const vv = $("#lbc video");
  if (vv && (e.key === " " || e.key === "m" || e.key === "f")) {
    e.preventDefault();
    const b = $("#lbc ." + (e.key === " " ? "vp" : e.key === "m" ? "vm" : "vf"));
    if (b) b.click();
    return;
  }
  if (e.key === "Escape" && !document.fullscreenElement) closeViewer();
  else if (["ArrowRight", "ArrowDown"].includes(e.key)) stepViewer(1);
  else if (["ArrowLeft", "ArrowUp"].includes(e.key)) stepViewer(-1);
});

/* ---------- featured reels: swipe carousel (mobile first) ---------- */
(function () {
  const track = $("#reels"),
    cards = [...track.children],
    n = cards.length,
    cs = $("#case");
  if (cs) cs.remove(); // project detail card removed
  const hint = $(".rsec .small");
  if (hint) hint.innerHTML = "Explore selected video projects &middot; swipe or use the arrows, tap a reel to watch";
  const wrap = document.createElement("div");
  wrap.className = "rwrap";
  track.parentNode.insertBefore(wrap, track);
  const mkBtn = (cls, ch, label) => {
    const b = document.createElement("button");
    b.className = "rarrow " + cls;
    b.innerHTML = ch;
    b.setAttribute("aria-label", label);
    return b;
  };
  const prev = mkBtn("rp", "&#8249;", "Previous reel"),
    next = mkBtn("rn", "&#8250;", "Next reel");
  wrap.append(prev, track, next);
  const dots = document.createElement("div");
  dots.className = "rdots";
  dots.innerHTML = cards
    .map((_, i) => `<i data-i="${i}"${i && DATA.reels[i].cat !== DATA.reels[i - 1].cat ? ' class="g"' : ""}></i>`)
    .join("");
  const groups = Object.keys(CATS).filter((k) => DATA.reels.some((r) => r.cat === k));
  const tabs = document.createElement("div");
  tabs.className = "rtabs";
  tabs.innerHTML = groups
    .map((k) => `<button data-k="${k}" style="--tc:${CATS[k].c}">${CATS[k].n}<small>${DATA.reels.filter((r) => r.cat === k).length}</small></button>`)
    .join("");
  wrap.insertAdjacentElement("beforebegin", tabs);
  tabs.onclick = (e) => {
    const b = e.target.closest("button");
    if (b) goTo(DATA.reels.findIndex((r) => r.cat === b.dataset.k));
  };
  $(".rcount").insertAdjacentElement("beforebegin", dots);
  const pad = (i) => String(i + 1).padStart(2, "0");
  let cur = -1,
    raf = 0;
  const loadVid = (c) => {
    const v = c.querySelector("video");
    if (v && !v.getAttribute("src")) {
      v.src = v.dataset.src + "#t=0.1";
      v.addEventListener("error", () => v.remove());
    }
    return v;
  };
  function setActive(i) {
    if (i === cur) return;
    cur = i;
    cards.forEach((c, k) => {
      const on = k === i;
      c.classList.toggle("on", on);
      if (Math.abs(k - i) <= 1) loadVid(c); // only the visible neighbours load
      const v = c.querySelector("video");
      if (!v) return;
      if (on) v.play().catch(() => {});
      else v.pause();
    });
    [...dots.children].forEach((d, k) => d.classList.toggle("on", k === i));
    const cat = DATA.reels[i].cat;
    dots.style.setProperty("--dc", (CATS[cat] || {}).c || "#ff3d81");
    [...tabs.children].forEach((b) => b.classList.toggle("on", b.dataset.k === cat));
    $("#rn").textContent = pad(i);
    $("#rtot").textContent = pad(n - 1);
    prev.disabled = i === 0;
    next.disabled = i === n - 1;
  }
  function goTo(i) {
    i = Math.max(0, Math.min(n - 1, i));
    const c = cards[i];
    track.scrollTo({
      left: c.offsetLeft - (track.clientWidth - c.offsetWidth) / 2,
      behavior: "smooth",
    });
  }
  function nearest() {
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0,
      bd = 1e9;
    cards.forEach((c, k) => {
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
      if (d < bd) {
        bd = d;
        best = k;
      }
    });
    return best;
  }
  track.addEventListener(
    "scroll",
    () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setActive(nearest()));
    },
    { passive: true },
  );
  prev.onclick = () => goTo(cur - 1);
  next.onclick = () => goTo(cur + 1);
  dots.onclick = (e) => {
    const d = e.target.closest("i");
    if (d) goTo(+d.dataset.i);
  };
  track.addEventListener("click", (e) => {
    const c = e.target.closest(".rcard");
    if (!c) return;
    const k = +c.dataset.i;
    if (k !== cur) return goTo(k); // tap a side card -> bring it to the centre
    const w = e.target.closest(".wr");
    if (w) {
      if (w.dataset.ig) window.open(w.dataset.ig, "_blank", "noopener");
      return;
    }
    openViewer(DATA.reels, k, "reel"); // tap the centre reel -> play with sound
  });
  addEventListener("keydown", (e) => {
    if ($("#lb").classList.contains("on")) return;
    const r = track.getBoundingClientRect();
    if (r.top > innerHeight * 0.6 || r.bottom < innerHeight * 0.4) return;
    if (e.key === "ArrowRight") goTo(cur + 1);
    else if (e.key === "ArrowLeft") goTo(cur - 1);
  });
  /* pause the preview when the section is off screen, resume when it is back */
  new IntersectionObserver(
    (es) => {
      const v = cards[cur] && cards[cur].querySelector("video");
      if (!v) return;
      if (es[0].isIntersecting) v.play().catch(() => {});
      else v.pause();
    },
    { threshold: 0.15 },
  ).observe(track);
  const start = () => {
    cur = -1;
    setActive(0);
  };
  start();
})();

/* ---------- service cards: hover (or tap on phones) reveals the list - no page opens ---------- */
$("#doors").onclick = (e) => {
  const d = e.target.closest(".door");
  if (!d || !matchMedia("(hover:none)").matches) return;
  const was = d.classList.contains("open");
  document.querySelectorAll(".door").forEach((x) => x.classList.toggle("open", x === d && !was));
};
$("#services .small").textContent = matchMedia("(hover:none)").matches
  ? "The creative services I offer \u00b7 tap a card to see what's inside"
  : "The creative services I offer \u00b7 hover a card to see what's inside";
function flash(cb) {
  const f = $("#flash2");
  f.classList.remove("go");
  void f.offsetWidth;
  f.classList.add("go");
  setTimeout(cb, 320);
}
function renderPage(i) {
  const s = DATA.services[i],
    p = $("#page");
  p.style.setProperty("--pc", s.c);
  $("#ptitle").textContent = s.n;
  $("#pdesc").textContent = s.desc || "";
  $("#pcount").textContent =
    s.items.length + (s.kind === "video" ? " videos" : " works");
  $("#pbody").className = "pbody " + s.kind;
  $("#pbody").innerHTML = s.items
    .map(
      (m, k) =>
        `<figure class="pc" data-k="${k}" style="animation-delay:${k * 70}ms"><img src="${m.img}" alt="${m.t}">${m.v ? `<video src="${m.v}" muted loop playsinline preload="none"></video><span class="play">&#9654;</span>` : ""}<figcaption>${m.t}</figcaption></figure>`,
    )
    .join("");
  $("#pbody")
    .querySelectorAll(".pc")
    .forEach((f) => {
      const v = f.querySelector("video");
      if (v) {
        f.onmouseenter = () => v.play().catch(() => {});
        f.onmouseleave = () => {
          v.pause();
          v.currentTime = 0;
        };
      }
      f.onclick = () => openViewer(s.items, +f.dataset.k, "");
    });
  p.scrollTop = 0;
}
let cp = -1;
function route() {
  const i = DATA.services.findIndex((s) => "#/" + s.slug === location.hash);
  if (i === cp) return;
  cp = i;
  flash(() => {
    if (i >= 0) {
      renderPage(i);
      $("#page").classList.add("on");
      document.body.classList.add("lock");
    } else {
      $("#page").classList.remove("on");
      document.body.classList.remove("lock");
      $("#pbody").innerHTML = "";
    }
  });
}
$("#pback").onclick = () => {
  location.hash = "#services";
};
addEventListener("hashchange", route);
route();

/* ---------- tools: logo wall (real app icons) ---------- */
const adobe = (bg, fg, t) =>
  `<svg viewBox="0 0 100 100" role="img"><rect width="100" height="100" rx="22" fill="${bg}"/><rect x="2.5" y="2.5" width="95" height="95" rx="20" fill="none" stroke="${fg}" stroke-width="2.4"/><text x="50" y="66" text-anchor="middle" font-family="'Adobe Clean','Myriad Pro','Segoe UI',Helvetica,Arial,sans-serif" font-weight="700" font-size="48" fill="${fg}" letter-spacing="-1">${t}</text></svg>`;
const LOGOS = {
  Ps: () => adobe("#001e36", "#31a8ff", "Ps"),
  Lr: () => adobe("#001e36", "#31a8ff", "Lr"),
  Pr: () => adobe("#00005b", "#9999ff", "Pr"),
  Ae: () => adobe("#00005b", "#9999ff", "Ae"),
  Ai: () => adobe("#330000", "#ff9a00", "Ai"),
  Cv: () =>
    `<svg viewBox="0 0 100 100" role="img"><defs><linearGradient id="cvg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#00c4cc"/><stop offset=".55" stop-color="#4d6bff"/><stop offset="1" stop-color="#7d2ae8"/></linearGradient></defs><circle cx="50" cy="50" r="50" fill="url(#cvg)"/><text x="50" y="62" text-anchor="middle" font-family="'Brush Script MT','Segoe Script','Snell Roundhand','Lucida Handwriting',cursive" font-style="italic" font-weight="700" font-size="33" fill="#fff">Canva</text></svg>`,
  Gp: () =>
    `<svg viewBox="0 0 100 100" role="img"><rect width="100" height="100" rx="22" fill="#000"/><g transform="translate(50 50) scale(.8)" fill="none" stroke="#fff" stroke-width="4.8"><rect x="-11" y="-37" width="22" height="47" rx="11" transform="rotate(0)"/><rect x="-11" y="-37" width="22" height="47" rx="11" transform="rotate(60)"/><rect x="-11" y="-37" width="22" height="47" rx="11" transform="rotate(120)"/><rect x="-11" y="-37" width="22" height="47" rx="11" transform="rotate(180)"/><rect x="-11" y="-37" width="22" height="47" rx="11" transform="rotate(240)"/><rect x="-11" y="-37" width="22" height="47" rx="11" transform="rotate(300)"/></g></svg>`,
  Gm: () =>
    `<svg viewBox="0 0 100 100" role="img"><rect width="100" height="100" rx="22" fill="#fff"/><defs><linearGradient id="gmg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#1c7dff"/><stop offset=".45" stop-color="#9b72cb"/><stop offset=".75" stop-color="#d96570"/><stop offset="1" stop-color="#f9ab00"/></linearGradient></defs><path d="M50 14C52 38 62 48 86 50 62 52 52 62 50 86 48 62 38 52 14 50 38 48 48 38 50 14z" fill="url(#gmg)"/></svg>`,
  Px: () =>
    `<svg viewBox="0 0 100 100" role="img"><rect width="100" height="100" rx="22" fill="#1b1b1b"/><g fill="none" stroke="#22b8cf" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"><path d="M50 16v68M50 16L27 38v14h23M50 16l23 22v14H50M27 52l23 22M73 52L50 74M27 52v18l23 14M73 52v18L50 84"/></g></svg>`,
  Cl: () =>
    `<svg viewBox="0 0 100 100" role="img"><rect width="100" height="100" rx="22" fill="#d97757"/><g transform="translate(50 50)" stroke="#fff" stroke-width="5.6" stroke-linecap="round"><line x1="0" y1="-9" x2="0" y2="-26" transform="rotate(0)"/><line x1="0" y1="-9" x2="0" y2="-19" transform="rotate(30)"/><line x1="0" y1="-9" x2="0" y2="-26" transform="rotate(60)"/><line x1="0" y1="-9" x2="0" y2="-19" transform="rotate(90)"/><line x1="0" y1="-9" x2="0" y2="-26" transform="rotate(120)"/><line x1="0" y1="-9" x2="0" y2="-19" transform="rotate(150)"/><line x1="0" y1="-9" x2="0" y2="-26" transform="rotate(180)"/><line x1="0" y1="-9" x2="0" y2="-19" transform="rotate(210)"/><line x1="0" y1="-9" x2="0" y2="-26" transform="rotate(240)"/><line x1="0" y1="-9" x2="0" y2="-19" transform="rotate(270)"/><line x1="0" y1="-9" x2="0" y2="-26" transform="rotate(300)"/><line x1="0" y1="-9" x2="0" y2="-19" transform="rotate(330)"/></g></svg>`,
  Cc: () =>
    `<svg viewBox="0 0 100 100" role="img"><rect width="100" height="100" rx="22" fill="#000"/><path d="M73 29H40L25 44v12l15 15h33L60 58H46l-5-5V47l5-5h14z" fill="#fff"/><path d="M66 36l9-7v14z" fill="#fff" opacity=".0"/></svg>`,
};
/* corrected brand logos (same artwork as images/tools/*.svg) */
Object.assign(LOGOS, {
  Cv: () => "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" role=\"img\"><defs><linearGradient id=\"cvg\" x1=\"3\" y1=\"21\" x2=\"21\" y2=\"3\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#00C4CC\"/><stop offset=\".5\" stop-color=\"#4D6BFF\"/><stop offset=\"1\" stop-color=\"#7D2AE8\"/></linearGradient></defs><circle cx=\"12\" cy=\"12\" r=\"12\" fill=\"#fff\"/><path d=\"M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zM6.962 7.68c.754 0 1.337.549 1.405 1.2.069.583-.171 1.097-.822 1.406-.343.171-.48.172-.549.069-.034-.069 0-.137.069-.206.617-.514.617-.926.548-1.508-.034-.378-.308-.618-.583-.618-1.2 0-2.914 2.674-2.674 4.629.103.754.549 1.646 1.509 1.646.308 0 .65-.103.96-.24.5-.264.799-.47 1.097-.8-.073-.885.704-2.046 1.851-2.046.515 0 .926.205.96.583.068.514-.377.582-.514.582s-.378-.034-.378-.17c-.034-.138.309-.07.275-.378-.035-.206-.24-.274-.446-.274-.72 0-1.131.994-1.029 1.611.035.275.172.549.447.549.205 0 .514-.31.617-.755.068-.308.343-.514.583-.514.102 0 .17.034.205.171v.138c-.034.137-.137.548-.102.651 0 .069.034.171.17.171.092 0 .436-.18.777-.459.117-.59.253-1.298.253-1.357.034-.24.137-.48.617-.48.103 0 .171.034.205.171v.138l-.136.617c.445-.583 1.097-.994 1.508-.994.172 0 .309.102.309.274 0 .103 0 .274-.069.446-.137.377-.309.96-.412 1.474 0 .137.035.274.207.274.171 0 .685-.206 1.096-.754l.007-.004c-.002-.068-.007-.134-.007-.202 0-.411.035-.754.104-.994.068-.274.411-.514.617-.514.103 0 .205.069.205.171 0 .035 0 .103-.034.137-.137.446-.24.857-.24 1.269 0 .24.034.582.102.788 0 .034.035.069.07.069.068 0 .548-.445.89-1.028-.308-.206-.48-.549-.48-.96 0-.72.446-1.097.858-1.097.343 0 .617.24.617.72 0 .308-.103.65-.274.96h.102a.77.77 0 0 0 .584-.24.293.293 0 0 1 .134-.117c.335-.425.83-.74 1.41-.74.48 0 .924.205.959.582.068.515-.378.618-.515.618l-.002-.002c-.138 0-.377-.035-.377-.172 0-.137.309-.068.274-.376-.034-.206-.24-.275-.446-.275-.686 0-1.13.891-1.028 1.611.034.275.171.583.445.583.206 0 .515-.308.652-.754.068-.274.343-.514.583-.514.103 0 .17.034.205.171 0 .069 0 .206-.137.652-.17.308-.171.48-.137.617.034.274.171.48.309.583.034.034.068.102.068.102 0 .069-.034.138-.137.138-.034 0-.068 0-.103-.035-.514-.205-.72-.548-.789-.891-.205.24-.445.377-.72.377-.445 0-.89-.411-.96-.926a1.609 1.609 0 0 1 .075-.649c-.203.13-.422.203-.623.203h-.17c-.447.652-.927 1.098-1.27 1.303a.896.896 0 0 1-.377.104c-.068 0-.171-.035-.205-.104-.095-.152-.156-.392-.193-.667-.481.527-1.145.805-1.453.805-.343 0-.548-.206-.582-.55v-.376c.102-.754.377-1.2.377-1.337a.074.074 0 0 0-.069-.07c-.24 0-1.028.824-1.166 1.373l-.103.445c-.068.309-.377.515-.582.515-.103 0-.172-.035-.206-.172v-.137l.046-.233c-.435.31-.87.508-1.075.508-.308 0-.48-.172-.514-.412-.206.274-.445.412-.754.412-.352 0-.696-.24-.862-.593-.244.275-.523.553-.852.764-.48.309-1.028.549-1.68.549-.582 0-1.097-.309-1.371-.583-.412-.377-.651-.96-.686-1.509-.205-1.68.823-3.84 2.4-4.8.378-.205.755-.343 1.132-.343zm9.77 3.291c-.104 0-.172.172-.172.343 0 .274.137.583.309.755a1.74 1.74 0 0 0 .102-.583c0-.343-.137-.515-.24-.515z\" fill=\"url(#cvg)\"/></svg>",
  Cc: () => "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\" role=\"img\"><defs></defs><rect width=\"100\" height=\"100\" rx=\"22\" fill=\"#000\"/><g transform=\"translate(17.60 17.60) scale(2.7)\"><path d=\"M24.189 6.442V2.671l-4.535 2.383V4.91c.002-1.505-1.078-2.411-2.638-2.411H2.64C.993 2.5 0 3.407 0 4.91V8.72L6.354 12 0 15.316v3.8C0 20.595 1 21.5 2.64 21.5h14.373c1.56 0 2.639-.907 2.639-2.382v-.197l4.536 2.409v-3.828L13.64 12 24.19 6.443zM9.982 13.873l7.797 4.083H2.157l7.825-4.083zm7.741-7.828l-7.742 4.057-7.825-4.057h15.567z\" fill=\"#fff\" fill-rule=\"evenodd\"/></g></svg>",
  Gp: () => "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\" role=\"img\"><defs></defs><rect width=\"100\" height=\"100\" rx=\"22\" fill=\"#10A37F\"/><g transform=\"translate(17.60 17.60) scale(2.7)\"><path d=\"M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z\" fill=\"#fff\" fill-rule=\"evenodd\"/></g></svg>",
  Cl: () => "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\" role=\"img\"><defs></defs><rect width=\"100\" height=\"100\" rx=\"22\" fill=\"#D97757\"/><g transform=\"translate(17.60 17.60) scale(2.7)\"><path d=\"M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z\" fill=\"#fff\" /></g></svg>",
  Px: () => "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\" role=\"img\"><defs></defs><rect width=\"100\" height=\"100\" rx=\"22\" fill=\"#1B1B1B\"/><g transform=\"translate(17.60 17.60) scale(2.7)\"><path d=\"M19.785 0v7.272H22.5V17.62h-2.935V24l-7.037-6.194v6.145h-1.091v-6.152L4.392 24v-6.465H1.5V7.188h2.884V0l7.053 6.494V.19h1.09v6.49L19.786 0zm-7.257 9.044v7.319l5.946 5.234V14.44l-5.946-5.397zm-1.099-.08l-5.946 5.398v7.235l5.946-5.234V8.965zm8.136 7.58h1.844V8.349H13.46l6.105 5.54v2.655zm-8.982-8.28H2.59v8.195h1.8v-2.576l6.192-5.62zM5.475 2.476v4.71h5.115l-5.115-4.71zm13.219 0l-5.115 4.71h5.115v-4.71z\" fill=\"#22B8CD\" fill-rule=\"nonzero\"/></g></svg>",
  Gm: () => "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\" role=\"img\"><defs><linearGradient id=\"gmg\" x1=\"0\" y1=\"24\" x2=\"24\" y2=\"0\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#1C7DFF\"/><stop offset=\".45\" stop-color=\"#9B72CB\"/><stop offset=\".78\" stop-color=\"#D96570\"/><stop offset=\"1\" stop-color=\"#F9AB00\"/></linearGradient></defs><rect width=\"100\" height=\"100\" rx=\"22\" fill=\"#fff\"/><g transform=\"translate(14.00 14.00) scale(3.0)\"><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"url(#gmg)\" /></g></svg>",
});
/* Want the official artwork? Put the files in images/tools/ named ps.png, lr.png, pr.png, ae.png, ai.png, cv.png, cc.png (or .svg) and they replace the built-in icons automatically. */
function toolLogoFallback(img) {
  if (img.src.endsWith(".png")) img.src = img.src.replace(/\.png$/, ".svg");
  else img.outerHTML = LOGOS[img.dataset.k]();
}
const TOOL_USE = {
  Ps: "Photo editing & retouching",
  Lr: "Colour correction & presets",
  Pr: "Reels & video editing",
  Ae: "Motion graphics & effects",
  Ai: "Logos & vector design",
  Cv: "Quick social media designs",
  Cc: "Fast short-form edits",
  Gp: "Ideas, captions & scripts",
  Gm: "Research & content ideas",
  Px: "Quick research",
  Cl: "Writing & planning",
};
const toolTile = (t, i) =>
  `<div class="tool" data-i="${i}" style="--tc:${t.c};--i:${i}"><span class="tlogo"><img src="images/tools/${t.k.toLowerCase()}.png" alt="" data-k="${t.k}" onerror="toolLogoFallback(this)"></span><span class="tt"><b class="tn">${t.n}</b><small class="tr">${TOOL_USE[t.k] || ""}</small></span><i class="tdot"></i></div>`;
const toolGroup = (cls, title, sub, g) => {
  const list = DATA.tools.map((t, i) => [t, i]).filter(([t]) => (t.g || "visual") === g);
  return `<div class="tgroup ${cls}"><div class="thead"><h3>${title}</h3><span>${sub}</span></div>${list.map(([t, i]) => toolTile(t, i)).join("")}</div>`;
};
$("#orbit").innerHTML =
  toolGroup("vis", "Visual Tools", "Design, photo &amp; video", "visual") +
  toolGroup("ai", "Gen AI", "Ideas, research &amp; writing", "ai");
/* the group box takes the colour of the tool you point at */
$("#orbit").addEventListener("mouseover", (e) => {
  const t = e.target.closest(".tool");
  if (t) t.closest(".tgroup").style.setProperty("--gc", t.style.getPropertyValue("--tc"));
});
$("#orbit").addEventListener("mouseout", (e) => {
  const g = e.target.closest(".tgroup");
  if (g && !g.contains(e.relatedTarget)) g.style.removeProperty("--gc");
});

/* ---------- motion cursor pack (desktop only) ---------- */
if (matchMedia("(hover:hover)").matches) {
  document.body.insertAdjacentHTML(
    "beforeend",
    '<div id="spot"></div><div id="ring"></div><div id="dot"></div>',
  );
  const ring = $("#ring"),
    dot = $("#dot"),
    spot = $("#spot");
  let mx = innerWidth / 2,
    my = innerHeight / 2,
    rx = mx,
    ry = my,
    sx = mx,
    sy = my,
    lx = mx,
    ly = my;
  const h1 = $(".hero h1");
  h1.innerHTML = [...h1.textContent]
    .map((c) => `<span>${c === " " ? "&nbsp;" : c}</span>`)
    .join("");
  const letters = [...h1.children],
    magnets = [
      ...document.querySelectorAll(
        "button,#lamp,.cta .btn", // social icons + nav links + logo are NOT magnetic (no shaking)
      ),
    ];
  addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.transform = `translate(${mx}px,${my}px)`;
    if (Math.hypot(mx - lx, my - ly) > 28) {
      lx = mx;
      ly = my;
      const s = document.createElement("span");
      s.className = "sp";
      s.textContent = "✦";
      s.style.cssText = `left:${mx}px;top:${my}px;color:${["var(--gold)", "#f0b44a", "#e9a5a5", "#3aa0ff", "#22c55e"][(Math.random() * 5) | 0]};--x:${(Math.random() - 0.5) * 70}px;--y:${20 + Math.random() * 50}px`;
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 1000);
    }
    if (scrollY < 900)
      letters.forEach((l) => {
        const r = l.getBoundingClientRect(),
          d = Math.hypot(
            mx - (r.left + r.width / 2),
            my - (r.top + r.height / 2),
          ),
          k = Math.max(0, 1 - d / 160);
        l.style.transform = `translateY(${-k * 22}px) scale(${1 + k * 0.3})`;
        l.style.color = k > 0.35 ? "var(--gold)" : "";
      });
    magnets.forEach((m) => {
      const r = m.getBoundingClientRect(),
        dx = mx - (r.left + r.width / 2),
        dy = my - (r.top + r.height / 2);
      m.style.translate =
        Math.hypot(dx, dy) < 90 ? `${dx * 0.35}px ${dy * 0.35}px` : "0 0";
      m.style.transition = "translate .25s";
    });
    const ax = mx / innerWidth - 0.5,
      ay = my / innerHeight - 0.5;
    $(".me").style.translate = `${ax * -30}px ${ay * -16}px`;
    $(".role").style.translate = `${ax * 14}px ${ay * 8}px`;
    ring.classList.toggle(
      "big",
      !!e.target.closest("a,button,#lamp,.door,.reel,.pc,.tool,.btn"),
    );
  });
  addEventListener("click", (e) => {
    const r = document.createElement("i");
    r.className = "rip";
    r.style.left = e.clientX + "px";
    r.style.top = e.clientY + "px";
    document.body.appendChild(r);
    setTimeout(() => r.remove(), 800);
  });
  (function loop() {
    rx += (mx - rx) * 0.15;
    ry += (my - ry) * 0.15;
    sx += (mx - sx) * 0.06;
    sy += (my - sy) * 0.06;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    spot.style.transform = `translate(${sx}px,${sy}px)`;
    requestAnimationFrame(loop);
  })();
}

/* ---------- creative journey: scroll moves the timeline, light follows ---------- */
let jp = 0,
  jidx = -1;
(function jLoop() {
  const sec = $("#jsec"),
    r = sec.getBoundingClientRect();
  document.body.classList.toggle("injr", r.top < 50 && r.bottom > 50);
  if (r.bottom > 0 && r.top < innerHeight) {
    const p = Math.max(
        0,
        Math.min(1, -r.top / (sec.offsetHeight - innerHeight)),
      ),
      items = [...$("#journey").children],
      n = items.length,
      ih = innerHeight * 0.36;
    jp += (p - jp) * 0.08;
    const pos = jp * (n - 1);
    const wh = $(".jwrap").clientHeight || innerHeight;
    $("#journey").style.transform =
      `translateY(${wh / 2 - (pos + 0.5) * ih}px)`;
    items.forEach((it, k) => {
      const f = 1 - Math.min(1, Math.abs(k - pos));
      it.style.opacity = 0.2 + 0.8 * f;
      it.style.transform = `translateX(${(1 - f) * 30}px) scale(${0.92 + 0.08 * f})`;
      it.classList.toggle("act", f > 0.6);
    });
    const idx = Math.round(pos),
      j = DATA.journey[idx];
    if (idx !== jidx) {
      jidx = idx;
      const y = $("#yr");
      y.textContent = j.y;
      y.classList.remove("roll");
      void y.offsetWidth;
      y.classList.add("roll");
      $(".jstick").style.setProperty("--jl", j.c);
      $("#jc").textContent =
        String(idx + 1).padStart(2, "0") + " / " + String(n).padStart(2, "0");
    }
    $("#jf").style.height = jp * 100 + "%";
    $(".jglow").style.setProperty("--gx", 28 + Math.sin(jp * 7) * 12 + "%");
    $(".jglow").style.setProperty("--gy", 18 + jp * 64 + "%");
  }
  requestAnimationFrame(jLoop);
})();

/* ---------- hero photo travels to About (one photo, moves as you scroll) ---------- */
(function () {
  const mv = $("#mover"),
    im = mv.querySelector("img"),
    slot = $("#slot"),
    ps = $("#pslot");
  let a,
    b,
    sm = 0,
    n = 0;
  const box = (el) => {
    let x = 0,
      y = 0,
      e = el;
    while (e) {
      x += e.offsetLeft;
      y += e.offsetTop;
      e = e.offsetParent;
    }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  };
  const ar = () => {
    if (im.naturalWidth)
      document.documentElement.style.setProperty(
        "--ar",
        im.naturalWidth / im.naturalHeight,
      );
  };
  const measure = () => {
    a = box(slot);
    b = box(ps);
  };
  if (im.complete) ar();
  else im.addEventListener("load", ar);
  addEventListener("load", () => {
    ar();
    measure();
  });
  addEventListener("resize", measure);
  const ease = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  (function loop() {
    if (!(n++ % 20)) measure();
    const mob = matchMedia("(max-width:800px)").matches,
      end = Math.max(1, b.y - innerHeight * 0.25),
      t = mob ? 0 : Math.max(0, Math.min(1, scrollY / end));
    sm += (t - sm) * 0.12;
    const e = ease(sm),
      L = (p, q) => p + (q - p) * e,
      bump = Math.sin(e * Math.PI);
    mv.style.width = L(a.w, b.w) + "px";
    mv.style.height = L(a.h, b.h) + "px";
    mv.style.transform = `translate(${L(a.x, b.x)}px,${L(a.y, b.y)}px) rotate(${-bump * 5}deg) scale(${1 + bump * 0.06})`;
    document.body.classList.toggle("landed", mob || sm > 0.96);
    requestAnimationFrame(loop);
  })();
})();

/* ---------- hero extras: focus cards, sparkles, chip parallax ---------- */
(function () {
  const fc = (x) => `<div class="stat"><b>${x.t}</b><span>${x.l}</span></div>`;
  $("#hl").innerHTML = DATA.focus.slice(0, 2).map(fc).join("");
  $("#hr").innerHTML =
    fc(DATA.focus[2]) + '<div class="pill"><i></i>Open to new projects</div>';
  $("#hdust").innerHTML = Array.from(
    { length: 16 },
    () =>
      `<i style="left:${Math.random() * 100}%;top:${20 + Math.random() * 80}%;font-size:${8 + Math.random() * 10}px;animation-delay:${-Math.random() * 10}s;animation-duration:${8 + Math.random() * 8}s">&#10022;</i>`,
  ).join("");
  addEventListener("mousemove", (e) => {
    const x = e.clientX / innerWidth - 0.5,
      y = e.clientY / innerHeight - 0.5;
    document.querySelectorAll(".chip").forEach((c) => {
      const d = +c.dataset.d;
      c.style.translate = `${x * d}px ${y * d}px`;
    });
    $(".halo").style.translate = `${x * -24}px ${y * -16}px`;
  });
})();

/* ===== TOOLS: click a logo -> background becomes that software ===== */
const FR =
  '<rect x="20" y="20" width="760" height="410" rx="16" fill="#0a0d16" stroke="currentColor" stroke-opacity=".7" stroke-width="2"/><circle cx="46" cy="42" r="5" fill="#ff5f57"/><circle cx="64" cy="42" r="5" fill="#febc2e"/><circle cx="82" cy="42" r="5" fill="#28c840"/><path d="M20 60H780" stroke="currentColor" stroke-opacity=".3"/>';
const GR = (id) =>
  `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="currentColor"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>`;
const PAL = [
  "currentColor",
  "#ec4899",
  "#06b6d4",
  "#f59e0b",
  "#22c55e",
  "#7c3aed",
];
const SCENES = {
  Ps: () =>
    FR +
    GR("gA") +
    `<g fill="currentColor" opacity=".55">${[76, 112, 148, 184, 220].map((y) => `<rect x="36" y="${y}" width="26" height="26" rx="6"/>`).join("")}</g><rect x="80" y="76" width="470" height="334" rx="8" fill="url(#gA)"/><path d="M80 370L190 240 270 310 370 180 550 350V410H80Z" fill="#0a0d16" opacity=".6"/><circle cx="460" cy="140" r="34" fill="#fff" opacity=".75"/><path id="pS" d="M120 150C200 90 280 210 360 130S480 100 520 190" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="560" stroke-dashoffset="560"><animate attributeName="stroke-dashoffset" values="560;0;0;560" keyTimes="0;.6;.9;1" dur="4s" repeatCount="indefinite"/></path><circle r="10" fill="none" stroke="#fff" stroke-width="2.5"><animateMotion dur="4s" repeatCount="indefinite" keyPoints="0;1;1;0" keyTimes="0;.6;.9;1" calcMode="linear"><mpath href="#pS"/></animateMotion></circle>${[0, 1, 2, 3].map((i) => `<rect x="572" y="${82 + i * 80}" width="188" height="68" rx="10" fill="currentColor" opacity="${i == 1 ? 0.5 : 0.16}"/><rect x="582" y="${92 + i * 80}" width="48" height="48" rx="6" fill="url(#gA)"/><rect x="644" y="${104 + i * 80}" width="100" height="8" rx="4" fill="#fff" opacity=".5"/><rect x="644" y="${122 + i * 80}" width="60" height="6" rx="3" fill="#fff" opacity=".3"/>`).join("")}`,
  Lr: () =>
    FR +
    GR("gB") +
    `<rect x="40" y="76" width="480" height="270" rx="8" fill="url(#gB)"/><circle cx="380" cy="150" r="46" fill="#fff" opacity=".5"/><path d="M40 300L180 200 280 280 380 210 520 320V346H40Z" fill="#0a0d16" opacity=".55"/><polygon points="560,170 580,120 610,90 640,140 670,100 700,150 740,170" fill="currentColor" opacity=".55"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M560 ${200 + i * 32}H750" stroke="#fff" stroke-opacity=".3" stroke-width="3"/><circle cx="600" cy="${200 + i * 32}" r="8" fill="currentColor"><animate attributeName="cx" values="${600 + i * 10};740;580;${600 + i * 10}" dur="${3 + i * 0.7}s" repeatCount="indefinite"/></circle>`).join("")}${[0, 1, 2, 3, 4].map((i) => `<rect x="${40 + i * 96}" y="362" width="88" height="54" rx="6" fill="url(#gB)" opacity="${i == 2 ? 1 : 0.5}"/>`).join("")}`,
  Pr: () =>
    FR +
    GR("gC") +
    `<rect x="40" y="76" width="380" height="190" rx="8" fill="url(#gC)"/><path d="M200 140L252 171 200 202Z" fill="#fff" opacity=".9"/><rect x="440" y="76" width="320" height="190" rx="8" fill="currentColor" opacity=".1"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="456" y="${96 + i * 34}" width="${200 - i * 20}" height="8" rx="4" fill="#fff" opacity=".35"/>`).join("")}${[
      [60, 150],
      [240, 200],
      [100, 120],
      [330, 180],
    ]
      .map(
        (c, i) =>
          `<rect x="${c[0]}" y="${290 + i * 30}" width="${c[1]}" height="22" rx="5" fill="${PAL[i]}" opacity=".85"/><rect x="${c[0] + c[1] + 12}" y="${290 + i * 30}" width="${120 + i * 30}" height="22" rx="5" fill="${PAL[i + 2]}" opacity=".6"/>`,
      )
      .join(
        "",
      )}<g><rect width="3" height="140" y="276" fill="#fff"/><path d="M-7 276H10L1.5 290Z" fill="#fff"/><animateTransform attributeName="transform" type="translate" values="50 0;750 0" dur="5s" repeatCount="indefinite"/></g>`,
  Ae: () =>
    FR +
    GR("gD") +
    `<rect x="40" y="76" width="400" height="230" rx="8" fill="url(#gD)" opacity=".9"/><circle cy="190" fill="#fff" opacity=".85"><animate attributeName="cx" values="100;380;100" dur="4s" repeatCount="indefinite"/><animate attributeName="r" values="18;48;18" dur="4s" repeatCount="indefinite"/></circle><g transform="translate(240 190)"><rect x="-34" y="-34" width="68" height="68" rx="12" fill="none" stroke="#fff" stroke-width="4"><animateTransform attributeName="transform" type="rotate" values="0;360" dur="6s" repeatCount="indefinite"/></rect></g><rect x="460" y="76" width="300" height="230" rx="8" fill="currentColor" opacity=".1"/>${[0, 1, 2, 3].map((i) => `<rect x="40" y="${324 + i * 24}" width="720" height="18" rx="4" fill="currentColor" opacity=".12"/><rect x="${70 + i * 50}" y="${324 + i * 24}" width="${300 - i * 30}" height="18" rx="4" fill="currentColor" opacity=".5"/><rect x="${200 + i * 60}" y="${327 + i * 24}" width="10" height="10" fill="#fff" transform="rotate(45 ${205 + i * 60} ${332 + i * 24})"/>`).join("")}<g><rect width="3" height="110" y="320" fill="#fff"/><animateTransform attributeName="transform" type="translate" values="60 0;740 0" dur="4.5s" repeatCount="indefinite"/></g>`,
  Ai: () =>
    FR +
    `<rect x="80" y="76" width="440" height="334" rx="6" fill="#f2f2f6"/><path d="M130 330C150 120 260 110 300 220S420 340 480 130" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-dasharray="700" stroke-dashoffset="700"><animate attributeName="stroke-dashoffset" values="700;0;0;700" keyTimes="0;.6;.9;1" dur="4.5s" repeatCount="indefinite"/></path>${[
      [130, 330],
      [300, 220],
      [480, 130],
    ]
      .map(
        (p, i) =>
          `<rect x="${p[0] - 6}" y="${p[1] - 6}" width="12" height="12" fill="#fff" stroke="currentColor" stroke-width="2"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${0.15 + i * 0.2};${0.25 + i * 0.2};.9;1" dur="4.5s" repeatCount="indefinite"/></rect>`,
      )
      .join(
        "",
      )}<path d="M300 220L360 160M300 220L240 280" stroke="currentColor" stroke-dasharray="4 4"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${560 + (i % 3) * 66}" y="${90 + Math.floor(i / 3) * 66}" width="56" height="56" rx="10" fill="${PAL[i]}" opacity=".85"/>`).join("")}`,
  Cv: () =>
    FR +
    [0, 1, 2, 3, 4, 5]
      .map((i) => {
        const x = 60 + (i % 3) * 240,
          y = 84 + Math.floor(i / 3) * 170;
        return `<g transform="translate(${x} ${y})"><rect width="220" height="150" rx="14" fill="${PAL[i]}" opacity=".8"/><circle cx="50" cy="50" r="22" fill="#fff" opacity=".7"/><rect x="90" y="40" width="100" height="10" rx="5" fill="#fff" opacity=".8"/><rect x="90" y="60" width="70" height="8" rx="4" fill="#fff" opacity=".5"/><animateTransform attributeName="transform" type="translate" values="${x} ${y};${x} ${y - 12};${x} ${y}" dur="${2.5 + i * 0.4}s" repeatCount="indefinite"/></g>`;
      })
      .join(""),
  Cc: () =>
    FR +
    GR("gE") +
    `<rect x="320" y="76" width="160" height="236" rx="22" fill="url(#gE)"/><path d="M380 170L424 194 380 218Z" fill="#fff"/>${[0, 1, 2].map((i) => `<rect x="${60 + i * 30}" y="${332 + i * 26}" width="${200 + i * 60}" height="20" rx="5" fill="${PAL[i]}" opacity=".8"/><rect x="${300 + i * 80}" y="${332 + i * 26}" width="${160 + i * 40}" height="20" rx="5" fill="${PAL[i + 3]}" opacity=".6"/>`).join("")}<g><rect width="3" height="96" y="324" fill="#fff"/><animateTransform attributeName="transform" type="translate" values="50 0;740 0" dur="4.5s" repeatCount="indefinite"/></g>`,
};


/* ===== TESTIMONIALS: colourful rows, speed up while you scroll ===== */
const TG = [
  ["#7c3aed", "#ec4899"],
  ["#06b6d4", "#3b82f6"],
  ["#f97316", "#ef4444"],
  ["#10b981", "#14b8a6"],
  ["#f59e0b", "#f43f5e"],
  ["#8b5cf6", "#06b6d4"],
];
const tcard = (t, i) => {
  const g = TG[i % 6];
  return `<div class="tcard" style="--g1:${g[0]};--g2:${g[1]}"><span class="qm">&ldquo;</span><div class="who"><i class="av">${t.n[0]}</i><div><b>${t.n}</b><small>${t.r || ""}</small></div></div><p>${t.d}</p><div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div></div>`;
};
const setA = DATA.testimonials.map(tcard).join(""),
  setB = DATA.testimonials
    .slice()
    .reverse()
    .map((t, i) => tcard(t, i + 2))
    .join("");
if (DATA.testimonials.length) {
  $("#mt1").innerHTML = setA + setA;
  $("#mt2").innerHTML = setB + setB;
} else {
  $("#testimonials").remove();
}
(function () {
  let last = scrollY,
    vel = 0;
  (function loop() {
    vel += (scrollY - last - vel) * 0.12;
    last = scrollY;
    const rate = 1 + Math.max(-7, Math.min(7, vel * 0.4));
    document.querySelectorAll(".mtrack").forEach((t) => {
      const a = t.getAnimations()[0];
      if (a) a.playbackRate = rate;
    });
    requestAnimationFrame(loop);
  })();
})();

/* ===== CONTACT (clickable) ===== */
/* the inquiry form opens WhatsApp (+91 85318 65679) with the message filled in */
const cform = $("#cform");
cform.removeAttribute("method");
cform.removeAttribute("enctype");
cform.addEventListener("submit", (e) => {
  e.preventDefault();
  const v = (id) => ($(id).value || "").trim();
  const lines = [
    "Hello Ahamed, I'd like to make an inquiry.",
    "",
    "Name: " + v("#f1"),
    "Email: " + v("#f2"),
  ];
  if (v("#f3")) lines.push("Service needed: " + v("#f3"));
  if (v("#f4")) lines.push("", v("#f4"));
  const url = "https://wa.me/" + C.phone.replace(/\D/g, "") + "?text=" + encodeURIComponent(lines.join("\n"));
  window.open(url, "_blank", "noopener");
});
const clink = (i, l, v, href) =>
  `<li><i>${i}</i><div><small>${l}</small><a href="${href}">${v}</a></div></li>`;
$("#clist").innerHTML =
  clink("&#9993;", "Email", C.email, "mailto:" + C.email) +
  clink("&#9742;", "Phone / WhatsApp", C.phone, tel(C.phone)) +
  clink("&#9742;", "Bahrain Phone", C.bahrain, tel(C.bahrain));
$("#fcontact").innerHTML =
  `<a href="mailto:${C.email}">${C.email}</a><a href="${tel(C.phone)}">Phone: ${C.phone}</a><a href="${tel(C.bahrain)}">Bahrain Phone: ${C.bahrain}</a>`;

/* ===== CERTIFICATES ===== */
const CCOL = ["#7c3aed", "#06b6d4", "#f59e0b", "#ec4899", "#22c55e", "#ff6a3d"];
$("#certs").innerHTML = DATA.certificates
  .map(
    (c, i) =>
      `<div class="cert rv" data-i="${i}" style="--cc:${CCOL[i % 6]}">${c.sample ? '<b class="rib">SAMPLE</b>' : ""}<div class="cimg">${c.img ? `<img src="${c.img}" alt="${c.t}">` : `<div class="sheet"><i>&#10022;</i><u>CERTIFICATE</u><em>of Achievement</em><span></span><span></span></div>`}</div><div class="meta"><h4>${c.t}</h4><span>${c.org || ""}${c.year ? " &middot; " + c.year : ""}</span>${c.img ? "<em>View certificate &#8599;</em>" : c.pdf ? "<em>Open PDF &#8599;</em>" : ""}</div></div>`,
  )
  .join("");
document.querySelectorAll(".cert.rv").forEach((el) => io.observe(el));
document.querySelectorAll(".cert").forEach((el) => {
  const c = DATA.certificates[+el.dataset.i];
  el.onmousemove = (e) => {
    const r = el.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width - 0.5,
      y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-6px)`;
  };
  el.onmouseleave = () => {
    el.style.transform = "";
  };
  el.onclick = () => {
    if (c.img) {
      const list = DATA.certificates
        .filter((k) => k.img)
        .map((k) => ({
          t: k.t + (k.org ? " - " + k.org : ""),
          img: k.img,
          v: "",
        }));
      openViewer(
        list,
        list.findIndex((k) => k.img === c.img),
        "",
      );
    } else if (c.pdf) window.open(c.pdf, "_blank");
  };
});


/* ===== BRANDS ===== */
const BEXT = ["png", "jpg", "jpeg", "webp", "svg"];
function brandLogoFallback(img) {
  const k = (+img.dataset.k || 0) + 1; // try the next file type, then fall back to the initials
  if (k < BEXT.length) {
    img.dataset.k = k;
    img.src = img.dataset.base + "." + BEXT[k];
  } else img.outerHTML = `<i>${img.dataset.ini}</i>`;
}
$("#bgrid").innerHTML = DATA.brands
  .map((b, i) => {
    const ini = b.n.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
    const base = (b.logo || "").replace(/\.(png|jpe?g|webp|svg)$/i, "");
    return `<div class="brand rv" style="--bc:${CCOL[i % 6]};--d:${i * 0.07}s"><span class="blogo">${base ? `<img src="${base}.png" data-base="${base}" data-k="0" data-ini="${ini}" alt="${b.n}" loading="lazy" onerror="brandLogoFallback(this)">` : `<i>${ini}</i>`}</span><b>${b.n}</b><small>${b.s || ""}</small></div>`;
  })
  .join("");
document.querySelectorAll(".brand.rv").forEach((el) => io.observe(el));

/* ---------- mobile menu ---------- */
(() => {
  const btn = document.getElementById("menu"),
    nav = document.querySelector("header nav");
  if (!btn || !nav) return;
  const set = (on) => {
    nav.classList.toggle("open", on);
    document.body.classList.toggle("menu-open", on);
    btn.classList.toggle("on", on);
    btn.setAttribute("aria-expanded", on);
    btn.setAttribute("aria-label", on ? "Close menu" : "Open menu");
  };
  btn.addEventListener("click", () => set(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => e.target.closest("a") && set(false));
  addEventListener("keydown", (e) => e.key === "Escape" && set(false));
  addEventListener("resize", () => innerWidth > 800 && set(false));
})();

/* ---------- nav bar: dark background + white text once the page is scrolled ---------- */
(() => {
  const on = () => document.body.classList.toggle("scrolled", scrollY > 60);
  addEventListener("scroll", on, { passive: true });
  on();
})();


/* ---------- background scenes for the Gen AI tools ---------- */
Object.assign(SCENES, {
  Gp: () =>
    FR +
    `<g fill="currentColor"><rect x="440" y="78" width="300" height="42" rx="21" opacity=".45"/><rect x="60" y="140" width="${1}" height="1"/><rect x="60" y="136" width="20" height="20" rx="10"/><rect x="92" y="136" width="330" height="14" rx="7" opacity=".5"><animate attributeName="width" values="0;330;330" dur="3.2s" repeatCount="indefinite"/></rect><rect x="92" y="162" width="270" height="14" rx="7" opacity=".4"><animate attributeName="width" values="0;0;270;270" dur="3.2s" repeatCount="indefinite"/></rect><rect x="92" y="188" width="300" height="14" rx="7" opacity=".32"><animate attributeName="width" values="0;0;0;300;300" dur="3.2s" repeatCount="indefinite"/></rect><rect x="440" y="250" width="260" height="42" rx="21" opacity=".45"/></g><rect x="60" y="360" width="680" height="44" rx="22" fill="none" stroke="currentColor" stroke-opacity=".6" stroke-width="2"/><circle cx="716" cy="382" r="14" fill="currentColor"/>`,
  Gm: () =>
    FR +
    GR("gG") +
    `<path d="M400 90C410 190 450 230 560 240 450 250 410 290 400 390 390 290 350 250 240 240 350 230 390 190 400 90z" fill="url(#gG)" opacity=".8"><animateTransform attributeName="transform" type="rotate" values="0 400 240;12 400 240;0 400 240" dur="6s" repeatCount="indefinite"/></path><g fill="currentColor" opacity=".6">${[[130, 130, 14], [650, 150, 10], [170, 340, 9], [620, 330, 16]].map(([x, y, r]) => `<path d="M${x} ${y - r}C${x + 2} ${y - 3} ${x + 3} ${y - 2} ${x + r} ${y} ${x + 3} ${y + 2} ${x + 2} ${y + 3} ${x} ${y + r} ${x - 2} ${y + 3} ${x - 3} ${y + 2} ${x - r} ${y} ${x - 3} ${y - 2} ${x - 2} ${y - 3}z"/>`).join("")}</g>`,
  Px: () =>
    FR +
    `<rect x="120" y="86" width="560" height="50" rx="25" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="152" cy="111" r="9" fill="none" stroke="currentColor" stroke-width="3"/><path d="M159 118l9 9" stroke="currentColor" stroke-width="3"/><g fill="currentColor">${[0, 1, 2].map((i) => `<rect x="${120 + i * 190}" y="170" width="170" height="64" rx="12" opacity=".3"/>`).join("")}<rect x="120" y="262" width="520" height="14" rx="7" opacity=".5"><animate attributeName="width" values="0;520;520" dur="3s" repeatCount="indefinite"/></rect><rect x="120" y="290" width="440" height="14" rx="7" opacity=".4"><animate attributeName="width" values="0;0;440;440" dur="3s" repeatCount="indefinite"/></rect><rect x="120" y="318" width="360" height="14" rx="7" opacity=".3"><animate attributeName="width" values="0;0;0;360;360" dur="3s" repeatCount="indefinite"/></rect></g>`,
  Cl: () =>
    FR +
    `<g fill="currentColor"><rect x="150" y="90" width="500" height="300" rx="10" opacity=".14"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="180" y="${118 + i * 40}" width="${440 - (i % 3) * 70}" height="13" rx="6.5" opacity="${0.5 - i * 0.04}"><animate attributeName="width" values="0;${440 - (i % 3) * 70};${440 - (i % 3) * 70}" dur="3.6s" begin="${i * 0.35}s" repeatCount="indefinite"/></rect>`).join("")}</g><g stroke="currentColor" stroke-width="5" stroke-linecap="round" transform="translate(690 120)">${[0, 1, 2, 3, 4, 5].map((i) => `<line x1="0" y1="-6" x2="0" y2="-18" transform="rotate(${i * 60})"/>`).join("")}<animateTransform attributeName="transform" type="rotate" from="0 690 120" to="360 690 120" dur="8s" repeatCount="indefinite" additive="sum"/></g>`,
});
