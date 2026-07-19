/* ═══════════════════════════════════════════════════════════
   CloudSketch AI — Gemini API Service
   ═══════════════════════════════════════════════════════════ */

import { GoogleGenAI } from '@google/genai';
import { DIAGRAM_SCHEMA, getSystemPrompt, buildUserPrompt, buildRefinementPrompt } from './prompts.js';

let aiClient = null;

/**
 * Initialize the Gemini client with a user-provided API key.
 */
export function initGemini(apiKey) {
  aiClient = new GoogleGenAI({ apiKey });
}

/**
 * Validate the API key by making a small test request.
 * Returns true if the key is valid.
 */
export async function validateApiKey(apiKey) {
  try {
    const testClient = new GoogleGenAI({ apiKey });
    const response = await testClient.models.generateContent({
      model: 'gemini-3.1-flash-lite',
      contents: 'Reply with exactly one word: OK',
      config: {
        maxOutputTokens: 20,
      },
    });
    // The @google/genai SDK returns response.text as a string property
    const text = typeof response?.text === 'function' ? response.text() : response?.text;
    console.log('API key validation response:', text);
    return !!(text && text.trim().length > 0);
  } catch (error) {
    console.error('API key validation failed:', error?.message || error);
    // Show more detail in console for debugging
    if (error?.status) console.error('HTTP Status:', error.status);
    return false;
  }
}

/**
 * Generate a cloud architecture diagram from a text description.
 * @param {string} description - Natural language architecture description
 * @param {string} provider - Cloud provider (aws, azure, gcp)
 * @param {object|null} existingDiagram - Existing diagram for refinement
 * @returns {object} Structured diagram data
 */
export async function generateDiagram(description, provider = 'aws', existingDiagram = null) {
  if (!aiClient) {
    throw new Error('Gemini client not initialized. Please set your API key.');
  }

  const systemPrompt = getSystemPrompt(provider);
  const userPrompt = existingDiagram
    ? buildRefinementPrompt(description, existingDiagram)
    : buildUserPrompt(description, provider);

  try {
    const response = await aiClient.models.generateContent({
      model: 'gemini-3.1-flash-lite',
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        responseSchema: DIAGRAM_SCHEMA,
        temperature: 0.7,
        maxOutputTokens: 4096,
      },
    });

    const text = typeof response?.text === 'function' ? response.text() : response?.text;
    if (!text) {
      throw new Error('Empty response from Gemini API');
    }

    const diagram = JSON.parse(text);

    // Validate the diagram structure
    if (!diagram.nodes || !Array.isArray(diagram.nodes)) {
      throw new Error('Invalid diagram: missing nodes array');
    }
    if (!diagram.edges || !Array.isArray(diagram.edges)) {
      diagram.edges = [];
    }
    if (!diagram.groups) {
      diagram.groups = [];
    }

    // Ensure provider is set
    diagram.provider = provider;

    return diagram;
  } catch (error) {
    if (error.message?.includes('RESOURCE_EXHAUSTED') || error.message?.includes('429')) {
      throw new Error('API quota exceeded. Please wait a moment and try again.');
    }
    if (error.message?.includes('API_KEY') || error.message?.includes('401') || error.message?.includes('403')) {
      throw new Error('Invalid API key. Please check your Gemini API key in Settings.');
    }
    throw error;
  }
}
