import React, { useState } from "react";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [editImage, setEditImage] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) setImage(URL.createObjectURL(file));
  };

  const addTodo = () => {
    if (!text.trim()) return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text,
        image,
      },
    ]);

    setText("");
    setImage(null);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const startEditing = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
    setEditImage(todo.image);
  };

  const handleEditImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) setEditImage(URL.createObjectURL(file));
  };

  const saveTodo = () => {
    setTodos(
      todos.map((todo) =>
        todo.id === editingId
          ? { ...todo, text: editText, image: editImage }
          : todo
      )
    );

    setEditingId(null);
    setEditText("");
    setEditImage(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-200 via-pink-100 to-blue-200 p-6 flex flex-col items-center">
      <h1 className="text-4xl font-extrabold text-purple-700 drop-shadow mb-8 tracking-wide">
         Todo Application 
      </h1>

      {/* Add Section */}
      <div className="bg-white/70 backdrop-blur shadow-2xl p-6 rounded-2xl w-full max-w-lg border border-purple-200">
        <input
          type="text"
          placeholder="Write something amazing..."
          className="border border-purple-300 p-3 w-full rounded-xl mb-3 shadow-sm focus:border-purple-500 focus:ring-purple-300 focus:ring"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="flex items-center gap-3 mb-3 justify-center">
          <label className="cursor-pointer bg-purple-500 text-white px-4 py-2 rounded-xl shadow hover:bg-purple-600 duration-200">
            Upload Image
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </label>
        </div>

        {image && (
          <img src={image} alt="preview" className="w-full h-48 object-cover rounded-xl shadow mb-3 border" />
        )}

        <button
          onClick={addTodo}
          className="bg-purple-600 cursor-pointer hover:bg-purple-700 text-white px-4 py-3 rounded-xl w-full shadow-lg font-semibold text-lg"
        >
          Add Todo
        </button>
      </div>

      {/* Todo List */}
      <div className="w-full max-w-lg mt-8 space-y-5  ">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className="bg-white/80 backdrop-blur p-5 rounded-2xl shadow-xl border border-purple-200"
          >
            {editingId === todo.id ? (
              <div>
                <input
                  type="text"
                  className="border p-3 w-full rounded-xl mb-3 shadow-sm"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />

                <label className="cursor-pointer bg-yellow-500 text-white px-4 py-2 rounded-xl shadow hover:bg-yellow-600 duration-200">
                  Change Image
                  <input type="file" accept="image/*" onChange={handleEditImageUpload} className="hidden" />
                </label>

                {editImage && (
                  <img src={editImage} alt="edit preview" className="w-full h-48 object-cover rounded-xl shadow mt-3 border" />
                )}

                <div className="mt-3 flex gap-3">
                  <button onClick={saveTodo} className="bg-green-600 text-white px-4 py-2 rounded-xl shadow hover:bg-green-700 duration-200 w-full">
                    Save
                  </button>
                  <button onClick={() => setEditingId(null)} className="bg-gray-500 text-white px-4 py-2 rounded-xl shadow hover:bg-gray-600 duration-200 w-full">
                     Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="cursor-pointer">
                <p className="text-xl text-center  font-bold text-gray-800">{todo.text}</p>

                {todo.image && (
                  <img src={todo.image} alt="todo" className="w-full h-48 object-cover rounded-xl shadow mt-3 border" />
                )}

                <div className="mt-4 flex gap-3">
                  <button
                    onClick={() => startEditing(todo)}  
                    className="bg-yellow-500 text-white cursor-pointer px-4 py-2 rounded-xl shadow hover:bg-yellow-600 duration-200 w-full"
                  >
                     Edit
                  </button>

                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="bg-red-600 text-white cursor-pointer px-4 py-2 rounded-xl shadow hover:bg-red-700 duration-200 w-full"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}