import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { initGemini, generateDiagram } from '../src/services/gemini.js';
import { exportToDrawio } from '../src/services/drawio.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runBatch() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('❌ Missing GEMINI_API_KEY environment variable.');
    console.log('Usage: node --env-file=.env tests/batch_generate.js');
    process.exit(1);
  }

  // Initialize the AI Service
  initGemini(apiKey);

  const promptsPath = path.join(__dirname, 'prompts.json');
  const outDir = path.join(__dirname, 'output');

  // Ensure output directory exists
  await fs.mkdir(outDir, { recursive: true });

  console.log('📂 Reading test prompts...');
  const promptsData = await fs.readFile(promptsPath, 'utf8');
  const testCases = JSON.parse(promptsData);

  console.log(`🚀 Starting batch generation for ${testCases.length} diagrams...\n`);

  let successCount = 0;

  for (let i = 0; i < testCases.length; i++) {
    const test = testCases[i];
    console.log(`[${i + 1}/${testCases.length}] Generating: ${test.id} (${test.provider})`);
    
    try {
      // 1. Generate Diagram JSON via Gemini
      const diagram = await generateDiagram(test.prompt, test.provider);
      diagram.title = test.id;
      
      // Save JSON
      const jsonPath = path.join(outDir, `${test.id}.json`);
      await fs.writeFile(jsonPath, JSON.stringify(diagram, null, 2));
      console.log(`  ✓ Saved JSON: ${test.id}.json`);

      // 2. Export as Draw.io XML
      try {
        const drawioXml = exportToDrawio(diagram);
        const drawioPath = path.join(outDir, `${test.id}.drawio`);
        await fs.writeFile(drawioPath, drawioXml);
        console.log(`  ✓ Saved Draw.io: ${test.id}.drawio`);
      } catch (xmlError) {
        console.error(`  ⚠️ Draw.io export failed: ${xmlError.message}`);
      }

      successCount++;
      
      // Wait 3 seconds to avoid rate limiting on free tier
      if (i < testCases.length - 1) {
        console.log('  ...waiting 3s to respect API rate limits...');
        await sleep(3000);
      }
    } catch (error) {
      console.error(`  ❌ Error generating ${test.id}:`, error.message);
    }
    console.log(''); // newline
  }

  console.log('✅ Batch test complete!');
  console.log(`Successfully generated ${successCount} out of ${testCases.length} diagrams.`);
  console.log(`Check the 'tests/output' directory for the results.`);
}

runBatch();
