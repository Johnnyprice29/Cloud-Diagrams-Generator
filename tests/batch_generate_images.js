import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runBatchImages() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('❌ Missing GEMINI_API_KEY environment variable.');
    console.log('Usage: node --env-file=.env tests/batch_generate_images.js');
    process.exit(1);
  }

  const promptsPath = path.join(__dirname, 'prompts.json');
  const outDir = path.join(__dirname, 'output_images');

  // Ensure output directory exists
  await fs.mkdir(outDir, { recursive: true });

  console.log('📂 Reading test prompts...');
  const promptsData = await fs.readFile(promptsPath, 'utf8');
  const testCases = JSON.parse(promptsData);

  console.log('🚀 Launching Headless Browser (Puppeteer via MS Edge)...');
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    defaultViewport: { width: 1280, height: 800 }
  });

  const page = await browser.newPage();

  // Configure download behavior to save files in our output directory
  const client = await page.target().createCDPSession();
  await client.send('Page.setDownloadBehavior', {
    behavior: 'allow',
    downloadPath: outDir,
  });

  console.log('🌐 Navigating to local app (make sure npm run dev is active on port 3000!)...');
  await page.goto('http://localhost:3000/');

  // Inject the API key into localStorage using the correct store structure
  await page.evaluate((key) => {
    localStorage.setItem('cloudsketch-ai', JSON.stringify({
      apiKey: key,
      provider: 'aws',
      history: []
    }));
  }, apiKey);

  // Reload to apply API key
  await page.reload();

  console.log(`Starting batch generation for ${testCases.length} diagrams (PNG & SVG)...\n`);
  let successCount = 0;

  for (let i = 0; i < testCases.length; i++) {
    const test = testCases[i];
    console.log(`[${i + 1}/${testCases.length}] Generating Images: ${test.id} (${test.provider})`);
    
    try {
      // Set provider
      await page.click(`button.provider-selector__btn[data-provider="${test.provider}"]`);
      
      // Clear textarea and type prompt (typing simulates actual user input)
      await page.evaluate(() => document.getElementById('prompt-input').value = '');
      await page.type('#prompt-input', test.prompt);
      
      // Click generate
      await page.click('#generate-btn');
      
      console.log('  ⏳ Waiting for AI generation and rendering...');
      
      // Wait for the generate button to be re-enabled (meaning process finished)
      // and wait for at least one diagram node to exist
      await page.waitForFunction(() => {
        const btn = document.getElementById('generate-btn');
        return !btn.disabled && document.querySelectorAll('.diagram-node').length > 0;
      }, { timeout: 60000 }); // 60 seconds max

      // Small delay to ensure any CSS transitions or SVG rendering is completely painted
      await sleep(1500);

      // Trigger PNG export
      console.log('  🖼️  Exporting PNG...');
      await page.click('#export-png-btn');
      await sleep(1000); // give time for download to start

      // Trigger SVG export
      console.log('  📐 Exporting SVG...');
      await page.click('#export-svg-btn');
      await sleep(1000); // give time for download to start

      console.log(`  ✓ Downloads triggered for ${test.id}`);
      successCount++;
      
      // Wait to respect API rate limits
      if (i < testCases.length - 1) {
        console.log('  ...waiting 3s for API limits...');
        await sleep(3000);
      }
    } catch (error) {
      console.error(`  ❌ Error processing ${test.id}:`, error.message);
      // Try to reload page to clear any bad state
      await page.reload();
    }
    console.log('');
  }

  console.log('✅ Batch image generation complete!');
  console.log(`Successfully processed ${successCount} out of ${testCases.length} diagrams.`);
  console.log(`Check the 'tests/output_images' directory for the PNG and SVG files.`);
  console.log(`Note: The files will be named based on the generated architecture title.`);
  
  await browser.close();
}

runBatchImages();
