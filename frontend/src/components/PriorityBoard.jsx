import React from "react";

export default function PriorityBoard({ tasks, onPriorityChange }) {
  const groups = {
    High: tasks.filter((t) => t.priority === "High"),
    Medium: tasks.filter((t) => t.priority === "Medium"),
    Low: tasks.filter((t) => t.priority === "Low"),
  };

  const colors = {
    High: "bg-red-100",
    Medium: "bg-yellow-100",
    Low: "bg-green-100",
  };

  return (
    <div className="grid grid-cols-3 gap-4">
      {["High", "Medium", "Low"].map((p) => (
        <div key={p} className={`p-3 rounded ${colors[p]}`}>
          <h3 className="font-semibold mb-2">{p} Priority</h3>
          <ul>
            {groups[p].map((t) => (
              <li
                key={t._id}
                className="border my-2 p-2 rounded bg-white flex justify-between items-center"
              >
                <div>
                  <div className="font-medium">{t.title}</div>
                  <div className="text-sm text-gray-500">
                    {t.dueDate ? new Date(t.dueDate).toLocaleDateString() : ""}
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <select
                    value={t.priority}
                    onChange={(e) => onPriorityChange(t._id, e.target.value)}
                    className="mb-1 border rounded px-2"
                  >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                  <a href={`/task/${t._id}`} className="text-sm text-blue-600">
                    Open
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
