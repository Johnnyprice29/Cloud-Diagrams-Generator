# CloudSketch AI ☁️✨

CloudSketch AI is an intelligent, completely free, and open-source tool that translates natural language text into stunning cloud architecture diagrams using Google's Gemini AI.

![CloudSketch AI Demo](./tests/output_images/test_1.png)

## 🚀 Features

- **Text-to-Architecture**: Describe your infrastructure in plain English and watch it generate a structured diagram.
- **Multi-Cloud Support**: Generates architecture for AWS, Azure, and Google Cloud Platform (GCP).
- **Official Icons**: Uses official cloud provider icons (currently natively integrated for AWS) for professional, recognizable diagrams.
- **Interactive Canvas**: Pan, zoom, and explore your generated diagrams right in the browser.
- **Export Everywhere**: 
  - 🖼️ **PNG & SVG**: Perfect for presentations and documentation.
  - 🔄 **Draw.io (`.drawio`)**: Full XML export. Open your diagram in [app.diagrams.net](https://app.diagrams.net/), where every node, container, and edge is fully editable and auto-routes!
  - 💾 **JSON**: Raw state representation.

## 🛠️ How it works

CloudSketch AI does **not** rely on a costly backend or server-side image generation.
1. The app connects directly to the **Google Gemini API** from your browser (using your own free-tier API key).
2. Gemini returns a structured JSON representation of your architecture (nodes, edges, groups).
3. The app uses `dagre` to calculate an optimized layout.
4. The custom SVG rendering engine draws the final interactive diagram.

## 💻 Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the Vite development server:
   ```bash
   npm run dev
   ```

3. Open `http://localhost:3000/` in your browser.
4. When prompted, enter your Google Gemini API Key (you can get one for free from [Google AI Studio](https://aistudio.google.com/apikey)).

## 🧪 Mass Testing (Batch Generation)

The repository includes a batch generation test suite to process multiple prompts simultaneously.

### 1. JSON and Draw.io Batch Export
Generates raw `.json` states and `.drawio` XML files.
```bash
# Set your API key in your terminal
$env:GEMINI_API_KEY="AIzaSy..." # Windows
# export GEMINI_API_KEY="AIzaSy..." # Mac/Linux

node tests/batch_generate.js
```

### 2. PNG and SVG Batch Export (E2E)
Uses Puppeteer (Headless Browser) to navigate to your local dev server, interact with the UI, and download PNGs/SVGs.
*Note: Make sure `npm run dev` is running on port 3000 before executing.*
```bash
node tests/batch_generate_images.js
```

Outputs are saved in `tests/output/` and `tests/output_images/`.

## 🔒 Security
The app runs entirely in your browser. Your Gemini API key is stored securely in your browser's local storage and is never sent anywhere except directly to Google's API endpoints.

Recent updates included an audit to patch XSS vulnerabilities in the local history and prompt rendering system.

## 📄 License
MIT
