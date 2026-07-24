import React, { useState, useEffect } from "react";
import {
  Notebook,
  User,
  LogOut,
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

const TodoListDashboard = ({ onLogout }) => {
  useEffect(() => {
    fetch("http://localhost:5000/todos")
      .then((res) => {
        if (!res.ok) {
          // Jika server error, kita lemparkan ke blok catch di bawah
          throw new Error("Gagal mengambil data");
        }
        return res.json(); // Ubah format mentah menjadi JSON
      })
      .then((data) => {
        // Mari kita intip apa isi asli dari 'data' ini
        console.log("Data dari backend:", data);

        // Cek apakah data dibungkus dalam properti 'todos'
        if (data && Array.isArray(data.todos)) {
          setTodos(data.todos);
        }
        // Berjaga-jaga jika backend langsung mengirimkan array tanpa bungkus 'todos'
        else if (Array.isArray(data)) {
          setTodos(data);
        }
      })
      .catch((error) => {
        console.error("Terjadi kesalahan:", error);
      });
  }, []); // 👈 Perhatikan penempatan kurung siku dan kurung tutup di sini

  const [todos, setTodos] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTodo, setSelectedTodo] = useState(null);

  // Fitur Hapus
  async function handleDelete(id) {
    try {
      const res = await fetch(`http://localhost:5000/todos/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setTodos(todos.filter((todo) => todo.id !== id));
      } else {
        console.error("Gagal menghapus todo");
      }
    } catch (error) {
      console.error("Error occurred while deleting todo:", error);
    }
  }

  // Pencarian
  const filteredTodos = todos.filter((todo) =>
    todo.tugas.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      {/* Sidebar (Kiri) */}
      <aside className="w-64 bg-white border-r flex flex-col justify-between z-10">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-2">
            <span className="bg-blue-600 text-white p-2 rounded-lg">
              <Notebook size={24} />
            </span>
            TodoApp
          </h1>
          <nav>
            <ul>
              <li className="mb-2">
                <a
                  href="#"
                  className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-700 rounded-lg shadow-sm font-medium transition-colors"
                >
                  <Notebook size={20} />
                  <span>Catatan</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="p-6 border-t">
          <ul className="space-y-3">
            <li>
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors">
                <User size={20} />
                <span className="font-medium">Akun</span>
              </button>
            </li>
            <li>
              <button
                onClick={onLogout}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut size={20} />
                <span className="font-medium">Logout</span>
              </button>
            </li>
          </ul>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden bg-gray-50/50">
        <div className="p-8 lg:p-10 pb-4 h-full flex flex-col overflow-y-auto">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-8 tracking-tight">
            Todo List Dashboard
          </h2>

          {/* Header TodoList */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
            <div className="relative w-full sm:w-96">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Search size={18} />
              </span>
              <input
                type="text"
                placeholder="Cari tugas berdasarkan nama..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm transition-all bg-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg transition-all active:scale-[0.98]">
              <Plus size={20} />
              <span>Create Todo</span>
            </button>
          </div>

          {/* Tabel TodoList */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex-1 flex flex-col mb-4">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead className="bg-gray-50/80 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-gray-500 font-semibold text-sm uppercase tracking-wider">
                      Tugas
                    </th>
                    <th className="px-6 py-4 text-gray-500 font-semibold text-sm uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-gray-500 font-semibold text-sm uppercase tracking-wider">
                      Prioritas
                    </th>
                    <th className="px-6 py-4 text-gray-500 font-semibold text-sm uppercase tracking-wider">
                      Tanggal Dibuat
                    </th>
                    <th className="px-6 py-4 text-gray-500 font-semibold text-sm uppercase tracking-wider text-center">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {filteredTodos.map((todo) => (
                    <tr
                      key={todo.id}
                      className="hover:bg-gray-50/80 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div
                          className="max-w-[250px] truncate text-gray-800 font-medium"
                          title={todo.tugas}
                        >
                          {todo.tugas}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${todo.status ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}
                        >
                          {todo.status ? "Selesai" : "Belum"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider
                          ${
                            todo.prioritas === "Mendesak"
                              ? "bg-rose-100 text-rose-800"
                              : todo.prioritas === "Penting"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-slate-100 text-slate-800"
                          }`}
                        >
                          {todo.prioritas}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500 text-sm font-medium">
                        {todo.tanggalDibuat}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => setSelectedTodo(todo)}
                            title="Edit"
                            className="text-blue-600 hover:text-blue-800 p-2 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors shadow-sm"
                          >
                            <Pencil size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(todo.id)}
                            title="Hapus"
                            className="text-rose-600 hover:text-rose-800 p-2 bg-rose-50 rounded-lg hover:bg-rose-100 transition-colors shadow-sm"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredTodos.length === 0 && (
                    <tr>
                      <td colSpan="5" className="px-6 py-12 text-center">
                        <div className="flex flex-col items-center justify-center space-y-3">
                          <div className="p-4 bg-gray-50 rounded-full">
                            <Search className="h-8 w-8 text-gray-400" />
                          </div>
                          <p className="text-gray-500 font-medium">
                            Tidak ada tugas yang ditemukan.
                          </p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Side Panel / Drawer */}
        <div
          className={`absolute inset-y-0 right-0 w-96 bg-white shadow-2xl border-l transform transition-transform duration-300 ease-in-out z-30 ${
            selectedTodo ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {selectedTodo && (
            <div className="h-full flex flex-col">
              <div className="flex justify-between items-center p-6 border-b">
                <h3 className="text-xl font-bold text-gray-900">Edit Todo</h3>
                <button
                  onClick={() => setSelectedTodo(null)}
                  className="text-gray-400 hover:text-gray-700 hover:bg-gray-100 p-2 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 space-y-6 flex-1 overflow-y-auto">
                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-gray-700">
                    Nama Tugas
                  </label>
                  <input
                    type="text"
                    defaultValue={selectedTodo.tugas}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-gray-50/50"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-gray-700">
                    Status Penyelesaian
                  </label>
                  <select
                    defaultValue={selectedTodo.status ? "true" : "false"}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-gray-50/50 appearance-none"
                  >
                    <option value="true">Selesai</option>
                    <option value="false">Belum Selesai</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-gray-700">
                    Prioritas
                  </label>
                  <select
                    defaultValue={selectedTodo.prioritas}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-gray-50/50 appearance-none"
                  >
                    <option value="Biasa aja">Biasa aja</option>
                    <option value="Penting">Penting</option>
                    <option value="Mendesak">Mendesak</option>
                  </select>
                </div>
              </div>

              <div className="p-6 border-t bg-gray-50 flex gap-3">
                <button
                  onClick={() => setSelectedTodo(null)}
                  className="flex-1 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-xl font-semibold shadow-sm hover:bg-gray-50 transition-colors"
                >
                  Batal
                </button>
                <button className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-semibold shadow-md hover:bg-blue-700 hover:shadow-lg transition-all">
                  Simpan Perubahan
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Overlay Block */}
        {selectedTodo && (
          <div
            className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm z-20 transition-opacity"
            onClick={() => setSelectedTodo(null)}
          />
        )}
      </main>
    </div>
  );
};

export default TodoListDashboard;
