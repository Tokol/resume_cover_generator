const path = require("node:path");
const { execFileSync, spawn } = require("node:child_process");
const http = require("node:http");
const { chromium } = require("playwright-core");

const output = path.join(__dirname, "Suresh_Lama_CV.pdf");
const chromePath = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const previewUrl = "http://127.0.0.1:4173/";

function waitForServer(url, timeoutMs = 15000) {
  const started = Date.now();

  return new Promise((resolve, reject) => {
    const attempt = () => {
      const request = http.get(url, (response) => {
        response.resume();
        resolve();
      });

      request.on("error", () => {
        if (Date.now() - started > timeoutMs) {
          reject(new Error(`Timed out waiting for ${url}`));
          return;
        }

        setTimeout(attempt, 250);
      });
    };

    attempt();
  });
}

(async () => {
  execFileSync("npm", ["run", "build"], { cwd: __dirname, stdio: "inherit" });

  const server = spawn(
    path.join(__dirname, "node_modules", ".bin", "vite"),
    ["preview", "--host", "127.0.0.1", "--port", "4173", "--strictPort"],
    { cwd: __dirname, stdio: "ignore" }
  );

  try {
    await waitForServer(previewUrl);

    const browser = await chromium.launch({
      executablePath: chromePath,
      headless: true
    });

    const page = await browser.newPage();
    await page.goto(previewUrl, { waitUntil: "networkidle" });
    await page.waitForSelector("#resume-preview");
    await page.pdf({
      path: output,
      format: "A4",
      printBackground: true,
      scale: 0.92,
      margin: {
        top: "0",
        right: "0",
        bottom: "0",
        left: "0"
      }
    });

    await browser.close();
    console.log(`Generated ${output}`);
  } finally {
    server.kill();
  }
})();
