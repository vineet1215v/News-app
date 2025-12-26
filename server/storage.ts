import { type Stat, type Feature, type Post, type User, type InsertUser } from "@shared/schema";
import { createHash } from "crypto";

export interface IStorage {
  getStats(): Promise<Stat[]>;
  getFeatures(): Promise<Feature[]>;
  getPosts(category?: string): Promise<Post[]>;
  seedData(): Promise<void>;
}

export class MockStorage implements IStorage {
  private users: User[] = [];
  private nextUserId = 1;

  private hashPassword(password: string): string {
    return createHash('sha256').update(password).digest('hex');
  }

  async createUser(user: InsertUser): Promise<User> {
    const existingUser = this.users.find(u => u.username === user.username);
    if (existingUser) {
      throw new Error('Username already exists');
    }

    const newUser: User = {
      id: this.nextUserId++,
      firstName: user.firstName,
      lastName: user.lastName,
      username: user.username,
      password: this.hashPassword(user.password),
      age: user.age,
      location: user.location,
      role: user.role,
    };

    this.users.push(newUser);
    return newUser;
  }

  async findUserByUsername(username: string): Promise<User | undefined> {
    return this.users.find(u => u.username === username);
  }

  async getStats(): Promise<Stat[]> {
    return [
      { id: 1, label: "Active Users", value: "40 Million+", order: 1 },
      { id: 2, label: "Languages", value: "8 Indian", order: 2 },
      { id: 3, label: "Districts", value: "5000+", order: 3 },
      { id: 4, label: "Stories", value: "100,000+", order: 4 },
    ];
  }

  async getFeatures(): Promise<Feature[]> {
    return [
      { id: 1, title: "Short News", description: "Consumes less time and keeps you updated.", icon: "Zap" },
      { id: 2, title: "Magazines", description: "Enjoy reading varied categories of magazines.", icon: "BookOpen" },
      { id: 3, title: "Hyperlocal", description: "Get news from your district, mandal and village.", icon: "MapPin" },
      { id: 4, title: "Dark Mode", description: "Save battery and reduce eye strain.", icon: "Moon" },
      { id: 5, title: "Flip Experience", description: "Flip through news like a real magazine.", icon: "Smartphone" },
      { id: 6, title: "Videos", description: "Watch short viral videos and updates.", icon: "Play" },
    ];
  }

  async getPosts(category?: string): Promise<Post[]> {
    const allPosts: Post[] = [
      {
        id: 1,
        title: "Are 'News' papers transitioning from print to digital?",
        description: "A look at how media consumption habits are shifting online.",
        imageUrl: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800",
        category: "blog",
        date: "Dec 25, 2024",
        readTime: "5 min read",
        link: "#"
      },
      {
        id: 2,
        title: "Why Should Brands Switch to Mobile First Approach?",
        description: "Mobile traffic has overtaken desktop. Here is why you need to adapt.",
        imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
        category: "blog",
        date: "Dec 20, 2024",
        readTime: "4 min read",
        link: "#"
      },
      {
        id: 3,
        title: "Native Content + Premium Language Audience is Gold",
        description: "Reaching users in their local language drives better engagement.",
        imageUrl: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?auto=format&fit=crop&q=80&w=800",
        category: "blog",
        date: "Dec 15, 2024",
        readTime: "6 min read",
        link: "#"
      },
      {
        id: 4,
        title: "Way2News Wins 'Best App' Award",
        description: "Recognized for excellence in hyperlocal news delivery.",
        imageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800",
        category: "update",
        date: "Nov 10, 2024",
        readTime: "2 min read",
        link: "#"
      },
      {
        id: 5,
        title: "New Feature Alert: Audio News",
        description: "Listen to your favorite stories on the go.",
        imageUrl: "https://images.unsplash.com/photo-1478737270239-2f02b77ac6d5?auto=format&fit=crop&q=80&w=800",
        category: "update",
        date: "Nov 01, 2024",
        readTime: "1 min read",
        link: "#"
      }
    ];

    if (category) {
      return allPosts.filter(post => post.category === category);
    }
    return allPosts;
  }

  async seedData(): Promise<void> {
    // No-op for mock storage
  }
}

export const storage = new MockStorage();
