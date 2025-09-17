
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchTask } from "../api/api";
import { FaCalendarAlt, FaFlag, FaUser, FaInfoCircle, FaArrowLeft, FaEdit } from "react-icons/fa";

export default function TaskDetails() {
  const { id } = useParams();
  const [task, setTask] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetchTask(id);
        setTask(res);
      } catch (err) {
        console.error("Error fetching task:", err);
      }
    })();
  }, [id]);

  if (!task) {
    return (
      <div className="p-6 flex justify-center items-center h-64">
        <p className="text-gray-600 animate-pulse">Loading task details...</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white shadow-lg rounded-lg border border-gray-200">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">{task.title}</h1>
      <p className="text-gray-600 mb-6">{task.description || "No description provided."}</p>

      <div className="space-y-3 text-gray-700">
        <p className="flex items-center gap-2">
          <FaCalendarAlt className="text-blue-500" />
          <span>
            Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "-"}
          </span>
        </p>

        <p className="flex items-center gap-2">
          <FaInfoCircle className="text-purple-500" />
          <span>Status: {task.status || "Not set"}</span>
        </p>

        <p className="flex items-center gap-2">
          <FaFlag
            className={
              task.priority === "High"
                ? "text-red-500"
                : task.priority === "Low"
                ? "text-green-500"
                : "text-yellow-500"
            }
          />
          <span>Priority: {task.priority}</span>
        </p>

        <p className="flex items-center gap-2">
          <FaUser className="text-gray-500" />
          <span>Assigned To: {task.assignedTo?.name || "N/A"}</span>
        </p>
      </div>

      <div className="mt-6 flex gap-3">
        <Link
          to={`/edit/${task._id}`}
          className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          <FaEdit /> Edit
        </Link>
        <Link
          to="/"
          className="flex items-center gap-2 bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded"
        >
          <FaArrowLeft /> Back
        </Link>
      </div>
    </div>
  );
}
