import {
  View, Text, FlatList,
  TouchableOpacity, StyleSheet, Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRAG } from '../hooks/useRag';
import { theme } from '../styles/theme';
import { HistoryStyles } from '../styles/HistoryStyles';

export default function HistoryScreen() {
  const { messages, clearHistory } = useRAG();
const styles = HistoryStyles(theme);
  function handleClearHistory() {
    Alert.alert(
      'Clear History',
      'Are you sure you want to delete all chat history?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: clearHistory,
        },
      ]
    );
  }

  // Group messages into conversations by date
  function formatDate(timestamp: number): string {
    const date = new Date(timestamp * 1000);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return date.toLocaleDateString('en-GB', {
      day: 'numeric', month: 'short', year: 'numeric'
    });
  }

  function formatTime(timestamp: number): string {
    return new Date(timestamp * 1000).toLocaleTimeString('en-GB', {
      hour: '2-digit', minute: '2-digit'
    });
  }

  // Filter only user messages for history list
  const userMessages = messages.filter(m => m.role === 'user');

  if (userMessages.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.empty}>
          <Ionicons name="time-outline" size={48} color={theme.text.hint} />
          <Text style={styles.emptyTitle}>No history yet</Text>
          <Text style={styles.emptySubtitle}>
            Your questions will appear here
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* Stats bar */}
      <View style={styles.statsBar}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{userMessages.length}</Text>
          <Text style={styles.statLabel}>Questions asked</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{messages.length}</Text>
          <Text style={styles.statLabel}>Total messages</Text>
        </View>
        <View style={styles.statDivider} />
        <TouchableOpacity
          style={styles.statItem}
          onPress={handleClearHistory}
        >
          <Ionicons name="trash-outline" size={20} color={theme.danger} />
          <Text style={styles.clearText}>Clear all</Text>
        </TouchableOpacity>
      </View>

      {/* Message list */}
      <FlatList
        data={userMessages.reverse()}
        keyExtractor={(m) => String(m.id)}
        contentContainerStyle={{ padding: 14, gap: 10 }}
        renderItem={({ item, index }) => {
          const currentDate = formatDate(item.created_at);
          const prevMessage = userMessages[index + 1];
          const prevDate = prevMessage ? formatDate(prevMessage.created_at) : null;
          const showDateHeader = currentDate !== prevDate;

          return (
            <View>
              {/* Date header */}
              {showDateHeader && (
                <View style={styles.dateHeader}>
                  <View style={styles.dateLine} />
                  <Text style={styles.dateText}>{currentDate}</Text>
                  <View style={styles.dateLine} />
                </View>
              )}

              {/* Message card */}
              <View style={styles.messageCard}>
                <View style={styles.messageLeft}>
                  <View style={styles.questionIcon}>
                    <Ionicons
                      name="chatbubble-outline"
                      size={14}
                      color={theme.accent}
                    />
                  </View>
                  <View style={styles.messageContent}>
                    <Text style={styles.messageText} numberOfLines={2}>
                      {item.content}
                    </Text>
                    <Text style={styles.messageTime}>
                      {formatTime(item.created_at)}
                    </Text>
                  </View>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={16}
                  color={theme.text.hint}
                />
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

