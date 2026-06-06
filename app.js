const mapWrap = document.querySelector("#mapWrap");
const advisorPanel = document.querySelector("#advisorPanel");
const signalTitle = document.querySelector("#signalTitle");
const statusCard = document.querySelector("#statusCard");
const statusIcon = document.querySelector("#statusIcon");
const statusText = document.querySelector("#statusText");
const statusDetail = document.querySelector("#statusDetail");
const advisorNote = document.querySelector("#advisorNote");
const recoveryBtn = document.querySelector("#recoveryBtn");
const edgeLabel = document.querySelector("#edgeLabel");
const studentAvatar = document.querySelector("#studentAvatar");
const studentName = document.querySelector("#studentName");
const studentMeta = document.querySelector("#studentMeta");
const dimConcept = document.querySelector("#dimConcept");
const dimCourse = document.querySelector("#dimCourse");
const dimWeek = document.querySelector("#dimWeek");
const factStudent = document.querySelector("#factStudent");
const factMastered = document.querySelector("#factMastered");
const factScore = document.querySelector("#factScore");
const cascadeSummary = document.querySelector("#cascadeSummary");
const cascadeList = document.querySelector("#cascadeList");
const relationshipLayer = document.querySelector("#relationshipLayer");

let relationshipEdges = [];

const courseNames = {
  HIST_284: "Hawaiian History",
  HAW_101: "Hawaiian Language",
};

const conceptMeta = {
  ahupuaa: {
    label: "Ahupuaa",
    histWeek: 3,
    langWeek: 3,
    histTitle: "Ahupuaa source analysis",
    langTitle: "Ahupuaa vocab",
    nodes: ["ahupuaa-h", "ahupuaa-l"],
    edge: "edge-ahupuaa",
  },
  mahele: {
    label: "Mahele",
    histWeek: 5,
    langWeek: 9,
    histTitle: "Mahele essay",
    langTitle: "Mahele forms",
    nodes: ["mahele-h", "mahele-l"],
    edge: "edge-mahele",
  },
  kuleana: {
    label: "Kuleana",
    histWeek: 7,
    langWeek: 7,
    histTitle: "Kuleana DBQ",
    langTitle: "Kuleana usage",
    nodes: ["kuleana-h", "kuleana-l"],
    edge: "edge-kuleana",
  },
  aina: {
    label: "Aina",
    histWeek: 12,
    langWeek: 10,
    histTitle: "Aina reflection",
    langTitle: "Aina sentence lab",
    nodes: ["aina-h", "aina-l"],
    edge: "edge-aina",
  },
};

