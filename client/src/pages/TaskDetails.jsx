import { useLocation, useNavigate } from "react-router-dom";

export default function TaskDetails() {
  const location = useLocation();
  const task = location.state?.task;
  const navigate = useNavigate();

  if (!task) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-600">
        Task not found
      </div>
    );
  }

  // ✅ Priority-based LEFT border + BACKGROUND
  const priorityStyles = {
    high: "border-red-500 bg-red-50",
    medium: "border-orange-500 bg-orange-50",
    low: "border-green-500 bg-green-50",
  };

  // ✅ Status colors
  const statusStyles =
    task.status === "completed"
      ? "bg-green-100 text-green-700"
      : "bg-orange-100 text-orange-700";

return (
  <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-100 p-8">
    <div className="w-full max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-8 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-extrabold text-gray-800">
          {task.title}
        </h2>
        <span className="px-4 py-1 rounded-full bg-indigo-100 text-indigo-700 font-semibold">
          {task.priority.toUpperCase()}
        </span>
      </div>

      <p className="text-gray-600 leading-relaxed">
        {task.description}
      </p>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <p className="text-sm text-gray-500">Due Date</p>
          <p className="font-semibold">
            {new Date(task.dueDate).toLocaleDateString()}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Status</p>
          <span className="inline-block mt-1 px-4 py-1 rounded-full bg-emerald-100 text-emerald-700 font-semibold">
            {task.status}
          </span>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
        >
          ← Back
        </button>
      </div>
    </div>
  </div>
);

}
