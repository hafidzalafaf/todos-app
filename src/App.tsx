import { useState } from "react";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);

  const addNewTask = () => {
    if (!task.trim()) {
      return console.log("Anda belum menulskan tugas apapun");
    }

    const todo: Todo = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTodos((prev) => [...prev, todo]);
    setTask("");
  };

  const toggleTodoCompleted = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  const ascTodos = [...todos].sort((a, b) => a.id - b.id);

  return (
    <>
      <div className="min-h-screen bg-gray-700 flex justify-center items-center w-full">
        <div className="">
          <div className="flex gap-4 mb-4">
            <input
              className="w-full bg-gray-400 text-base text-gray-700 px-4 py-2 rounded-lg border-0 outline-0"
              type="text"
              placeholder="Tuliskan tugas baru"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              autoFocus
            />
            <button
              onClick={addNewTask}
              disabled={!task.trim()}
              className="bg-blue-700 text-white disabled:opacity-55 disabled:cursor-not-allowed font-semibold text-nowrap px-4 py-2 rounded-xl cursor-pointer"
            >
              Add New Task
            </button>
          </div>
          <ul className="flex gap-2 flex-col">
            {ascTodos.map((item) => (
              <li
                key={item.id}
                className={`flex items-center gap-2 justify-between ${
                  item.completed ? "bg-blue-200" : "bg-gray-300"
                } rounded-xl px-4 py-2`}
              >
                <p className="">{item.text}</p>
                <div className="flex gap-3 items-center">
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => toggleTodoCompleted(item.id)}
                    className="size-4 cursor-pointer"
                  />
                  <button
                    onClick={() => deleteTodo(item.id)}
                    className="text-red-500 border-0 outline-0 cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default App;
