import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import {
  ChevronDown,
  MoreHorizontal,
  Plus,
  Calendar,
  Filter,
} from "lucide-react";

interface Task {
  id: string;
  title: string;
  status: "TO-DO" | "IN-PROGRESS" | "COMPLETED";
  category: "WORK" | "PERSONAL";
  dueDate: string;
}

interface Section {
  id: string;
  title: string;
  tasks: Task[];
  color: string;
}

export default function TaskBuddy() { }

const TaskBuddy = () => {
  const [sections, setSections] = useState<Section[]>([
    {
      id: "todo",
      title: "Todo (3)",
      color: "bg-pink-100",
      tasks: [
        {
          id: "1",
          title: "Interview with Design Team",
          status: "TO-DO",
          category: "WORK",
          dueDate: "Today",
        },
        // Add more tasks here
        {
          id: "2",
          title: "Create Wireframes",
          status: "TO-DO",
          category: "WORK",
          dueDate: "Tomorrow",
        },
        {
          id: "3",
          title: "Meeting with Client",
          status: "TO-DO",
          category: "WORK",
          dueDate: "Tomorrow",
        },
      ],
    },
    // Add more sections here
  ]);

  const [selectedTasks, setSelectedTasks] = useState<string[]>([]);

  const handleDragEnd = (result: any) => {
    if (!result.destination) return;

    const { source, destination } = result;
    const sourceSection = sections.find((s) => s.id === source.droppableId);
    const destSection = sections.find((s) => s.id === destination.droppableId);

    if (!sourceSection || !destSection) return;

    const newSections = [...sections];
    const [movedTask] = sourceSection.tasks.splice(source.index, 1);
    destSection.tasks.splice(destination.index, 0, movedTask);

    setSections(newSections);
  };

  const handleTaskSelect = (taskId: string) => {
    setSelectedTasks((prev) =>
      prev.includes(taskId)
        ? prev.filter((id) => id !== taskId)
        : [...prev, taskId]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-semibold">TaskBuddy</h1>
          <div className="flex gap-2">
            <button className="px-3 py-1 text-gray-600 border rounded-md flex items-center gap-1">
              <Filter className="w-4 h-4" />
              Category
              <ChevronDown className="w-4 h-4" />
            </button>
            <button className="px-3 py-1 text-gray-600 border rounded-md flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              Due Date
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
        <button className="bg-purple-600 text-white px-4 py-2 rounded-md flex items-center gap-2">
          <Plus className="w-4 h-4" />
          ADD TASK
        </button>
      </header>

      <DragDropContext onDragEnd={handleDragEnd}>
        {sections.map((section) => (
          <div key={section.id} className={`mb-4 rounded-lg ${section.color}`}>
            <div className="p-4 flex items-center justify-between">
              <h2 className="font-medium">{section.title}</h2>
              <ChevronDown className="w-4 h-4" />
            </div>
            <Droppable droppableId={section.id}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="bg-white rounded-b-lg"
                >
                  {section.tasks.map((task, index) => (
                    <Draggable
                      key={task.id}
                      draggableId={task.id}
                      index={index}
                    >
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className="p-4 border-b last:border-b-0 flex items-center gap-4"
                        >
                          <input
                            type="checkbox"
                            checked={selectedTasks.includes(task.id)}
                            onChange={() => handleTaskSelect(task.id)}
                            className="w-4 h-4"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span>{task.title}</span>
                              <span className="px-2 py-1 text-xs bg-gray-100 rounded">
                                {task.status}
                              </span>
                            </div>
                            <div className="text-sm text-gray-500">
                              Due: {task.dueDate}
                            </div>
                          </div>
                          <button>
                            <MoreHorizontal className="w-4 h-4 text-gray-400" />
                          </button>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>
        ))}
      </DragDropContext>

      {selectedTasks.length > 0 && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-4 py-2 rounded-lg flex items-center gap-4">
          <span>{selectedTasks.length} Tasks Selected</span>
          <button className="text-gray-300 hover:text-white">Status</button>
          <button className="text-red-400 hover:text-red-300">Delete</button>
        </div>
      )}
    </div>
  );
};

export default TaskBuddy;
