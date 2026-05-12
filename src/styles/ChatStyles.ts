import { StyleSheet } from "react-native";

export const ChatStyles=(theme:any)=>StyleSheet.create({
     container: { flex: 1, backgroundColor: theme.bg.primary },
  header: {
    backgroundColor: theme.bg.secondary,
    paddingHorizontal: 16, paddingVertical: 12,
    flexDirection: 'row', alignItems: 'center', gap: 10,
    borderBottomWidth: 0.5, borderBottomColor: theme.border,
  },
  headerAvatar: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: theme.bg.primary,
    borderWidth: 1.5, borderColor: theme.blue,
    alignItems: 'center', justifyContent: 'center',
  },
  headerName: { fontSize: 13, fontWeight: '500', color: theme.text.secondary },
  headerStatus: { fontSize: 11, color: theme.blue },
  headerIcons: { marginLeft: 'auto', flexDirection: 'row', gap: 14 },
  errorBanner: { backgroundColor: '#1a0a0a', padding: 10, borderBottomWidth: 0.5, borderBottomColor: '#3d1515' },
  errorText: { color: theme.danger, fontSize: 13 },
  messageList: { flex: 1 },
  msgAI: {
    backgroundColor: theme.bg.secondary,
    borderWidth: 0.5, borderColor: theme.border,
    borderRadius: 14, borderBottomLeftRadius: 4,
    padding: 10, maxWidth: '80%', marginBottom: 4,
  },
  msgAIText: { fontSize: 13, color: theme.text.muted, lineHeight: 19 },
  msgUser: {
    backgroundColor: '#1a3a6e',
    borderRadius: 14, borderBottomRightRadius: 4,
    padding: 10, maxWidth: '80%',
    alignSelf: 'flex-end', marginBottom: 4,
  },
  msgUserText: { fontSize: 13, color: theme.text.secondary, lineHeight: 19 },
  progressBar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 10, backgroundColor: '#0a1f0a',
    borderTopWidth: 0.5, borderTopColor: '#1a3a1a',
  },
  progressText: { fontSize: 12, color: '#4a8a4a' },
  suggestionsRow: {
    flexDirection: 'row', gap: 6,
    paddingHorizontal: 14, paddingBottom: 8,
  },
  suggestionChip: {
    backgroundColor: theme.bg.secondary,
    borderWidth: 0.5, borderColor: theme.border,
    borderRadius: 14, paddingHorizontal: 12, paddingVertical: 6,
  },
  suggestionText: { fontSize: 14, color: theme.accent },
  inputRow: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    paddingHorizontal: 14, paddingTop: 10, paddingBottom: 28,
    backgroundColor: theme.bg.secondary,
    borderTopWidth: 0.5, borderTopColor: theme.border,
  },
  textInput: {
    flex: 1, backgroundColor: theme.bg.primary,
    borderWidth: 0.5, borderColor: theme.border,
    borderRadius: 20, paddingHorizontal: 14, paddingVertical: 9,
    fontSize: 13, color: theme.text.muted,
    minHeight: 38, maxHeight: 100,
  },
  sendBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: theme.blue,
    alignItems: 'center', justifyContent: 'center',
  },
})