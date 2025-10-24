"use client";

import RoleGuard from "../components/RoleGuard";

export default function DashboardPage() {
  return (
    <RoleGuard role="admin">
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
        <p>Only users with the admin role can see this page.</p>
      </div>
    </RoleGuard>
  );
}
