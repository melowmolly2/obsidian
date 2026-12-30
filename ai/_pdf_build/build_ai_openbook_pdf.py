import os
import re
import sys
import shutil
import subprocess

sys.stdout.reconfigure(encoding="utf-8")

AI_DIR = r"C:\Users\Acer\Documents\obsidian\lolol\obsidian\ai"
ASSETS_DIR = r"C:\Users\Acer\Documents\obsidian\lolol\obsidian\Assets"
BUILD_DIR = os.path.join(AI_DIR, "_pdf_build")
FIGS_DIR = os.path.join(BUILD_DIR, "figs")
OUT_TEX = os.path.join(BUILD_DIR, "On_Thi_Open_Book_Tri_Tue_Nhan_Tao.tex")
OUT_PDF = os.path.join(AI_DIR, "On_Thi_Open_Book_Tri_Tue_Nhan_Tao.pdf")

os.makedirs(BUILD_DIR, exist_ok=True)

PARTS = [
    (
        "Sổ tay tra cứu nhanh trước giờ thi",
        [
            ("Sổ tay ôn thi - Trí tuệ nhân tạo.md", "Sổ tay ôn thi — Công thức, Độ phức tạp & Quy trình giải"),
        ],
    ),
    (
        "Hệ thống 21 Bài tập tiêu biểu có lời giải chi tiết",
        [
            ("Bài tập tiêu biểu - Trí tuệ nhân tạo.md", "21 Bài tập tự luận tiêu biểu (Có lời giải chi tiết)"),
        ],
    ),
    (
        "Lý thuyết chi tiết 10 Chuyên đề Trí tuệ nhân tạo",
        [
            ("Bài 1 - Nhập môn TTNT và Tác nhân thông minh.md", "Bài 1: Nhập môn TTNT và Tác nhân thông minh"),
            ("Bài 2 - Tìm kiếm mù và Đồ thị VÀ-HOẶC.md", "Bài 2: Tìm kiếm mù và Đồ thị VÀ-HOẶC"),
            ("Bài 3 - Tìm kiếm Heuristic, Tối ưu và Cực trị cục bộ.md", "Bài 3: Tìm kiếm Heuristic, Tối ưu và Cực trị cục bộ"),
            ("Bài 4 - Bài toán thỏa mãn ràng buộc (CSP) và Tìm kiếm đối kháng.md", "Bài 4: Bài toán thỏa mãn ràng buộc (CSP) và Tìm kiếm đối kháng"),
            ("Bài 5 - Logic mệnh đề và Logic vị từ cấp một (FOL).md", "Bài 5: Logic mệnh đề và Logic vị từ cấp một (FOL)"),
            ("Bài 6 - Hệ luật suy diễn, Prolog và Tri thức cấu trúc.md", "Bài 6: Hệ luật suy diễn, Prolog và Tri thức cấu trúc"),
            ("Bài 7 - Tri thức không chắc chắn, Mạng Bayes và Lý thuyết quyết định.md", "Bài 7: Tri thức không chắc chắn, Mạng Bayes và Lý thuyết quyết định"),
            ("Bài 8 - Logic mờ và Lập luận xấp xỉ.md", "Bài 8: Logic mờ và Lập luận xấp xỉ"),
            ("Bài 9 - Học máy, Học sâu và Học tăng cường.md", "Bài 9: Học máy, Học sâu và Học tăng cường"),
            ("Bài 10 - Đạo đức, An toàn AI và Ứng dụng (NLP - Vision - Robotics).md", "Bài 10: Đạo đức, An toàn AI và Ứng dụng (NLP – Vision – Robotics)"),
        ],
    ),
]

# Map each exercise heading prefix in Bài tập tiêu biểu -> generated diagram filename
EXERCISE_FIGS = {
    "Bài 2 (": ("ex_2_3_search_graph.png", 0.88),
    "Bài 5 (": ("ex_5_csp_graph.png", 0.80),
    "Bài 6 (": ("ex_6_alphabeta_tree.png", 0.92),
    "Bài 10 (": ("ex_10_bayes_alarm.png", 0.86),
    "Bài 11 (": ("ex_11_mdp_graph.png", 0.82),
    "Bài 13 (": ("ex_13_decision_tree.png", 0.74),
    "Bài 16 (": ("ex_16_comp_graph.png", 0.86),
    "Bài 18 (": ("ex_18_move_ordering_tree.png", 0.92),
}

MERMAID_COUNTER = 0

UNICODE_TEXT_MAP = {
    "→": r"$\rightarrow$",
    "←": r"$\leftarrow$",
    "↔": r"$\leftrightarrow$",
    "∈": r"$\in$",
    "∪": r"$\cup$",
    "∩": r"$\cap$",
    "Δ": r"$\Delta$",
    "α": r"$\alpha$",
    "β": r"$\beta$",
    "γ": r"$\gamma$",
    "–": "--",
    "—": "---",
    "≤": r"$\le$",
    "≥": r"$\ge$",
    "≠": r"$\ne$",
    "×": r"$\times$",
    "≈": r"$\approx$",
    "∞": r"$\infty$",
    "∅": r"$\emptyset$",
    "⊥": r"$\perp$",
    "−": "$-$",
}

