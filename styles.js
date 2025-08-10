import { StyleSheet } from 'react-native-web';
import { APP_COLORS } from './constants';

export default StyleSheet.create({
  // === LAYOUT STYLES ===
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: APP_COLORS.BACKGROUND,
    maxWidth: 600,
    alignSelf: 'center',
    width: '100%'
  },
  
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center'
  },

  // === TYPOGRAPHY ===
  pageTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: APP_COLORS.PRIMARY,
    textAlign: 'center',
    marginBottom: 8
  },

  pageSubtitle: {
    fontSize: 16,
    color: APP_COLORS.TEXT_LIGHT,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: APP_COLORS.PRIMARY,
    marginTop: 30,
    marginBottom: 8
  },

  sectionSubtitle: {
    fontSize: 14,
    color: APP_COLORS.TEXT_LIGHT,
    marginBottom: 15,
    lineHeight: 20
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: APP_COLORS.PRIMARY,
    marginBottom: 20,
    textAlign: 'center'
  },

  // === WELCOME SCREEN STYLES ===
  welcomeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: APP_COLORS.PRIMARY,
    textAlign: 'center',
    marginBottom: 16
  },

  welcomeMessage: {
    fontSize: 18,
    color: APP_COLORS.TEXT_DARK,
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: 40
  },

  donateCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 24,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: APP_COLORS.BORDER
  },

  donateCardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: APP_COLORS.PRIMARY,
    textAlign: 'center',
    marginBottom: 12
  },

  donateCardMessage: {
    fontSize: 16,
    color: APP_COLORS.TEXT_DARK,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24
  },

  donateButton: {
    backgroundColor: APP_COLORS.PRIMARY,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    alignItems: 'center'
  },

  donateButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold'
  },

  footerText: {
    fontSize: 14,
    color: APP_COLORS.TEXT_LIGHT,
    textAlign: 'center',
    fontStyle: 'italic'
  },

  // === CHECKLIST STYLES ===
  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    marginVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: APP_COLORS.BORDER
  },

  checkItemSelected: {
    borderColor: APP_COLORS.PRIMARY,
    backgroundColor: '#F8F6F4'
  },

  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: APP_COLORS.BORDER,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white'
  },

  checkboxSelected: {
    borderColor: APP_COLORS.PRIMARY,
    backgroundColor: APP_COLORS.PRIMARY
  },

  checkmark: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14
  },

  checkLabel: {
    fontSize: 16,
    color: APP_COLORS.TEXT_DARK,
    flex: 1,
    lineHeight: 22
  },

  checkLabelSelected: {
    color: APP_COLORS.PRIMARY,
    fontWeight: '500'
  },

  // === RADIO BUTTON STYLES ===
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    marginVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: APP_COLORS.BORDER
  },

  radioItemSelected: {
    borderColor: APP_COLORS.PRIMARY,
    backgroundColor: '#F8F6F4'
  },

  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: APP_COLORS.BORDER,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white'
  },

  radioSelected: {
    borderColor: APP_COLORS.PRIMARY
  },

  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: APP_COLORS.PRIMARY
  },

  radioLabel: {
    fontSize: 16,
    color: APP_COLORS.TEXT_DARK,
    flex: 1,
    lineHeight: 22
  },

  radioLabelSelected: {
    color: APP_COLORS.PRIMARY,
    fontWeight: '500'
  },

  // === BUTTON STYLES ===
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 40,
    marginBottom: 20
  },

  primaryButton: {
    backgroundColor: APP_COLORS.PRIMARY,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    flex: 1,
    marginLeft: 8,
    alignItems: 'center'
  },

  secondaryButton: {
    backgroundColor: 'white',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    flex: 1,
    marginRight: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: APP_COLORS.PRIMARY
  },

  disabledButton: {
    backgroundColor: APP_COLORS.BORDER,
    opacity: 0.6
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },

  secondaryButtonText: {
    color: APP_COLORS.PRIMARY,
    fontSize: 16,
    fontWeight: 'bold'
  },

  disabledButtonText: {
    color: APP_COLORS.TEXT_LIGHT
  },

  saveButton: {
    marginTop: 10
  },

  // === THANK YOU SCREEN STYLES ===
  thankYouTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: APP_COLORS.SUCCESS,
    textAlign: 'center',
    marginBottom: 20
  },

  thankYouMessage: {
    fontSize: 20,
    color: APP_COLORS.TEXT_DARK,
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: 16
  },

  thankYouSubtext: {
    fontSize: 16,
    color: APP_COLORS.TEXT_LIGHT,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 40
  },

  // === LOADING STYLES ===
  loadingText: {
    fontSize: 18,
    color: APP_COLORS.PRIMARY,
    textAlign: 'center'
  },

  // === FORM STYLES ===
  input: {
    borderWidth: 1,
    borderColor: APP_COLORS.BORDER,
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    backgroundColor: 'white',
    marginBottom: 16
  },

  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: APP_COLORS.TEXT_DARK,
    marginBottom: 8,
    marginTop: 16
  },

  addressInput: {
    minHeight: 80,
    textAlignVertical: 'top'
  },

  // === DONATION TRACKER STYLES ===
  donationTracker: {
    width: '100%',
    marginTop: 30,
    marginBottom: 20
  },

  trackerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: APP_COLORS.PRIMARY,
    marginBottom: 15,
    textAlign: 'center'
  },

  trackerCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: APP_COLORS.BORDER,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3
  },

  trackerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12
  },

  trackerDate: {
    fontSize: 16,
    fontWeight: '600',
    color: APP_COLORS.TEXT_DARK
  },

  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16
  },

  statusPending: {
    backgroundColor: APP_COLORS.WARNING
  },

  statusAccepted: {
    backgroundColor: APP_COLORS.SUCCESS
  },

  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold'
  },

  trackerInfo: {
    fontSize: 14,
    color: APP_COLORS.TEXT_LIGHT,
    marginBottom: 16,
    lineHeight: 20
  },

  pickupSection: {
    marginBottom: 16
  },

  pickupLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: APP_COLORS.TEXT_DARK,
    marginBottom: 8
  },

  pickupMethodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  pickupMethod: {
    fontSize: 14,
    color: APP_COLORS.TEXT_DARK,
    flex: 1
  },

  editButton: {
    backgroundColor: APP_COLORS.SECONDARY,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6
  },

  editButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold'
  },

  cancelButton: {
    backgroundColor: APP_COLORS.ERROR,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignItems: 'center'
  },

  cancelButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold'
  },

  // === MODAL STYLES ===
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000
  },

  modalContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 24,
    maxWidth: 400,
    width: '90%',
    maxHeight: '80vh'
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: APP_COLORS.PRIMARY,
    textAlign: 'center',
    marginBottom: 20
  },

  modalRadioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: APP_COLORS.BORDER
  },

  modalRadioItemSelected: {
    borderColor: APP_COLORS.PRIMARY,
    backgroundColor: '#F8F6F4'
  },

  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24
  },

  modalCancelButton: {
    backgroundColor: 'white',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: APP_COLORS.BORDER,
    flex: 1,
    marginRight: 8,
    alignItems: 'center'
  },

  modalSaveButton: {
    backgroundColor: APP_COLORS.PRIMARY,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    flex: 1,
    marginLeft: 8,
    alignItems: 'center'
  },

  modalCancelText: {
    color: APP_COLORS.TEXT_DARK,
    fontSize: 16,
    fontWeight: 'bold'
  },

  modalSaveText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },

  // === SIGNIN STYLES ===
  signInCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 24,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: APP_COLORS.BORDER,
    width: '100%'
  },

  signInTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: APP_COLORS.PRIMARY,
    textAlign: 'center',
    marginBottom: 20
  },

  signInButton: {
    marginTop: 10
  },

  // === PROFILE STYLES ===
  profileCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: APP_COLORS.BORDER
  },

  profileStats: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: APP_COLORS.BORDER
  },

  statsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: APP_COLORS.PRIMARY,
    marginBottom: 16,
    textAlign: 'center'
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around'
  },

  statItem: {
    alignItems: 'center'
  },

  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: APP_COLORS.PRIMARY
  },

  statLabel: {
    fontSize: 14,
    color: APP_COLORS.TEXT_LIGHT,
    marginTop: 4
  },

  // === HISTORY SCREEN STYLES ===
  filterContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    flexWrap: 'wrap'
  },

  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: APP_COLORS.BORDER,
    marginRight: 8,
    marginBottom: 8
  },

  filterButtonActive: {
    backgroundColor: APP_COLORS.PRIMARY,
    borderColor: APP_COLORS.PRIMARY
  },

  filterButtonText: {
    fontSize: 14,
    color: APP_COLORS.TEXT_DARK,
    fontWeight: '500'
  },

  filterButtonTextActive: {
    color: 'white'
  },

  listContainer: {
    paddingBottom: 20
  },

  donationHistoryCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: APP_COLORS.BORDER
  },

  donationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8
  },

  donationDate: {
    fontSize: 18,
    fontWeight: 'bold',
    color: APP_COLORS.TEXT_DARK
  },

  donationTime: {
    fontSize: 14,
    color: APP_COLORS.TEXT_LIGHT,
    marginBottom: 12
  },

  donationDetails: {
    marginBottom: 12
  },

  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: APP_COLORS.TEXT_DARK,
    marginBottom: 4
  },

  detailValue: {
    fontSize: 14,
    color: APP_COLORS.TEXT_LIGHT
  },

  pendingNote: {
    fontSize: 12,
    color: APP_COLORS.WARNING,
    fontStyle: 'italic',
    marginTop: 8
  },

  completedNote: {
    fontSize: 12,
    color: APP_COLORS.SUCCESS,
    fontWeight: '500',
    marginTop: 8
  },

  // === EMPTY STATE STYLES ===
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60
  },

  emptyStateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: APP_COLORS.TEXT_DARK,
    marginBottom: 8
  },

  emptyStateMessage: {
    fontSize: 16,
    color: APP_COLORS.TEXT_LIGHT,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22
  },

  emptyStateButton: {
    backgroundColor: APP_COLORS.PRIMARY,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8
  }
});