import { StyleSheet } from 'react-native';

export const detailsStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111' },
  imageContainer: { position: 'relative' },
  backdrop: { width: '100%', height: 320, resizeMode: 'cover' },
  backButton: { position: 'absolute', left: 20, backgroundColor: 'rgba(0,0,0,0.75)', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1, borderColor: '#FF6B00' },
  backText: { color: '#FF6B00', fontWeight: 'bold', fontSize: 12 },
  detailsContainer: { padding: 22, marginTop: -25, backgroundColor: '#000', borderTopLeftRadius: 24, borderTopRightRadius: 24, minHeight: 400 },
  title: { fontSize: 26, fontWeight: '900', color: '#FFF', marginBottom: 12 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  badge: { backgroundColor: '#FF6B00', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, marginRight: 15 },
  badgeText: { color: '#FFF', fontWeight: 'bold', fontSize: 12 },
  releaseDate: { color: '#9CA3AF', fontSize: 14, fontWeight: '500' },
  sectionTitle: { color: '#FF6B00', fontSize: 18, fontWeight: 'bold', marginBottom: 10, letterSpacing: 0.5 },
  overview: { color: '#E5E7EB', fontSize: 15, lineHeight: 24, textAlign: 'justify' }
});