CALLOUT_STYLE = {
    "abstract": ("navy", "Tóm tắt"),
    "important": ("crimson", "Quan trọng"),
    "warning": ("amber", "Cảnh báo / Bẫy hay gặp"),
    "tip": ("teal", "Mẹo làm bài"),
    "success": ("emerald", "Lời giải / Đáp án"),
    "example": ("indigo", "Ví dụ"),
    "info": ("slate", "Ghi chú"),
    "note": ("slate", "Lưu ý"),
}


def escape_latex_plain(s: str) -> str:
    out = []
    for ch in s:
        if ch == "\\":
            out.append(r"\textbackslash{}")
        elif ch == "{":
            out.append(r"\{")
        elif ch == "}":
            out.append(r"\}")
        elif ch == "#":
            out.append(r"\#")
        elif ch == "$":
            out.append(r"\$")
        elif ch == "%":
            out.append(r"\%")
        elif ch == "&":
            out.append(r"\&")
        elif ch == "_":
            out.append(r"\_")
        elif ch == "^":
            out.append(r"\textasciicircum{}")
        elif ch == "~":
            out.append(r"\textasciitilde{}")
        elif ch == "|":
            out.append(r"\textbar{}")
        elif ch == "<":
            out.append(r"\textless{}")
        elif ch == ">":
            out.append(r"\textgreater{}")
        elif ch in UNICODE_TEXT_MAP:
            out.append(UNICODE_TEXT_MAP[ch])
        else:
            out.append(ch)
    return "".join(out)


def escape_code_inline(s: str) -> str:
    out = []
    for ch in s:
        if ch == "\\":
            out.append(r"\textbackslash{}")
        elif ch == "{":
            out.append(r"\{")
        elif ch == "}":
            out.append(r"\}")
        elif ch == "#":
            out.append(r"\#")
        elif ch == "$":
            out.append(r"\$")
        elif ch == "%":
            out.append(r"\%")
        elif ch == "&":
            out.append(r"\&")
        elif ch == "_":
            out.append(r"\_\allowbreak{}")
        elif ch == "/":
            out.append(r"/\allowbreak{}")
        elif ch == "^":
            out.append(r"\textasciicircum{}")
        elif ch == "~":
            out.append(r"\textasciitilde{}")
        elif ch == "|":
            out.append(r"\textbar{}")
        elif ch == "<":
            out.append(r"\textless{}")
        elif ch == ">":
            out.append(r"\textgreater{}")
        elif ch in UNICODE_TEXT_MAP:
            out.append(UNICODE_TEXT_MAP[ch])
        else:
            out.append(ch)
    return r"\texttt{" + "".join(out) + "}"


def escape_code_block_line(s: str) -> str:
    if not s.strip():
        return r"\mbox{}"
    m = re.match(r"^( +)", s)
    prefix = ""
    rest = s
    if m:
        prefix = r"\hspace*{" + f"{len(m.group(1))*0.52:.2f}em" + "}"
        rest = s[len(m.group(1)):]
    out = []
    i = 0
    while i < len(rest):
        ch = rest[i]
        if ch == " " and i + 1 < len(rest) and rest[i + 1] == " ":
            out.append("~")
        elif ch == "\t":
            out.append("~~~~")
        elif ch == "\\":
            out.append(r"\textbackslash{}")
        elif ch == "{":
            out.append(r"\{")
        elif ch == "}":
            out.append(r"\}")
        elif ch == "#":
            out.append(r"\#")
        elif ch == "$":
            out.append(r"\$")
        elif ch == "%":
            out.append(r"\%")
        elif ch == "&":
            out.append(r"\&")
        elif ch == "_":
            out.append(r"\_")
        elif ch == "^":
            out.append(r"\textasciicircum{}")
        elif ch == "~":
            out.append(r"\textasciitilde{}")
        elif ch == "|":
            out.append(r"\textbar{}")
        elif ch == "<":
            out.append(r"\textless{}")
        elif ch == ">":
            out.append(r"\textgreater{}")
        elif ch in UNICODE_TEXT_MAP:
            out.append(UNICODE_TEXT_MAP[ch])
        else:
            out.append(ch)
        i += 1
    return prefix + "".join(out)


def sanitize_math(math_str: str) -> str:
    repl = {
        "→": r"\rightarrow ",
        "←": r"\leftarrow ",
        "↔": r"\leftrightarrow ",
        "∈": r"\in ",
        "∪": r"\cup ",
        "∩": r"\cap ",
        "Δ": r"\Delta ",
        "α": r"\alpha ",
        "β": r"\beta ",
        "γ": r"\gamma ",
        "–": "-",
        "—": "-",
        "−": "-",
    }
    for k, v in repl.items():
        math_str = math_str.replace(k, v)
    return math_str


