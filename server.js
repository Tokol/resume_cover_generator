const express = require("express");
const path = require("node:path");
const { chromium } = require("playwright-core");

const app = express();
const port = Number(process.env.PORT || 5173);
const chromePath = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "dist")));

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function externalUrl(value = "") {
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

function linkedinUrl(value = "") {
  if (/^https?:\/\//i.test(value)) {
    return value;
  }

  if (value.includes("linkedin.com")) {
    return `https://${value}`;
  }

  return `https://www.linkedin.com/in/${value.replace(/^@/, "")}`;
}

function textLines(items = [], autoBullets = false) {
  const visibleItems = items.filter((item) => String(item).trim());

  if (autoBullets) {
    return `<ul>${visibleItems.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  }

  return `<div class="line-list">${visibleItems.map((item) => `<p>${escapeHtml(item)}</p>`).join("")}</div>`;
}

function itemHead(title, subtitle, date) {
  return `
    <div class="item-head">
      <div>
        <h3>${escapeHtml(title)}</h3>
        ${subtitle ? `<p>${escapeHtml(subtitle)}</p>` : ""}
      </div>
      ${date ? `<span>${escapeHtml(date)}</span>` : ""}
    </div>
  `;
}

function section(title, content) {
  return `
    <section class="resume-section">
      <h2>${escapeHtml(title)}</h2>
      ${content}
    </section>
  `;
}

function resumeHtml(resume) {
  const personal = resume.personal || {};
  const reference = resume.reference || {};

  return `
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <title>Suresh Lama CV</title>
        <style>
          @page { margin: 0; size: A4; }
          * { box-sizing: border-box; }
          body { margin: 0; color: #161616; font-family: Inter, Arial, Helvetica, sans-serif; }
          a { color: inherit; text-decoration: none; }
          .paper { background: #fff; min-height: 297mm; padding: 12mm 10mm; width: 210mm; }
          .resume-header { display: grid; gap: 40px; grid-template-columns: 1fr 64mm; margin-bottom: 10mm; }
          .resume-header h1 { font-size: 22px; line-height: 1; margin: 0; }
          .contact { font-size: 10.8px; list-style: none; margin: 0; padding: 0; }
          .contact li { margin-bottom: 4px; }
          .resume-section { margin-top: 9px; }
          .resume-section h2 { border-bottom: 1px dotted #bfc3c8; font-size: 10px; letter-spacing: 0.22em; line-height: 1; margin: 0 0 6px; padding-bottom: 5px; text-transform: uppercase; width: 100%; }
          .resume-section p, .resume-section li { font-family: Arial, Helvetica, sans-serif; font-size: 11.2px; line-height: 1.36; }
          .resume-section p { margin: 0; }
          .resume-item { margin-bottom: 5px; }
          .core-skills { display: grid; gap: 10px 20px; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
          .skill-group { break-inside: avoid; }
          .skill-group h3, .item-head h3 { font-family: Arial, Helvetica, sans-serif; font-size: 11.8px; margin: 0 0 3px; }
          .skill-group h3 { margin-bottom: 6px; }
          .skill-group ul { margin: 0; padding-left: 18px; }
          .skill-group li { margin-bottom: 2px; padding-left: 3px; }
          .resume-item ul { margin: 0; padding-left: 14px; }
          .line-list p { margin: 0 0 1px; }
          .item-head { display: grid; gap: 16px; grid-template-columns: 1fr auto; margin-bottom: 4px; }
          .item-head p, .item-head span { color: #5f6368; font-family: Arial, Helvetica, sans-serif; font-size: 10.5px; margin: 0; }
          .reference-block h3 { font-family: Arial, Helvetica, sans-serif; font-size: 11.8px; margin: 0 0 2px; }
          .reference-block p { margin: 0 0 2px; }
        </style>
      </head>
      <body>
        <article class="paper" id="resume-preview">
          <header class="resume-header">
            <div><h1>${escapeHtml(personal.name)}</h1></div>
            <ul class="contact">
              <li>☎ <a href="tel:${escapeHtml(personal.phone)}">${escapeHtml(personal.phone)}</a></li>
              <li>✉ <a href="mailto:${escapeHtml(personal.email)}">${escapeHtml(personal.email)}</a></li>
              <li>in <a href="${escapeHtml(linkedinUrl(personal.linkedin))}">${escapeHtml(personal.linkedin)}</a></li>
              <li>🌐 <a href="${escapeHtml(externalUrl(personal.website))}">${escapeHtml(personal.website)}</a></li>
              <li>📍 ${escapeHtml(personal.location)}</li>
            </ul>
          </header>

          ${section("Summary", `<p>${escapeHtml(resume.summary)}</p>`)}
          ${section(
            "Core Skills",
            `<div class="core-skills">${(resume.coreSkills || [])
              .map(
                (group) => `
                  <div class="skill-group">
                    <h3>${escapeHtml(group.title)}</h3>
                    ${textLines(group.skills, group.autoBullets)}
                  </div>
                `
              )
              .join("")}</div>`
          )}
          ${section(
            "Projects",
            (resume.projects || [])
              .map(
                (project) => `
                  <div class="resume-item">
                    ${itemHead(project.name, project.type)}
                    ${textLines(project.bullets, project.autoBullets)}
                  </div>
                `
              )
              .join("")
          )}
          ${section(
            "Experience",
            (resume.experience || [])
              .map(
                (job) => `
                  <div class="resume-item">
                    ${itemHead(job.role, job.company, job.date)}
                    ${textLines(job.bullets, job.autoBullets)}
                  </div>
                `
              )
              .join("")
          )}
          ${section(
            "Education",
            (resume.education || [])
              .map((item) => `<div class="resume-item">${itemHead(item.degree, item.school, item.date)}</div>`)
              .join("")
          )}
          ${section(
            "Awards & Honors",
            (resume.awards || [])
              .map((award) => `<div class="resume-item">${itemHead(award.name, award.issuer, award.date)}</div>`)
              .join("")
          )}
          ${section(
            "Reference",
            `
              <div class="resume-item reference-block">
                <h3>${escapeHtml(reference.name)}</h3>
                <p>${escapeHtml(reference.role)}</p>
                <p><a href="mailto:${escapeHtml(reference.email)}">${escapeHtml(reference.email)}</a></p>
              </div>
            `
          )}
        </article>
      </body>
    </html>
  `;
}

function coverLetterHtml(coverLetter) {
  const personal = coverLetter.personal || {};
  const paragraphs = (coverLetter.body || []).filter((paragraph) => String(paragraph).trim());

  return `
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <title>Suresh Lama Cover Letter</title>
        <style>
          @page { margin: 0; size: A4; }
          * { box-sizing: border-box; }
          body { margin: 0; color: #161616; font-family: Arial, Helvetica, sans-serif; }
          a { color: inherit; text-decoration: none; }
          .paper { background: #fff; min-height: 297mm; padding: 22mm 24mm; width: 210mm; }
          .letter-header { margin-bottom: 22px; }
          .letter-header h1 { font-size: 20px; line-height: 1.1; margin: 0 0 8px; }
          .letter-header p, .letter-body p { font-size: 11.5px; line-height: 1.45; margin: 0; }
          .letter-body p { margin-bottom: 13px; }
          .letter-body p:last-child { margin-bottom: 0; }
        </style>
      </head>
      <body>
        <article class="paper" id="cover-letter-preview">
          <header class="letter-header">
            <h1>${escapeHtml(personal.name)}</h1>
            <p>${escapeHtml(personal.location)}</p>
            <p>${escapeHtml(personal.phone)}</p>
            <p><a href="mailto:${escapeHtml(personal.email)}">${escapeHtml(personal.email)}</a></p>
          </header>

          <section class="letter-body">
            <p>${escapeHtml(coverLetter.greeting)}</p>
            ${paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
            <p>${escapeHtml(coverLetter.closing)}</p>
            <p>${escapeHtml(coverLetter.signature)}</p>
          </section>
        </article>
      </body>
    </html>
  `;
}

app.post("/api/pdf", async (request, response) => {
  let browser;

  try {
    browser = await chromium.launch({ executablePath: chromePath, headless: true });
    const page = await browser.newPage();
    await page.setContent(resumeHtml(request.body), { waitUntil: "networkidle" });
    await page.waitForSelector("#resume-preview");
    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
      scale: 0.92,
      margin: { top: "0", right: "0", bottom: "0", left: "0" }
    });

    response.setHeader("Content-Type", "application/pdf");
    response.setHeader("Content-Disposition", 'attachment; filename="Suresh_Lama_CV.pdf"');
    response.send(pdf);
  } catch (error) {
    response.status(500).json({ error: error.message });
  } finally {
    if (browser) {
      await browser.close();
    }
  }
});

app.post("/api/cover-letter-pdf", async (request, response) => {
  let browser;

  try {
    browser = await chromium.launch({ executablePath: chromePath, headless: true });
    const page = await browser.newPage();
    await page.setContent(coverLetterHtml(request.body), { waitUntil: "networkidle" });
    await page.waitForSelector("#cover-letter-preview");
    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" }
    });

    response.setHeader("Content-Type", "application/pdf");
    response.setHeader("Content-Disposition", 'attachment; filename="Suresh_Lama_Cover_Letter.pdf"');
    response.send(pdf);
  } catch (error) {
    response.status(500).json({ error: error.message });
  } finally {
    if (browser) {
      await browser.close();
    }
  }
});

app.use((_request, response) => {
  response.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(port, "127.0.0.1", () => {
  console.log(`Resume builder running at http://127.0.0.1:${port}/`);
});
