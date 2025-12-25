import { db } from "./db";
import { stats, features, posts, type Stat, type Feature, type Post, type InsertStat, type InsertFeature, type InsertPost } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getStats(): Promise<Stat[]>;
  getFeatures(): Promise<Feature[]>;
  getPosts(category?: string): Promise<Post[]>;
  seedData(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getStats(): Promise<Stat[]> {
    return await db.select().from(stats).orderBy(stats.order);
  }

  async getFeatures(): Promise<Feature[]> {
    return await db.select().from(features);
  }

  async getPosts(category?: string): Promise<Post[]> {
    if (category) {
      return await db.select().from(posts).where(eq(posts.category, category));
    }
    return await db.select().from(posts);
  }

  async seedData(): Promise<void> {
    const existingStats = await this.getStats();
    if (existingStats.length === 0) {
      await db.insert(stats).values([
        { label: "Active Users", value: "40 Million+", order: 1 },
        { label: "Languages", value: "8 Indian", order: 2 },
        { label: "Districts", value: "5000+", order: 3 },
        { label: "Stories", value: "100,000+", order: 4 },
      ]);

      await db.insert(features).values([
        { title: "Short News", description: "Consumes less time and keeps you updated.", icon: "Zap" },
        { title: "Magazines", description: "Enjoy reading varied categories of magazines.", icon: "BookOpen" },
        { title: "Hyperlocal", description: "Get news from your district, mandal and village.", icon: "MapPin" },
        { title: "Dark Mode", description: "Save battery and reduce eye strain.", icon: "Moon" },
        { title: "Flip Experience", description: "Flip through news like a real magazine.", icon: "Smartphone" },
        { title: "Videos", description: "Watch short viral videos and updates.", icon: "Play" },
      ]);

      await db.insert(posts).values([
        {
          title: "Are 'News' papers transitioning from print to digital?",
          description: "A look at how media consumption habits are shifting online.",
          imageUrl: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800",
          category: "blog",
          date: "Dec 25, 2024",
          readTime: "5 min read",
          link: "#"
        },
        {
          title: "Why Should Brands Switch to Mobile First Approach?",
          description: "Mobile traffic has overtaken desktop. Here is why you need to adapt.",
          imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
          category: "blog",
          date: "Dec 20, 2024",
          readTime: "4 min read",
          link: "#"
        },
        {
          title: "Native Content + Premium Language Audience is Gold",
          description: "Reaching users in their local language drives better engagement.",
          imageUrl: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?auto=format&fit=crop&q=80&w=800",
          category: "blog",
          date: "Dec 15, 2024",
          readTime: "6 min read",
          link: "#"
        },
        {
          title: "Way2News Wins 'Best App' Award",
          description: "Recognized for excellence in hyperlocal news delivery.",
          imageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800",
          category: "update",
          date: "Nov 10, 2024",
          readTime: "2 min read",
          link: "#"
        },
        {
          title: "New Feature Alert: Audio News",
          description: "Listen to your favorite stories on the go.",
          imageUrl: "https://images.unsplash.com/photo-1478737270239-2f02b77ac6d5?auto=format&fit=crop&q=80&w=800",
          category: "update",
          date: "Nov 01, 2024",
          readTime: "1 min read",
          link: "#"
        }
      ]);
    }
  }
}

export const storage = new DatabaseStorage();