def convert_inline(text: str, in_table: bool = False) -> str:
    tokens = []

    def stash(latex_code: str) -> str:
        idx = len(tokens)
        tokens.append(latex_code)
        return f"\x00TOK{idx}\x00"

    text = re.sub(r"<br\s*/?>", lambda m: stash(r"\newline " if in_table else r"\\ "), text, flags=re.I)

    def repl_dmath(m):
        return stash(r"\[" + sanitize_math(m.group(1).strip()) + r"\]")

    text = re.sub(r"\$\$(.+?)\$\$", repl_dmath, text)

    def repl_code(m):
        return stash(escape_code_inline(m.group(1)))

    text = re.sub(r"`([^`\n]+)`", repl_code, text)

    def repl_imath(m):
        inner = sanitize_math(m.group(1))
        return stash("$" + inner + "$")

    text = re.sub(r"(?<!\\)\$([^$\n]+?)(?<!\\)\$", repl_imath, text)

    if in_table:
        text = text.replace(r"\|", "|")

    text = re.sub(r"\[\[([^\]]+)\]\]", lambda m: m.group(1).split("|", 1)[-1], text)

    def escape_with_placeholders(chunk: str) -> str:
        segs = re.split(r"(\x00TOK\d+\x00)", chunk)
        res = []
        for seg in segs:
            if seg.startswith("\x00TOK") and seg.endswith("\x00"):
                res.append(seg)
            else:
                res.append(escape_latex_plain(seg))
        return "".join(res)

    def format_emphasis(s: str) -> str:
        parts = []
        pos = 0
        pattern = re.compile(
            r"(\*\*\*([^\n*]+?)\*\*\*)"
            r"|(\*\*([^\n]+?)\*\*)"
            r"|(?<!\*)\*([^\s*\n](?:[^\n*]*?[^\s*\n])?)\*(?!\*)"
        )
        for m in pattern.finditer(s):
            if m.start() > pos:
                parts.append(escape_with_placeholders(s[pos:m.start()]))
            if m.group(2) is not None:
                parts.append(r"\textbf{\textit{" + escape_with_placeholders(m.group(2)) + "}}")
            elif m.group(4) is not None:
                parts.append(r"\textbf{" + format_emphasis(m.group(4)) + "}")
            elif m.group(5) is not None:
                parts.append(r"\textit{" + escape_with_placeholders(m.group(5)) + "}")
            pos = m.end()
        if pos < len(s):
            parts.append(escape_with_placeholders(s[pos:]))
        return "".join(parts)

    def repl_mdlink(m):
        label = format_emphasis(m.group(1))
        url = m.group(2).replace("%", r"\%").replace("#", r"\#")
        return stash(r"\href{" + url + "}{" + label + "}")

    text = re.sub(r"\[([^\]]+)\]\((https?://[^\s)]+)\)", repl_mdlink, text)

    result = format_emphasis(text)

    for _ in range(3):
        if "\x00TOK" not in result:
            break
        result = re.sub(r"\x00TOK(\d+)\x00", lambda m: tokens[int(m.group(1))], result)

    return result


def heading_texorpdf(raw: str) -> str:
    formatted = convert_inline(raw)
    plain = re.sub(r"\$([^$]+)\$", r"\1", raw)
    plain = re.sub(r"[*_`]", "", plain)
    plain = plain.replace("\\", "").replace("{", "").replace("}", "").replace("&", r"\&").replace("%", r"\%").replace("#", r"\#")
    if "$" in formatted or "\\" in formatted:
        return r"\texorpdfstring{" + formatted + "}{" + plain + "}"
    return formatted


def split_md_table_row(line: str):
    s = line.strip()
    if s.startswith("|"):
        s = s[1:]
    if s.endswith("|") and not s.endswith(r"\|"):
        s = s[:-1]
    cells = re.split(r"(?<!\\)\|", s)
    return [c.strip() for c in cells]


def is_table_sep(line: str) -> bool:
    s = line.strip()
    if "|" not in s:
        return False
    cells = split_md_table_row(s)
    if not cells:
        return False
    return all(re.match(r"^:?-{2,}:?$", c.strip()) for c in cells if c.strip() != "")


