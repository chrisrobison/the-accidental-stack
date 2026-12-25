#!/usr/bin/env python3
"""Build the website, EPUB and PDF in docs/ from chapters/.

Requires pandoc, plus Google Chrome for the PDF (override with CHROME=/path).
Usage: python3 scripts/build-site.py
The generated files are committed, so the site itself needs no build to serve.
"""
import html, os, re, shutil, subprocess, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / 'docs'
TITLE = 'The Accidental Stack'
SUBTITLE = 'How Software Got Complicated and What We Can Do About It'
AUTHOR = 'Christopher Robison'
REPO = 'https://github.com/chrisrobison/the-accidental-stack'
NOTICE = ('Copyright © 2026 Christopher Robison. The text of this book is licensed under '
          '[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). The code samples '
          'are licensed under the [MIT License](https://opensource.org/license/mit).')

def pandoc(text, *args):
    return subprocess.run(['pandoc', '--from=gfm', *args], input=text, check=True,
                          capture_output=True, text=True).stdout

def load():
    """Return chapters as (slug, part, title, body), with sections starting at level 2."""
    chapters, part = [], None
    for path in sorted((ROOT / 'chapters').glob('*.md')):
        title, body, fenced = None, [], False
        for line in path.read_text(encoding='utf-8').split('\n'):
            if line.startswith('```'):
                fenced = not fenced
            heading = None if fenced else re.match(r'(#{1,3}) (.*)', line)
            if heading:
                level, text = len(heading[1]), heading[2]
                if level == 1 and text.startswith('Part '):
                    part = text
                    continue
                if title is None:
                    if text == TITLE or text == SUBTITLE:
                        continue
                    title = text
                    if level == 1:        # back matter: its ## headings are already sections
                        part = 'Back Matter'
                    continue
                if level == 3:
                    line = '## ' + text
            body.append(line)
        text = '\n'.join(body).strip()
        text = re.sub(r'\A(\*\*' + AUTHOR + r'\*\*\s*)?(---\s*)*', '', text)   # title-page leftovers
        text = re.sub(r'(\n\s*---)+\s*$', '', text)
        chapters.append((path.stem, part, title, text + '\n'))
    return chapters

def page(title, body, depth=0, description=SUBTITLE):
    up = '../' * depth
    return f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{html.escape(title)}</title>
  <meta name="description" content="{html.escape(description)}">
  <meta property="og:title" content="{html.escape(title)}">
  <meta property="og:description" content="{html.escape(description)}">
  <link rel="stylesheet" href="{up}style.css">
</head>
<body>
{body}
<footer>
  <p>© 2026 {AUTHOR}. Text: <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>.
  Code: <a href="{REPO}/blob/main/LICENSE-MIT.txt">MIT</a>. <a href="{REPO}">Source on GitHub</a>.</p>
</footer>
</body>
</html>
'''

def contents(chapters, prefix):
    out, current = [], object()
    for slug, part, title, _ in chapters:
        if part != current:
            if out:
                out.append('</ul>')
            if part:
                out.append(f'<h3>{html.escape(part)}</h3>')
            out.append('<ul>')
            current = part
        out.append(f'<li><a href="{prefix}{slug}.html">{html.escape(title)}</a></li>')
    return '\n'.join(out + ['</ul>'])

def build_html(chapters):
    for i, (slug, part, title, body) in enumerate(chapters):
        nav = []
        if i:
            nav.append(f'<a rel="prev" href="{chapters[i-1][0]}.html">← {html.escape(chapters[i-1][2])}</a>')
        if i + 1 < len(chapters):
            nav.append(f'<a rel="next" href="{chapters[i+1][0]}.html">{html.escape(chapters[i+1][2])} →</a>')
        content = pandoc(body, '--to=html5', '--syntax-highlighting=none')
        if slug.endswith('colophon'):
            content = ('<img class="art" src="../images/hummingbird.jpg" width="1200" height="1098" '
                       'alt="Engraving-style hummingbird in flight">\n') + content
        content = content.replace('<table>', '<div class="table"><table>').replace('</table>', '</table></div>')
        kicker = f'<p class="kicker">{html.escape(part)}</p>' if part else ''
        out = (f'<header class="site"><a href="../">{TITLE}</a> <a href="./">Contents</a></header>\n'
               f'<main>\n<article>\n{kicker}<h1>{html.escape(title)}</h1>\n{content}</article>\n'
               f'<nav class="pager" aria-label="Chapters">{"".join(nav)}</nav>\n</main>')
        (DOCS / 'read' / f'{slug}.html').write_text(page(f'{title} · {TITLE}', out, 1), encoding='utf-8')
    toc = (f'<header class="site"><a href="../">{TITLE}</a></header>\n'
           f'<main class="contents">\n<h1>Contents</h1>\n{contents(chapters, "")}\n</main>')
    (DOCS / 'read' / 'index.html').write_text(page(f'Contents · {TITLE}', toc, 1), encoding='utf-8')

def book_markdown(chapters):
    """One document for EPUB and PDF: parts and chapters are level 1."""
    out, current = [], None
    for _, part, title, body in chapters:
        if part != current and part and part != 'Back Matter':
            out.append(f'# {part}\n')
        current = part
        demoted, fenced = [], False
        for line in body.split('\n'):
            if line.startswith('```'):
                fenced = not fenced
            demoted.append(line)
        out.append(f'# {title}\n\n' + '\n'.join(demoted))
    return f'{NOTICE}\n\n' + '\n\n'.join(out)

def chrome_path():
    return os.environ.get('CHROME') or shutil.which('google-chrome') or shutil.which('chromium') \
        or '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

COVER = DOCS / 'images' / 'cover.png'

def build_cover():
    art = (DOCS / 'images' / 'hummingbird.jpg').as_uri()
    with tempfile.TemporaryDirectory() as tmp:
        source = Path(tmp) / 'cover.html'
        source.write_text(f'''<!doctype html><meta charset="utf-8"><style>
