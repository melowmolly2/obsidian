import json
import os
import re
import shutil
import sys
import unicodedata
from datetime import datetime
from pathlib import Path
from urllib.parse import quote, unquote

try:
    from PIL import Image
    HAS_PIL = True
except ImportError:
    HAS_PIL = False

sys.stdout.reconfigure(encoding="utf-8")

PROJECT_ROOT = Path(__file__).resolve().parent.parent
VAULT_ROOT = PROJECT_ROOT.parent
OUT_DIR = PROJECT_ROOT / "public" / "vault-data"
NOTES_OUT_DIR = OUT_DIR / "notes"
ASSETS_OUT_DIR = OUT_DIR / "assets"
IMAGE_EXTS = (".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg")

# All curated university courses — organized into 4 logical tracks
COURSES = [
    # 1. Toán & Khoa học tự nhiên (7)
    {
        "id": "giai-tich-1",
        "title": "Giải tích 1",
        "code": "MAT1041",
        "category": "Toán & Khoa học tự nhiên",
        "accent": "teal",
        "description": "Giới hạn dãy số & hàm số, Liên tục, Đạo hàm & Khai triển Taylor, Tích phân bất định/xác định, Tích phân suy rộng & Chuỗi.",
        "sources": [("giải tích 1", "")],
        "exclude_files": set(),
    },
    {
        "id": "giai-tich-2",
        "title": "Giải tích 2",
        "code": "MAT1042",
        "category": "Toán & Khoa học tự nhiên",
        "accent": "sky",
        "description": "Hình học không gian, Hàm vector, Vi phân hàm nhiều biến, Tích phân bội, Giải tích vector & Phương trình vi phân cấp 2.",
        "sources": [("giải tích 2", "")],
        "exclude_files": set(),
    },
    {
        "id": "dai-so-tuyen-tinh",
        "title": "Đại số tuyến tính",
        "code": "MAT1093",
        "category": "Toán & Khoa học tự nhiên",
        "accent": "indigo",
        "description": "Số phức, Hệ phương trình tuyến tính, Ma trận, Định thức, Không gian vector, Trị riêng, Trực giao & Dạng toàn phương.",
        "sources": [("đại số tuyến tính", "")],
        "exclude_files": set(),
    },
    {
        "id": "toan-roi-rac",
        "title": "Toán học rời rạc",
        "code": "MAT1057",
        "category": "Toán & Khoa học tự nhiên",
        "accent": "violet",
        "description": "Logic & Chứng minh, Đại số Bool & Mạch số, Số học & RSA, Quy nạp & Đếm nâng cao, Đồ thị/Phẳng/Cây & Văn phạm – Automat – Máy Turing.",
        "sources": [("toán rời rạc", "")],
        "exclude_files": set(),
    },
    {
        "id": "xac-suat-thong-ke",
        "title": "Xác suất thống kê",
        "code": "MAT1052",
        "category": "Toán & Khoa học tự nhiên",
        "accent": "emerald",
        "description": "EDA, Hồi quy mô tả, Xác suất & Bayes, Phân phối & CLT, Khoảng tin cậy, Kiểm định giả thuyết, Suy luận nhân quả & Logistic.",
        "sources": [("xác suất thống kê", "")],
        "exclude_files": set(),
    },
    {
        "id": "toan-olympic",
        "title": "Toán Olympic Sinh viên (OLP)",
        "code": "OLP",
        "category": "Toán & Khoa học tự nhiên",
        "accent": "violet",
        "description": "55 bộ Pattern Giải tích & Đại số, Dãy số, Tích phân, Chuỗi, Ma trận, Đa thức, Đề thi Kỷ yếu 2009–2023 và Lộ trình khóa 2026.",
        "sources": [("olympic notes", "")],
        "exclude_files": set(),
        "exclude_dirs": {"Templates"},
    },
    {
        "id": "vat-ly-dai-cuong-1",
        "title": "Vật lý đại cương 1",
        "code": "PHY1095",
        "category": "Toán & Khoa học tự nhiên",
        "accent": "teal",
        "description": "Cơ học & Nhiệt học: Động học, Động lực học, Công & Năng lượng, Vật rắn quay, Lực hấp dẫn, Dao động và Nhiệt động lực học.",
        "sources": [("vật lý", "")],
        "exclude_files": {"ctcn.md"},
    },
    {
        "id": "vat-ly-dai-cuong-2",
        "title": "Vật lý đại cương 2",
        "code": "PHY1096",
        "category": "Toán & Khoa học tự nhiên",
        "accent": "sky",
        "description": "Điện – Từ học, Sóng điện từ, Quang học (Giao thoa, Nhiễu xạ) và Quang học lượng tử, kèm đề cương 30 mục và 6 đề thi UET.",
        "sources": [("vật lý 2", "")],
        "exclude_files": set(),
    },

    # 2. Lập trình & Giải thuật (4)
    {
        "id": "tu-duy-tinh-toan",
        "title": "Tư duy tính toán (Python)",
        "code": "COM1050",
        "category": "Lập trình & Giải thuật",
        "accent": "emerald",
        "description": "4 trụ cột CT, AI-assisted Programming, Rẽ nhánh & Trace/Watch, Code Coverage, List/Tuple/Dict/Set, Tìm kiếm/Sắp xếp, Python OOP (W8A), Đệ quy, Ngoại lệ & Tệp.",
        "sources": [("tư duy tính toán", "")],
        "exclude_files": set(),
    },
    {
        "id": "nhap-mon-lap-trinh",
        "title": "Nhập môn Lập trình (C++/Python)",
        "code": "INT1008",
        "category": "Lập trình & Giải thuật",
        "accent": "teal",
        "description": "Biểu diễn nhị phân & IEEE 754, Rẽ nhánh & Vòng lặp, Hàm & Đệ quy, Mảng/Xâu, Con trỏ & Cấp phát động, Struct & Thao tác tệp.",
        "sources": [("nhập môn lập trình", "")],
        "exclude_files": set(),
    },
    {
        "id": "lap-trinh-nang-cao",
        "title": "Lập trình nâng cao (Java OOP)",
        "code": "INT2204",
        "category": "Lập trình & Giải thuật",
        "accent": "orange",
        "description": "Java OOP, Kế thừa & Đa hình, Generics, Exception & I/O, Design Patterns, Đa luồng, Unit Testing, MVC & Lập trình mạng.",
        "sources": [("ltnc", "")],
        "exclude_files": set(),
    },
    {
        "id": "ctdl-giai-thuat",
        "title": "Cấu trúc dữ liệu & Giải thuật (DSA)",
        "code": "INT2210",
        "category": "Lập trình & Giải thuật",
        "accent": "rose",
        "description": "Độ phức tạp, CTDL tuyến tính, Hash Table, BST/AVL/Heap/Segment Tree, Đồ thị, Quy hoạch động, KMP & Ngân hàng bài tập LeetCode.",
        "sources": [("DSA", "")],
        "exclude_files": set(),
        "exclude_dirs": {"99_Templates"},
    },

    # 3. Hệ thống, Dữ liệu & AI (3)
    {
        "id": "co-so-du-lieu",
        "title": "Cơ sở dữ liệu",
        "code": "INT2211",
        "category": "Hệ thống, Dữ liệu & AI",
        "accent": "sky",
        "description": "ANSI-SPARC, ER/EER, Đại số & Phép tính quan hệ, SQL nâng cao & Window Functions, Chuẩn hóa 1NF–BCNF–4NF, B+ Tree, Join I/O, ACID, ARIES & CAP.",
        "sources": [("cơ sở dữ liệu", "")],
        "exclude_files": set(),
    },
    {
        "id": "mang-may-tinh",
        "title": "Mạng máy tính",
        "code": "INT2213",
        "category": "Hệ thống, Dữ liệu & AI",
        "accent": "cyan",
        "description": "Kiến trúc Internet, Lớp Ứng dụng (HTTP/DNS/Socket), Giao vận (UDP/RDT/TCP), Lớp Mạng (IP/NAT/SDN), Liên kết, Không dây & An ninh.",
        "sources": [("mạng máy tính", "Tổng hợp"), ("mmt", "Chi tiết Top-Down")],
        "exclude_files": set(),
    },
    {
        "id": "tri-tue-nhan-tao",
        "title": "Trí tuệ nhân tạo",
        "code": "INT3401",
        "category": "Hệ thống, Dữ liệu & AI",
        "accent": "amber",
        "description": "Tác nhân thông minh, Tìm kiếm mù/Heuristic/A*, CSP, Minimax/Alpha-Beta/MCTS, FOL, Mạng Bayes, Logic mờ, ML/DL/RL & Đạo đức AI.",
        "sources": [("ai", ""), ("on tap btl ttnt", "BTL Cờ tướng")],
        "exclude_files": {"Untitled.md", "xx.md"},
    },

    # 4. Đại cương & Lý luận chính trị (6)
    {
        "id": "nha-nuoc-phap-luat-dai-cuong",
        "title": "Nhà nước và Pháp luật đại cương",
        "code": "THL1057",
        "category": "Đại cương & Lý luận chính trị",
        "accent": "amber",
        "description": "Nguồn gốc & bản chất Nhà nước, Hình thức & Bộ máy Nhà nước VN, VBQPPL, Cấu trúc QPPL, Quan hệ PL, Thực hiện/Vi phạm PL & Các ngành luật VN.",
        "sources": [("nhà nước pháp luật đại cương", "")],
        "exclude_files": set(),
    },
    {
        "id": "triet-hoc-mac-lenin",
        "title": "Triết học Mác - Lênin",
        "code": "PHI1006",
        "category": "Đại cương & Lý luận chính trị",
        "accent": "rose",
        "description": "Khái luận Triết học, Chủ nghĩa duy vật biện chứng, Phép biện chứng duy vật, Lý luận nhận thức, Chủ nghĩa duy vật lịch sử & Ngân hàng trắc nghiệm/tự luận.",
        "sources": [("triết học", "")],
        "exclude_files": {"OnTap_TracNghiem_Raw.md"},
    },
    {
        "id": "kinh-te-chinh-tri",
        "title": "Kinh tế chính trị Mác - Lênin",
        "code": "PEC1008",
        "category": "Đại cương & Lý luận chính trị",
        "accent": "amber",
        "description": "Đối tượng/Phương pháp KTCT, Hàng hóa & Thị trường, Giá trị thặng dư, Cạnh tranh & Độc quyền, KTTT định hướng XHCN, CNH-HĐH & Hội nhập KTQT.",
        "sources": [("kinh tế chính trị", "")],
        "exclude_files": set(),
    },
    {
        "id": "chu-nghia-xa-hoi-khoa-hoc",
        "title": "Chủ nghĩa xã hội khoa học",
        "code": "PHI1002",
        "category": "Đại cương & Lý luận chính trị",
        "accent": "orange",
        "description": "Nhập môn CNXHKH, Sứ mệnh lịch sử giai cấp công nhân, Thời kỳ quá độ, Dân chủ & Nhà nước XHCN, Cơ cấu xã hội–giai cấp, Dân tộc–Tôn giáo & Gia đình.",
        "sources": [("chủ nghĩa xã hội khoa học", "")],
        "exclude_files": set(),
    },
    {
        "id": "lich-su-dang",
        "title": "Lịch sử Đảng Cộng sản Việt Nam",
        "code": "HIS1001",
        "category": "Đại cương & Lý luận chính trị",
        "accent": "indigo",
        "description": "Đảng ra đời & Giành chính quyền (1930–1945), Kháng chiến & Thống nhất (1945–1975), Quá độ CNXH & Đổi mới (1975–Nay) cùng bộ câu hỏi ôn thi.",
        "sources": [("lịch sử đảng", "")],
        "exclude_files": set(),
    },
    {
        "id": "tu-tuong-ho-chi-minh",
        "title": "Tư tưởng Hồ Chí Minh",
        "code": "POL1001",
        "category": "Đại cương & Lý luận chính trị",
        "accent": "violet",
        "description": "Cơ sở hình thành TTHCM, Độc lập dân tộc & CNXH, Đảng CSVN & Nhà nước của dân/do dân/vì dân, Đại đoàn kết, Văn hóa – Đạo đức – Con người.",
        "sources": [("tư tưởng hồ chí minh", "")],
        "exclude_files": set(),
    },
]


