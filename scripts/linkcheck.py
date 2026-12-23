"""Wikilink checker. Skips fenced blocks and inline code, which Obsidian
renders as text rather than as links."""
import glob, re, os, sys

def strip_code(text):
    text = re.sub(r'```[\s\S]*?```', '', text)   # fenced blocks
    text = re.sub(r'`[^`\n]*`', '', text)        # inline code
    return text

titles = {os.path.splitext(os.path.basename(f))[0]
          for f in glob.glob("content/**/*.md", recursive=True)}
broken = 0
for f in sorted(glob.glob("content/**/*.md", recursive=True)):
    body = strip_code(open(f, encoding="utf-8").read())
    for m in re.finditer(r'\[\[([^\]\|#]+)', body):
        t = m.group(1).strip().rstrip('\\').strip().split('/')[-1]
        if t and not t.endswith('.svg') and t not in titles:
            print(f"  {os.path.relpath(f,'content')} -> {t[:50]}")
            broken += 1
print(f"{broken} broken wikilinks")
sys.exit(1 if broken else 0)
