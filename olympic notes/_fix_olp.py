import os
import re
import sys
import hashlib
import collections

sys.stdout.reconfigure(encoding="utf-8")

ROOT = "."
APPLY = "--apply" in sys.argv

# ---------------------------------------------------------------------------
# 1. Inventory & Duplicate file_N.pdf check
# ---------------------------------------------------------------------------
def build_inventory():
    all_files = []
    for dp, dn, fn in os.walk(ROOT):
        for f in fn:
            if f == "_fix_olp.py":
                continue
            rp = os.path.join(dp, f).replace("\\", "/")
            if rp.startswith("./"):
                rp = rp[2:]
            all_files.append(rp)
    return all_files

all_files = build_inventory()

# Identify file_N.pdf duplicates in 2026/pdf_sources/
p2026_dir = "2026/pdf_sources"
named_hashes = {}
file_n_to_delete = []
file_n_unmatched = []

for rp in all_files:
    if rp.startswith(p2026_dir + "/") and rp.lower().endswith(".pdf"):
        bn = os.path.basename(rp)
        if not re.match(r"^file_\d+\.pdf$", bn):
            h = hashlib.md5(open(rp, "rb").read()).hexdigest()
            named_hashes[h] = rp

for rp in all_files:
    if rp.startswith(p2026_dir + "/") and re.match(r"^file_\d+\.pdf$", os.path.basename(rp)):
        h = hashlib.md5(open(rp, "rb").read()).hexdigest()
        if h in named_hashes:
            file_n_to_delete.append((rp, named_hashes[h]))
        else:
            file_n_unmatched.append(rp)

print(f"[1] Duplicate file_N.pdf to delete: {len(file_n_to_delete)} (unmatched: {len(file_n_unmatched)})")
if APPLY:
    for rp, _ in file_n_to_delete:
        os.remove(rp)

# Empty dirs in 2026/
empty_dirs = []
for d in ["2026/Trước đợt 1", "2026/Đợt 1", "2026/Đợt 2"]:
    if os.path.isdir(d) and not os.listdir(d):
        empty_dirs.append(d)
        if APPLY:
            os.rmdir(d)
print(f"[2] Empty dirs removed: {empty_dirs}")

# Convert note.txt from UTF-16 LE to UTF-8
note_path = "ky yeu + de chinh thuc/note.txt"
if os.path.exists(note_path):
    raw = open(note_path, "rb").read()
    if raw.startswith(b"\xff\xfe") or raw.startswith(b"\xfe\xff"):
        txt_note = raw.decode("utf-16").replace("\r\n", "\n")
        print(f"[3] Converting {note_path} from UTF-16 to UTF-8")
        if APPLY:
            open(note_path, "w", encoding="utf-8", newline="\n").write(txt_note)

# Rebuild inventory excluding file_N.pdf (simulated if dry-run)
all_files = [rp for rp in build_inventory() if not re.match(r"^2026/pdf_sources/file_\d+\.pdf$", rp)]
md_files = [rp for rp in all_files if rp.endswith(".md")]
pdf_files = [rp for rp in all_files if rp.lower().endswith(".pdf")]

# Lookup maps
md_by_rel = {rp[:-3].lower(): rp for rp in md_files}
md_by_bn = collections.defaultdict(list)
for rp in md_files:
    md_by_bn[os.path.basename(rp)[:-3].lower()].append(rp)

pdf_by_rel = {rp.lower(): rp for rp in pdf_files}
pdf_by_bn = collections.defaultdict(list)
for rp in pdf_files:
    pdf_by_bn[os.path.basename(rp).lower()].append(rp)

