import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isMobileMenuOpen: false,
  isAuthModalOpen: false,
  isBookingModalOpen: false,
  selectedTrainer: null,
  chatMessages: [],
  isChatOpen: false,
  activeSection: 'home',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleMobileMenu(state) {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    closeMobileMenu(state) {
      state.isMobileMenuOpen = false;
    },
    openAuthModal(state) {
      state.isAuthModalOpen = true;
    },
    closeAuthModal(state) {
      state.isAuthModalOpen = false;
    },
    openBookingModal(state, action) {
      state.isBookingModalOpen = true;
      state.selectedTrainer = action.payload || null;
    },
    closeBookingModal(state) {
      state.isBookingModalOpen = false;
      state.selectedTrainer = null;
    },
    toggleChat(state) {
      state.isChatOpen = !state.isChatOpen;
    },
    closeChat(state) {
      state.isChatOpen = false;
    },
    addChatMessage(state, action) {
      state.chatMessages.push(action.payload);
    },
    clearChat(state) {
      state.chatMessages = [];
    },
    setActiveSection(state, action) {
      state.activeSection = action.payload;
    },
  },
});

export const {
  toggleMobileMenu,
  closeMobileMenu,
  openAuthModal,
  closeAuthModal,
  openBookingModal,
  closeBookingModal,
  toggleChat,
  closeChat,
  addChatMessage,
  clearChat,
  setActiveSection,
} = uiSlice.actions;

export default uiSlice.reducer;