def render_table(table_lines, in_box: bool = False) -> str:
    header = split_md_table_row(table_lines[0])
    ncols = len(header)
    body = []
    for ln in table_lines[2:]:
        row = split_md_table_row(ln)
        if len(row) < ncols:
            row += [""] * (ncols - len(row))
        elif len(row) > ncols:
            row = row[:ncols]
        body.append(row)

    col_lens = [max(4, len(re.sub(r"\$[^$]*\$", "XXXXXX", h))) for h in header]
    for row in body:
        for j, cell in enumerate(row):
            eff = len(re.sub(r"\$[^$]*\$", "XXXXXXXX", cell))
            col_lens[j] = max(col_lens[j], min(eff, 75))

    weights = [max(1.0, (l ** 0.65)) for l in col_lens]
    total_w = sum(weights)
    usable = max(0.84, 0.98 - 0.018 * ncols)
    fracs = [usable * (w / total_w) for w in weights]
    min_f = min(0.11, usable / (ncols * 1.4))
    fracs = [max(min_f, f) for f in fracs]
    s_f = sum(fracs)
    fracs = [usable * (f / s_f) for f in fracs]

    col_spec = "@{}" + "".join(
        f">{{\\raggedright\\arraybackslash}}p{{{f:.3f}\\linewidth}}" for f in fracs
    ) + "@{}"

    font_cmd = r"\footnotesize" if ncols >= 5 else r"\small"

    lines = []
    lines.append(r"{\setlength{\tabcolsep}{4pt}\renewcommand{\arraystretch}{1.22}" + font_cmd)
    if in_box:
        lines.append(r"\begin{center}")
        lines.append(r"\begin{tabular}{" + col_spec + "}")
        lines.append(r"\toprule")
        lines.append(
            " & ".join(r"\textbf{" + convert_inline(h, in_table=True) + "}" for h in header) + r" \\"
        )
        lines.append(r"\midrule")
        for row in body:
            lines.append(" & ".join(convert_inline(c, in_table=True) for c in row) + r" \\")
        lines.append(r"\bottomrule")
        lines.append(r"\end{tabular}")
        lines.append(r"\end{center}")
    else:
        lines.append(r"\begin{longtable}{" + col_spec + "}")
        lines.append(r"\toprule")
        lines.append(
            " & ".join(r"\textbf{" + convert_inline(h, in_table=True) + "}" for h in header) + r" \\"
        )
        lines.append(r"\midrule")
        lines.append(r"\endfirsthead")
        lines.append(r"\toprule")
        lines.append(
            " & ".join(r"\textbf{" + convert_inline(h, in_table=True) + "}" for h in header) + r" \\"
        )
        lines.append(r"\midrule")
        lines.append(r"\endhead")
        lines.append(
            r"\midrule\multicolumn{"
            + str(ncols)
            + r"}{r}{\scriptsize\textit{(Bảng tiếp ở trang sau)}} \\"
        )
        lines.append(r"\endfoot")
        lines.append(r"\bottomrule")
        lines.append(r"\endlastfoot")
        for row in body:
            lines.append(" & ".join(convert_inline(c, in_table=True) for c in row) + r" \\")
        lines.append(r"\end{longtable}")
    lines.append("}")
    return "\n".join(lines)


def preprocess_md(raw: str, fname: str) -> str:
    if raw.startswith("---"):
        m = re.match(r"^---\r?\n.*?\r?\n---\r?\n?", raw, flags=re.S)
        if m:
            raw = raw[m.end():]
    raw = re.sub(
        r"<!--\s*YT_VIDEO_LINKS_START\s*-->.*?<!--\s*YT_VIDEO_LINKS_END\s*-->",
        "",
        raw,
        flags=re.S,
    )
    lines = raw.splitlines()
    cleaned = []
    skipped_h1 = False
    pending_ex_fig = None

    for ln in lines:
        s = ln.strip()
        if (
            "← Trước đó:" in s
            or "← Quay lại" in s
            or "Tiếp theo →" in s
            or ("[[MOC" in s and ("←" in s or "Quay lại" in s))
        ):
            continue
        if not skipped_h1 and re.match(r"^#\s+", s):
            skipped_h1 = True
            continue

        # Track exercise headings in Bài tập tiêu biểu to inject exact graph figures before solution
        if fname.startswith("Bài tập tiêu biểu") and s.startswith("### "):
            htext = s[4:].strip()
            pending_ex_fig = None
            for prefix, fig_info in EXERCISE_FIGS.items():
                if htext.startswith(prefix):
                    pending_ex_fig = fig_info
                    break

        if pending_ex_fig and s.startswith("> [!success]"):
            fig_name, width_frac = pending_ex_fig
            cleaned.append(f"@@FIG:{fig_name}:{width_frac}@@")
            pending_ex_fig = None

        cleaned.append(ln)
    return "\n".join(cleaned)


def render_list(list_lines) -> str:
    out = []
    stack = []

    for ln in list_lines:
        m = re.match(r"^(\s*)([-*+]|\d+\.)\s+(.+)$", ln)
        if not m:
            continue
        indent = len(m.group(1).replace("\t", "    "))
        marker = m.group(2)
        content = m.group(3).strip()
        env = "enumerate" if marker.endswith(".") else "itemize"

        while stack and indent < stack[-1][0]:
            _, old_env = stack.pop()
            out.append(f"\\end{{{old_env}}}")

        if stack and indent == stack[-1][0] and stack[-1][1] != env:
            _, old_env = stack.pop()
            out.append(f"\\end{{{old_env}}}")

        if not stack or indent > stack[-1][0]:
            if len(stack) < 3:
                stack.append((indent, env))
                out.append(f"\\begin{{{env}}}")

        out.append(r"\item " + convert_inline(content))

    while stack:
        _, old_env = stack.pop()
        out.append(f"\\end{{{old_env}}}")

    return "\n".join(out)


