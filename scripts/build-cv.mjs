// Prints cv/cv.html to public/Joseph-Mokhampane-CV.pdf using a locally installed
// Chrome or Edge in headless mode. Run with: npm run cv
//
// If your browser is installed somewhere unusual, point to it with CHROME_PATH:
//   CHROME_PATH="/path/to/chrome" npm run cv

import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { PDFDocument } from 'pdf-lib'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const input = join(root, 'cv', 'cv.html')
const output = join(root, 'public', 'Joseph-Mokhampane-CV.pdf')

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean)

const browser = candidates.find((path) => existsSync(path))
if (!browser) {
  console.error('Could not find Chrome or Edge. Set CHROME_PATH to your browser executable.')
  process.exit(1)
}

// A throwaway profile keeps the headless browser separate from your normal one.
const profileDir = mkdtempSync(join(tmpdir(), 'cv-chrome-'))
try {
  execFileSync(
    browser,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      `--user-data-dir=${profileDir}`,
      '--no-pdf-header-footer',
      '--virtual-time-budget=5000',
      `--print-to-pdf=${output}`,
      pathToFileURL(input).href,
    ],
    { stdio: 'inherit' },
  )

  // Replace the headless-browser metadata with the details a normal "Save as PDF" would carry
  const pdf = await PDFDocument.load(readFileSync(output), { updateMetadata: false })
  pdf.setTitle('Joseph Moleke Mokhampane - CV')
  pdf.setAuthor('Joseph Moleke Mokhampane')
  pdf.setSubject('Curriculum vitae')
  pdf.setCreator('Google Chrome')
  writeFileSync(output, await pdf.save())

  console.log(`CV written to ${output}`)
} finally {
  rmSync(profileDir, { recursive: true, force: true })
}
