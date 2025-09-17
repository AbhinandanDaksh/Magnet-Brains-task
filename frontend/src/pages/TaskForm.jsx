
import React, { useState, useEffect } from "react";
import { createTask, fetchTask, updateTask } from "../api/api";
import { useNavigate, useParams } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

export default function TaskForm() {
  const params = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "Medium",
    assignedTo: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (params.id) {
      (async () => {
        try {
          const t = await fetchTask(params.id);
          setForm({
            title: t.title,
            description: t.description || "",
            dueDate: t.dueDate ? t.dueDate.split("T")[0] : "",
            priority: t.priority || "Medium",
            assignedTo: t.assignedTo ? t.assignedTo._id : "",
          });
        } catch (err) {
          toast.error("Failed to load task");
        }
      })();
    }
  }, [params.id]);

  // Validation
  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Title is required";
    if (!form.dueDate) newErrors.dueDate = "Due date is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      if (params.id) {
        await updateTask(params.id, form);
        toast.success("Task updated successfully");
      } else {
        await createTask(form);
        toast.success("Task created successfully");
      }
      setTimeout(() => navigate("/"), 1000);
    } catch (err) {
      toast.error("Something went wrong ");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <Toaster position="top-right" />

      <form
        onSubmit={submit}
        className="p-6 max-w-xl mx-auto bg-white shadow-lg rounded-lg border border-gray-200"
      >
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          {params.id ? "✏️ Edit Task" : "➕ New Task"}
        </h2>

        {/* Title */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Title</label>
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full border rounded p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            placeholder="Enter task title"
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title}</p>
          )}
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full border rounded p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            rows="3"
            placeholder="Enter task description"
          />
        </div>

        {/* Due Date */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Due Date</label>
          <input
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
            className="border rounded p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
          {errors.dueDate && (
            <p className="text-red-500 text-sm mt-1">{errors.dueDate}</p>
          )}
        </div>

        {/* Priority */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Priority</label>
          <select
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
            className="border rounded p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className={`mt-4 px-4 py-2 w-full rounded text-white font-medium ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600"
          }`}
        >
          {loading ? "Saving..." : "Save Task"}
        </button>
      </form>
    </div>
  );
}