body {{ margin: 0; width: 1600px; height: 2400px; background: #fff; color: #161616; text-align: center;
       font-family: Charter, Georgia, serif; display: flex; flex-direction: column; align-items: center;
       justify-content: space-between; padding: 170px 120px; box-sizing: border-box; }}
h1 {{ font-size: 170px; line-height: 1.05; margin: 0 0 50px; }}
p {{ font-size: 62px; line-height: 1.35; margin: 0; font-style: italic; }}
img {{ width: 1300px; filter: brightness(1.035); }}
h1, p {{ text-wrap: balance; }}
.author {{ font-style: normal; font-size: 70px; }}
</style><div><h1>The Accidental<br>Stack</h1><p>{SUBTITLE}</p></div><img src="{art}" alt=""><p class="author">{AUTHOR}</p>''', encoding='utf-8')
        subprocess.run([chrome_path(), '--headless', '--disable-gpu', '--hide-scrollbars',
                        f'--user-data-dir={tmp}/profile', '--window-size=1600,2400',
                        f'--screenshot={COVER}', source.as_uri()],
                       check=True, capture_output=True, timeout=180)

def build_epub(book):
    pandoc(book, '--to=epub3', '--toc', '--toc-depth=1', '--split-level=1',
           '--syntax-highlighting=none', f'--css={ROOT / "scripts" / "epub.css"}', f'--epub-cover-image={COVER}',
           f'--metadata=title:{TITLE}', f'--metadata=subtitle:{SUBTITLE}',
           f'--metadata=author:{AUTHOR}', '--metadata=lang:en-US',
           '--metadata=rights:CC BY-NC-SA 4.0 (text), MIT (code)',
           '-o', str(DOCS / 'downloads' / 'the-accidental-stack.epub'))

def build_pdf(book):
    chrome = chrome_path()
    with tempfile.TemporaryDirectory() as tmp:
        source = Path(tmp) / 'book.html'
        front = Path(tmp) / 'front.html'
        front.write_text(f'<div class="cover"><img src="{COVER.as_uri()}" alt="Cover"></div>', encoding='utf-8')
        source.write_text(pandoc(
            book, f'--include-before-body={front}', '--to=html5', '--standalone', '--toc', '--toc-depth=1', '--syntax-highlighting=none',
            f'--css={(ROOT / "scripts" / "print.css").as_uri()}',
            f'--metadata=title:{TITLE}', f'--metadata=subtitle:{SUBTITLE}',
            f'--metadata=author:{AUTHOR}', '--metadata=lang:en-US'), encoding='utf-8')
        subprocess.run([chrome, '--headless', '--disable-gpu', '--no-pdf-header-footer',
                        '--generate-pdf-document-outline', f'--user-data-dir={tmp}/profile',
                        f'--print-to-pdf={DOCS / "downloads" / "the-accidental-stack.pdf"}',
                        source.as_uri()], check=True, capture_output=True, timeout=180)

if __name__ == '__main__':
    chapters = load()
    build_html(chapters)
    book = book_markdown(chapters)
    build_cover()
    build_epub(book)
    build_pdf(book)
    index = DOCS / 'index.html'
    text = index.read_text(encoding='utf-8')
    block = f'<!-- contents -->\n{contents(chapters, "read/")}\n<!-- /contents -->'
    index.write_text(re.sub(r'<!-- contents -->.*?<!-- /contents -->', lambda _: block, text,
                            flags=re.S), encoding='utf-8')
    print(f'Built {len(chapters)} chapters, EPUB and PDF into {DOCS}')
