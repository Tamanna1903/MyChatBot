import { StyleSheet } from "react-native";

export const HistoryStyles=(theme:any)=>StyleSheet.create({
container: {
    flex: 1,
    backgroundColor: theme.bg.primary,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.text.secondary,
  },
  emptySubtitle: {
    fontSize: 13,
    color: theme.text.hint,
  },
  statsBar: {
    backgroundColor: theme.bg.secondary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.border,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '500',
    color: theme.accent,
  },
  statLabel: {
    fontSize: 11,
    color: theme.text.hint,
  },
  statDivider: {
    width: 0.5,
    height: 32,
    backgroundColor: theme.border,
  },
  clearText: {
    fontSize: 11,
    color: theme.danger,
  },
  dateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: 10,
  },
  dateLine: {
    flex: 1,
    height: 0.5,
    backgroundColor: theme.border,
  },
  dateText: {
    fontSize: 11,
    color: theme.text.hint,
  },
  messageCard: {
    backgroundColor: theme.bg.secondary,
    borderWidth: 0.5,
    borderColor: theme.border,
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  messageLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  questionIcon: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: theme.bg.tertiary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageContent: {
    flex: 1,
    gap: 3,
  },
  messageText: {
    fontSize: 13,
    color: theme.text.secondary,
    lineHeight: 18,
  },
  messageTime: {
    fontSize: 11,
    color: theme.text.hint,
  },
})