# Also strip spaces/hyphens/diacritics helper for exact known typo map
PDF_RENAME_MAP = {
    "thuyet phan dao ham.pdf": "ly thuyet phan dao ham.pdf",
    "thuyet tichphan (1).pdf": "ly thuyet tich phan (1).pdf",
    "thuyet tichphan.pdf": "ly thuyet tich phan (1).pdf",
    "ly thuyet tich phan.pdf": "ly thuyet tich phan (1).pdf",
    "thuyet chuoi, day ham, chuoi ham.pdf": "lý thuyết chuỗi, dày hàm, chuổi hàm.pdf",
    "thuyết chuoi/day ham/chuoi ham.pdf": "lý thuyết chuỗi, dày hàm, chuổi hàm.pdf",
    "thuyet khong gian metric (2).pdf": "lý thuyết không gian mêtric (2).pdf",
    "thuyet khong gian metric.pdf": "lý thuyết không gian mêtric (2).pdf",
    "định cesaro-stolz (1).pdf": "định lý Cesaro-Stolz (1).pdf",
    "định cesaro-stolz.pdf": "định lý Cesaro-Stolz (1).pdf",
    "định lý cesaro-stolz.pdf": "định lý Cesaro-Stolz (1).pdf",
    "một loại dãy quan trọng (1).pdf": "một số loại dãy quan trọng (1).pdf",
    "một loại dãy quan trọng.pdf": "một số loại dãy quan trọng (1).pdf",
    "bài tập nhà tết giải tích (1).pdf": "bài tập về nhà tết giải tích (1).pdf",
    "giải tích đáp thi thử 1.pdf": "Giải tích - đáp án đề thi thử 1.pdf",
    "giải tích đáp thi thử 2.pdf": "Giải tích - đáp án đề thi thử 2.pdf",
    "giải tích btvn tuần 1 (day hàm số).pdf": "Giải tích btvn tuần 1 (Dãy số và hàm số).pdf",
    "giải tích btvn tuần 1 (dãy hàm số).pdf": "Giải tích btvn tuần 1 (Dãy số và hàm số).pdf",
    "giải tích trên lớp tuần 1 (day hàm số).pdf": "Giải tích trên lớp tuần 1 (Dãy số và hàm số).pdf",
    "giải tích trên lớp tuần 1 (dãy hàm số).pdf": "Giải tích trên lớp tuần 1 (Dãy số và hàm số).pdf",
    "giải tích btvn tuần 2 (phép tính phân hàm 1 biến).pdf": "Giải tích btvn tuần 2 (Phép tính vi phân hàm 1 biến).pdf",
    "giải tích trên lớp tuần 2 (phép tính phân hàm 1 biến).pdf": "Giải tích trên lớp tuần 2 (Phép tính vi phân hàm 1 biến).pdf",
    "giải tích trên lớp tuần 5 (chuỗi số, dãy hàm chuỗi hàm).pdf": "Giải tích trên lớp tuần 5 (Chuỗi số, dãy hàm và chuối hàm).pdf",
    "giải tích trên lớp tuần 6 (không gian metric).pdf": "Giải tích trên lớp tuần 6 (Không gian metric) .pdf",
    "phép tính phân (phần 2) toán thực tế.pdf": "Phép tính vi phân (phần 2) + toán thực tế.pdf",
    "phép tính vi phân (phần 2) toán thực tế.pdf": "Phép tính vi phân (phần 2) + toán thực tế.pdf",
    "annual vojtech jarnik.pdf": "Annual Vojtěch Jarník.pdf",
    "đại bài giảng tuần 1 (ma trận định thức).pdf": "Đại số bài giảng tuần 1 (Ma trận - Định thức).pdf",
    "đại số bài giảng tuần 1 (ma trận định thức).pdf": "Đại số bài giảng tuần 1 (Ma trận - Định thức).pdf",
    "đại btvn tuần 1 (ma trận định thức).pdf": "Đại số btvn tuần 1 (Ma trận - Định thức).pdf",
    "đại số btvn tuần 1 (ma trận định thức).pdf": "Đại số btvn tuần 1 (Ma trận - Định thức).pdf",
    "đại trên lớp tuần 1 (ma trận định thức).pdf": "Đại số trên lớp tuần 1 (Ma trận - Định thức).pdf",
    "đại số trên lớp tuần 1 (ma trận định thức).pdf": "Đại số trên lớp tuần 1 (Ma trận - Định thức).pdf",
    "đại bài giảng tuần 2p1 (hệ phương trình tuyến tính).pdf": "Đại số bài giảng tuần 2 p1 (Hệ phương trình tuyến tính).pdf",
    "đại số bài giảng tuần 2p1 (hệ phương trình tuyến tính).pdf": "Đại số bài giảng tuần 2 p1 (Hệ phương trình tuyến tính).pdf",
    "đại btvn tuần 2 (hệ phương trình tuyến tính).pdf": "Đại số btvn tuần 2 (Hệ phương trình tuyến tính).pdf",
    "đại trên lớp tuần 2p1 (hệ phương trình tuyến tính).pdf": "Đại số trên lớp tuần 2 p1 (Hệ phương trình tuyến tính).pdf",
    "đại số trên lớp tuần 2p1 (hệ phương trình tuyến tính).pdf": "Đại số trên lớp tuần 2 p1 (Hệ phương trình tuyến tính).pdf",
    "đại bài giảng tuần 2p2 (ma trận khối và ứng dụng).pdf": "Đại số bài giảng tuần 2 p2 (Ma trận khối và ứng dụng).pdf",
    "đại số bài giảng tuần 2p2 (ma trận khối và ứng dụng).pdf": "Đại số bài giảng tuần 2 p2 (Ma trận khối và ứng dụng).pdf",
    "đại trên lớp tuần 2p2 (ứng dụng giải hptt + ma trận khối).pdf": "Đại số trên lớp tuần 2 p2 (Ứng dụng giải hệ phương trình tuyến tính + Ma trận khối).pdf",
    "đại số trên lớp tuần 2p2 (ứng dụng giải hptt + ma trận khối).pdf": "Đại số trên lớp tuần 2 p2 (Ứng dụng giải hệ phương trình tuyến tính + Ma trận khối).pdf",
    "đại bài giảng tuần 3 (không gian vector ánh tuyến tính).pdf": "Đại số bài giảng tuần 3 (Không gian vector - Ánh xạ tuyến tính).pdf",
    "đại số bài giảng tuần 3 (không gian vector ánh tuyến tính).pdf": "Đại số bài giảng tuần 3 (Không gian vector - Ánh xạ tuyến tính).pdf",
    "đại btvn tuần 3 (ma trận khối không gian vector ánh tuyến tính).pdf": "Đại số btvn tuần 3 (Ma trận khối - Không gian vector - Ánh xạ tuyến tính).pdf",
    "đại số btvn tuần 3 (ma trận khối không gian vector ánh tuyến tính).pdf": "Đại số btvn tuần 3 (Ma trận khối - Không gian vector - Ánh xạ tuyến tính).pdf",
    "đại trên lớp tuần 3p1 (không gian vector - ánh tuyến tính).pdf": "Đại số trên lớp tuần 3 p1 (Không gian vector - Ánh xạ tuyến tính).pdf",
    "đại số trên lớp tuần 3p1 (không gian vector - ánh tuyến tính).pdf": "Đại số trên lớp tuần 3 p1 (Không gian vector - Ánh xạ tuyến tính).pdf",
    "đại bài giảng tuần 4 (hạng của trận giá trị riêng, vector riêng, chéo hóa).pdf": "Đại số bài giảng tuần 4 (Hạng của ma trận - Giá trị riêng, vector riêng, chéo hóa).pdf",
    "đại số bài giảng tuần 4 (hạng của trận giá trị riêng, vector riêng, chéo hóa).pdf": "Đại số bài giảng tuần 4 (Hạng của ma trận - Giá trị riêng, vector riêng, chéo hóa).pdf",
    "đại trên lớp tuần 3p2 (hạng của ma trận - gt/vt riêng, chéo hóa).pdf": "Đại số trên lớp tuần 3 p2 (Hạng của ma trận - Giá trị riêng, vector riêng, chéo hóa).pdf",
    "đại số trên lớp tuần 3p2 (hạng của ma trận - gt/vt riêng, chéo hóa).pdf": "Đại số trên lớp tuần 3 p2 (Hạng của ma trận - Giá trị riêng, vector riêng, chéo hóa).pdf",
    "đại bài giảng tuần 6 (tổ hợp thức).pdf": "Đại số bài giảng tuần 6 (Tổ hợp - Đa thức).pdf",
    "đại số bài giảng tuần 6 (tổ hợp thức).pdf": "Đại số bài giảng tuần 6 (Tổ hợp - Đa thức).pdf",
    "đại trên lớp tuần 6 (tổ hợp thức).pdf": "Đại số trên lớp tuần 6 (Tổ hợp - Đa thức).pdf",
    "đại số trên lớp tuần 6 (tổ hợp thức).pdf": "Đại số trên lớp tuần 6 (Tổ hợp - Đa thức).pdf",
    "đại btvn tuần 1.pdf": "Đại số btvn tuần 1.pdf",
    "đại btvn tuần 2.pdf": "Đại số btvn tuần 2.pdf",
    "đại btvn tuần 3.pdf": "Đại số btvn tuần 3.pdf",
    "đại btvn tuần 4.pdf": "Đại số btvn tuần 4.pdf",
    "đại btvn tuần 5.pdf": "Đại số btvn tuần 5.pdf",
    "đại btvn tuần 6.pdf": "Đại số btvn tuần 6.pdf",
    "đại btvn tuần 7.pdf": "Đại số btvn tuần 7.pdf",
    "đại trên lớp tuần 1.pdf": "Đại số trên lớp tuần 1.pdf",
    "đại trên lớp tuần 2.pdf": "Đại số trên lớp tuần 2.pdf",
    "đại trên lớp tuần 3.pdf": "Đại số trên lớp tuần 3.pdf",
    "đại trên lớp tuần 4.pdf": "Đại số trên lớp tuần 4.pdf",
    "đại trên lớp tuần 5.pdf": "Đại số trên lớp tuần 5.pdf",
    "đại trên lớp tuần 6.pdf": "Đại số trên lớp tuần 6.pdf",
    "đại tuần 1 (hệ phương trình tuyến tính).pdf": "Đại số tuần 1 (Hệ phương trình tuyến tính).pdf",
    "đại tuần 2 (ma trận, định thức).pdf": "Đại số tuần 2 (Ma trận, định thức).pdf",
    "đại tuần 3 (tổ hợp).pdf": "Đại số tuần 3 (Tổ hợp).pdf",
    "đại tuần 4 (đa thức).pdf": "Đại số tuần 4 (Đa thức).pdf",
    "đại tuần 5 (ma trận, định thức).pdf": "Đại số tuần 5 (Ma trận, định thức).pdf",
    "đại tuần 6 (đa thức).pdf": "Đại số tuần 6 (Đa thức).pdf",
    "đại bài giảng tuần 5 (ma trận, định thức).pdf": "Đại số tuần 5 (Ma trận, định thức).pdf",
    "bai giang dai so ktqd.pdf": "bai giang dai so - KTQD.pdf",
    "bai giang dai dhsp hcm.pdf": "bai giang dai so - DHSP HCM.pdf",
    "giai tich van phu quoc tap 1.pdf": "Giai Tich - Van Phu Quoc - Tap 1.pdf",
    "giai tich van phu quoc tap 2.pdf": "Giai Tich - Van Phu Quoc - Tap 2.pdf",
    "baigiang_2026-ds-1-12.pdf": "BaiGiang_2026-DS-1-12 (1).pdf",
    "baigiang_2026-ds-13-20.pdf": "BaiGiang_2026-DS-13-20 (1).pdf",
    "baigiang_2026-ds-38-41.pdf": "BaiGiang_2026-DS-38-41 (1).pdf",
    "baigiang_2026-gt-1-13.pdf": "BaiGiang_2026-GT-1-13 (1).pdf",
    "baigiang_2026-gt-14-25.pdf": "BaiGiang_2026-GT-14-25 (1).pdf",
    "baitap_2026-gt.pdf": "BaiTap_2026-GT (1).pdf",
    "rank cua tran.pdf": "rank cua ma tran.pdf",
    "luy thua tran.pdf": "luy thua ma tran.pdf",
    "a collection limits.pdf": "A collection of limits.pdf",
    "tai lieu dai so.pdf": "tai lieu dai so.pdf",
}