const students = {
  kaleo: {
    id: "S1001",
    name: "Kaleo M.",
    avatar: "K",
    meta: "Grade 10 · Advisor review ready",
    defaultConcept: "mahele",
    events: {
      ahupuaa: { mastered: true, score: 3.4, note: "Kaleo used the land-division vocabulary accurately and connected it to place-based evidence." },
      mahele: { mastered: false, score: 1.2, note: "Kaleo, this is not a character flaw. Your history task arrived before the language tool was taught. We will bridge the gap together and let next week feel lighter." },
      kuleana: { mastered: true, score: 3.1, note: "Kaleo, your evidence here shows the two courses reinforcing each other. Keep using language examples as anchors when history asks for analysis." },
      aina: { mastered: true, score: 3.6, note: "Kaleo, this is a good place to build confidence. You had already seen the language pattern before the history reflection asked you to apply it." },
    },
  },
  leilani: {
    id: "S1002",
    name: "Leilani A.",
    avatar: "L",
    meta: "Grade 10 · Stable mastery trend",
    defaultConcept: "aina",
    events: {
      ahupuaa: { mastered: true, score: 3.8, note: "Leilani, your Ahupuaa response shows strong transfer from vocabulary into historical reasoning." },
      mahele: { mastered: true, score: 3.2, note: "Leilani, even with the Week 5 to Week 9 course gap, you used prior context well. A short preview set will keep this strength steady." },
      kuleana: { mastered: true, score: 3.7, note: "Leilani, this was clean two-way learning: the language pattern and the history evidence supported each other." },
      aina: { mastered: true, score: 3.9, note: "Leilani, Aina is a current strength. You are ready for a synthesis prompt that asks you to compare place, duty, and identity." },
    },
  },
  noah: {
    id: "S1003",
    name: "Noah K.",
    avatar: "N",
    meta: "Grade 10 · Vocabulary cooling risk",
    defaultConcept: "kuleana",
    events: {
      ahupuaa: { mastered: true, score: 3.1, note: "Noah, you have the core Ahupuaa idea. One evidence sentence at the end would make the answer stronger." },
      mahele: { mastered: true, score: 2.7, note: "Noah, the Mahele gap is manageable for you. A preview flashcard set will help turn partial recall into confident explanation." },
      kuleana: { mastered: false, score: 1.9, note: "Noah, this looks like memory cooling, not lack of effort. You saw Kuleana on time, but the usage pattern needs a quick retrieval reset." },
      aina: { mastered: true, score: 3.0, note: "Noah, your Aina reflection is on track. Keep pairing each vocabulary choice with a concrete historical example." },
    },
  },
  malia: {
    id: "S1004",
    name: "Malia P.",
    avatar: "M",
    meta: "Grade 10 · Needs bridge plan",
    defaultConcept: "mahele",
    events: {
      ahupuaa: { mastered: false, score: 2.0, note: "Malia, Ahupuaa is close. The structure is there, but the vocabulary needs one more guided practice pass." },
      mahele: { mastered: false, score: 1.4, note: "Malia, the Mahele assessment came before the language lesson, so the system is flagging a timing problem. We can patch this without making it about blame." },
      kuleana: { mastered: true, score: 2.9, note: "Malia, Kuleana is improving. Your examples are clearer when you begin with the language meaning first." },
      aina: { mastered: true, score: 3.3, note: "Malia, Aina is a good confidence anchor. Use this same explain-then-evidence rhythm on Mahele." },
    },
  },
  keoni: {
    id: "S1005",
    name: "Keoni R.",
    avatar: "Ke",
    meta: "Grade 10 · High oral / uneven writing",
    defaultConcept: "mahele",
    events: {
      ahupuaa: { mastered: true, score: 3.5, note: "Keoni, your oral vocabulary strength is showing in the written Ahupuaa answer." },
      mahele: { mastered: false, score: 2.1, note: "Keoni, your idea is stronger than the score suggests. The course timing gap plus a writing bottleneck made Mahele harder than it needed to be." },
      kuleana: { mastered: true, score: 3.4, note: "Keoni, Kuleana is stable. Keep using short language-first outlines before writing the full paragraph." },
      aina: { mastered: true, score: 3.2, note: "Keoni, the Aina review window gave you enough runway. Next step is turning oral clarity into two written evidence sentences." },
    },
  },
  anela: {
    id: "S1006",
    name: "Anela S.",
    avatar: "A",
    meta: "Grade 10 · Ready for extension",
    defaultConcept: "kuleana",
    events: {
      ahupuaa: { mastered: true, score: 3.6, note: "Anela, your Ahupuaa response shows careful vocabulary control and a clear sense of place." },
      mahele: { mastered: true, score: 3.0, note: "Anela, you handled the Mahele timing gap with enough background knowledge. A preview card can still make this less effortful next time." },
      kuleana: { mastered: true, score: 3.8, note: "Anela, Kuleana is a strong transfer point for you. You are ready to connect duty, land, and historical change in one paragraph." },
      aina: { mastered: true, score: 3.7, note: "Anela, the Week 10 language lesson prepared you well for the Week 12 reflection. This is a healthy alignment pattern." },
    },
  },
};

