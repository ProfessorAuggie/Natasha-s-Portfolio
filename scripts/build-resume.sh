#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT

# Keep auxiliary files outside the repository. Only replace a successful PDF.
export SOURCE_DATE_EPOCH="${SOURCE_DATE_EPOCH:-$(git log -1 --format=%ct -- resume/resume.tex)}"
for pass in 1 2; do
  pdflatex -no-shell-escape -halt-on-error -interaction=nonstopmode \
    -file-line-error -output-directory="$out" resume/resume.tex
done
test -s "$out/resume.pdf"
cp "$out/resume.pdf" public/natasha-pandey-resume.pdf
