// app/page.tsx
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-primary to-secondary px-6 py-10">
      {/* Hero Section */}
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 mb-4">
          Task Manager <span className="text-indigo-600">& Progress Tracker</span>
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Stay organized, manage your tasks, and track your progress effortlessly.
          Boost your productivity with a clean and simple interface.
        </p>

        {/* Get Started Button */}
        <Link href="/get-started">
          <Button size="lg" className="px-6 py-3 text-lg">
            🚀 Get Started
          </Button>
        </Link>
      </div>

      {/* Feature Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 w-full max-w-5xl">
        <Card className="shadow-lg rounded-2xl">
          <CardContent className="p-6 text-center">
            <h3 className="text-xl font-semibold mb-2">✅ Manage Tasks</h3>
            <p className="text-gray-600">
              Add, edit, and delete tasks with ease.
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg rounded-2xl">
          <CardContent className="p-6 text-center">
            <h3 className="text-xl font-semibold mb-2">📊 Track Progress</h3>
            <p className="text-gray-600">
              Visualize your productivity with progress tracking.
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg rounded-2xl">
          <CardContent className="p-6 text-center">
            <h3 className="text-xl font-semibold mb-2">⚡ Simple & Fast</h3>
            <p className="text-gray-600">
              Powered by local storage, works instantly with no setup.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm">
        © {new Date().getFullYear()} Task Manager App. Built with ❤️ using Next.js & ShadCN.
      </footer>
    </main>
  );
}
