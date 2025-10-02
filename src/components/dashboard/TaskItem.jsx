"use client";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Trash2, Edit } from "lucide-react";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <Card
      className={`flex items-center justify-between p-4 ${
        task.completed ? "bg-green-50" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <Checkbox checked={task.completed} onCheckedChange={onToggle} />
        <div>
          <h3
            className={`font-semibold ${
              task.completed ? "line-through text-gray-500" : ""
            }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p className="text-sm text-gray-600">{task.description}</p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={onDelete}>
          <Trash2 className="w-4 h-4 text-red-500" />
        </Button>
        <Button variant="ghost" size="icon">
          <Edit className="w-4 h-4 text-blue-500" />
        </Button>
      </div>
    </Card>
  );
}
