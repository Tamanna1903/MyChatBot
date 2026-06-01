import { Asset } from 'expo-asset';
import {
  ingestDocument,
  getUserDocuments,
  deleteDocument,
} from './rag';

// ─── Config ───────────────────────────────────────────────────────────────────

const RECIPE_PDF = require('../../assets/ChatRecipes.pdf');
const RECIPE_TITLE = 'recipes';
const PDFCO_API_KEY =process.env.EXPO_PUBLIC_PDFCO_KEY ?? ''; // paste your key here

// ─── Types ────────────────────────────────────────────────────────────────────

export interface IngestionResult {
  success: boolean;
  alreadyIngested?: boolean;
  error?: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

async function readAssetAsBase64(localUri: string): Promise<string> {
  const response = await fetch(localUri);
  const blob = await response.blob();

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.split(',')[1];
      if (!base64) {
        reject(new Error('Failed to convert PDF to base64'));
        return;
      }
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('FileReader failed'));
    reader.readAsDataURL(blob);
  });
}

async function extractTextFromPDF(base64: string): Promise<string> {
  // Step 1 — upload base64 file to pdf.co temporary storage
  const uploadResponse = await fetch('https://api.pdf.co/v1/file/upload/base64', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': PDFCO_API_KEY,
    },
    body: JSON.stringify({
      file: base64,
      name: 'ChatRecipes.pdf',
    }),
  });

  const uploadData = await uploadResponse.json();

  if (uploadData.error) {
    throw new Error(`pdf.co upload failed: ${uploadData.message}`);
  }

  // Step 2 — convert uploaded file to plain text
  const convertResponse = await fetch('https://api.pdf.co/v1/pdf/convert/to/text', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': PDFCO_API_KEY,
    },
    body: JSON.stringify({
      url: uploadData.url,
      inline: true,
      async: false,
    }),
  });

  const convertData = await convertResponse.json();

  if (convertData.error) {
    throw new Error(`pdf.co convert failed: ${convertData.message}`);
  }

  if (!convertData.body || typeof convertData.body !== 'string') {
    throw new Error('pdf.co returned no text');
  }

  return convertData.body;
}

// ─── Main Export ──────────────────────────────────────────────────────────────

export async function ensureRecipesIngested(
  uid: string,
  onProgress?: (current: number, total: number) => void
): Promise<IngestionResult> {
  try {
    // Force delete existing broken document
    const existing = getUserDocuments(uid);
    const old = existing.find((d) => d.title === RECIPE_TITLE);
    if (old) {
      console.log('=== DELETING OLD BROKEN DOC ===', old.id);
      deleteDocument(uid, old.id);
    }

    console.log('=== LOADING PDF ASSET ===');
    const [asset] = await Asset.loadAsync(RECIPE_PDF);
    console.log('=== ASSET URI ===', asset.localUri);

    if (!asset.localUri) throw new Error('Could not load PDF');

    console.log('=== READING BASE64 ===');
    const base64 = await readAssetAsBase64(asset.localUri);
    console.log('=== BASE64 LENGTH ===', base64.length);

    console.log('=== CALLING PDF.CO ===');
    const text = await extractTextFromPDF(base64);
    console.log('=== TEXT LENGTH ===', text.length);
    console.log('=== TEXT SAMPLE ===', text.slice(0, 300));

    if (!text || text.trim().length === 0) {
      throw new Error('PDF empty or unreadable');
    }

    console.log('=== STARTING INGEST ===');
    await ingestDocument(uid, RECIPE_TITLE, text, onProgress);
    console.log('=== INGEST COMPLETE ===');

    return { success: true, alreadyIngested: false };
  } catch (error) {
    console.log('=== INGESTION ERROR ===', String(error));
    return { success: false, error: String(error) };
  }
}

// ─── Force Re-ingest ──────────────────────────────────────────────────────────

export async function reIngestRecipes(
  uid: string,
  onProgress?: (current: number, total: number) => void
): Promise<IngestionResult> {
  try {
    const existing = getUserDocuments(uid);
    const old = existing.find((d) => d.title === RECIPE_TITLE);
    if (old) {
      deleteDocument(uid, old.id);
    }
    return await ensureRecipesIngested(uid, onProgress);
  } catch (error) {
    return { success: false, error: String(error) };
  }
}