def slugify(text: str) -> str:
    text = text.replace("đ", "d").replace("Đ", "D")
    nfkd = unicodedata.normalize("NFKD", text)
    ascii_str = "".join(ch for ch in nfkd if not unicodedata.combining(ch))
    ascii_str = re.sub(r"[^a-zA-Z0-9]+", "-", ascii_str).strip("-").lower()
    return ascii_str or "note"


def parse_frontmatter(raw: str):
    tags = []
    meta = {}
    body = raw
    if raw.startswith("---\n") or raw.startswith("---\r\n"):
        parts = re.split(r"\r?\n---\r?\n", raw, maxsplit=1)
        if len(parts) == 2:
            fm_text, body = parts
            in_tags = False
            for line in fm_text.splitlines()[1:]:
                s = line.strip()
                if s.startswith("tags:"):
                    in_tags = True
                    rest = s[5:].strip()
                    if rest.startswith("[") and rest.endswith("]"):
                        tags.extend([t.strip().strip("'\"") for t in rest[1:-1].split(",") if t.strip()])
                        in_tags = False
                elif in_tags and s.startswith("- "):
                    tags.append(s[2:].strip().strip("'\""))
                elif ":" in s:
                    in_tags = False
                    k, v = s.split(":", 1)
                    meta[k.strip()] = v.strip().strip("'\"")
    return meta, tags, body.strip()


