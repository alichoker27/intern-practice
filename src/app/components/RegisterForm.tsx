"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState, useEffect } from "react";

// Zod schema
const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])/;

const registerSchema = z
  .object({
    username: z
      .string()
      .min(3, "Username must be at least 3 characters")
      .max(20, "Username must be less than 20 characters"),
    email: z.string().email("Invalid email format"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(
        passwordRegex,
        "Password must include numbers and special characters"
      ),
    confirmPassword: z.string(),
    acceptTerms: z.literal(true, {
      message: "You must accept terms and conditions",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterForm({
  onSubmit,
}: {
  onSubmit: (data: RegisterFormData) => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(
    null
  );

  const usernameValue = watch("username");

  // Simulate username availability check
  useEffect(() => {
    if (!usernameValue) return setUsernameAvailable(null);
    const timer = setTimeout(() => {
      // Example: usernames starting with "admin" are taken
      setUsernameAvailable(!usernameValue.toLowerCase().startsWith("admin"));
    }, 500);
    return () => clearTimeout(timer);
  }, [usernameValue]);

  const passwordValue = watch("password") || "";

  const getPasswordStrength = () => {
    if (passwordValue.length >= 12) return "strong";
    if (passwordValue.length >= 8) return "medium";
    return "weak";
  };

  const onSubmitForm = (data: RegisterFormData) => {
    onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-4">
      {/* Username */}
      <div>
        <label className="block text-sm font-medium mb-1">Username</label>
        <input
          {...register("username")}
          className="w-full px-3 py-2 border rounded-md"
          placeholder="Enter username"
        />
        {errors.username && (
          <p className="text-red-500 text-sm mt-1">{errors.username.message}</p>
        )}
        {usernameAvailable !== null && (
          <p
            className={`text-sm mt-1 ${
              usernameAvailable ? "text-green-500" : "text-red-500"
            }`}
          >
            {usernameAvailable ? "Username available" : "Username taken"}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          {...register("email")}
          type="email"
          className="w-full px-3 py-2 border rounded-md"
          placeholder="Enter email"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* Password */}
      <div>
        <label className="block text-sm font-medium mb-1">Password</label>
        <input
          {...register("password")}
          type="password"
          className="w-full px-3 py-2 border rounded-md"
          placeholder="Enter password"
        />
        {errors.password && (
          <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
        )}
        <p className="text-sm mt-1">Strength: {getPasswordStrength()}</p>
      </div>

      {/* Confirm Password */}
      <div>
        <label className="block text-sm font-medium mb-1">
          Confirm Password
        </label>
        <input
          {...register("confirmPassword")}
          type="password"
          className="w-full px-3 py-2 border rounded-md"
          placeholder="Confirm password"
        />
        {errors.confirmPassword && (
          <p className="text-red-500 text-sm mt-1">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      {/* Terms */}
      <div className="flex items-center gap-2">
        <input type="checkbox" {...register("acceptTerms")} />
        <label className="text-sm">I accept the terms and conditions</label>
      </div>
      {errors.acceptTerms && (
        <p className="text-red-500 text-sm">{errors.acceptTerms.message}</p>
      )}

      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600"
      >
        Register
      </button>
    </form>
  );
}