def convert_blocks(lines, in_box: bool = False) -> str:
    global MERMAID_COUNTER
    out = []
    i = 0
    n = len(lines)

    while i < n:
        ln = lines[i]
        s = ln.strip()

        if not s:
            i += 1
            continue

        if re.match(r"^(\*{3,}|-{3,}|_{3,})$", s):
            i += 1
            continue

        # Injected generated exercise diagram
        m_fig = re.match(r"^@@FIG:([^:]+):([0-9.]+)@@$", s)
        if m_fig:
            fig_name, w_frac = m_fig.group(1), m_fig.group(2)
            fpath = os.path.join(FIGS_DIR, fig_name).replace("\\", "/")
            if os.path.exists(os.path.join(FIGS_DIR, fig_name)):
                out.append(r"\begin{center}")
                out.append(
                    f"\\includegraphics[width={w_frac}\\linewidth,height=0.32\\textheight,keepaspectratio]{{{fpath}}}"
                )
                out.append(r"\end{center}")
            i += 1
            continue

        # Obsidian image embed ![[file.png]]
        m_img = re.match(r"^!\[\[([^\]]+\.png)\]\]$", s, flags=re.I)
        if m_img:
            fname = m_img.group(1)
            img_path = os.path.join(ASSETS_DIR, fname).replace("\\", "/")
            if os.path.exists(os.path.join(ASSETS_DIR, fname)):
                out.append(r"\begin{center}")
                out.append(
                    r"\includegraphics[width=0.92\linewidth,height=0.36\textheight,keepaspectratio]{"
                    + img_path
                    + "}"
                )
                out.append(r"\end{center}")
            i += 1
            continue

        # Multi-line display math $$ ... $$
        if s.startswith("$$"):
            if s != "$$" and s.endswith("$$") and len(s) > 4:
                math_body = sanitize_math(s[2:-2].strip())
                out.append(r"\[" + "\n" + math_body + "\n" + r"\]")
                i += 1
                continue
            else:
                math_lines = []
                first_rest = s[2:].strip()
                if first_rest:
                    math_lines.append(first_rest)
                i += 1
                while i < n:
                    cur = lines[i].strip()
                    if cur.endswith("$$"):
                        before = cur[:-2].strip()
                        if before:
                            math_lines.append(before)
                        i += 1
                        break
                    math_lines.append(lines[i])
                    i += 1
                math_body = sanitize_math("\n".join(math_lines).strip())
                if re.match(r"^\\begin\{(align\*?|gather\*?|equation\*?|multline\*?)\}", math_body):
                    out.append(math_body)
                else:
                    out.append(r"\[" + "\n" + math_body + "\n" + r"\]")
                continue

        # Fenced code block ``` (including mermaid!)
        if s.startswith("```"):
            lang = s[3:].strip().lower()
            i += 1
            code_lines = []
            while i < n and not lines[i].strip().startswith("```"):
                code_lines.append(lines[i])
                i += 1
            if i < n:
                i += 1
            if lang == "mermaid":
                MERMAID_COUNTER += 1
                m_png = os.path.join(FIGS_DIR, f"mermaid_{MERMAID_COUNTER}.png")
                if os.path.exists(m_png):
                    m_path = m_png.replace("\\", "/")
                    out.append(r"\begin{center}")
                    out.append(
                        f"\\includegraphics[width=0.94\\linewidth,height=0.34\\textheight,keepaspectratio]{{{m_path}}}"
                    )
                    out.append(r"\end{center}")
                else:
                    print("WARNING: missing mermaid fig:", m_png)
            elif code_lines:
                out.append(r"\begin{codebox}")
                escaped = [escape_code_block_line(cl) for cl in code_lines]
                out.append("\\\\\n".join(escaped))
                out.append(r"\end{codebox}")
            continue

        # Headings (strip redundant leading "1. " / "2.1. " since LaTeX numbers sections!)
        m_h = re.match(r"^(#{1,4})\s+(.+)$", s)
        if m_h:
            lvl = len(m_h.group(1))
            title_raw = m_h.group(2).strip()
            if lvl == 2:
                title_raw = re.sub(r"^\d+\.\s+", "", title_raw)
            elif lvl == 3:
                title_raw = re.sub(r"^\d+\.\d+\.?\s+", "", title_raw)
            if in_box:
                out.append(r"\par\medskip\noindent\textbf{" + convert_inline(title_raw) + r"}\par\smallskip")
            else:
                if lvl <= 2:
                    out.append(r"\section{" + heading_texorpdf(title_raw) + "}")
                elif lvl == 3:
                    out.append(r"\subsection{" + heading_texorpdf(title_raw) + "}")
                else:
                    out.append(r"\subsubsection*{" + convert_inline(title_raw) + "}")
            i += 1
            continue

        # Blockquote / Obsidian Callout
        if s.startswith(">"):
            q_lines = []
            while i < n and (lines[i].strip().startswith(">") or (lines[i].strip() == "" and i + 1 < n and lines[i + 1].strip().startswith(">"))):
                raw_q = lines[i].strip()
                if raw_q.startswith(">"):
                    raw_q = raw_q[1:]
                    if raw_q.startswith(" "):
                        raw_q = raw_q[1:]
                q_lines.append(raw_q)
                i += 1
            if q_lines:
                m_co = re.match(r"^\[!([a-zA-Z0-9_-]+)\][+-]?\s*(.*)$", q_lines[0].strip())
                if m_co:
                    ctype = m_co.group(1).lower()
                    color_name, default_title = CALLOUT_STYLE.get(ctype, ("slate", "Ghi chú"))
                    custom_title = m_co.group(2).strip()
                    title_tex = convert_inline(custom_title) if custom_title else default_title
                    body_tex = convert_blocks(q_lines[1:], in_box=True)
                    if in_box:
                        out.append(r"\par\smallskip\noindent\textbf{" + title_tex + r":} " + body_tex)
                    else:
                        out.append(
                            r"\begin{calloutbox}{" + color_name + "}{" + title_tex + "}\n"
                            + body_tex
                            + "\n"
                            + r"\end{calloutbox}"
                        )
                else:
                    body_tex = convert_blocks(q_lines, in_box=True)
                    if in_box:
                        out.append(body_tex)
                    else:
                        out.append(
                            r"\begin{calloutbox}{slate}{Ghi chú}\n"
                            + body_tex
                            + "\n"
                            + r"\end{calloutbox}"
                        )
            continue

        # Markdown Table
        if "|" in s and i + 1 < n and is_table_sep(lines[i + 1]):
            t_lines = [lines[i], lines[i + 1]]
            i += 2
            while i < n and "|" in lines[i] and lines[i].strip() != "":
                t_lines.append(lines[i])
                i += 1
            out.append(render_table(t_lines, in_box=in_box))
            continue

        # Lists
        m_list = re.match(r"^(\s*)([-*+]|\d+\.)\s+(.+)$", ln)
        if m_list:
            list_block = []
            while i < n:
                cur = lines[i]
                if not cur.strip():
                    if i + 1 < n and re.match(r"^(\s*)([-*+]|\d+\.)\s+", lines[i + 1]):
                        i += 1
                        continue
                    break
                if re.match(r"^(\s*)([-*+]|\d+\.)\s+", cur):
                    list_block.append(cur)
                    i += 1
                elif cur.startswith("  ") and not cur.strip().startswith("#") and not cur.strip().startswith("```") and not cur.strip().startswith("$$") and not cur.strip().startswith("|") and not cur.strip().startswith(">") and not cur.strip().startswith("@@FIG:"):
                    if list_block:
                        list_block[-1] += " " + cur.strip()
                    i += 1
                else:
                    break
            out.append(render_list(list_block))
            continue

        # Regular paragraph
        para_lines = [s]
        i += 1
        while i < n:
            nxt = lines[i]
            ns = nxt.strip()
            if (
                not ns
                or ns.startswith("#")
                or ns.startswith(">")
                or ns.startswith("```")
                or ns.startswith("$$")
                or ns.startswith("@@FIG:")
                or re.match(r"^(\*{3,}|-{3,}|_{3,})$", ns)
                or re.match(r"^!\[\[", ns)
                or re.match(r"^(\s*)([-*+]|\d+\.)\s+", nxt)
                or ("|" in ns and i + 1 < n and is_table_sep(lines[i + 1]))
            ):
                break
            para_lines.append(ns)
            i += 1
        out.append(convert_inline(" ".join(para_lines)) + "\n")

    return "\n\n".join(out)


