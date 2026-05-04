# Suresh Lama Resume Builder

This project lets you edit the resume and cover letter in the browser, download JSON, and generate PDF files locally.

## Run Locally From GitHub

1. Install Node.js.

2. Clone the GitHub repository:

```bash
git clone YOUR_GITHUB_REPO_URL
cd suresh_lama_res
```

3. Install dependencies:

```bash
npm install
```

4. Start the app with the PDF server:

```bash
npm run serve
```

5. Open the local URL shown in the terminal.

Usually it is:

```text
http://localhost:3000
```

6. Edit the resume or cover letter, then press:

- `JSON` to download the editable JSON file
- `PDF` to download the generated PDF file

## Important

Use `npm run serve` when you want PDF download.

`npm run dev` is only for frontend development. In dev mode, pressing `PDF` can show:

```text
Run npm run serve for direct download
```

That happens because the PDF button needs the local backend API.

## GitHub Pages

GitHub Pages is frontend-only. The JSON download works there, but the current PDF generation needs a server, so PDF download should be done by running the project locally with `npm run serve`.
