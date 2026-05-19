import {
  View, Text, TextInput, TouchableOpacity,
  FlatList, StyleSheet, ActivityIndicator, KeyboardAvoidingView, Platform,
  ScrollView
} from 'react-native';
import { useState } from 'react';
import { useRAG } from '../hooks/useRag';
import { ChatStyles } from '../styles/ChatStyles';
import { theme } from '../styles/theme';
import { Ionicons } from '@expo/vector-icons';
const styles = ChatStyles(theme);
export default function ChatScreen() {
  const {
    messages,
    sending,
    send,
    clearHistory,
    documents,
    ingesting,
    ingestProgress,
    error,
  } = useRAG();

  const [input, setInput] = useState('');

  async function handleSend() {
    if (!input.trim() || sending) return;
    const text = input;
    setInput('');
    await send(text);
  }


const styles = ChatStyles(theme);

return (
  <KeyboardAvoidingView
    style={styles.container}
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    keyboardVerticalOffset={80}
  >
  
    
    {/* Error */}
    {error && (
      <View style={styles.errorBanner}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    )}

    {/* Messages */}
    <FlatList
      data={messages}
      keyExtractor={(m) => String(m.id)}
      style={styles.messageList}
      contentContainerStyle={{ padding: 14, gap: 10 }}
      renderItem={({ item }) => (
        <View style={item.role === 'user' ? styles.msgUser : styles.msgAI}>
          <Text style={item.role === 'user' ? styles.msgUserText : styles.msgAIText}>
            {item.content}
          </Text>
        </View>
      )}
    />

    {/* Ingest progress */}
    {ingesting && (
      <View style={styles.progressBar}>
        <Text style={styles.progressText}>
          {ingestProgress
            ? `Processing chunk ${ingestProgress.current}/${ingestProgress.total}...`
            : 'Loading recipe book...'}
        </Text>
        <ActivityIndicator size="small" color={theme.accent} />
      </View>
    )}

    {/* Quick suggestions */}
    {messages.length === 0 && !ingesting && (
      <ScrollView  horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.suggestionsContainer}
    style={styles.suggestionsRow}>
        {['🍝 How to make Basic Pasta?', '🍛 How to make Thai Green Curry?', '🥚 Omelette?'].map((s) => (
          <TouchableOpacity
            key={s}
            style={styles.suggestionChip}
            onPress={() => send(s)}
          >
            <Text style={styles.suggestionText}>{s}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    )}

    {/* Input row */}
    <View style={styles.inputRow}>
      <Ionicons name="mic-outline" size={22} color={theme.text.hint} />
      <TextInput
        style={styles.textInput}
        value={input}
        onChangeText={setInput}
        placeholder="Ask about a recipe..."
        placeholderTextColor={theme.text.hint}
        multiline
        returnKeyType="send"
        onSubmitEditing={handleSend}
      />
      <TouchableOpacity
        style={[styles.sendBtn, (!input.trim() || sending) && { opacity: 0.4 }]}
        onPress={handleSend}
        disabled={!input.trim() || sending}
      >
        {sending
          ? <ActivityIndicator size="small" color="#fff" />
          : <Ionicons name="send" size={16} color="#fff" />
        }
      </TouchableOpacity>
    </View>
  </KeyboardAvoidingView>
);
}

