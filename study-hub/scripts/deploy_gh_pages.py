import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")

PROJECT_ROOT = Path(__file__).resolve().parent.parent
VAULT_ROOT = PROJECT_ROOT.parent
DIST_DIR = PROJECT_ROOT / "dist"


def mask_secrets(text: str) -> str:
    return re.sub(r"https://[^@\s]+@github\.com/", "https://***@github.com/", text)


def run_git(cwd: Path, args: list[str], check: bool = True) -> subprocess.CompletedProcess:
    proc = subprocess.run(
        ["git", *args],
        cwd=str(cwd),
        text=True,
        capture_output=True,
        encoding="utf-8",
        errors="replace",
    )
    if check and proc.returncode != 0:
        err = mask_secrets((proc.stderr or proc.stdout).strip())
        raise RuntimeError(f"git {' '.join(args)} failed (code {proc.returncode}): {err}")
    return proc


def main() -> None:
    required = [
        DIST_DIR / "index.html",
        DIST_DIR / ".nojekyll",
        DIST_DIR / "vault-data" / "catalog.json",
    ]
    missing = [str(p.relative_to(PROJECT_ROOT)) for p in required if not p.exists()]
    if missing:
        raise SystemExit(f"Missing required build artifacts: {', '.join(missing)}. Run `npm run sync && npm run build` first.")

    origin_url = run_git(VAULT_ROOT, ["remote", "get-url", "origin"]).stdout.strip()
    if not origin_url:
        raise SystemExit("Parent vault repo has no 'origin' remote configured.")

    user_name = run_git(VAULT_ROOT, ["config", "user.name"], check=False).stdout.strip() or "obsidian-study-hub"
    user_email = run_git(VAULT_ROOT, ["config", "user.email"], check=False).stdout.strip() or "deploy@users.noreply.github.com"

    with tempfile.TemporaryDirectory(prefix="gh_pages_deploy_") as tmp:
        tmp_path = Path(tmp)
        shutil.copytree(DIST_DIR, tmp_path, dirs_exist_ok=True)

        run_git(tmp_path, ["init", "-b", "gh-pages"])
        run_git(tmp_path, ["config", "user.name", user_name])
        run_git(tmp_path, ["config", "user.email", user_email])
        run_git(tmp_path, ["add", "-A"])
        run_git(tmp_path, ["commit", "-m", "Deploy Study Hub to GitHub Pages"])
        run_git(tmp_path, ["remote", "add", "origin", origin_url])
        run_git(tmp_path, ["push", "--force", "origin", "HEAD:gh-pages"])

    print("Successfully deployed dist/ to branch 'gh-pages'.")


if __name__ == "__main__":
    main()