PREAMBLE = r"""\documentclass[10pt,a4paper,twoside]{report}

\usepackage{fontspec}
\setmainfont{Times New Roman}
\setsansfont{Segoe UI}
\setmonofont{Consolas}[Scale=0.88]

\usepackage[a4paper,twoside,inner=20mm,outer=14mm,top=16mm,bottom=16mm,headheight=13.5pt,headsep=5mm,footskip=8mm]{geometry}
\usepackage{amsmath,amssymb,mathtools}
\usepackage{graphicx}
\usepackage{booktabs,longtable,tabularx,array,colortbl}
\usepackage[dvipsnames,table]{xcolor}
\usepackage{fancyhdr}
\usepackage{titlesec}
\usepackage{tocloft}
\usepackage{enumitem}
\usepackage[most]{tcolorbox}
\usepackage{microtype}
\usepackage[bookmarksnumbered=true,colorlinks=true,linkcolor=navy,urlcolor=teal,citecolor=navy]{hyperref}

\definecolor{navy}{RGB}{20, 48, 92}
\definecolor{teal}{RGB}{15, 102, 102}
\definecolor{emerald}{RGB}{20, 104, 62}
\definecolor{crimson}{RGB}{150, 32, 32}
\definecolor{amber}{RGB}{166, 94, 12}
\definecolor{indigo}{RGB}{55, 48, 128}
\definecolor{slate}{RGB}{65, 78, 96}
\definecolor{codebg}{RGB}{246, 248, 250}
\definecolor{codeborder}{RGB}{208, 215, 222}

\renewcommand{\contentsname}{Mục lục tổng hợp}
\renewcommand{\partname}{Phần}
\renewcommand{\chaptername}{Chuyên đề}

\setlength{\parindent}{0pt}
\setlength{\parskip}{4.5pt plus 1.5pt minus 1pt}
\linespread{1.12}
\emergencystretch=2em
\sloppy

\setlist[itemize]{leftmargin=1.5em, itemsep=2pt, topsep=3pt, parsep=1pt}
\setlist[enumerate]{leftmargin=1.8em, itemsep=2pt, topsep=3pt, parsep=1pt}

\titleformat{\part}[display]
  {\centering\sffamily\bfseries\color{navy}}
  {\large\MakeUppercase{\partname~\thepart}}
  {6pt}
  {\LARGE}
  [\vspace{6pt}{\color{navy}\titlerule[1.2pt]}]

\titleformat{\chapter}[hang]
  {\sffamily\bfseries\Large\color{navy}}
  {\thechapter.}
  {0.6em}
  {}
  [\vspace{3pt}{\color{navy}\titlerule[0.8pt]}]
\titlespacing*{\chapter}{0pt}{-12pt}{10pt}

\titleformat{\section}
  {\sffamily\bfseries\large\color{navy}}
  {\thesection}
  {0.6em}
  {}
\titlespacing*{\section}{0pt}{10pt}{4pt}

\titleformat{\subsection}
  {\sffamily\bfseries\normalsize\color{slate}}
  {\thesubsection}
  {0.5em}
  {}
\titlespacing*{\subsection}{0pt}{7pt}{3pt}

\setcounter{tocdepth}{2}
\renewcommand{\cftchapleader}{\cftdotfill{\cftdotsep}}
\renewcommand{\cftsecleader}{\cftdotfill{\cftdotsep}}
\renewcommand{\cftsubsecleader}{\cftdotfill{\cftdotsep}}
\setlength{\cftbeforechapskip}{4pt}
\setlength{\cftbeforesecskip}{1.5pt}
\setlength{\cftbeforesubsecskip}{0.5pt}
\renewcommand{\cftchapfont}{\sffamily\bfseries\small\color{navy}}
\renewcommand{\cftchappagefont}{\sffamily\bfseries\small\color{navy}}
\renewcommand{\cftsecfont}{\small}
\renewcommand{\cftsubsecfont}{\footnotesize}
\renewcommand{\cftsubsecpagefont}{\footnotesize}

\pagestyle{fancy}
\fancyhf{}
\renewcommand{\chaptermark}[1]{\markboth{\thechapter.\ #1}{}}
\renewcommand{\sectionmark}[1]{\markright{\thesection\ #1}}
\fancyhead[LE,RO]{\sffamily\bfseries\small\color{navy}\thepage}
\fancyhead[RE]{\sffamily\footnotesize\color{slate}\nouppercase{\leftmark}}
\fancyhead[LO]{\sffamily\footnotesize\color{slate}\nouppercase{\rightmark}}
\fancyfoot[LE,RO]{\sffamily\scriptsize\color{slate}Tài liệu Open-Book — Trí tuệ nhân tạo (UET)}
\renewcommand{\headrulewidth}{0.4pt}
\renewcommand{\footrulewidth}{0pt}

\fancypagestyle{plain}{
  \fancyhf{}
  \fancyfoot[LE,RO]{\sffamily\bfseries\small\color{navy}\thepage}
  \renewcommand{\headrulewidth}{0pt}
  \renewcommand{\footrulewidth}{0pt}
}

\newtcolorbox{calloutbox}[2]{
  breakable,
  enhanced,
  colback=#1!5!white,
  colframe=#1!75!black,
  coltitle=white,
  colbacktitle=#1!82!black,
  fonttitle=\sffamily\bfseries\small,
  title={#2},
  boxrule=0.5pt,
  leftrule=2.5pt,
  arc=2pt,
  top=4pt, bottom=4pt, left=7pt, right=7pt,
  before skip=6pt, after skip=6pt,
}

\newtcolorbox{codebox}{
  breakable,
  enhanced,
  colback=codebg,
  colframe=codeborder,
  boxrule=0.5pt,
  leftrule=2pt,
  arc=2pt,
  top=4pt, bottom=4pt, left=7pt, right=7pt,
  before skip=5pt, after skip=5pt,
  fontupper=\ttfamily\footnotesize\raggedright,
}

\makeatletter
\patchcmd{\chapter}{\if@openright\cleardoublepage\else\clearpage\fi}{\clearpage}{}{}
\makeatother

\begin{document}

\begin{titlepage}
\thispagestyle{empty}
\vspace*{1.5cm}
\begin{center}
  {\sffamily\bfseries\large\color{slate} ĐẠI HỌC QUỐC GIA HÀ NỘI — TRƯỜNG ĐẠI HỌC CÔNG NGHỆ (UET)}\\[0.35cm]
  {\color{navy}\rule{\textwidth}{1.5pt}}\\[1.4cm]
  {\sffamily\bfseries\Huge\color{navy} TRÍ TUỆ NHÂN TẠO}\\[0.5cm]
  {\sffamily\bfseries\LARGE\color{teal} TÀI LIỆU TỔNG HỢP ÔN THI OPEN-BOOK}\\[0.4cm]
  {\sffamily\large\color{slate} Sổ tay tra cứu nhanh • 21 Bài tập tiêu biểu kèm đồ thị • 10 Chuyên đề lý thuyết}\\[1.2cm]
  {\color{navy}\rule{0.6\textwidth}{0.8pt}}
\end{center}

\vspace{1.2cm}
\begin{tcolorbox}[colback=navy!4!white, colframe=navy!70!black, arc=3pt, boxrule=0.6pt, left=12pt, right=12pt, top=10pt, bottom=10pt]
\sffamily\bfseries\color{navy} Cấu trúc 3 Phần tối ưu cho tra cứu trong phòng thi:
\normalfont\small
\begin{itemize}[leftmargin=1.5em, itemsep=4pt, topsep=6pt]
  \item \textbf{Phần I — Sổ tay tra cứu nhanh:} Bảng độ phức tạp 11 thuật toán tìm kiếm, 22 công thức cốt lõi (Bayes, MDP, ML, MLP, Fuzzy, Ethics), 11 quy trình giải bài tự luận UET và danh sách bẫy hay mất điểm.
  \item \textbf{Phần II — 21 Bài tập tiêu biểu có lời giải chi tiết:} Kèm đầy đủ hình vẽ đồ thị (Tìm kiếm, CSP, Cây Alpha–Beta, Mạng Bayes Alarm, MDP, Cây quyết định, Đồ thị tính toán AD, Move Ordering) và lời giải từng bước.
  \item \textbf{Phần III — Lý thuyết chi tiết 10 Chuyên đề (Bài 1 đến Bài 10):} Giữ nguyên 100\% định nghĩa, chứng minh, công thức toán học, bảng so sánh, 8 sơ đồ khối kiến trúc (đã vẽ thành hình) và 6 đồ thị trực quan.
\end{itemize}
\end{tcolorbox}

\vfill
\begin{tcolorbox}[colback=amber!6!white, colframe=amber!75!black, arc=3pt, boxrule=0.5pt, left=10pt, right=10pt, top=7pt, bottom=7pt]
\sffamily\small
\textbf{\color{amber!85!black} Hướng dẫn in 2 mặt (Duplex Print):} Chọn khổ giấy \textbf{A4}, chế độ \textbf{Print on both sides — Flip on long edge (Lật cạnh dài)}, tỷ lệ \textbf{100\% (Actual size)}. Lề trong đã chừa sẵn \textbf{20mm} để đóng gáy/ghim bên trái, số trang in đậm ở góc ngoài phía trên để lật tra nhanh.
\end{tcolorbox}
\end{titlepage}

\cleardoublepage
\pagenumbering{roman}
\tableofcontents

\cleardoublepage
\pagenumbering{arabic}
"""


