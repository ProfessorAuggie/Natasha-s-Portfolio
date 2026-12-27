#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT

# Generate both formats before replacing either published file.
export SOURCE_DATE_EPOCH="${SOURCE_DATE_EPOCH:-$(git log -1 --format=%ct -- resume/resume.tex)}"
for pass in 1 2; do
  pdflatex -no-shell-escape -halt-on-error -interaction=nonstopmode \
    -file-line-error -output-directory="$out" resume/resume.tex
done
test -s "$out/resume.pdf"

# Reflow the print header and separate fields normally aligned by TeX.
sed -e '/^\\input{glyphtounicode}/d' -e 's/\\hfill/ · /g' -e 's/\\ | \\$/\\\\/' \
  resume/resume.tex | pandoc --from=latex --to=html5 --wrap=none \
  --shift-heading-level-by=2 --id-prefix=resume- -o "$out/preview.html"
test -s "$out/preview.html"
cp "$out/preview.html" resume/preview.html
cp "$out/resume.pdf" public/natasha-pandey-resume.pdf
