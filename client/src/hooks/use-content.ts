import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

// Hooks for fetching content (Stats, Features, Posts)

export function useStats() {
  return useQuery({
    queryKey: [api.stats.list.path],
    queryFn: async () => {
      const res = await fetch(api.stats.list.path);
      if (!res.ok) throw new Error("Failed to fetch stats");
      return api.stats.list.responses[200].parse(await res.json());
    },
  });
}

export function useFeatures() {
  return useQuery({
    queryKey: [api.features.list.path],
    queryFn: async () => {
      const res = await fetch(api.features.list.path);
      if (!res.ok) throw new Error("Failed to fetch features");
      return api.features.list.responses[200].parse(await res.json());
    },
  });
}

export function usePosts(category?: 'blog' | 'update') {
  return useQuery({
    queryKey: [api.posts.list.path, category],
    queryFn: async () => {
      const url = new URL(api.posts.list.path, window.location.origin);
      if (category) {
        url.searchParams.append('category', category);
      }
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch posts");
      return api.posts.list.responses[200].parse(await res.json());
    },
  });
}