def build_tex():
    body_parts = []
    for part_title, chapters in PARTS:
        body_parts.append(r"\cleardoublepage")
        body_parts.append(r"\part{" + escape_latex_plain(part_title) + "}")
        for fname, chap_title in chapters:
            fpath = os.path.join(AI_DIR, fname)
            print("Processing:", fname)
            raw = open(fpath, "r", encoding="utf-8").read()
            cleaned = preprocess_md(raw, fname)
            tex_content = convert_blocks(cleaned.splitlines(), in_box=False)
            body_parts.append(r"\chapter{" + heading_texorpdf(chap_title) + "}")
            body_parts.append(tex_content)

    print("Total Mermaid diagrams embedded:", MERMAID_COUNTER)
    full_tex = PREAMBLE + "\n\n" + "\n\n".join(body_parts) + "\n\n\\end{document}\n"
    with open(OUT_TEX, "w", encoding="utf-8") as fp:
        fp.write(full_tex)
    print(f"Wrote {OUT_TEX} ({len(full_tex):,} chars)")


def compile_pdf():
    for run in (1, 2, 3):
        print(f"=== LuaLaTeX Pass {run}/3 ===")
        proc = subprocess.run(
            [
                "lualatex",
                "-interaction=nonstopmode",
                "-halt-on-error",
                os.path.basename(OUT_TEX),
            ],
            cwd=BUILD_DIR,
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
        )
        if proc.returncode != 0:
            print("FAILED ON PASS", run)
            print("\n".join(proc.stdout.splitlines()[-60:]))
            sys.exit(1)
        for ln in proc.stdout.splitlines():
            if "Output written on" in ln:
                print(" ", ln)
    built_pdf = os.path.join(BUILD_DIR, "On_Thi_Open_Book_Tri_Tue_Nhan_Tao.pdf")
    shutil.copy2(built_pdf, OUT_PDF)
    print("Copied final PDF to:", OUT_PDF)


if __name__ == "__main__":
    build_tex()
    compile_pdf()
