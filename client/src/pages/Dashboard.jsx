import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import API from "../api/axios";

const LIMIT = 6;

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const navigate = useNavigate();

  const fetchTasks = async () => {
    const { data } = await API.get(`/tasks?page=${page}&limit=${LIMIT}`);
    setTasks(data.tasks);
    setTotalPages(data.totalPages);
  };

  useEffect(() => {
    if (!localStorage.getItem("user")) navigate("/");
    fetchTasks();
  }, [page]);

  const addTask = async (task) => {
    await API.post("/tasks", task);
    fetchTasks();
  };

  const updateTask = async (task) => {
    await API.put(`/tasks/${task._id}`, task);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

 return (
  <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100">
    {/* Header */}
    <header className="bg-white shadow sticky top-0 z-10">
      <div className="w-full px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-indigo-700">
          Task Manager
        </h1>
        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>
    </header>

    {/* Content */}
    <main className="w-full px-8 py-8 space-y-8">
      <TaskForm onAdd={addTask} />

      <div className="space-y-4">
        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onUpdate={updateTask}
            onDelete={deleteTask}
          />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-4">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-4 py-2 bg-white border rounded-lg disabled:opacity-50"
        >
          Prev
        </button>
        <span className="font-semibold">
          {page} / {totalPages}
        </span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 bg-white border rounded-lg disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </main>
  </div>
);

}
