import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const drawerStyles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    zIndex: 999,
  },
  drawerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width * 0.78,
    height: '100%',
    zIndex: 1000,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 16,
  },
  profileHeaderSection: {
    alignItems: 'center',
    paddingVertical: 30,
    borderBottomWidth: 1,
    marginBottom: 20,
  },
  avatarCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#FF6B00',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarLetter: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: '900',
  },
  usernameText: {
    fontSize: 16,
    fontWeight: '700',
  },
  userEmailText: {
    fontSize: 12,
    marginTop: 2,
  },
  menuItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 8,
  },
  menuItemLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  logoutRow: {
    marginTop: 'auto',
    borderTopWidth: 1,
    paddingVertical: 20,
  }
});