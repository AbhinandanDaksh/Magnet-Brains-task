import React, { useEffect, useState } from "react";
import { fetchTasks, updateTask, deleteTask } from "../api/api";
import Pagination from "../components/Pagination";
import PriorityBoard from "../components/PriorityBoard";
import { Link } from "react-router-dom";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

export default function Tasks() {
  const [data, setData] = useState({ tasks: [], total: 0, page: 1, pages: 1 });
  const [limit] = useState(8);

  const load = async (page = 1) => {
    const res = await fetchTasks({ page, limit });
    setData(res);
  };

  useEffect(() => {
    load(1);
  }, []);

  const onStatusToggle = async (task) => {
    await updateTask(task._id, {
      status: task.status === "pending" ? "completed" : "pending",
    });
    load(data.page);
  };

  const onDelete = async (id) => {
    if (!confirm("Are you sure?")) return;
    await deleteTask(id);
    load(data.page);
  };

  const onPriorityChange = async (id, priority) => {
    await updateTask(id, { priority });
    load(data.page);
  };
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location = "/login";
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">My Tasks</h1>
        <div className="flex gap-4">
          <Link
            to="/new"
            className="bg-blue-500 text-white px-4 py-2 rounded shadow"
          >
            + New Task
          </Link>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded shadow"
          >
            Logout
          </button>
        </div>
      </div>

      <PriorityBoard onPriorityChange={onPriorityChange} tasks={data.tasks} />

      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full bg-white border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Title</th>
              <th className="p-2 border">Due</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Priority</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody className=" ">
            {data.tasks.map((t) => (
              <tr key={t._id} className="border-t text-center">
                <td className="p-2">{t.title}</td>
                <td className="p-2">
                  {t.dueDate ? new Date(t.dueDate).toLocaleDateString() : "-"}
                </td>
                <td className="p-2">
                  <button
                    onClick={() => onStatusToggle(t)}
                    className="px-2 py-1 rounded border"
                  >
                    {t.status}
                  </button>
                </td>
                <td className="p-2">
                  <span
                    className={`px-2 py-1 rounded ${
                      t.priority === "High"
                        ? "bg-red-200"
                        : t.priority === "Medium"
                        ? "bg-yellow-200"
                        : "bg-green-200"
                    }`}
                  >
                    {t.priority}
                  </span>
                </td>
                <td className="p-2 flex items-center justify-center text-center space-x-3">
                  {/* View */}
                  <Link
                    to={`/task/${t._id}`}
                    className="text-blue-600 hover:text-blue-800 "
                  >
                    <FaEye size={18} title="View" />
                  </Link>

                  {/* Edit */}
                  <Link
                    to={`/edit/${t._id}`}
                    className="text-green-600 hover:text-green-800"
                  >
                    <FaEdit size={18} title="Edit" />
                  </Link>

                  {/* Delete */}
                  <button
                    onClick={() => onDelete(t._id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <FaTrash size={18} title="Delete" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <Pagination page={data.page} pages={data.pages} onChange={load} />
      </div>
    </div>
  );
}
