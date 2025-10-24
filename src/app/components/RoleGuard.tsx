"use client";

import AuthGuard from "./AuthGuard";
import { useSession } from "next-auth/react";

export default function RoleGuard({
  role,
  children,
}: {
  role: string;
  children: React.ReactNode;
}) {
  const { data: session } = useSession();

  return (
    <AuthGuard>
      {session?.user?.role === role ? children : <div>Access Denied</div>}
    </AuthGuard>
  );
}
