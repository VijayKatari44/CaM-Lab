/* Builds every page from content.js and publications.js.
   You normally do NOT need to edit this file. */

(function () {
  const S = SITE;
  const page = document.body.dataset.page;
  const PUBS = (typeof PUBLICATIONS !== "undefined" ? PUBLICATIONS : []).slice().sort((a, b) => b.year - a.year);

  const NAV = [
    ["index.html", "Home", "home"],
    ["research.html", "Research", "research"],
    ["publications.html", "Publications", "publications"],
    ["lshms.html", "LSHMS", "lshms"],
    ["group.html", "Group", "group"],
    ["grouplife.html", "Group Life", "grouplife"],
    ["contact.html", "Contact", "contact"],
  ];
  const lifeEvents = (S.groupLife || []).filter((e) => e.photos && e.photos.length);
  // Hide the Group Life link until there are photos (but keep it while on that page)
  if (!lifeEvents.length && page !== "grouplife") NAV.splice(NAV.findIndex((n) => n[2] === "grouplife"), 1);

  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ext = 'target="_blank" rel="noopener"';
  const labA = S.labLink ? `<a href="${S.labLink}" target="_blank" rel="noopener">${esc(S.labName)}</a>` : esc(S.labName);
  const sec = (title, body) => (body ? `<section class="sec"><h2>${title}</h2><div>${body}</div></section>` : "");
  const entries = (list, a, b) =>
    list.length ? `<ul class="entries">${list.map((x) => `<li><span>${x[a]}, <span class="where">${x[b]}</span></span><span class="when">${esc(x.years)}</span></li>`).join("")}</ul>` : "";

  const bold = (a) => esc(a).replace(/(B\.? ?Biswal|Basudev Biswal)/g, "<b>$1</b>");
  const pubItem = (p, n) => {
    const t = p.link ? `<a href="${p.link}" ${ext}>${esc(p.title)}</a>` : esc(p.title);
    return `<li><span class="n">${n}.</span><div><div class="pub-title">${t}</div><div class="pub-meta">${bold(p.authors)}. <i>${esc(p.journal)}</i>, ${p.year}.</div></div></li>`;
  };

  const ICON = {
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
  };

  function shortLabName() { return S.labName.replace(/^.*\((.*)\).*$/, "$1"); }

  /* ---------- Header & footer ---------- */
  document.getElementById("header").innerHTML = `
    <div class="wrap">
      <a class="brand" href="index.html">
        ${S.logo ? `<img class="logo" src="${S.logo}" alt="IIT Bombay">` : ""}
        <span><span class="t1">${esc(S.name)}</span>
        <span class="t2">${esc(S.department)} · IIT Bombay</span></span>
      </a>
      <nav>${NAV.map(([h, l, id]) => `<a href="${h}" class="${id === page ? "active" : ""}">${l}</a>`).join("")}</nav>
    </div>`;

  document.getElementById("footer").innerHTML = `
    <div class="wrap">
      <span>${labA}, ${esc(S.department)}, ${esc(S.institute)}</span>
      <span><a href="contact.html">Contact</a><span class="sep">·</span><a href="#top">Back to top ↑</a></span>
    </div>
    <div class="bottom"><div class="wrap">
      <span>© ${new Date().getFullYear()} ${esc(S.name)}. All rights reserved.</span>
      ${S.developer && S.developer.name ? `<span>Developed by ${S.developer.link ? `<a href="${S.developer.link}" ${ext}>${esc(S.developer.name)}</a>` : esc(S.developer.name)}</span>` : ""}
      ${S.lastUpdated ? `<span>Last updated: ${esc(S.lastUpdated)}</span>` : ""}
    </div></div>`;

  const navLabel = (NAV.find((n) => n[2] === page) || [])[1];
  document.title = page === "home" ? `${S.name} | IIT Bombay` : `${navLabel} | ${S.name}`;

  const band = document.getElementById("hero");
  band.className = "band";
  const main = document.getElementById("main");
  main.className = "wrap";
  const title = (h, lead) => (band.innerHTML = `<div class="wrap"><h1>${h}</h1>${lead ? `<p class="lead">${lead}</p>` : ""}</div>`);

  function groupSummary() {
    const words = S.groupOrder
      .map((g) => [g, S.people.filter((p) => p.group === g).length])
      .filter(([, n]) => n)
      .map(([g, n]) => `${n} ${n === 1 ? g.replace(/s$/, "") : g}`);
    const list = words.length > 1 ? words.slice(0, -1).join(", ") + " and " + words[words.length - 1] : words[0];
    return `The group currently has ${list}.`;
  }

  /* ================= HOME ================= */
  if (page === "home") {
    band.innerHTML = `
      <div class="wrap profile">
        <img src="${S.photo}" alt="${esc(S.name)}">
        <div>
          ${S.area ? `<div class="kicker">${esc(S.area)}</div>` : ""}
          <h1>${esc(S.name)}</h1>
          <p class="role">${esc(S.position)}, ${esc(S.department)}<br>${esc(S.institute)}</p>
          <p class="lab">Head, ${labA}</p>
          <div class="contact-line">
            <span>${ICON.mail}<a href="contact.html">Send a message</a></span>
            <span>${ICON.phone}${esc(S.phone)}</span>
            <span>${ICON.pin}<a href="${S.mapLink}" ${ext}>${esc(S.office.split(",")[0])}, Civil Engineering</a></span>
          </div>
          <div class="profile-links">${S.links.map((l) => `<a href="${l.url}" ${ext}>${esc(l.label)}</a>`).join("")}</div>
        </div>
      </div>`;

    main.innerHTML = `
      ${sec("Biography", S.bio.map((p) => `<p>${p}</p>`).join(""))}
      ${sec("Research Interests", S.interests.length ? `<div class="pills">${S.interests.map((i) => `<span class="pill">${i}</span>`).join("")}</div>` : "")}
      ${sec("News", S.news.length ? `<ul class="news">${S.news.map((n) => `<li><span class="date">${esc(n.date)}</span><span>${n.text}</span></li>`).join("")}</ul>` : "")}
      ${sec("Recent Publications", S.homePublications ? `<ol class="pubs compact">${PUBS.slice(0, S.homePublications).map((p, i) => pubItem(p, i + 1)).join("")}</ol><p class="more"><a href="publications.html">All ${PUBS.length} publications →</a></p>` : "")}
      ${sec("Research Group", S.people.length ? `<p>${groupSummary()}</p><p class="more"><a href="group.html">Meet the group →</a></p>` : "")}
      ${sec("Appointments", entries(S.appointments, "position", "place"))}
      ${sec("Education", entries(S.education, "degree", "place"))}
      ${sec("Fellowships", S.fellowships.length ? `<ul class="bullets">${S.fellowships.map((f) => `<li>${f}</li>`).join("")}</ul>` : "")}
      ${sec("Contact", `<p>${esc(S.office)}<br>Phone: ${esc(S.phone)}</p><p class="more"><a href="contact.html">Send a message →</a></p>`)}
    `;
  }

  /* ================= RESEARCH ================= */
  if (page === "research") {
    title("Research", S.researchIntro);
    main.innerHTML = `
      ${sec("Themes", S.researchThemes.map((t, i) => `<div class="theme"><span class="no">${String(i + 1).padStart(2, "0")}</span><div><h3>${t.title}</h3><p>${t.text}</p></div></div>`).join(""))}
      ${sec("Sponsored Projects", S.projects.length ? `<ul class="entries">${S.projects.map((p) => `<li><span><b>${p.title}</b>, <span class="where">${p.agency}${p.role ? " (" + p.role + ")" : ""}</span></span><span class="when">${p.years}</span></li>`).join("")}</ul>` : "")}
    `;
  }

  /* ================= PUBLICATIONS ================= */
  if (page === "publications") {
    title("Publications", `Journal articles and conference contributions. For the complete and up-to-date record, see <a href="${S.links[0].url}" ${ext}>Google Scholar</a>.`);
    main.innerHTML = `
      <div style="padding-top:36px">
        <div class="pub-tools">
          <input id="q" class="search" type="search" placeholder="Search by title, author, journal or year">
          <span id="count" class="count"></span>
        </div>
        <div class="years" id="years"></div>
        <div id="list"></div>
      </div>`;
    const draw = () => {
      const q = document.getElementById("q").value.trim().toLowerCase();
      const hits = PUBS.filter((p) => !q || `${p.title} ${p.authors} ${p.journal} ${p.year}`.toLowerCase().includes(q));
      let html = "", year = null, n = hits.length;
      hits.forEach((p) => {
        if (p.year !== year) { html += (year === null ? "" : "</ol>") + `<div class="year-head" id="y${p.year}">${p.year}<small>${hits.filter((h) => h.year === p.year).length} papers</small></div><ol class="pubs">`; year = p.year; }
        html += pubItem(p, n--);
      });
      const ys = [...new Set(hits.map((p) => p.year))];
      document.getElementById("years").innerHTML = ys.length > 1 ? `<span class="muted">Jump to:</span> ${ys.map((y) => `<a href="#y${y}">${y}</a>`).join("")}` : "";
      document.getElementById("list").innerHTML = hits.length ? html + "</ol>" : `<p class="muted" style="margin-top:24px">No matching publications.</p>`;
      document.getElementById("count").textContent = `${hits.length} of ${PUBS.length} publications`;
    };
    document.getElementById("q").addEventListener("input", draw);
    draw();
  }

  /* ================= GROUP ================= */
  if (page === "group") {
    band.innerHTML = `<div class="wrap band-split"><div><h1>Research Group</h1><p class="lead">${labA}, Department of Civil Engineering, IIT Bombay.</p></div>${S.labLogo ? (S.labLink ? `<a href="${S.labLink}" ${ext} title="CAM Group website"><img class="lab-logo" src="${S.labLogo}" alt="CAM Group"></a>` : `<img class="lab-logo" src="${S.labLogo}" alt="CAM Group">`) : ""}</div>`;

    const person = (p) => {
      const img = p.photo ? `<img src="${p.photo}" alt="${esc(p.name)}">` : `<div class="noimg">${esc(p.name.replace(/^Dr\.?\s*/, "")[0])}</div>`;
      const links = [p.email && `<a href="mailto:${esc(p.email)}">Email</a>`, p.link && `<a href="${p.link}" ${ext}>Website</a>`].filter(Boolean).join("");
      return `<div class="person">${img}<div>
        <h3>${esc(p.name)}</h3>
        ${p.since ? `<div class="meta">Joined ${esc(p.since)}</div>` : ""}
        ${p.topic ? `<div class="topic">${p.topic}</div>` : ""}
        ${links ? `<div class="plinks">${links}</div>` : ""}
        ${p.bio ? `<details><summary>Profile</summary>${p.bio}</details>` : ""}
      </div></div>`;
    };

    const groups = S.groupOrder.map((g) => [g, S.people.filter((p) => p.group === g)]).filter(([, l]) => l.length);
    const pi = `<div class="person pi"><img src="${S.photo}" alt="${esc(S.name)}"><div>
        <h3><a href="index.html">Prof. ${esc(S.name)}</a></h3>
        <div class="meta">${esc(S.position)}, ${esc(S.department)}</div>
        <div class="topic">${S.interests.slice(0, 4).join(" · ")}</div>
        <div class="plinks"><a href="contact.html">Contact</a><a href="index.html">Profile</a></div>
      </div></div>`;
    main.innerHTML = `
      ${sec("Principal Investigator", pi)}
      ${groups.map(([g, l]) => sec(g, `<div class="people">${l.map(person).join("")}</div>`)).join("")}
      ${sec("Alumni", S.alumni.length ? `<ul class="entries">${S.alumni.map((a) => `<li><span>${esc(a.name)}, <span class="where">${esc(a.now || "")}</span></span><span class="when">${esc(a.degree)}</span></li>`).join("")}</ul>` : "")}
    `;
  }

  /* ================= CONTACT ================= */
  if (page === "contact") {
    title("Contact", `Questions about research, collaboration or joining the ${esc(S.labName)} can be sent using the form below.`);
    main.innerHTML = `
      ${sec("Send a Message", `
        <form id="cform" class="cform" novalidate>
          <div class="frow">
            <label>Name<input name="name" type="text" required autocomplete="name"></label>
            <label>Your email<input name="email" type="email" required autocomplete="email"></label>
          </div>
          <label>Subject<input name="subject" type="text" required></label>
          <label>Message<textarea name="message" rows="7" required></textarea></label>
          <input type="text" name="_honey" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
          <div class="factions">
            <button type="submit" class="btn-send">Send message</button>
            <span id="cstatus" class="cstatus" role="status"></span>
          </div>
        </form>`)}
      ${sec("Office", `<p>${esc(S.office)}<br>Phone: ${esc(S.phone)}</p><p class="more"><a href="${S.mapLink}" ${ext}>View on Google Maps →</a></p>`)}
    `;

    const form = document.getElementById("cform");
    const status = document.getElementById("cstatus");
    const btn = form.querySelector("button");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { status.className = "cstatus err"; status.textContent = "Please fill in all fields with a valid email address."; return; }
      if (form._honey.value) return;  // spam bot
      btn.disabled = true; status.className = "cstatus"; status.textContent = "Sending…";
      try {
        const res = await fetch(`https://formsubmit.co/ajax/${S.contactFormKey || S.email}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: form.name.value, email: form.email.value, message: form.message.value,
            _subject: `[Website] ${form.subject.value}`, _replyto: form.email.value, _template: "table",
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === "false" || data.success === false) throw new Error(data.message || "failed");
        form.reset(); status.className = "cstatus ok"; status.textContent = "Thank you. Your message has been sent.";
      } catch (err) {
        status.className = "cstatus err"; status.textContent = "Sorry, the message could not be sent. Please try again later.";
      } finally { btn.disabled = false; }
    });
  }



  /* ================= LSHMS SOFTWARE ================= */
  if (page === "lshms" && S.lshms) {
    const L = S.lshms;
    band.innerHTML = `
      <div class="wrap sw-hero">
        <img class="sw-logo" src="${L.logo}" alt="${esc(L.name)} logo">
        <div>
          <div class="kicker">Software · ${esc(shortLabName())}</div>
          <h1>${esc(L.name)}</h1>
          <p class="sw-full">${esc(L.fullName)}</p>
          <p class="lead">${esc(L.tagline)}</p>
          <div class="sw-badges">${L.highlights.map((h) => `<span>${esc(h)}</span>`).join("")}</div>
          <div class="sw-actions">
            <button class="btn-send" data-install>Install ${esc(L.name)}</button>
            <a class="sw-link" href="#case">View case study →</a>
          </div>
        </div>
      </div>`;

    const fig = (f) => `<figure class="sw-fig"><a href="${f.file}" ${ext}><img src="${f.file}" alt="${esc(f.title || f.caption)}"></a>
      <figcaption>${f.title ? `<b>${esc(f.title)}.</b> ` : ""}${esc(f.caption || "")}</figcaption></figure>`;
    const cs = L.caseStudy;

    main.innerHTML = `
      ${sec("Overview", L.overview.map((p) => `<p>${p}</p>`).join(""))}
      ${sec("Modules", `<div class="sw-modules">${L.modules.map((m, i) => `
        <div class="sw-mod"><span class="no">${i + 1}</span><h3>${esc(m.title)}</h3><p>${esc(m.text)}</p></div>`).join('<span class="sw-arrow">→</span>')}</div>
        <p class="sw-note">Combining the three modules gives flood inundation depth and extent maps, without calibration.</p>`)}
      ${sec("Methodology", L.figures.map(fig).join(""))}
      ${sec("Software", `<div class="sw-shots">${L.screenshots.map(fig).join("")}</div>`)}
      ${cs ? `<section class="sec" id="case"><h2>Case Study</h2><div>
        <h3>${esc(cs.title)}</h3><p>${esc(cs.text)}</p>
        <div class="sw-compare">${cs.compare.map((c) => `<div class="${c.label === L.name ? "on" : ""}">
          <b>${esc(c.label)}</b><span><small>Runtime</small>${esc(c.runtime)}</span><span><small>FA</small>${esc(c.fa)}</span></div>`).join("")}</div>
        ${fig({ file: cs.image, title: "", caption: `Probability of inundation and comparison of flood extent with TUFLOW. Source: ${cs.reference}.` })}
      </div></section>` : ""}
      ${L.workshop ? sec("Training", `<div class="sw-workshop"><a href="${L.workshop.image}" ${ext}><img src="${L.workshop.image}" alt="Workshop poster"></a>
        <div><h3>${esc(L.workshop.title)}</h3><p class="muted">${esc(L.workshop.date)} · ${esc(L.workshop.place)}</p>${L.workshop.text ? `<p>${esc(L.workshop.text)}</p>` : ""}</div></div>`) : ""}
      ${sec("Installation", `
        <div class="sw-install">
          <div><h3>System requirements</h3><ul class="bullets">${L.requirements.map((r) => `<li>${r.link ? `<a href="${r.link}" ${ext}>${esc(r.text)}</a>` : esc(r.text)}</li>`).join("")}</ul></div>
          <div><h3>Steps</h3><ol class="sw-steps">${L.installSteps.map((t) => `<li>${esc(t)}</li>`).join("")}</ol></div>
        </div>
        <p style="margin-top:22px"><button class="btn-send" data-install>Install ${esc(L.name)}</button></p>`)}
    `;

    /* ----- Install pop-up ----- */
    const dlg = document.createElement("dialog");
    dlg.className = "install";
    const dlBlock = `
      <a class="btn-send dl" href="${L.installer}" download>Download installer (.exe)</a>
      ${L.sampleData ? `<a class="sw-link" href="${L.sampleData}" ${ext}>Download sample data →</a>` : ""}
      <h4>Before you run it</h4>
      <ul class="bullets">${L.requirements.map((r) => `<li>${r.link ? `<a href="${r.link}" ${ext}>${esc(r.text)}</a>` : esc(r.text)}</li>`).join("")}</ul>
      <h4>Installation</h4>
      <ol class="sw-steps">${L.installSteps.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>`;
    dlg.innerHTML = `
      <button class="lb-x" aria-label="Close">×</button>
      <div class="ins-head"><img src="${L.logo}" alt=""><div><h3>Install ${esc(L.name)}</h3><p>${esc(L.fullName)} · Windows 64-bit</p></div></div>
      <div class="ins-body">
        ${L.requireLicenceRequest ? `
        <div id="insStep1">
          <p class="muted small">${esc(L.name)} needs a licence key to activate. Fill in your details; the key will be emailed to you after approval, and the download button appears straight away.</p>
          <form id="insForm" class="cform" novalidate>
            <div class="frow"><label>Name<input name="name" required autocomplete="name"></label>
              <label>Email<input name="email" type="email" required autocomplete="email"></label></div>
            <div class="frow"><label>Institution / organisation<input name="org" required></label>
              <label>Country<input name="country" required></label></div>
            <label>Intended use<textarea name="purpose" rows="3" required placeholder="e.g. flood mapping for a Ph.D. project"></textarea></label>
            <input type="text" name="_honey" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
            <div class="factions"><button class="btn-send" type="submit">Request licence & download</button><span class="cstatus" id="insStatus"></span></div>
          </form>
        </div>
        <div id="insStep2" hidden><p class="ok-msg">Thank you. Your licence request has been sent. The key will be emailed to you.</p>${dlBlock}</div>`
        : `<div id="insStep2">${dlBlock}</div>`}
      </div>`;
    document.body.appendChild(dlg);
    document.querySelectorAll("[data-install]").forEach((b) => b.addEventListener("click", () => dlg.showModal()));
    dlg.querySelector(".lb-x").onclick = () => dlg.close();
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

    const f = dlg.querySelector("#insForm");
    if (f) f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const st = dlg.querySelector("#insStatus"), btn = f.querySelector("button");
      if (!f.checkValidity()) { st.className = "cstatus err"; st.textContent = "Please fill in all fields with a valid email."; return; }
      if (f._honey.value) return;
      btn.disabled = true; st.className = "cstatus"; st.textContent = "Sending…";
      try {
        const res = await fetch(`https://formsubmit.co/ajax/${S.contactFormKey || S.email}`, {
          method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name: f.name.value, email: f.email.value, institution: f.org.value, country: f.country.value,
            intended_use: f.purpose.value, _subject: `[${L.name}] Licence request – ${f.name.value}`, _replyto: f.email.value, _template: "table" }),
        });
        const d = await res.json().catch(() => ({}));
        if (!res.ok || d.success === "false" || d.success === false) throw new Error();
        dlg.querySelector("#insStep1").hidden = true; dlg.querySelector("#insStep2").hidden = false;
      } catch (err) {
        st.className = "cstatus err"; st.innerHTML = 'Could not send the request. Please try again, or use the <a href="contact.html">Contact</a> page.';
      } finally { btn.disabled = false; }
    });
  }

  /* ================= GROUP LIFE ================= */
  if (page === "grouplife") {
    title("Group Life", esc(S.groupLifeIntro || ""));
    if (!lifeEvents.length) {
      main.innerHTML = `<div class="life-empty"><p>Photos from field trips and group activities will appear here soon.</p></div>`;
    } else {
      const all = [];
      main.innerHTML = lifeEvents.map((ev) => sec(
        esc(ev.date || ev.event),
        `${ev.date ? `<h3 class="ev-title">${esc(ev.event)}</h3>` : ""}${ev.place ? `<p class="ev-place">${esc(ev.place)}</p>` : ""}
         <div class="life-grid">${ev.photos.map((ph) => {
           all.push({ ...ph, event: ev.event });
           return `<button class="life-item" data-i="${all.length - 1}" aria-label="Open photo">
             <img src="${ph.file}" alt="${esc(ph.caption || ev.event)}" loading="lazy">
             ${ph.caption ? `<span class="cap">${esc(ph.caption)}</span>` : ""}
           </button>`;
         }).join("")}</div>`
      )).join("");

      /* Click a photo to view it larger */
      const box = document.createElement("dialog");
      box.className = "lightbox";
      box.innerHTML = `<button class="lb-close" aria-label="Close">×</button>
        <button class="lb-nav lb-prev" aria-label="Previous">‹</button>
        <figure><img alt=""><figcaption></figcaption></figure>
        <button class="lb-nav lb-next" aria-label="Next">›</button>`;
      document.body.appendChild(box);
      let cur = 0;
      const show = (i) => {
        cur = (i + all.length) % all.length;
        const ph = all[cur];
        box.querySelector("img").src = ph.file;
        box.querySelector("img").alt = ph.caption || ph.event;
        box.querySelector("figcaption").innerHTML = `<b>${esc(ph.event)}</b>${ph.caption ? " — " + esc(ph.caption) : ""}<span>${cur + 1} / ${all.length}</span>`;
      };
      document.querySelectorAll(".life-item").forEach((b) => b.addEventListener("click", () => { show(+b.dataset.i); box.showModal(); }));
      box.querySelector(".lb-close").onclick = () => box.close();
      box.querySelector(".lb-prev").onclick = () => show(cur - 1);
      box.querySelector(".lb-next").onclick = () => show(cur + 1);
      box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
      box.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); });
      if (all.length < 2) box.querySelectorAll(".lb-nav").forEach((b) => (b.style.display = "none"));
    }
  }

})();
