"use client";
import TaskItem from "./TaskItem";
import { Clipboard } from "lucide-react";

export default function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center mt-12">
        <Clipboard className="w-16 h-16 text-gray-400 mb-4 animate-pulse" />
        <p className="text-gray-500 text-lg text-center">
          No tasks yet. Add one above 👆
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={() => onToggle(task.id)}
          onDelete={() => onDelete(task.id)}
        />
      ))}
    </div>
  );
}
