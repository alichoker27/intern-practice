// types/next-auth.d.ts
import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email: string;
      name?: string | null;
      role: string; // <-- add your custom role
    };
  }

  interface User {
    id: string;
    role: string; // <-- optional if you use user directly
  }
}
