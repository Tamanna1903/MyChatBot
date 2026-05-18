import { StyleSheet } from "react-native";

export const ProfileStyles=(theme:any)=>StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.bg.primary },
  header: {
    backgroundColor: theme.bg.secondary,
    paddingVertical: 24, paddingHorizontal: 16,
    alignItems: 'center', gap: 6,
    borderBottomWidth: 0.5, borderBottomColor: theme.border,
  },
  headerAvatar: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: theme.bg.primary,
    borderWidth: 2, borderColor: theme.blue,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 4,
  },
  avatar: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: theme.bg.primary,
    borderWidth: 2, borderColor: theme.blue,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 4,
  },
  name: { fontSize: 16, fontWeight: '500', color: theme.text.primary },
  email: { fontSize: 12, color: theme.text.hint },
  body: { flex: 1, padding: 16, gap: 6 },
  sectionTitle: {
    fontSize: 11, color: theme.text.hint,
    textTransform: 'uppercase', letterSpacing: 0.5,
    marginTop: 8, marginBottom: 2,
  },
  settingItem: {
    backgroundColor: theme.bg.secondary,
    borderWidth: 0.5, borderColor: theme.border,
    borderRadius: 10, padding: 12,
    flexDirection: 'row', alignItems: 'center', gap: 10,
  },
  settingText: { fontSize: 13, color: theme.text.secondary },
  listItem: {
    backgroundColor: theme.bg.secondary,
    borderWidth: 0.5, borderColor: theme.border,
    borderRadius: 10, padding: 12,
    flexDirection: 'row', alignItems: 'center', gap: 10,
  },
  listIcon: {
    width: 30, height: 30, borderRadius: 8,
    backgroundColor: theme.bg.tertiary,
    alignItems: 'center', justifyContent: 'center',
  },
  listText: { flex: 1, fontSize: 13, color: theme.text.secondary },
  badge: {
    backgroundColor: '#1a3a6e',
    borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2,
  },
  badgeText: { fontSize: 11, color: theme.accent },
  logoutButton: {
    backgroundColor: '#1a0a0a',
    borderWidth: 0.5, borderColor: '#3d1515',
    borderRadius: 10, padding: 12,
    flexDirection: 'row', alignItems: 'center', gap: 10,
    marginTop: 12,
  },
  logoutItem: {
    backgroundColor: '#1a0a0a',
    borderWidth: 0.5, borderColor: '#3d1515',
    borderRadius: 10, padding: 12,
    flexDirection: 'row', alignItems: 'center', gap: 10,
    marginTop: 4,
  },
  logoutText: { fontSize: 13, color: theme.danger },
})