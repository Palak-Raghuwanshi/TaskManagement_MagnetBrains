import { useState } from "react";
import { Link } from "react-router-dom";
import EditTaskModal from "./EditTaskModal";

const priorityColors = {
  high: "bg-red-100 text-red-700 border-red-400",
  medium: "bg-amber-100 text-amber-700 border-amber-400",
  low: "bg-emerald-100 text-emerald-700 border-emerald-400",
};

export default function TaskCard({ task, onUpdate, onDelete }) {
  const [showModal, setShowModal] = useState(false);

  const toggleStatus = () => {
    onUpdate({
      ...task,
      status: task.status === "pending" ? "completed" : "pending",
    });
  };

  const changePriority = (e) => {
    onUpdate({ ...task, priority: e.target.value });
  };

  return (
    
    <>
      {/* FULL WIDTH CARD */}
      <div className="w-full bg-white rounded-xl shadow-sm hover:shadow-md transition border border-gray-200 p-4 flex flex-col gap-4">
        {/* TOP ROW */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* LEFT CONTENT */}
          <Link
            to="/task-details"
            state={{ task }}
            className="flex-1 space-y-1"
          >
            <h3 className="text-lg font-bold text-gray-800 hover:text-indigo-600">
              {task.title}
            </h3>
            <p className="text-sm text-gray-600 line-clamp-1">
              {task.description}
            </p>
          </Link>

          {/* PRIORITY BADGE */}
          <span
            className={`self-start md:self-auto px-3 py-1 rounded-full text-xs font-bold border ${
              priorityColors[task.priority]
            }`}
          >
            {task.priority.toUpperCase()}
          </span>
        </div>

        {/* MIDDLE ROW */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex gap-6 text-gray-600">
            <span>📅 Due: {task.dueDate}</span>
            <span
              className={`font-semibold ${
                task.status === "completed"
                  ? "text-emerald-600"
                  : "text-gray-500"
              }`}
            >
              {task.status === "completed" ? "✔ Completed" : "⏳ Pending"}
            </span>
          </div>

          {/* PRIORITY SELECT */}
          <select
            value={task.priority}
            onChange={changePriority}
            className="border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        {/* ACTION ROW */}
        <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-gray-100">
          <button
            onClick={toggleStatus}
            className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition ${
              task.status === "completed"
                ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                : "bg-emerald-600 text-white hover:bg-emerald-700"
            }`}
          >
            {task.status === "pending" ? "Mark Done" : "Mark Pending"}
          </button>

          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-1.5 rounded-lg text-sm bg-indigo-600 text-white hover:bg-indigo-700 transition"
          >
            Edit
          </button>

          <button
            onClick={() => {
              if (confirm("Are you sure?")) onDelete(task._id);
            }}
            className="px-4 py-1.5 rounded-lg text-sm bg-red-500 text-white hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>
      </div>

       {showModal && (
        <EditTaskModal
          task={task}
          onClose={() => setShowModal(false)}
          onUpdate={onUpdate}
        />
      )} 
    </>
  );
}
