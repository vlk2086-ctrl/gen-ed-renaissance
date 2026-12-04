(function () {
  const listEl = document.getElementById("litList");
  const form = document.getElementById("litForm");
  const banner = document.getElementById("statusBanner");
  const modeFlag = document.getElementById("modeFlag");
  const skillSelect = document.getElementById("litSkill"); // only present on resources.html

  // When a skill page sets window.GER_SKILL before this script loads, the
  // list and the form are locked to that one skill. On resources.html,
  // GER_SKILL is left unset, the list shows everything (general entries
  // plus every skill's entries), and the optional litSkill dropdown lets
  // someone tag a new entry to a skill.
  const PAGE_SKILL = window.GER_SKILL || null;

  const SKILL_LABELS = {
    "critical-thinking": "Critical Thinking",
    "curiosity": "Curiosity",
    "adaptability-flexibility": "Adaptability and Flexibility",
    "professionalism": "Professionalism",
    "leadership": "Leadership",
    "collaboration-teamwork": "Collaboration and Teamwork",
    "communication": "Communication",
  };

  // General, cross-skill seed shown only on resources.html.
  const SEED = [
    {
      title: "Robot-Proof: Higher Education in the Age of Artificial Intelligence",
      authors: "Joseph E. Aoun",
      isbn: "978-0262042871",
      link: "",
      note: "Foundational argument for reorienting higher ed around distinctly human capacities as AI takes on more cognitive work.",
      submitted_by: "Project Team",
      skill: null,
    },
    {
      title: "Operationalizing Twenty-First Century Skills in Higher Education: A Systematic Review",
      authors: "Barthakur, Shrestha & Torsney-Weir (2023)",
      isbn: "",
      link: "",
      note: "Systematic review on how 21st-century / power skills are actually being taught and assessed in higher ed.",
      submitted_by: "Project Team",
      skill: null,
    },
    {
      title: "Development and Validation of an Artificial Intelligence Anxiety Scale",
      authors: "Wang, Y.Y. & Wang, Y.S. (2019), Interactive Learning Environments",
      isbn: "",
      link: "",
      note: "Source of the validated AIAS instrument used as an optional module in this project's surveys.",
      submitted_by: "Project Team",
      skill: null,
    },
    {
      title: "Future of Jobs Report 2025",
      authors: "World Economic Forum",
      isbn: "",
      link: "https://www.weforum.org/reports/the-future-of-jobs-report-2025/",
      note: "Global data on skills disruption and the shifting skills employers prioritize.",
      submitted_by: "Project Team",
      skill: null,
    },
    {
      title: "2026 Global Human Capital Trends: The Worker-Employer Relationship Disrupted",
      authors: "Deloitte Insights",
      isbn: "",
      link: "",
      note: "Recent industry trends data referenced in the project's problem-of-practice framing.",
      submitted_by: "Project Team",
      skill: null,
    },
  ];

  // Per-skill seeds, shown only on that skill's own profile page (and,
  // since they're real rows once added, they'll also show up folded into
  // the general list on resources.html).
  const SKILL_SEEDS = {
    "critical-thinking": [
      { title: "VALUE Rubrics: Critical Thinking", authors: "AAC&U", isbn: "", link: "https://www.aacu.org/value/rubrics", note: "The national faculty-developed rubric this project's assessment language draws on.", submitted_by: "Project Team" },
      { title: "Career Readiness Competencies: Employer Survey Results", authors: "National Association of Colleges and Employers (NACE)", isbn: "", link: "https://www.naceweb.org/career-readiness/competencies/career-readiness-competencies-employer-survey-results", note: "Critical Thinking/Problem Solving is rated essential by 96%+ of employers surveyed.", submitted_by: "Project Team" },
    ],
    "curiosity": [
      { title: "Homo Curious: Curious or Interested?", authors: "Shin, D. D. & Kim, S. (2019), Educational Psychology Review, 31, 853–874", isbn: "", link: "https://link.springer.com/article/10.1007/s10648-019-09497-x", note: "Distinguishes forward and backward curiosity and how learning environments can nurture each.", submitted_by: "Project Team" },
      { title: "Inculcating curiosity: Pilot results of an online module to enhance undergraduate intellectual virtue", authors: "Orona, G. A. & Pritchard, D. (2022), Assessment & Evaluation in Higher Education, 47(3)", isbn: "", link: "https://escholarship.org/content/qt66585688/qt66585688.pdf", note: "", submitted_by: "Project Team" },
      { title: "VALUE Rubrics: Foundations and Skills for Lifelong Learning", authors: "AAC&U", isbn: "", link: "https://www.aacu.org/value/rubrics", note: "", submitted_by: "Project Team" },
    ],
    "adaptability-flexibility": [
      { title: "Teaching the One Skill Employers Desire Most", authors: "AACSB Insights (2023)", isbn: "", link: "https://www.aacsb.edu/insights/articles/2023/06/teaching-the-one-skill-employers-desire-most", note: "Makes the case that adaptability, not AI tool fluency, is what employers say they can't find.", submitted_by: "Project Team" },
      { title: "Adaptability Is the Skill of the Moment", authors: "ETS (2026 Human Progress Report)", isbn: "", link: "https://www.ets.org/insights-and-perspectives/adaptability-skill-of-the-moment.html", note: "", submitted_by: "Project Team" },
      { title: "Developing adaptability at university: A foundation for the modern workplace", authors: "University of Bath, Academic Skills Centre", isbn: "", link: "https://blogs.bath.ac.uk/academic-and-employability-skills/2026/04/27/developing-adaptability-at-university-a-foundation-for-the-modern-workplace/", note: "", submitted_by: "Project Team" },
    ],
    "professionalism": [
      { title: "Career Readiness Competencies: Employer Survey Results", authors: "National Association of Colleges and Employers (NACE)", isbn: "", link: "https://www.naceweb.org/career-readiness/competencies/career-readiness-competencies-employer-survey-results", note: "Professionalism/Work Ethic is rated essential by 97.5% of employers surveyed, the highest of any competency.", submitted_by: "Project Team" },
      { title: "Professional Characteristics: The Employers' Perspective", authors: "Fort Hays State University", isbn: "", link: "https://fhsu.pressbooks.pub/profdev/chapter/1-2-professional-characteristics-employers-perspective/", note: "Names the gap between how essential employers rate professionalism and how proficient they find new graduates.", submitted_by: "Project Team" },
    ],
    "leadership": [
      { title: "Development and Validation of the NACE Career Readiness Competencies", authors: "National Association of Colleges and Employers (NACE)", isbn: "", link: "https://career.uark.edu/faculty/cdcservices/CareerDevelopmentandValidationoftheNACECareerReadinessCcompetencies.pdf", note: "The validation study behind the competency, including Leadership.", submitted_by: "Project Team" },
      { title: "Development and Validation of a Global Competency Framework for Preparing New Graduates for Early Career Professional Roles", authors: "Strong, Burkholder, Solberg, Stellmack, Presson & Seitz (2020), Higher Learning Research Communications, 10(2)", isbn: "", link: "https://scholarworks.waldenu.edu/hlrc/vol10/iss2/5", note: "", submitted_by: "Project Team" },
    ],
    "collaboration-teamwork": [
      { title: "VALUE Rubrics: Teamwork", authors: "AAC&U", isbn: "", link: "https://www.aacu.org/value/rubrics", note: "The national faculty-developed rubric for assessing individual teamwork behaviors.", submitted_by: "Project Team" },
      { title: "Career Readiness Competencies: Employer Survey Results", authors: "National Association of Colleges and Employers (NACE)", isbn: "", link: "https://www.naceweb.org/career-readiness/competencies/career-readiness-competencies-employer-survey-results", note: "Teamwork/Collaboration rated essential by 90% of employers surveyed.", submitted_by: "Project Team" },
    ],
    "communication": [
      { title: "VALUE Rubrics: Oral Communication and Written Communication", authors: "AAC&U", isbn: "", link: "https://www.aacu.org/value/rubrics", note: "", submitted_by: "Project Team" },
      { title: "Career Readiness Competencies: Employer Survey Results", authors: "National Association of Colleges and Employers (NACE)", isbn: "", link: "https://www.naceweb.org/career-readiness/competencies/career-readiness-competencies-employer-survey-results", note: "Oral/Written Communication rated essential by 91.6% of employers surveyed.", submitted_by: "Project Team" },
    ],
  };

  function esc(s) {
    if (!s) return "";
    return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function renderList(items) {
    if (!items.length) {
      listEl.innerHTML = '<p class="empty-state">No resources yet. Be the first to add one.</p>';
      return;
    }
    // On the general resources.html list (no PAGE_SKILL), show which
    // skill an entry is tagged to, if any, so the shared list stays
    // legible even though it holds every skill's entries too.
    listEl.innerHTML = items.map((r) => `
      <div class="resource-item">
        <h4>${esc(r.title) || "Untitled resource"}</h4>
        <div class="meta">
          ${r.authors ? esc(r.authors) : ""}
          ${r.isbn ? ` &middot; ISBN ${esc(r.isbn)}` : ""}
          ${!PAGE_SKILL && r.skill && SKILL_LABELS[r.skill] ? ` &middot; ${esc(SKILL_LABELS[r.skill])}` : ""}
          ${r.link ? ` &middot; <a href="${esc(r.link)}" target="_blank" rel="noopener">view link</a>` : ""}
        </div>
        ${r.note ? `<p style="margin:6px 0 2px; font-size:0.88rem;">${esc(r.note)}</p>` : ""}
        <div class="meta">added by ${esc(r.submitted_by || "Anonymous")}</div>
      </div>
    `).join("");
  }

  function showBanner(msg, ok) {
    banner.textContent = msg;
    banner.className = "status-banner show " + (ok ? "ok" : "err");
    setTimeout(() => banner.classList.remove("show"), 4000);
  }

  async function load() {
    try {
      let items = await window.GER.literature.list(PAGE_SKILL);
      if (window.GER_MODE === "demo" && items.length === 0) {
        const seeds = PAGE_SKILL ? (SKILL_SEEDS[PAGE_SKILL] || []) : SEED;
        for (const s of seeds) await window.GER.literature.add({ ...s, skill: PAGE_SKILL || s.skill || null });
        items = await window.GER.literature.list(PAGE_SKILL);
      }
      renderList(items);
    } catch (e) {
      listEl.innerHTML = '<p class="empty-state">Could not load resources right now.</p>';
      console.error(e);
    }
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("litTitle").value.trim();
    const isbn = document.getElementById("litIsbn").value.trim();
    const link = document.getElementById("litLink").value.trim();
    if (!title && !isbn && !link) {
      showBanner("Add at least a title, ISBN, or link.", false);
      return;
    }
    try {
      await window.GER.literature.add({
        title,
        authors: document.getElementById("litAuthors").value.trim(),
        isbn,
        link,
        note: document.getElementById("litNote").value.trim(),
        submitted_by: document.getElementById("litSubmitter").value.trim(),
        skill: PAGE_SKILL || (skillSelect ? skillSelect.value : "") || null,
      });
      form.reset();
      showBanner("Added to the reading list. Thank you!", true);
      load();
    } catch (err) {
      showBanner(err.message || "Something went wrong.", false);
    }
  });

  modeFlag.textContent = window.GER_MODE === "demo"
    ? "Demo mode: saved on this device only until Supabase is connected"
    : "Live";
  if (window.GER_MODE !== "demo") modeFlag.style.display = "none";

  load();
})();