def extract_title(body: str, fallback: str) -> str:
    for line in body.splitlines():
        s = line.strip()
        if s.startswith("# "):
            return s[2:].strip()
    return fallback


def extract_headings(body: str):
    headings = []
    in_fence = False
    for line in body.splitlines():
        s = line.strip()
        if s.startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        m = re.match(r"^(#{1,3})\s+(.+)$", s)
        if m:
            level = len(m.group(1))
            text = re.sub(r"[`*_\[\]]", "", m.group(2)).strip()
            headings.append({"level": level, "text": text, "id": slugify(text)})
    return headings


def note_sort_key(item):
    fn = item["filename"].lower()
    group = item["group"].lower()
    group_pri = 0 if group in ("chính", "tổng hợp") else 1
    is_moc = 0 if ("moc" in fn or "master_map" in fn or "mục lục" in fn or "00 -" in fn or "00-" in fn) else 1
    is_cheat = 3 if ("sổ tay" in fn or "cheat" in fn or "công thức" in fn) else 1
    is_ex = 2 if ("bài tập" in fn or "câu hỏi" in fn or "đề thi" in fn) else 1
    nums = [int(x) for x in re.findall(r"\d+", fn)]
    first_num = nums[0] if nums else 999
    second_num = nums[1] if len(nums) > 1 else 0
    return (group_pri, group, is_moc, is_ex if is_ex == 2 else 1, is_cheat, first_num, second_num, fn)


def classify_note_kind(filename: str, rel_path: str) -> str:
    low = (filename + " " + rel_path).lower()
    if "moc" in low or "mục lục" in low or "00 -" in low:
        return "moc"
    if "bài tập" in low or "câu hỏi" in low or "đề thi" in low or "questions" in low:
        return "practice"
    if "sổ tay" in low or "cheat" in low or "công thức" in low:
        return "cheatsheet"
    return "lesson"


