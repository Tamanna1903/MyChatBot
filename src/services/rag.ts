import db from '../db/schema';
import { GoogleGenAI } from "@google/genai";

const gemini = new GoogleGenAI({
  apiKey: process.env.EXPO_PUBLIC_GEMINI_KEY ?? '',
});

// ─── Timeout Helper ───────────────────────────────────────────────────────────

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`Timed out after ${ms}ms`)), ms)
    ),
  ]);
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ChatMessage {
  id: number;
  role: 'user' | 'assistant' | 'system';
  content: string;
  created_at: number;
}

export interface Document {
  id: number;
  uid: string;
  title: string;
  content: string;
  created_at: number;
}

export interface RecipeChunk {
  dishName: string;
  ingredients: string;
  instructions: string;
}

// ─── Text Cleaner ─────────────────────────────────────────────────────────────

function cleanPDFText(text: string): string {
  return text
    // Fix '2' used as space
    .replace(/([a-zA-Z])2([a-zA-Z])/g, '$1 $2')
    // Fix '&' used as space
    .replace(/([a-zA-Z])&([a-zA-Z])/g, '$1 $2')
    // Collapse multiple spaces into one
    .replace(/  +/g, ' ')
    // Normalize line endings
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    // Collapse multiple blank lines
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// ─── Chunking ─────────────────────────────────────────────────────────────────
// Split on "1. Title", "2. Title" etc — handles double spaces after cleaning

function chunkRecipes(text: string): string[] {
  const chunks: string[] = [];

  // Match numbered recipe headings — allow optional spaces after number
  // e.g. "1. Chilli con Carne" or "1 . Chilli" or "11 . Carbonara"
  const normalised = text.replace(/  +/g, ' ').replace(/\n{3,}/g, '\n\n');
  console.log('=== NORMALISED SAMPLE ===', normalised.slice(0, 500));
  
  // Log all lines that look like recipe numbers
  const numberLines = normalised.split('\n').filter(l => /^\d{1,2}[\.\)]/.test(l.trim()));
  console.log('=== NUMBERED LINES FOUND ===', numberLines);
  
  const blocks = normalised.split(/\n(?=\d{1,2}\s*[\.\)]\s+[A-Z])/);
  console.log('=== BLOCKS FOUND ===', blocks.length);
  for (const block of blocks) {
    if (block.trim().length < 30) continue;

    const lines = block.split('\n').filter(l => l.trim().length > 0);
    const dishName = lines[0]
      .replace(/^\d{1,2}\s*[\.\)]\s*/, '')
      .trim()?? "Unknown Dish";

    // Skip cover/index pages
    if (
      dishName.toLowerCase().includes('quick and easy') ||
      dishName.toLowerCase().includes('index') ||
      dishName.toLowerCase().includes('bon app')
    ) continue;

    const ingredientsMatch = block.match(
      /Ingredients\s*\n([\s\S]*?)(?=\nMethod|\n\d{1,2}\s*[\.\)]|$)/i
    );
    const methodMatch = block.match(
      /Method\s*\n([\s\S]*?)(?=\n\d{1,2}\s*[\.\)]|$)/i
    );

    const ingredients = ingredientsMatch?.[1]?.trim() ?? '';
    const instructions = methodMatch?.[1]?.trim() ?? '';

    console.log(`Dish: "${dishName}" | ing:${ingredients.length} | method:${instructions.length}`);

    if (ingredients) {
      chunks.push(`Dish: ${dishName}\n\nIngredients:\n${ingredients}`);
    }
    if (instructions) {
      chunks.push(`Dish: ${dishName}\n\nInstructions:\n${instructions}`);
    }
    if (ingredients && instructions) {
      const full = `Dish: ${dishName}\n\nIngredients:\n${ingredients}\n\nInstructions:\n${instructions}`;
      if (full.length <= 1500) chunks.push(full);
    }
  }

  console.log('=== TOTAL CHUNKS ===', chunks.length);
  return chunks.filter((c) => c.trim().length > 20);
}

// ─── Embeddings ───────────────────────────────────────────────────────────────

async function embedText(text: string): Promise<number[]> {
  const result = await withTimeout(
    gemini.models.embedContent({
      model: 'gemini-embedding-001',
      contents: text,
    }),
    15000
  );
  return result.embeddings?.[0]?.values ?? [];
}