MD_RENAME_MAP = {
    "bai giang dai so ktqd": "tong hop bai giang/bai giang dai so - KTQD",
    "bai giang dai dhsp hcm": "tong hop bai giang/bai giang dai so - DHSP HCM",
    "rank cua tran": "tong hop bai giang/rank cua ma tran",
    "luy thua tran": "tong hop bai giang/luy thua ma tran",
    "a collection limits": "tong hop bai giang/A collection of limits",
    "dai so 2006-2011": "tong hop bai giang/dai 2006-2011",
    "tong hop bai giang/bai giang dai so ktqd": "tong hop bai giang/bai giang dai so - KTQD",
    "tong hop bai giang/bai giang dai dhsp hcm": "tong hop bai giang/bai giang dai so - DHSP HCM",
    "tong hop bai giang/rank cua tran": "tong hop bai giang/rank cua ma tran",
    "tong hop bai giang/luy thua tran": "tong hop bai giang/luy thua ma tran",
    "tong hop bai giang/a collection limits": "tong hop bai giang/A collection of limits",
    "tong hop bai giang/dai so 2006-2011": "tong hop bai giang/dai 2006-2011",
    "yeu chinh thuc/ky-yeu-olp": "ky yeu + de chinh thuc/ky-yeu-olp",
    "ky yeu chinh thuc/ky-yeu-olp": "ky yeu + de chinh thuc/ky-yeu-olp",
}