def extract_practice_cards(note_record, body: str, resolve_fn):
    cards = []
    cid = note_record["courseId"]
    nid = note_record["id"]
    ntitle = note_record["title"]
    fname_low = note_record["filename"].lower()
    seen_ids = set()

    def add_card(card_id: str, title: str, prompt_md: str, answer_md: str, has_answer: bool = True):
        if card_id in seen_ids:
            suffix = 2
            while f"{card_id}-{suffix}" in seen_ids:
                suffix += 1
            card_id = f"{card_id}-{suffix}"
        seen_ids.add(card_id)
        p_clean = prompt_md.strip()
        a_clean = answer_md.strip()
        if not p_clean:
            p_clean = title
        if not a_clean:
            has_answer = False
            a_clean = f"Chưa có lời giải chi tiết trong note gốc — xem thêm tại **[{ntitle}](#/note/{cid}/{nid})**."
        cards.append({
            "id": card_id,
            "courseId": cid,
            "noteId": nid,
            "sourceTitle": ntitle,
            "title": title,
            "prompt": resolve_fn(p_clean, cid, note_record["sourceRoot"]),
            "answer": resolve_fn(a_clean, cid, note_record["sourceRoot"]),
            "hasAnswer": has_answer,
        })

    # Pattern 1: Bài tập tiêu biểu & Olympic Pattern-Ex ("### Bài X ... \n ... \n > [!success|hint]- ...")
    is_featured_ex = (
        "bài tập tiêu biểu" in fname_low
        or "bài tập tiêu biểu" in ntitle.lower()
        or "bài tập tuần" in fname_low
    )
    if is_featured_ex or note_record["filename"].startswith("Pattern-Ex-"):
        sections = re.split(r"(?=^###\s+Bài\s+\d+)", body, flags=re.MULTILINE)
        for sec in sections:
            m = re.match(r"^###\s+(Bài\s+\d+[^\n]*)\n([\s\S]+)$", sec.strip())
            if not m:
                continue
            title = m.group(1).strip()
            rest = m.group(2).strip()
            ans_match = re.search(r">\s*\[!(?:success|hint)\]-[^\n]*\n([\s\S]+?)(?:\n---|\Z)", rest)
            if ans_match:
                prompt_md = rest[: ans_match.start()].strip()
                if not prompt_md:
                    # Fallback: extract problem statement embedded in heading after "Bài X:"
                    stripped = re.sub(r"^Bài\s+\d+(?:\.\d+)?\s*[:.\-—–]?\s*", "", title).strip()
                    prompt_md = stripped or title
                ans_lines = [re.sub(r"^>\s?", "", l) for l in ans_match.group(1).splitlines()]
                answer_md = "\n".join(ans_lines).strip()
                add_card(f"{cid}:{nid}:{slugify(title)}", title, prompt_md, answer_md, bool(answer_md))
            elif is_featured_ex and len(rest) > 60:
                # Vật lý đại cương weekly worked examples ("### Bài X: ... \n **Dạng:** ... \n <derivation>")
                rest_clean = re.split(r"\n##\s+|\n---\s*\n", rest, maxsplit=1)[0].strip()
                lines = [l for l in rest_clean.splitlines() if l.strip()]
                if len(lines) >= 2:
                    if lines[0].startswith("**Dạng") or lines[0].startswith("Dạng"):
                        prompt_md = f"**{title}**\n\n{lines[0]}"
                        answer_md = "\n".join(lines[1:]).strip()
                    else:
                        prompt_md = title
                        answer_md = rest_clean
                    add_card(f"{cid}:{nid}:{slugify(title)}", title, prompt_md, answer_md, True)

    # Pattern 1b: DSA 04_Problem_Bank (Prompt = intro + pattern cues, Answer = approach + C++/Python code)
    if "04_Problem_Bank" in note_record["relSrc"]:
        sec2 = re.search(r"(?=^##\s+2\.)", body, flags=re.MULTILINE)
        if sec2:
            prompt_md = body[: sec2.start()].strip()
            answer_md = body[sec2.start():].strip()
            prompt_md = re.sub(r"^#\s+[^\n]+\n+", "", prompt_md).strip()
            add_card(f"{cid}:{nid}:prob", ntitle, prompt_md, answer_md, True)

    # Pattern 2: MMT callout pairs (> [!question] ... \n > [!success]- ...)
    q_pattern = re.compile(
        r">\s*\[!question\]\s*([^\n]*)\n((?:>[^\n]*\n)*)\s*(?:>\s*\n)?\s*>\s*\[!success\]-[^\n]*\n((?:>[^\n]*(?:\n|$))*)",
        re.MULTILINE,
    )
    for idx, m in enumerate(q_pattern.finditer(body), 1):
        q_title = m.group(1).strip() or f"Câu hỏi {idx}"
        q_body = "\n".join(re.sub(r"^>\s?", "", l) for l in m.group(2).splitlines()).strip()
        a_body = "\n".join(re.sub(r"^>\s?", "", l) for l in m.group(3).splitlines()).strip()
        add_card(f"{cid}:{nid}:q{idx}", q_title, q_body, a_body, bool(a_body))

    # Pattern 3: Quick self-check sections ("### Câu hỏi tự kiểm tra...")
    sc_match = re.search(
        r"^###\s+(?:Câu hỏi tự kiểm tra[^\n]*|Bài tập tự kiểm tra[^\n]*)\n([\s\S]+?)(?:\n##\s|\Z)",
        body,
        flags=re.MULTILINE,
    )
    if sc_match:
        block = sc_match.group(1).strip()
        items = re.findall(r"(?m)^\d+\.\s+([\s\S]+?)(?=^\d+\.\s+|\Z)", block)
        for idx, item in enumerate(items, 1):
            add_card(
                f"{cid}:{nid}:sc{idx}",
                f"{ntitle} — Tự kiểm tra #{idx}",
                item.strip(),
                f"Xem lại phần lý thuyết trong bài **[{ntitle}](#/note/{cid}/{nid})** để tự đối chiếu lời giải và công thức.",
                False,
            )

    # Pattern 4: Bold question + collapsible > [!success|hint]- answer (Triết học Mác-Lênin banks & mock exams)
    if not cards:
        bold_q_pattern = re.compile(
            r"(?m)^(\*\*(?:Câu|A|B|C|Bài)\s*\d+[^*\n]*\*\*[^\n]*(?:\n(?!>\s*\[!|---|##)[^\n]*)*)\n+>\s*\[!(?:success|hint)\]-[^\n]*\n((?:>[^\n]*(?:\n|$))*)"
        )
        for idx, m in enumerate(bold_q_pattern.finditer(body), 1):
            q_raw = m.group(1).strip()
            a_raw = "\n".join(re.sub(r"^>\s?", "", l) for l in m.group(2).splitlines()).strip()
            if not a_raw:
                continue
            tm = re.match(r"\*\*([^*]+)\*\*", q_raw)
            q_label = tm.group(1).strip().rstrip(".:") if tm else f"Câu {idx}"
            add_card(f"{cid}:{nid}:bq{idx}", f"{q_label} — {ntitle}", q_raw, a_raw, True)

    # Pattern 5: Bold MCQ + "- **Đáp án đúng:**" block (Lịch sử Đảng question banks)
    if not cards:
        lsd_pattern = re.compile(
            r"(?m)^(\*\*Câu\s+\d+[:.\s][^\n]+\n(?:[A-D]\.\s+[^\n]+\n)+)\s*(-\s+\*\*Đáp án đúng:\*\*[^\n]+(?:\n-\s+\*Giải thích:\*[^\n]+)?)"
        )
        for idx, m in enumerate(lsd_pattern.finditer(body), 1):
            q_raw = m.group(1).strip()
            a_raw = m.group(2).strip()
            tm = re.match(r"\*\*(Câu\s+\d+)", q_raw)
            q_label = tm.group(1) if tm else f"Câu {idx}"
            add_card(f"{cid}:{nid}:mcq{idx}", f"{q_label} — {ntitle}", q_raw, a_raw, True)

    # Pattern 6: > [!faq] Câu X: ... callouts (Kinh tế chính trị chapter review Q&A)
    faq_pattern = re.compile(
        r"(?m)^>\s*\[!faq\]-?\s*(Câu\s*\d+[^\n]*)\n((?:>[^\n]*(?:\n|$))*)"
    )
    for idx, m in enumerate(faq_pattern.finditer(body), 1):
        q_head = m.group(1).strip()
        a_raw = "\n".join(re.sub(r"^>\s?", "", l) for l in m.group(2).splitlines()).strip()
        if not a_raw:
            continue
        add_card(f"{cid}:{nid}:faq{idx}", q_head, q_head, a_raw, True)

    # Pattern 7: "## CÂU X: ..." detailed essay answer sheets (CNXHKH 9 câu hỏi ôn tập)
    if not cards and "đáp án chi tiết" in fname_low:
        sections = re.split(r"(?=^##\s+(?:CÂU|Câu)\s+\d+[:.\s])", body, flags=re.MULTILINE)
        for idx, sec in enumerate(sections, 1):
            m = re.match(r"^##\s+((?:CÂU|Câu)\s+\d+[:.\s][^\n]+)\n([\s\S]+)$", sec.strip())
            if not m:
                continue
            q_head = m.group(1).strip()
            a_body = m.group(2).strip()
            add_card(f"{cid}:{nid}:essay{idx}", q_head, q_head, a_body, True)

    # Pattern 8: Sample exam notes ("Đề thi mẫu" with "## Bài N ...")
    if not cards and "đề thi mẫu" in fname_low:
        sections = re.split(r"(?=^##\s+Bài\s+\d+)", body, flags=re.MULTILINE)
        for idx, sec in enumerate(sections, 1):
            m = re.match(r"^##\s+(Bài\s+\d+[^\n]*)\n([\s\S]+)$", sec.strip())
            if not m:
                continue
            title = m.group(1).strip()
            rest = m.group(2).strip()
            ans_split = re.search(r"^###\s+Bài làm:?\s*$", rest, flags=re.MULTILINE)
            if ans_split:
                p_md = rest[: ans_split.start()].strip()
                a_md = rest[ans_split.end():].strip()
                add_card(f"{cid}:{nid}:exam{idx}", f"{title} — {ntitle}", p_md, a_md, bool(a_md))
            else:
                add_card(
                    f"{cid}:{nid}:exam{idx}",
                    f"{title} — {ntitle}",
                    rest,
                    f"Đề luyện tự giải — xem đầy đủ ngữ cảnh và ghi chú trong bài **[{ntitle}](#/note/{cid}/{nid})**.",
                    False,
                )

    return cards


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    NOTES_OUT_DIR.mkdir(parents=True, exist_ok=True)
    if ASSETS_OUT_DIR.exists():
        shutil.rmtree(ASSETS_OUT_DIR)
    ASSETS_OUT_DIR.mkdir(parents=True, exist_ok=True)

    # Index all image assets across the vault (preferring Assets/ on basename collision)
    img_by_rel = {}
    img_by_name = {}
    skip_asset_dirs = {".git", ".obsidian", ".trash", "study-hub", "node_modules", ".agents"}
    for dp, dirnames, filenames in os.walk(VAULT_ROOT):
        dirnames[:] = [d for d in dirnames if d not in skip_asset_dirs]
        for fn in filenames:
            if fn.lower().endswith(IMAGE_EXTS):
                fp = Path(dp) / fn
                rel = fp.relative_to(VAULT_ROOT).as_posix().lower()
                img_by_rel[rel] = fp
                key = fn.lower()
                if key not in img_by_name or rel.startswith("assets/"):
                    img_by_name[key] = fp

    copied_images = {}

    def is_white_bg_image(img_path: Path) -> bool:
        ext = img_path.suffix.lower()
        if ext == ".svg":
            return True
        if HAS_PIL:
            try:
                with Image.open(img_path) as im:
                    # Composite transparent images over white to evaluate perceived background
                    if im.mode in ("RGBA", "LA") or ("transparency" in im.info):
                        bg = Image.new("RGB", im.size, (255, 255, 255))
                        rgba = im.convert("RGBA")
                        bg.paste(rgba, mask=rgba.split()[-1])
                        rgb = bg
                    else:
                        rgb = im.convert("RGB")
                    w, h = rgb.size
                    pts = [
                        (2, 2), (w - 3, 2), (2, h - 3), (w - 3, h - 3),
                        (w // 2, 2), (w // 2, h - 3), (2, h // 2), (w - 3, h // 2),
                    ]
                    vals = [
                        sum(rgb.getpixel((max(0, min(w - 1, x)), max(0, min(h - 1, y))))) / 3.0
                        for x, y in pts
                    ]
                    return (sum(vals) / len(vals)) >= 228.0
            except Exception:
                pass
        # Fallback when Pillow is absent (e.g. CI without Pillow): PNG/diagram naming heuristics
        low_name = img_path.name.lower()
        return ext == ".png" or low_name.startswith("viz_") or low_name.startswith("pasted image")

    def stage_image(src_path: Path) -> str:
        key = str(src_path.resolve()).lower()
        if key in copied_images:
            return copied_images[key]
        src_ext = src_path.suffix.lower()
        white_bg = is_white_bg_image(src_path)
        use_webp = HAS_PIL and src_ext in (".png", ".jpg", ".jpeg")
        base_stem = src_path.stem
        out_ext = ".webp" if use_webp else src_path.suffix
        dest_name = f"{base_stem}{out_ext}"
        dest_path = ASSETS_OUT_DIR / dest_name
        if dest_path.exists():
            dest_name = f"{slugify(src_path.parent.name)}-{base_stem}{out_ext}"
            dest_path = ASSETS_OUT_DIR / dest_name

        if use_webp:
            try:
                with Image.open(src_path) as im:
                    if im.width > 1600:
                        new_h = round(im.height * (1600 / im.width))
                        im = im.resize((1600, new_h), Image.Resampling.LANCZOS)
                    if im.mode not in ("RGB", "RGBA"):
                        im = im.convert("RGBA" if "transparency" in im.info else "RGB")
                    im.save(dest_path, "WEBP", quality=85, method=4)
                # Keep original if WebP somehow ended up larger
                if dest_path.stat().st_size >= src_path.stat().st_size:
                    dest_path.unlink(missing_ok=True)
                    dest_name = f"{dest_path.stem}{src_path.suffix}"
                    dest_path = ASSETS_OUT_DIR / dest_name
                    shutil.copy2(src_path, dest_path)
            except Exception:
                dest_path.unlink(missing_ok=True)
                dest_name = src_path.name
                dest_path = ASSETS_OUT_DIR / dest_name
                shutil.copy2(src_path, dest_path)
        else:
            shutil.copy2(src_path, dest_path)

        theme_hash = "#dark-invert" if white_bg else "#dark-keep"
        rel_url = "./vault-data/assets/" + quote(dest_name) + theme_hash
        copied_images[key] = rel_url
        return rel_url

    # First pass: collect all notes & build lookup tables for wikilink resolution
    notes = []
    by_rel_vault = {}
    by_rel_source = {}
    by_stem = {}

    for course in COURSES:
        cid = course["id"]
        used_ids = set()
        for src_rel, group_label in course["sources"]:
            src_dir = VAULT_ROOT / src_rel
            if not src_dir.exists():
                print("WARNING missing source:", src_dir)
                continue
            exclude_dirs = course.get("exclude_dirs", set())
            for dp, dirnames, filenames in os.walk(src_dir):
                dirnames[:] = [d for d in dirnames if d not in exclude_dirs]
                for fn in sorted(filenames):
                    if not fn.endswith(".md"):
                        continue
                    if fn in course["exclude_files"]:
                        continue
                    full_path = Path(dp) / fn
                    raw = full_path.read_text(encoding="utf-8", errors="replace")
                    if not raw.strip():
                        continue
                    meta, tags, body = parse_frontmatter(raw)
                    stem = full_path.stem
                    title = extract_title(body, stem)
                    rel_vault = full_path.relative_to(VAULT_ROOT).as_posix()
                    rel_src = full_path.relative_to(src_dir).as_posix()

                    base_id = slugify(rel_src[:-3])
                    nid = base_id
                    k = 2
                    while nid in used_ids:
                        nid = f"{base_id}-{k}"
                        k += 1
                    used_ids.add(nid)

                    rec = {
                        "id": nid,
                        "courseId": cid,
                        "group": group_label or (Path(rel_src).parent.as_posix() if Path(rel_src).parent.as_posix() != "." else "Chính"),
                        "title": title,
                        "filename": fn,
                        "stem": stem,
                        "relVault": rel_vault,
                        "relSrc": rel_src,
                        "sourceRoot": src_rel,
                        "kind": classify_note_kind(fn, rel_src),
                        "tags": tags,
                        "headings": extract_headings(body),
                        "body": body,
                        "wordCount": len(re.findall(r"\w+", body)),
                    }
                    notes.append(rec)

                    for key in (rel_vault, rel_vault[:-3]):
                        by_rel_vault[key.lower()] = (cid, nid, title)
                    for key in (rel_src, rel_src[:-3]):
                        by_rel_source[(cid, key.lower())] = (cid, nid, title)
                    by_stem.setdefault((cid, stem.lower()), (cid, nid, title))
                    by_stem.setdefault(("GLOBAL", stem.lower()), (cid, nid, title))

    def find_image_asset(raw_path: str, current_src_root: str):
        norm_img = unquote(raw_path).replace("\\", "/").strip()
        while norm_img.startswith("./") or norm_img.startswith("../"):
            norm_img = norm_img[2:] if norm_img.startswith("./") else norm_img[3:]
        return (
            img_by_rel.get(norm_img.lower())
            or img_by_rel.get((current_src_root + "/" + norm_img).lower())
            or img_by_name.get(Path(norm_img).name.lower())
        )

    def resolve_wikilink(target_raw: str, current_cid: str, current_src_root: str):
        # Split alias & heading (handles both | and escaped \| inside Markdown tables)
        if "|" in target_raw:
            path_part, alias = re.split(r"\\?\|", target_raw, maxsplit=1)
        else:
            path_part, alias = target_raw, None

        path_part = path_part.split("#", 1)[0].strip()
        if not path_part:
            return None, alias or target_raw

        # Handle image embeds (.png, .jpg, .jpeg, .gif, .webp, .svg)
        lower_p = path_part.lower()
        if lower_p.endswith(IMAGE_EXTS):
            img_hit = find_image_asset(path_part, current_src_root)
            clean_alias = alias.strip() if alias else None
            if clean_alias and re.fullmatch(r"\d+(?:x\d+)?", clean_alias):
                clean_alias = None
            alt_text = clean_alias or Path(unquote(path_part)).stem
            if img_hit:
                return f"img:{stage_image(img_hit)}", alt_text
            return f"pdf:{Path(path_part).name}", f"🖼️ {Path(path_part).name}"

        # Handle non-md binary files (pdf, mp4, srt)
        if any(lower_p.endswith(ext) for ext in (".pdf", ".mp4", ".srt")):
            label = alias or Path(path_part).name
            return f"pdf:{label}", f"📄 {label}"

        norm = path_part.replace("\\", "/").lstrip("./")
        while norm.startswith("../"):
            norm = norm[3:]
        norm_low = norm.lower()
        stem_low = Path(norm).stem.lower()

        hit = (
            by_rel_source.get((current_cid, norm_low))
            or by_rel_vault.get(norm_low)
            or by_rel_vault.get((current_src_root + "/" + norm).lower())
            or by_stem.get((current_cid, stem_low))
            or by_stem.get(("GLOBAL", stem_low))
        )
        if hit:
            tcid, tnid, ttitle = hit
            return f"#/note/{tcid}/{tnid}", (alias or ttitle)
        return None, (alias or Path(path_part).name)

    def transform_markdown(md_text: str, current_cid: str, current_src_root: str):
        def repl_normal(m):
            inner = m.group(1) or m.group(2)
            href, label = resolve_wikilink(inner, current_cid, current_src_root)
            if href and href.startswith("img:"):
                return f"![{label}]({href[4:]})"
            if href and href.startswith("pdf:"):
                return f"`{label}`"
            if href:
                return f"[{label}]({href})"
            return f"**{label}**"

        def repl_md_image(m):
            alt = m.group(1)
            raw_target = m.group(2).strip()
            if raw_target.startswith(("http://", "https://", "data:", "./vault-data/assets/")):
                return m.group(0)
            # Strip optional angle brackets or title ("...")
            target = raw_target
            if target.startswith("<") and ">" in target:
                target = target[1:target.index(">")]
            else:
                target = re.split(r'\s+["\']', target, maxsplit=1)[0].strip()
            if not unquote(target).lower().endswith(IMAGE_EXTS):
                return m.group(0)
            img_hit = find_image_asset(target, current_src_root)
            if img_hit:
                clean_alt = alt.strip() or Path(unquote(target)).stem
                return f"![{clean_alt}]({stage_image(img_hit)})"
            return m.group(0)

        def repl_mermaid(m):
            inner = m.group(1) or m.group(2)
            _, label = resolve_wikilink(inner, current_cid, current_src_root)
            return label

        # Transform line-by-line so fenced code blocks (especially Mermaid) keep plain labels
        out_lines = []
        in_fence = False
        in_mermaid = False
        for line in md_text.splitlines():
            s = line.strip()
            if s.startswith("```"):
                if not in_fence:
                    in_fence = True
                    in_mermaid = s.startswith("```mermaid")
                else:
                    in_fence = False
                    in_mermaid = False
                out_lines.append(line)
                continue
            if in_mermaid:
                out_lines.append(re.sub(r"!\[\[([^\]]+)\]\]|\[\[([^\]]+)\]\]", repl_mermaid, line))
            elif in_fence:
                out_lines.append(line)
            else:
                line = re.sub(r"!\[\[([^\]]+)\]\]|\[\[([^\]]+)\]\]", repl_normal, line)
                line = re.sub(r"!\[([^\]]*)\]\(([^)]+)\)", repl_md_image, line)
                out_lines.append(line)
        return "\n".join(out_lines)

    # Sort notes within each course cleanly
    course_notes_map = {c["id"]: [] for c in COURSES}
    for n in notes:
        course_notes_map[n["courseId"]].append(n)
    for cid in course_notes_map:
        course_notes_map[cid].sort(key=note_sort_key)

    practice_cards = []
    catalog_courses = []

    for course in COURSES:
        cid = course["id"]
        c_dir = NOTES_OUT_DIR / cid
        c_dir.mkdir(parents=True, exist_ok=True)
        c_notes = course_notes_map[cid]

        note_summaries = []
        for idx, n in enumerate(c_notes):
            prev_n = c_notes[idx - 1] if idx > 0 else None
            next_n = c_notes[idx + 1] if idx + 1 < len(c_notes) else None

            rendered_body = transform_markdown(n["body"], cid, n["sourceRoot"])
            cards = extract_practice_cards(n, n["body"], transform_markdown)
            practice_cards.extend(cards)

            # Plain snippet for client-side search
            snippet_src = re.sub(r"```[\s\S]*?```", " ", n["body"])
            snippet_src = re.sub(r"[#>*`$|\[\]]", " ", snippet_src)
            snippet = " ".join(snippet_src.split())[:220]

            note_payload = {
                "id": n["id"],
                "courseId": cid,
                "courseTitle": course["title"],
                "group": n["group"],
                "title": n["title"],
                "filename": n["filename"],
                "kind": n["kind"],
                "tags": n["tags"],
                "headings": n["headings"],
                "wordCount": n["wordCount"],
                "readMinutes": max(1, round(n["wordCount"] / 200)),
                "prev": {"id": prev_n["id"], "title": prev_n["title"]} if prev_n else None,
                "next": {"id": next_n["id"], "title": next_n["title"]} if next_n else None,
                "body": rendered_body,
            }
            (c_dir / f"{n['id']}.json").write_text(json.dumps(note_payload, ensure_ascii=False), encoding="utf-8")

            note_summaries.append({
                "id": n["id"],
                "courseId": cid,
                "group": n["group"],
                "title": n["title"],
                "kind": n["kind"],
                "tags": n["tags"],
                "readMinutes": note_payload["readMinutes"],
                "snippet": snippet,
            })

        catalog_courses.append({
            **{k: course[k] for k in ("id", "title", "code", "category", "accent", "description")},
            "noteCount": len(note_summaries),
            "notes": note_summaries,
        })

    catalog = {
        "generatedAt": datetime.now().strftime("%Y-%m-%d"),
        "excludedCategories": [],
        "totalNotes": len(notes),
        "totalPracticeCards": len(practice_cards),
        "courses": catalog_courses,
    }
    (OUT_DIR / "catalog.json").write_text(json.dumps(catalog, ensure_ascii=False), encoding="utf-8")
    (OUT_DIR / "practice-vault.json").write_text(json.dumps(practice_cards, ensure_ascii=False), encoding="utf-8")

    print(f"Synced {len(notes)} notes across {len(catalog_courses)} courses.")
    print(f"Extracted {len(practice_cards)} interactive vault exercise cards.")
    for c in catalog_courses:
        print(f"  - {c['title']} ({c['code']}): {c['noteCount']} notes")


if __name__ == "__main__":
    main()
