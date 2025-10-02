"use client";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function ProgressTracker({ total, completed }) {
  const progress = total > 0 ? (completed / total) * 100 : 0;

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Progress Tracker</CardTitle>
      </CardHeader>
      <CardContent>
        <Progress value={progress} className="w-full mb-2" />
        <p className="text-sm text-gray-600">
          {completed} / {total} tasks completed
        </p>
      </CardContent>
    </Card>
  );
}
