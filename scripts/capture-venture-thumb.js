const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function captureVentureThumb() {
  const url = 'https://abdulgeee-textiles.web.app';
  const outputDir = path.join(__dirname, '..', 'public', 'ventures');
  const outputPath = path.join(outputDir, 'abdulgeee-live.png');

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1200, height: 800 },
    deviceScaleFactor: 2,
    colorScheme: 'dark',
  });
  const page = await context.newPage();

  try {
    console.log(`Loading ${url} in dark mode...`);
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
    
    // Force dark mode via CSS in case the site respects prefers-color-scheme
    await page.addStyleTag({
      content: `
        @media (prefers-color-scheme: dark) {
          :root { color-scheme: dark; }
        }
        html { color-scheme: dark; }
      `
    });
    
    // Wait a bit for any animations/loading
    await page.waitForTimeout(3000);
    
    console.log('Capturing screenshot...');
    await page.screenshot({
      path: outputPath,
      fullPage: false,
      clip: { x: 0, y: 0, width: 1200, height: 800 },
    });
    
    console.log(`Screenshot saved to ${outputPath}`);
  } catch (error) {
    console.error('Error capturing screenshot:', error);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

captureVentureThumb();