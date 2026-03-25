# PDF rotation bug reproduction

Reproduction case for a bug in `tui-preview` + `ng2-pdf-viewer`: when rotating a PDF inside `TuiPreview`, the document renders incorrectly.

## Stack

- Angular 21
- Taiga UI 4.76
- ng2-pdf-viewer 10.4.0
- pdfjs-dist 4.8.69

## Steps to reproduce

1. Click **Show preview with PDF**
2. Use the rotation control in the preview toolbar
3. Observe the incorrect rendering after rotation

## Run locally

```bash
npm ci --legacy-peer-deps
npm run start
```

Open [http://localhost:4200](http://localhost:4200).

Deployed app by [Netlify](https://preview-pdf-bug.netlify.app/)
