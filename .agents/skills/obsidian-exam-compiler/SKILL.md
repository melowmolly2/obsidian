---
name: obsidian-exam-compiler
description: >-
  Audits subject coverage and compiles multiple Obsidian Markdown notes into
  clean, print-ready open-book exam study guides without summarizing away
  original theory. Use when reviewing subject folders in this Obsidian vault,
  checking missing syllabus topics, or merging notes for PDF/print export.
---

# Obsidian Open-Book Exam Compiler

Use this workflow when auditing a subject folder in this vault (e.g., *triết học*, *cnxhkh*, *lịch sử đảng*, *kinh tế chính trị*, *mạng máy tính*, *ctdl*, *xstk*, *vật lý*) or merging fragmented notes into a single printable master guide.

## Core Rules

1. **Never Summarize Away Original Theory**:
   - When compiling notes for open-book exams or printing, **preserve 100% of the original theoretical content, definitions, formulas, and examples**.
   - Only normalize structure: unified heading levels (`#`, `##`, `###`), clickable Markdown Table of Contents, clean spacing, and concise quick-lookup comparison tables (e.g., timelines, key milestones, concept comparisons) added alongside—never replacing—the full text.
2. **Folder Coverage Audit First**:
   - Scan every Markdown/PDF note in the target subject folder before merging.
   - Build a coverage checklist (chapter/topic vs existing note file vs missing/incomplete sections) and flag any gaps or duplicate notes to the user.
3. **Print & PDF-Safe Formatting**:
   - Write all files in UTF-8 (`encoding="utf-8"`).
   - Ensure Obsidian wikilinks (`[[note]]`) or embedded images/tables resolve cleanly or are normalized for standalone PDF export without broken links, awkward mid-table splits, or overflowing code/math blocks.
   - Keep inline math in `$...$` and display math in `$$...$$` on dedicated lines; verify Mermaid/LaTeX blocks have balanced fences.
4. **Verification**:
   - Confirm every source note in the checklist is accounted for in the compiled output, heading hierarchy is monotonic, and no content was truncated.
