import { create } from 'zustand'

interface UIStore {
  selectedFolderId: string | null
  setSelectedFolderId: (id: string | null) => void
  isSidebarOpen: boolean
  toggleSidebar: () => void
}

export const useUIStore = create<UIStore>(set => ({
  selectedFolderId: null,
  setSelectedFolderId: id => set({ selectedFolderId: id }),
  isSidebarOpen: true,
  toggleSidebar: () => set(state => ({ isSidebarOpen: !state.isSidebarOpen })),
}))