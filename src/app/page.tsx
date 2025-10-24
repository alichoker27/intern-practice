"use client";

import RegisterForm, { RegisterFormData } from "./components/RegisterForm";

export default function Home() {
  const handleRegister = (data: RegisterFormData) => {
    console.log("User registered:", data);
    alert(`User ${data.username} registered successfully!`);
  };

  return (
    <main className="p-8 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">User Registration</h1>
      <RegisterForm onSubmit={handleRegister} />
    </main>
  );
}
