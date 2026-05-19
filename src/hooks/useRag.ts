import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import {
  sendMessage,
  getChatHistory,
  clearChatHistory,
  getUserDocuments,
  deleteDocument,
  ChatMessage,
  Document,
} from '../services/rag';
import { ensureRecipesIngested } from '../services/pdfIngestion';

interface UseRAGReturn {
  messages: ChatMessage[];
  sending: boolean;
  send: (text: string) => Promise<void>;
  clearHistory: () => void;
  documents: Document[];
  ingesting: boolean;
  ingestProgress: { current: number; total: number } | null;
  removeDocument: (docId: number) => void;
  error: string | null;
  clearError: () => void;
}

export function useRAG(): UseRAGReturn {
  const { uid } = useAuth();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [sending, setSending] = useState(false);
  const [ingesting, setIngesting] = useState(false);
  const [ingestProgress, setIngestProgress] = useState<{
    current: number;
    total: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  // On login — ingest bundled PDF if not already done, then load history
  useEffect(() => {
    if (!uid) {
      setMessages([]);
      setDocuments([]);
      return;
    }

    async function init() {
      setIngesting(true);
      setError(null);

      try {
      await ensureRecipesIngested(uid!, (current: number, total: number) => {
        setIngestProgress({ current, total });
      });
    } catch (e) {
      setError(`Failed to load recipes: ${String(e)}`);
    } finally {
      setIngesting(false);
      setIngestProgress(null);
    }

    // Load persisted chat history from SQLite
    setMessages(getChatHistory(uid!));
    setDocuments(getUserDocuments(uid!));
    }

    init();
  }, [uid]);

const send = useCallback(
  async (text: string) => {
    if (!uid || !text.trim() || sending) return;

    setSending(true);
    setError(null);

    // Optimistically add user message
    const optimistic: ChatMessage = {
      id: Date.now(),
      role: 'user',
      content: text.trim(),
      created_at: Math.floor(Date.now() / 1000),
    };
    setMessages((prev) => [...prev, optimistic]);

    try {
      const reply = await sendMessage(uid, text.trim());
      console.log('=== REPLY IN USERAG ===', reply.slice(0, 100));

      // Add assistant message directly to state
      // instead of reloading from DB
      const assistantMsg: ChatMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: reply,
        created_at: Math.floor(Date.now() / 1000),
      };

      // Replace optimistic + add assistant reply
      setMessages([...getChatHistory(uid)]);

    } catch (e) {
      console.log('Send error:', String(e));
      setError(String(e));
      // Remove optimistic message on failure
      setMessages((prev) => prev.filter((m) => m.id !== optimistic.id));
    } finally {
      setSending(false);
    }
  },
  [uid, sending]
);

  const clearHistory = useCallback(() => {
    if (!uid) return;
    clearChatHistory(uid);
    setMessages([]);
  }, [uid]);

  const removeDocument = useCallback(
    (docId: number) => {
      if (!uid) return;
      deleteDocument(uid, docId);
      setDocuments(getUserDocuments(uid));
    },
    [uid]
  );

  const clearError = useCallback(() => setError(null), []);

  
  return {
    messages,
    sending,
    send,
    clearHistory,
    documents,
    ingesting,
    ingestProgress,
    removeDocument,
    error,
    clearError,
  };
}