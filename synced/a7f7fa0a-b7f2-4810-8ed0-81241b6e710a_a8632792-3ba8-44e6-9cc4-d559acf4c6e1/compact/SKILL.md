---
name: compact
description: >
  Trigger IMMEDIATELY and WITHOUT HESITATION whenever the user types the single word "COMPACT"
  (case-insensitive: "compact", "COMPACT", "Compact"). This skill compresses the entire
  conversation into a structured, copy-paste-ready briefing for a new chat session.
  Do NOT wait for additional context — the word alone is the complete trigger.
---

# COMPACT — Conversation Compression Skill

## Purpose
When the user types **COMPACT**, produce a dense, structured summary of the entire conversation
so it can be pasted into a new chat and resume work with zero loss of critical context.

---

## Output Format

Respond with a single fenced markdown block (so the user can copy it in one click),
structured exactly like this:

```
# COMPACT BRIEFING — [short project title]
_Generated: [today's date]_

## 1. Project Overview
[1-2 sentences: what is being built/automated and why]

## 2. Key Decisions Taken
- [Decision 1 + rationale if relevant]
- [Decision 2 + rationale if relevant]
- [...up to ~5 bullets]

## 3. Architecture / Logic Summary
[Prose or bullets describing the core logic flow, steps, rules, and edge cases
that were defined during the conversation. Be dense — every rule matters.]

## 4. Critical Code Snippets
[Include only the most important fragments: function signatures, key constants,
paths, regex patterns, class/constant definitions. Use inline code blocks.
Do NOT paste entire files — only the parts a new Claude would need to understand
structure and intent.]

## 5. File / Path Reference
[List filenames, directories, and their roles]

## 6. Open Questions / Next Steps
[Anything unresolved, pending, or explicitly flagged as "do this next"]

## 7. Paste-In Prompt for New Chat
[Write a ready-to-use opening message the user can paste verbatim into a new chat.
It should introduce the project, reference the briefing above, and state what to do next.]
```

---

## Rules

- **Always** wrap the entire output in a single fenced ` ``` ` block so it is one-click copyable.
- Sections 1–5 are **mandatory**. Section 6 and 7 are included only if relevant content exists.
- Code snippets: prefer key constants, paths, function signatures, and regex over full implementations.
- Be ruthlessly concise — every word must earn its place.
- Write section 7 in the second person ("You are helping me...") as if the user is speaking.
- Do NOT add commentary outside the fenced block. The entire response is the briefing.
