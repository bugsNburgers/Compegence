import { create } from 'zustand'

export const usePostsStore = create((set) => ({
  posts: [],
  setPosts: (newPosts) => set({ posts: newPosts }),
}))    