let dependencyNetwork = [
  {
    id: "great-mahele-overload",
    type: "1:N",
    visualMode: "overload",
    anchor: "Great Mahele document analysis",
    anchorConcept: "mahele",
    pattern: "One history assignment is drawing from several unfinished language tools.",
    affectedTasks: [
      { concept: "mahele", title: "Mahele: share / divide", weight: "Taught Week 9" },
      { concept: "aina", title: "Aina: land", weight: "Taught Week 10" },
      { concept: "ua", title: "Ua: past-tense reading", weight: "Pending evidence" },
    ],
    studentImpact: {
      kaleo: { severity: "High", confidence: 94, affected: 3, note: "Kaleo's low Week 5 score is best explained by a three-tool language overload, not by a single missed word." },
      leilani: { severity: "Low", confidence: 36, affected: 1, note: "Leilani felt the scheduling friction, but prior vocabulary kept it from becoming a collapse." },
      noah: { severity: "Medium", confidence: 66, affected: 2, note: "Noah compensated for Mahele, but the missing grammar support still weakens document reading." },
      malia: { severity: "High", confidence: 96, affected: 3, note: "Malia is the clearest overload case: Mahele, Aina, and Ua were all needed before the language course had secured them." },
      keoni: { severity: "Medium", confidence: 80, affected: 2, note: "Keoni's oral understanding is stronger than the written score, but the three-tool demand still created drag." },
      anela: { severity: "Low", confidence: 28, affected: 1, note: "Anela has enough background knowledge to avoid a visible overload collapse." },
    },
  },
  {
    id: "semester-resonance",
    type: "N:M",
    visualMode: "resonance",
    anchor: "Modern land rights capstone",
    anchorConcept: "aina",
    pattern: "Several history events and language anchors are voluntarily connected in one capstone essay.",
    affectedTasks: [
      { concept: "malama", title: "Malama: to care for / protect", weight: "Pending evidence" },
      { concept: "ahupuaa", title: "Ahupuaa: land division", weight: "Week 9" },
      { concept: "kuleana", title: "Kuleana: responsibility", weight: "Week 14" },
    ],
    studentImpact: {
      kaleo: { severity: "Low", confidence: 45, affected: 2, note: "Kaleo shows some cross-unit transfer, but the earlier Mahele overload is still the stronger signal." },
      leilani: { severity: "High", confidence: 91, affected: 6, note: "Leilani's writing connects Mahele history with Malama, Ahupuaa, and Kuleana without being prompted." },
      noah: { severity: "Medium", confidence: 63, affected: 4, note: "Noah links land vocabulary across units, but Kuleana retrieval is not yet stable enough for a full resonance signal." },
      malia: { severity: "Low", confidence: 39, affected: 2, note: "Malia has the beginning of a synthesis pattern, but unresolved earlier gaps keep it fragile." },
      keoni: { severity: "Medium", confidence: 70, affected: 4, note: "Keoni's oral explanation shows resonance; written evidence is emerging but needs a scaffold." },
      anela: { severity: "High", confidence: 96, affected: 6, note: "Anela shows the strongest N:M cultural resonance: she connects land rights, Mahele, Malama, Ahupuaa, and Kuleana across the semester." },
    },
  },
  {
    id: "kuleana-shared-prereq",
    type: "1:N",
    anchor: "Kuleana usage pattern",
    anchorConcept: "kuleana",
    pattern: "A cooled vocabulary pattern can make unrelated history answers look weaker.",
    affectedTasks: [
      { concept: "kuleana", title: "Week 7 Kuleana DBQ", weight: "Direct task" },
      { concept: "aina", title: "Week 12 Aina reflection", weight: "Responsibility comparison" },
    ],
    studentImpact: {
      kaleo: { severity: "Low", confidence: 33, affected: 0, note: "Kaleo's Kuleana evidence remains stable." },
      leilani: { severity: "Low", confidence: 21, affected: 0, note: "Leilani shows no linked Kuleana collapse." },
      noah: { severity: "High", confidence: 88, affected: 2, note: "Noah is the clearest example: Kuleana is not secure and the weakness echoes into later reflection." },
      malia: { severity: "Low", confidence: 44, affected: 1, note: "Malia's Kuleana is improving; this is a small support need rather than a collapse." },
      keoni: { severity: "Low", confidence: 26, affected: 0, note: "Keoni's Kuleana evidence is stable." },
      anela: { severity: "Low", confidence: 16, affected: 0, note: "Anela shows strong Kuleana transfer." },
    },
  },
];

let currentStudentKey = "kaleo";
let currentConceptKey = students[currentStudentKey].defaultConcept;

