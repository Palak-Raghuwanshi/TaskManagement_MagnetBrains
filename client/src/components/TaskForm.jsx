export default function TaskForm({ onAdd }) {
  const submit = (e) => {
    e.preventDefault();
    const form = e.target;
    onAdd({
      title: form.title.value,
      description: form.description.value,
      dueDate: form.dueDate.value,
      priority: form.priority.value,
    });
    form.reset();
  };

  return (
    <form
      onSubmit={submit}
      className="w-full bg-white rounded-xl shadow border p-5"
    >
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 items-end">
        <input
          name="title"
          placeholder="Task title"
          className="md:col-span-2 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
          required
        />

        <input
          name="description"
          placeholder="Short description"
          className="md:col-span-2 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
          required
        />

        <input
          type="date"
          name="dueDate"
          className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
          required
        />

        <select
          name="priority"
          className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <button
          type="submit"
          className="md:col-span-6 lg:col-span-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg py-2 font-semibold"
        >
          ➕ Add Task
        </button>
      </div>
    </form>
  );
}
