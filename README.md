# 🌺 Haumāna Meraki — Cultural + Academic Navigation Engine

**Module 1: 2D cultural-learning graph for detecting temporal desync, prerequisite collapse, and long-cycle cultural resonance.**

Haumāna Meraki turns course artifacts, student evidence, and cross-disciplinary concept timing into a readable advisor dashboard. Instead of treating a low score as a student failure, the module asks a sharper question:

> Did the history assignment require cultural-language tools before the language course had actually taught or verified them?

## ✨ What This Prototype Shows

- 🔴 **Broken prerequisite lines**  
  History is asking for a concept before language instruction or mastery evidence is ready.

- 🟢 **Aligned / mastered lines**  
  Both courses have evidence for the concept, and the student can transfer it.

- 🟡 **Pending evidence nodes**  
  A concept has been detected as relevant, but the evidence loop is not closed yet. Yellow nodes do **not** draw strong relationship lines.

- 🧭 **Student-by-student diagnosis**  
  Switch between Kaleo, Leilani, Noah, Malia, Keoni, and Anela to see different mastery and graph-pattern profiles.

- 🧠 **N:M knowledge graph analysis**  
  The graph can detect both:
  - `1:N` overload: one history task draws from multiple language tools.
  - `N:M` resonance: multiple history events and language anchors become connected in student writing.

## 🧬 Core Concept

Traditional transcripts are rear-view mirrors. This module acts more like a navigation engine:

1. 📄 Parse course artifacts and subjective writing.
2. 🧩 Extract cultural anchor concepts.
3. 🕒 Compare history assessment week against language instruction / mastery week.
4. 🔎 Detect broken dependencies and positive transfer.
5. 🤝 Give advisors a human-readable explanation and action.

## 🗺️ Visual Language

| Color | Meaning | Example |
|---|---|---|
| 🟢 Green | Aligned / mastered | `Ahupuaa` is taught and used successfully |
| 🔴 Red | Broken prerequisite | `Mahele essay` needs concepts not yet secured |
| 🟡 Yellow | Pending evidence | `Ua past tense` is a candidate, but not yet verified |

The UI intentionally avoids a 3D hairball. It uses a **2D dual-track metro map**:

- Left rail: `HIST_284`
- Right rail: `HAW_101`
- Lines: verified cross-course relationships only
- Yellow nodes: shown as candidates, not as strong edges

## 🗄️ NoSQL-Style Graph Data

Relationship lines are no longer hardcoded into HTML. They are loaded at startup from:

```text
data/graph-db.json
```

The current document store contains:

- `relationship_edges`: verified graph edges that may be rendered.
- `pending_nodes`: candidate concepts that should appear as yellow nodes without strong lines.

This file is shaped like a lightweight document database record, so it can later be replaced by an API backed by MongoDB, Firebase, Supabase, or another NoSQL store.

## ⚙️ Current Files

```text
index.html              # App shell and 2D graph surface
styles.css              # Glass UI, graph colors, responsive layout
app.js                  # Student state, graph rendering, interaction logic
data/graph-db.json      # NoSQL-style relationship document
Fall2021-HIST284-60351.pdf
Spring2022-HAW101-61055.pdf
```

## 🚀 Run Locally

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/
```

## 🔮 Next Step

Replace `data/graph-db.json` with a real backend endpoint:

```text
GET /api/graph
```

The frontend can keep the same rendering model as long as the API returns the same document shape.