function getSignalKind(concept, event) {
  if (concept.histWeek < concept.langWeek || !event.mastered) return "warning";
  return "good";
}

async function loadGraphDb() {
  try {
    const response = await fetch("data/graph-db.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`Graph DB HTTP ${response.status}`);
    const graphDb = await response.json();
    relationshipEdges = Array.isArray(graphDb.relationship_edges) ? graphDb.relationship_edges : [];
    renderRelationshipEdges();
  } catch (error) {
    console.warn("Using embedded fallback graph data.", error);
    relationshipEdges = [];
  }
}

function renderRelationshipEdges() {
  if (!relationshipLayer) return;
  relationshipLayer.innerHTML = "";

  relationshipEdges.forEach((edge) => {
    if (edge.evidence_state === "pending") return;
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("id", `rel-${edge.id}`);
    path.setAttribute("d", edge.path);
    path.dataset.pattern = edge.pattern_id;
    path.dataset.fromNode = edge.from_node;
    path.dataset.toNode = edge.to_node;
    path.classList.add("scenario-edge");
    path.classList.add(edge.mode === "overload" ? "overload-edge" : "resonance-edge");
    relationshipLayer.appendChild(path);
  });
}

function getAction(conceptKey, kind, event) {
  if (kind === "warning" && conceptKey === "mahele") {
    return "Pull Week 9 language flashcards to power next history";
  }
  if (kind === "warning") return `Run a 6-minute ${conceptMeta[conceptKey].label} retrieval patch`;
  if (event.score >= 3.6) return "Unlock extension synthesis prompt";
  return `Start the ${conceptMeta[conceptKey].label} review card`;
}

function getTitle(concept, kind) {
  if (kind === "warning" && concept.histWeek < concept.langWeek) {
    return `${concept.label} Needs a Bridge`;
  }
  if (kind === "warning") return `${concept.label} Needs Retrieval`;
  return `${concept.label} Is Aligned`;
}

function getDetail(concept, event) {
  const delta = concept.histWeek - concept.langWeek;
  if (delta < 0) {
    return `History asked for ${concept.label} in Week ${concept.histWeek}. Language teaches it in Week ${concept.langWeek}.`;
  }
  if (!event.mastered) {
    return `${concept.label} was taught on time, but the latest language evidence stream is not mastered yet.`;
  }
  if (delta > 0) {
    return `Language introduced ${concept.label} ${delta} weeks before the history assessment, leaving a healthy review window.`;
  }
  return `History and language both touched ${concept.label} in Week ${concept.histWeek}, and the evidence stream shows mastery.`;
}

function getTimingText(delta) {
  if (delta < 0) return `Course timing: history is ${Math.abs(delta)} weeks early`;
  if (delta > 0) return `Course timing: language has a ${delta}-week head start`;
  return "Course timing: same-week alignment";
}

function setSignal(signalKey) {
  const student = students[currentStudentKey];
  const concept = conceptMeta[signalKey];
  const event = student.events[signalKey];
  if (!student || !concept || !event) return;

  currentConceptKey = signalKey;
  const delta = concept.histWeek - concept.langWeek;
  const kind = getSignalKind(concept, event);

  mapWrap.classList.add("single-focus");
  document.querySelectorAll(".node").forEach((node) => {
    node.classList.toggle("selected", concept.nodes.includes(node.dataset.node));
  });

  renderEdgesForStudent(student);
  const strongest = renderCascade(student);
  if (strongest?.anchorConcept === signalKey) {
    mapWrap.classList.remove("single-focus");
  }
  renderSingleSignalSummary(student, concept, event, kind, delta);

  edgeLabel.classList.add("active-label");
  advisorPanel.animate(
    [
      { transform: "translateY(8px)", opacity: 0.78 },
      { transform: "translateY(0)", opacity: 1 },
    ],
    { duration: 220, easing: "ease-out" },
  );
}

function renderSingleSignalSummary(student, concept, event, kind, delta) {
  const action = getAction(currentConceptKey, kind, event);

  signalTitle.textContent = getTitle(concept, kind);
  statusIcon.textContent = kind === "warning" ? "!" : "OK";
  statusText.textContent = getTimingText(delta);
  statusDetail.textContent = getDetail(concept, event);
  advisorNote.textContent = event.note;
  recoveryBtn.dataset.action = action;
  recoveryBtn.innerHTML = `<span>⚡</span> ${action}`;
  edgeLabel.textContent = kind === "warning" && delta < 0 ? "[Temporal Sprint Warning]" : kind === "warning" ? "[Mastery Gap Warning]" : "[Aligned Mastery]";

  statusCard.classList.toggle("warning", kind === "warning");
  statusCard.classList.toggle("good", kind === "good");

  dimConcept.textContent = `Focus concept: ${concept.label}`;
  dimCourse.textContent = `Course: ${courseNames.HIST_284}`;
  dimWeek.textContent = `History asks for it in Week ${concept.histWeek}`;
  factStudent.textContent = `Student: ${student.name}`;
  factMastered.textContent = `Language evidence: ${event.mastered ? "Secure" : "Not yet secure"}`;
  factScore.textContent = `History score: ${event.score.toFixed(1)} / 4.0`;
}

function severityRank(severity) {
  return { High: 3, Medium: 2, Low: 1 }[severity] || 0;
}

function renderCascade(student) {
  const impacts = dependencyNetwork
    .map((item) => ({ ...item, impact: item.studentImpact[currentStudentKey] }))
    .filter((item) => item.impact)
    .sort((a, b) => severityRank(b.impact.severity) - severityRank(a.impact.severity) || b.impact.confidence - a.impact.confidence);

  const strongest = impacts[0];
  cascadeSummary.textContent = strongest
    ? `${student.name}: ${strongest.type} pattern detected. ${strongest.impact.note}`
    : `${student.name}: no linked collapse pattern detected.`;

  renderKnowledgeGraphMode(strongest);

  cascadeList.innerHTML = impacts
    .map((item) => {
      const tasks = item.affectedTasks
        .map((task) => `<li>${task.title}<span>${task.weight}</span></li>`)
        .join("");
      const tone = item.visualMode === "resonance" ? "positive" : item.impact.severity.toLowerCase();
      return `
        <button class="cascade-card ${tone}" data-cascade="${item.id}" data-concept="${item.anchorConcept}">
          <span class="cascade-type">${item.type}</span>
          <strong>${item.anchor}</strong>
          <small>${item.pattern}</small>
          <div class="impact-meter">
            <i style="width: ${item.impact.confidence}%"></i>
          </div>
          <p>${item.impact.severity} confidence · ${item.impact.affected} linked task${item.impact.affected === 1 ? "" : "s"}</p>
          <ul>${tasks}</ul>
        </button>
      `;
    })
    .join("");

  return strongest;
}

function setPattern(patternId) {
  const student = students[currentStudentKey];
  const pattern = dependencyNetwork.find((item) => item.id === patternId);
  if (!student || !pattern) return;

  const impact = pattern.studentImpact[currentStudentKey];
  const mode = pattern.visualMode;
  mapWrap.classList.remove("single-focus");
  renderEdgesForStudent(student);
  document.querySelectorAll(".edge").forEach((edge) => {
    edge.classList.remove("active");
  });
  renderKnowledgeGraphMode({ ...pattern, impact });

  cascadeSummary.textContent = impact
    ? `${student.name}: ${pattern.type} pattern detected. ${impact.note}`
    : `${student.name}: ${pattern.type} pattern detected.`;

  signalTitle.textContent = pattern.anchor;
  statusIcon.textContent = mode === "overload" ? "!" : "OK";
  statusText.textContent =
    mode === "overload"
      ? "Linked overload: one history task is pulling several unfinished tools"
      : "Cultural resonance: cross-semester transfer is visible";
  statusDetail.textContent = pattern.pattern;
  advisorNote.textContent = impact?.note || pattern.pattern;
  const action =
    mode === "overload"
      ? "Assign Mahele + Aina + Ua bridge pack"
      : "Unlock advanced synthesis conference";
  recoveryBtn.dataset.action = action;
  recoveryBtn.innerHTML = `<span>⚡</span> ${action}`;
  edgeLabel.textContent = mode === "overload" ? "[1:N linked collapse]" : "[N:M cultural resonance]";
  edgeLabel.classList.add("active-label");

  statusCard.classList.toggle("warning", mode === "overload");
  statusCard.classList.toggle("good", mode === "resonance");
  dimConcept.textContent = `Detected pattern: ${pattern.type}`;
  dimCourse.textContent = "Analysis type: knowledge graph dependency scan";
  dimWeek.textContent = pattern.pattern;
  factStudent.textContent = `Student: ${student.name}`;
  factMastered.textContent = `Confidence: ${impact ? impact.confidence : 0}%`;
  factScore.textContent = `Linked nodes: ${impact ? impact.affected : pattern.affectedTasks.length}`;
}

function renderKnowledgeGraphMode(strongest) {
  const mode = strongest?.visualMode;
  mapWrap.classList.toggle("show-overload", mode === "overload");
  mapWrap.classList.toggle("show-resonance", mode === "resonance");
  mapWrap.classList.add("focused");

  document.querySelectorAll(".scenario-edge").forEach((edge) => {
    edge.classList.toggle("pattern-active", edge.dataset.pattern === strongest?.id);
  });

  document.querySelectorAll(".node").forEach((node) => {
    node.classList.remove("network-selected");
    const overloadNodes = ["mahele-h", "mahele-l", "aina-l"].includes(node.dataset.node);
    const resonanceNodes = ["mahele-h", "ahupuaa-l", "kuleana-l"].includes(node.dataset.node);
    const scenarioMatch = node.dataset.mode === mode;
    node.classList.toggle(
      "network-selected",
      scenarioMatch || (mode === "overload" && overloadNodes) || (mode === "resonance" && resonanceNodes),
    );
  });
}

function renderEdgesForStudent(student) {
  Object.entries(conceptMeta).forEach(([conceptKey, concept]) => {
    const event = student.events[conceptKey];
    const edge = document.querySelector(`#${concept.edge}`);
    if (!edge || !event) return;

    const kind = getSignalKind(concept, event);
    edge.classList.remove("ok-edge", "alert-edge", "active");
    edge.classList.add(kind === "warning" ? "alert-edge" : "ok-edge");
    edge.classList.toggle("active", conceptKey === currentConceptKey);
  });
}

function setStudent(studentKey) {
  const student = students[studentKey];
  if (!student) return;

  currentStudentKey = studentKey;
  currentConceptKey = student.defaultConcept;
  studentAvatar.textContent = student.avatar;
  studentName.textContent = student.name;
  studentMeta.textContent = student.meta;

  document.querySelectorAll(".student-row").forEach((row) => {
    row.classList.toggle("active", row.dataset.student === studentKey);
  });

  setSignal(currentConceptKey);
}

document.querySelectorAll("[data-edge]").forEach((button) => {
  button.addEventListener("click", () => {
    currentConceptKey = button.dataset.edge;
    setSignal(currentConceptKey);
  });
});

document.querySelectorAll(".node").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.classList.contains("candidate-node")) return;
    if (button.dataset.pattern) {
      setPattern(button.dataset.pattern);
      return;
    }
    if (!button.dataset.node) return;
    const [concept] = button.dataset.node.split("-");
    currentConceptKey = concept;
    setSignal(currentConceptKey);
  });
});

document.querySelectorAll(".student-row").forEach((button) => {
  button.addEventListener("click", () => setStudent(button.dataset.student));
});

cascadeList.addEventListener("click", (event) => {
  const card = event.target.closest("[data-concept]");
  if (!card) return;
  currentConceptKey = card.dataset.concept;
  setSignal(currentConceptKey);
});

recoveryBtn.addEventListener("click", () => {
  const action = recoveryBtn.dataset.action;
  recoveryBtn.classList.add("queued");
  recoveryBtn.textContent = "Patch queued for advisor sign-off";
  setTimeout(() => {
    recoveryBtn.innerHTML = `<span>⚡</span> ${action}`;
    recoveryBtn.classList.remove("queued");
  }, 1800);
});

async function initApp() {
  await loadGraphDb();
  setStudent("kaleo");
}

initApp();