function cosineSim(a: number[], b: number[]): number {
  if(a.length===0 || b.length=== 0 || a.length!=b.length){
    return 0
  }
  let dot = 0, normA = 0, normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  if(normA===0 || normB===0){
    return 0;
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

// ─── Ingestion ────────────────────────────────────────────────────────────────

export async function ingestDocument(
  uid: string,
  title: string,
  content: string,
  onProgress?: (current: number, total: number) => void
): Promise<void> {
  const cleanedContent = cleanPDFText(content);
  console.log('=== AFTER CLEAN SAMPLE ===', cleanedContent.slice(0, 200));
  const chunks = chunkRecipes(cleanedContent);

  if (chunks.length === 0) {
    throw new Error('No recipes could be extracted from the PDF.');
  }

  const docResult = db.runSync(
    'INSERT INTO documents (uid, title, content) VALUES (?, ?, ?)',
    [uid, title, cleanedContent]
  );
  const docId = docResult.lastInsertRowId;

  for (let i = 0; i < chunks.length; i++) {
    const embedding = await embedText(chunks[i]);
    db.runSync(
      `INSERT INTO embeddings 
       (uid, document_id, chunk_index, chunk_text, embedding) 
       VALUES (?, ?, ?, ?, ?)`,
      [uid, docId, i, chunks[i], JSON.stringify(embedding)]
    );
    onProgress?.(i + 1, chunks.length);
  }
}

// ─── Retrieval ────────────────────────────────────────────────────────────────

async function retrieveContext(
  uid: string,
  query: string,
  topK = 5
): Promise<string[]> {
  const queryEmbedding = await embedText(query);

  const rows = db.getAllSync<{ chunk_text: string; embedding: string }>(
    'SELECT chunk_text, embedding FROM embeddings WHERE uid = ?',
    [uid]
  );

  console.log('Chunks in DB:', rows.length);

  if (rows.length === 0) return [];

  const scored = rows.map((row) => ({
    text: row.chunk_text,
    score: cosineSim(queryEmbedding, JSON.parse(row.embedding) as number[]),
  }));

  scored.sort((a, b) => b.score - a.score);
  console.log('Top 3 scores:', scored.slice(0, 3).map(s => s.score.toFixed(4)));

  const seen = new Set<string>();
  const unique: string[] = [];
  for (const item of scored) {
    const key = item.text.slice(0, 60);
    if (!seen.has(key) && item.score > 0.1) {
      seen.add(key);
      unique.push(item.text);
    }
    if (unique.length >= topK) break;
  }

  console.log('Retrieved chunks:', unique.length);
  return unique;
}

// ─── Chat ─────────────────────────────────────────────────────────────────────

export async function sendMessage(
  uid: string,
  userMessage: string
): Promise<string> {
  //  Save user message FIRST
  db.runSync(
    'INSERT INTO chat_messages (uid, role, content) VALUES (?, ?, ?)',
    [uid, 'user', userMessage]
  );
  console.log('=== USER MSG SAVED ===');

   const recentHistory = db.getAllSync<{ role: string; content: string }>(
    `SELECT role, content FROM chat_messages 
     WHERE uid = ? 
     ORDER BY created_at DESC 
     LIMIT 7`,
    [uid]
  ).reverse()
  .slice(0, -1);

  const contextChunks = await withTimeout(
    retrieveContext(uid, userMessage),
    30000
  );

  if (contextChunks.length === 0) {
    const reply = "I couldn't find that recipe. Try asking about Chilli con Carne, Pad Thai, Omelette, or any other recipe in the book.";
    // Save not found reply too
    db.runSync(
      'INSERT INTO chat_messages (uid, role, content) VALUES (?, ?, ?)',
      [uid, 'assistant', reply]
    );
    return reply;
  }

  const context = contextChunks.join('\n\n---\n\n');

  const prompt = `You are a cooking assistant. Answer ONLY using the recipes below. Do not invent anything.
If the recipe is not found say so clearly.

When giving a recipe always include:
1. Dish name
2. Full ingredients list  
3. Step by step instructions

Recipes from the book:
${context}

Previous conversation:
${recentHistory.map(m => `${m.role}: ${m.content}`).join('\n')}

Question: ${userMessage}

Answer:`;

  console.log('Calling Gemini, prompt length:', prompt.length);

  try {
    const response = await withTimeout(
      gemini.models.generateContent({
        //model: 'gemini-3-flash-preview',
        model:'gemini-3.5-flash',
        contents: prompt,
      }),
      60000
    );

    console.log('Gemini response keys:', Object.keys(response));

    const text =
      (response as any).text ??
      (response as any).candidates?.[0]?.content?.parts?.[0]?.text ??
      (response as any).response?.text?.() ??
      '';

    console.log('Reply:', text.slice(0, 100));

    const reply = text || "Sorry, no response generated.";

    // ✅ Save assistant reply to DB
    db.runSync(
      'INSERT INTO chat_messages (uid, role, content) VALUES (?, ?, ?)',
      [uid, 'assistant', reply]
    );
    console.log('=== ASSISTANT MSG SAVED ===');

    return reply;
  } catch (e) {
    console.log('Gemini error:', String(e));
    throw e;
  }
}

// ─── Document Management ──────────────────────────────────────────────────────

export function getUserDocuments(uid: string): Document[] {
  return db.getAllSync<Document>(
    `SELECT id, uid, title, content, created_at 
     FROM documents WHERE uid = ? 
     ORDER BY created_at DESC`,
    [uid]
  );
}

export function deleteDocument(uid: string, documentId: number): void {
  db.runSync(
    'DELETE FROM documents WHERE id = ? AND uid = ?',
    [documentId, uid]
  );
}

export function getRecipeNames(uid: string): string[] {
  const rows = db.getAllSync<{ chunk_text: string }>(
    `SELECT chunk_text FROM embeddings 
     WHERE uid = ? AND chunk_text LIKE 'Dish:%'`,
    [uid]
  );
  const names = new Set<string>();
  for (const row of rows) {
    const match = row.chunk_text.match(/^Dish:\s*(.+)/m);
    if (match) names.add(match[1].trim());
  }
  return Array.from(names).sort();
}

export function getChatHistory(uid: string): ChatMessage[] {
  return db.getAllSync<ChatMessage>(
    `SELECT id, role, content, created_at 
     FROM chat_messages WHERE uid = ? 
     ORDER BY created_at ASC`,
    [uid]
  );
}

export function clearChatHistory(uid: string): void {
  db.runSync('DELETE FROM chat_messages WHERE uid = ?', [uid]);
}