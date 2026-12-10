const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ventures = [
  { id: 'abdulgeee', url: 'https://abdulgeee-textiles.web.app', name: 'Abdulgeee Textiles' },
  { id: 'lahloh', url: 'https://lahloh-dynamic.web.app', name: 'Lahloh Dynamic' },
  { id: 'aztextiles', url: 'https://aztextiles1.web.app', name: 'AZ Textiles' },
  { id: 'shafawali', url: 'https://shafawali.web.app', name: 'Shafa Wali' },
  { id: 'flt-deco', url: 'https://flt-deco-top-dynamic.web.app', name: 'Dan Magouza Déco' },
  { id: 'jumbojets', url: 'https://jumbo-jet-leasing.web.app', name: 'Jumbo Jets' },
  { id: 'ibnbawa', url: 'https://ibnbawa.web.app', name: 'ibnbawa' },
];

async function captureVentureThumb(venture) {
  const outputDir = path.join(__dirname, '..', 'public', 'ventures');
  const outputPath = path.join(outputDir, `${venture.id}-live.png`);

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
    console.log(`Loading ${venture.name} (${venture.url}) in dark mode...`);
    // Use domcontentloaded instead of networkidle for faster loading, with longer timeout
    await page.goto(venture.url, { waitUntil: 'domcontentloaded', timeout: 120000 });
    
    // Force dark mode via CSS in case the site respects prefers-color-scheme
    await page.addStyleTag({
      content: `
        @media (prefers-color-scheme: dark) {
          :root { color-scheme: dark; }
        }
        html { color-scheme: dark; }
      `
    });
    
    // Wait for network to settle
    await page.waitForLoadState('networkidle', { timeout: 60000 }).catch(() => {});
    
    // Wait a bit for any animations/loading
    await page.waitForTimeout(3000);
    
    console.log(`Capturing screenshot for ${venture.name}...`);
    await page.screenshot({
      path: outputPath,
      fullPage: false,
      clip: { x: 0, y: 0, width: 1200, height: 800 },
    });
    
    console.log(`Screenshot saved to ${outputPath}`);
  } catch (error) {
    console.error(`Error capturing screenshot for ${venture.name}:`, error.message);
  } finally {
    await browser.close();
  }
}

async function main() {
  for (const venture of ventures) {
    await captureVentureThumb(venture);
  }
  console.log('All screenshots captured!');
}

main();