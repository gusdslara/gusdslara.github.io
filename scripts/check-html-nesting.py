#!/usr/bin/env python3
"""Acusa aninhamentos que o parser HTML reorganiza (e que quebram a hidratação do Svelte):
bloco dentro de <p>, <a> dentro de <a>, <a>/<button> dentro de <button>. Uso: python3 scripts/check-html-nesting.py docs"""
import sys, pathlib
from html.parser import HTMLParser
VOID = {'area','base','br','col','embed','hr','img','input','link','meta','source','track','wbr'}
BLOCK = {'div','p','ul','ol','li','h1','h2','h3','h4','h5','h6','section','article','header','footer','nav','table','form','figure','blockquote','pre','dl','main','aside'}
class P(HTMLParser):
    def __init__(s): super().__init__(); s.st = []; s.out = []
    def handle_starttag(s, t, a):
        names = [x for x, _ in s.st]; lab = dict(a).get('id') or (dict(a).get('class') or '')[:60]
        if 'p' in names and t in BLOCK: s.out.append(f'<{t}> dentro de <p>: {lab}')
        if t == 'a' and 'a' in names: s.out.append(f'<a> dentro de <a>: {lab}')
        if t in ('a', 'button') and 'button' in names: s.out.append(f'<{t}> dentro de <button>: {lab}')
        if t not in VOID: s.st.append((t, lab))
    def handle_endtag(s, t):
        while s.st and s.st[-1][0] != t: s.st.pop()
        if s.st: s.st.pop()
bad = 0
for f in sorted(pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'docs').rglob('*.html')):
    p = P(); p.feed(f.read_text())
    for o in sorted(set(p.out)): print(f'{f}: {o}'); bad += 1
sys.exit(1 if bad else 0)