TEXT_FIXES = [
    ("Phân loại chuyên đề细", "Phân loại chuyên đề chi tiết"),
    ("Cần警惕 (cảnh giác)", "Cần cảnh giác"),
    ("xem có dạng 확 định không", "xem có dạng xác định không"),
    ("nghiệm là điểm不动 của", "nghiệm là điểm bất động của"),
    ("phương trình不动 điểm", "phương trình điểm bất động"),
    (",不动 điểm", ", điểm bất động"),
    ("**Hàm đơn giản**稠密 trong", "**Hàm đơn giản** trù mật trong"),
    ("**Hàm liên tục có حامل nhỏ** (compactly supported)稠密 trong", "**Hàm liên tục có giá compact** (compactly supported) trù mật trong"),
    ("t.е.", "tức là"),
    ("Tìm chuỗi vectơ广义", "Tìm chuỗi vectơ riêng suy rộng"),
    ("где Mₖ", "với Mₖ"),
    ("làkeleton", "là bộ khung (skeleton)"),
    ("Không gian metrix", "Không gian metric"),
    ("Không Gian Metrix", "Không Gian Metric"),
    ("không gian metrix", "không gian metric"),
    ("Metrix & Compac", "Metric & Compac"),
    ("khong-gian-metrix", "khong-gian-metric"),
    ("Đề Thí", "Đề Thi"),
    ("đề thí", "đề thi"),
    ("obsidian/olpnotes/", "olympic notes/"),
    ("`yeu chinh thuc/`", "`ky yeu + de chinh thuc/`"),
    ("yeu chinh thuc/ky-yeu-olp", "ky yeu + de chinh thuc/ky-yeu-olp"),
    ("ky yeu chinh thuc/ky-yeu-olp", "ky yeu + de chinh thuc/ky-yeu-olp"),
    ("ky yeu chinh thuc/pdf_sources/", "ky yeu + de chinh thuc/pdf_sources/"),
]

