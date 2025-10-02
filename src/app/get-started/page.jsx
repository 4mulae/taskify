"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function page() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center">
      <div className="max-w-lg w-full text-center p-6 rounded-2xl shadow-lg bg-background">
        {/* Logo / Title */}
        <h1 className="text-4xl font-extrabold text-indigo-600 mb-4">
          Welcome to TaskManager
        </h1>
        <p className="text-gray-600 mb-6">
          Stay productive and track your progress with ease. Add, manage, and
          complete your daily tasks all in one place.
        </p>

        {/* Illustration (optional) */}
        <div className="mb-6">
          <img
            src="https://plus.unsplash.com/premium_photo-1663013470712-ae3332c6ebf3?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Tasks Illustration"
            className="mx-auto w-64"
          />
        </div>

        {/* Get Started Button */}
        <Link href="/dashboard">
          <Button size="lg" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
            Get Started
          </Button>
        </Link>

        {/* Subtext */}
        <p className="mt-4 text-sm text-gray-500">
          No sign-up required — your tasks are stored locally on your device.
        </p>
      </div>
    </div>
  );
}
