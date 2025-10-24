"use client";

import AuthGuard from "../components/AuthGuard";

export default function ProfilePage() {
  return (
    <AuthGuard>
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">User Profile</h1>
        <p>This page is protected and accessible to any authenticated user.</p>
      </div>
    </AuthGuard>
  );
}