# Inline backtick PDF name corrections
BACKTICK_PDF_FIXES = list(PDF_RENAME_MAP.items())

def resolve_wikilink(current_md, is_embed, raw_inner):
    # Preserve templates untouched
    if current_md.startswith("Templates/") or current_md.startswith("Patterns/Template-"):
        return f"{is_embed}[[{raw_inner}]]", None

    # Split alias
    alias = ""
    if "|" in raw_inner:
        left, alias = raw_inner.split("|", 1)
    else:
        left = raw_inner

    # Split heading/page anchor
    anchor = ""
    if "#" in left:
        target, anchor = left.split("#", 1)
        anchor = "#" + anchor
    else:
        target = left

    target = target.strip()
    if not target:
        return f"{is_embed}[[{raw_inner}]]", None

    # Normalize folder prefixes
    norm = target.replace("\\", "/")
    norm = re.sub(r"^obsidian/olpnotes/", "", norm, flags=re.I)
    norm = re.sub(r"^olympic notes/", "", norm, flags=re.I)
    norm = re.sub(r"^olpnotes/", "", norm, flags=re.I)
    norm = re.sub(r"^(ky )?yeu chinh thuc/", "ky yeu + de chinh thuc/", norm, flags=re.I)

    # Resolve relative ../
    if norm.startswith("../") or norm.startswith("./"):
        cur_dir = os.path.dirname(current_md)
        norm = os.path.normpath(os.path.join(cur_dir, norm)).replace("\\", "/")
        if norm.startswith("./"):
            norm = norm[2:]

    # Special folder-only links in INDEX-Patterns.md
    if norm.rstrip("/").lower() == "tong hop bai giang":
        return f"[[olympic notes/tong hop bai giang/README|{alias or 'Tổng hợp bài giảng'}]]", None
    if norm.rstrip("/").lower() == "2026/pdf_sources":
        return f"[[olp-2026-lectures|{alias or 'Bài giảng & PDF 2026'}]]", None

    # Handle PDF links
    if norm.lower().endswith(".pdf"):
        bn = os.path.basename(norm)
        bn_low = bn.lower()
        # Check rename map
        if bn_low in PDF_RENAME_MAP:
            bn = PDF_RENAME_MAP[bn_low]
            bn_low = bn.lower()

        if bn_low in pdf_by_bn:
            real_pdf = pdf_by_bn[bn_low][0]
            alias_part = f"|{alias}" if alias else ""
            return f"{is_embed}[[olympic notes/{real_pdf}{anchor}{alias_part}]]", None
        else:
            # Nonexistent / hallucinated PDF embed -> convert to clean text note
            if is_embed == "!":
                return f"*(Chưa có PDF: `{bn}`)*", ("FAKE_PDF_EMBED", bn)
            else:
                return f"`{bn}` *(chưa có PDF)*", ("FAKE_PDF_LINK", bn)

    # Handle MD links
    norm_no_md = norm[:-3] if norm.lower().endswith(".md") else norm
    key_low = norm_no_md.lower()
    if key_low in MD_RENAME_MAP:
        norm_no_md = MD_RENAME_MAP[key_low]
        key_low = norm_no_md.lower()

    real_md = None
    if key_low in md_by_rel:
        real_md = md_by_rel[key_low]
    else:
        bn_key = os.path.basename(key_low)
        if bn_key in MD_RENAME_MAP:
            mapped = MD_RENAME_MAP[bn_key].lower()
            real_md = md_by_rel.get(mapped)
        elif bn_key in md_by_bn and len(md_by_bn[bn_key]) == 1:
            real_md = md_by_bn[bn_key][0]
        else:
            # Try relative to current dir
            cur_dir = os.path.dirname(current_md)
            joined = (cur_dir + "/" + norm_no_md if cur_dir else norm_no_md).lower()
            if joined in md_by_rel:
                real_md = md_by_rel[joined]

    if real_md:
        rel_no_ext = real_md[:-3]
        bn_no_ext = os.path.basename(rel_no_ext)
        # If README (ambiguous), use full vault-relative path
        if bn_no_ext.lower() == "readme":
            dest = f"olympic notes/{rel_no_ext}"
        else:
            dest = bn_no_ext
        alias_part = f"|{alias}" if alias else ""
        return f"{is_embed}[[{dest}{anchor}{alias_part}]]", None

    return f"{is_embed}[[{raw_inner}]]", ("UNRESOLVED_MD", raw_inner)


# Process all markdown files
modified_count = 0
fake_pdfs_cleaned = collections.Counter()
unresolved_remaining = collections.defaultdict(list)

for rp in md_files:
    orig = open(rp, "r", encoding="utf-8").read()
    txt = orig

    # 1. Text fixes (outside or inside, all safe)
    for old, new in TEXT_FIXES:
        txt = txt.replace(old, new)

    # Fix `00-START-HERE.md` unrendered date template
    if rp == "00-START-HERE.md":
        txt = txt.replace("{{date:YYYY-MM-DD}}", "2026-11-20")

    # 2. Fix inline backtick PDF names (case-insensitive exact match inside `...`)
    def fix_backtick(m):
        inner = m.group(1)
        if not inner.lower().endswith(".pdf"):
            return m.group(0)
        # Keep folder prefix if any, normalize old 2026 batch folders to pdf_sources
        if "/" in inner:
            folder, fn = inner.rsplit("/", 1)
            folder_norm = re.sub(r"^2026/(Trước đợt 1|Đợt 1|Đợt 2)$", "2026/pdf_sources", folder)
            fn_fixed = PDF_RENAME_MAP.get(fn.lower(), fn)
            # Also fix tong hop bai giang/<file>.pdf -> tong hop bai giang/pdf_sources/<file>.pdf
            if folder_norm == "tong hop bai giang":
                folder_norm = "tong hop bai giang/pdf_sources"
            return f"`{folder_norm}/{fn_fixed}`"
        else:
            fn_fixed = PDF_RENAME_MAP.get(inner.lower(), inner)
            return f"`{fn_fixed}`"

    txt = re.sub(r"`([^`\n]+\.pdf)`", fix_backtick, txt)

    # 3. Fix wikilinks outside fenced code blocks
    parts = re.split(r"(```.*?```)", txt, flags=re.S)
    for i in range(0, len(parts), 2):
        def repl_link(m):
            is_emb, inner = m.group(1), m.group(2)
            res, issue = resolve_wikilink(rp, is_emb, inner)
            if issue:
                kind, val = issue
                if kind.startswith("FAKE_PDF"):
                    fake_pdfs_cleaned[val] += 1
                else:
                    unresolved_remaining[rp].append(val)
            return res
        parts[i] = re.sub(r"(!?)\[\[([^\]]+)\]\]", repl_link, parts[i])
    txt = "".join(parts)

    if txt != orig:
        modified_count += 1
        if APPLY:
            open(rp, "w", encoding="utf-8", newline="\n").write(txt)

print(f"[4] Markdown files modified: {modified_count}/{len(md_files)}")
print(f"[5] Hallucinated/nonexistent PDF embeds cleaned: {sum(fake_pdfs_cleaned.values())} across {len(fake_pdfs_cleaned)} unique filenames")
print(f"[6] Remaining unresolved non-PDF wikilinks in {len(unresolved_remaining)} files:")
for k, v in sorted(unresolved_remaining.items()):
    print(f"    {k}: {v}")
