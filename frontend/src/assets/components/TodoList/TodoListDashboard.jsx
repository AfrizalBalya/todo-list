import React, { useState, useEffect } from 'react';
import { Notebook, User, LogOut, Search, Plus, Pencil, Trash2, X } from 'lucide-react';

// Helper: format tanggal dari ISO string ke "DD MMM YYYY"
const formatTanggal = (dateInput) => {
  if (!dateInput) return '-';
  const d = new Date(dateInput);
  if (isNaN(d)) return '-';
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
};

const TodoListDashboard = ({ onLogout }) => {
  // State — diisi murni dari API
  const [todos, setTodos] = useState([]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [editData, setEditData] = useState({ tugas: '', prioritas: 'Biasa aja', status: false });

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newTodo, setNewTodo] = useState({ tugas: '', prioritas: 'Biasa aja' });

  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  // Ambil semua todo dari backend saat komponen pertama kali dimuat
  const fetchTodos = async () => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/todos', {
        headers: {
          'Authorization': token ? `Bearer ${token}` : ''
        }
      });
      const result = await res.json();
      if (res.ok) {
        // Backend mengembalikan { message, data: [...] }
        // MongoDB menggunakan _id — kita pakai itu sebagai identifier utama
        setTodos(result.data || []);
      } else {
        setFetchError(result.message || 'Gagal memuat data.');
      }
    } catch (err) {
      setFetchError('Tidak dapat terhubung ke server.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Buka side panel edit & inisialisasi editData (controlled form)
  const handleOpenEdit = (todo) => {
    setSelectedTodo(todo);
    setEditData({
      tugas: todo.tugas,
      prioritas: todo.prioritas,
      status: todo.status,
    });
  };

  // Simpan perubahan edit ke backend
  const handleEditSubmit = async () => {
    if (!selectedTodo) return;
    setIsSaving(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/todos/${selectedTodo._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify(editData)
      });
      const result = await res.json();
      if (res.ok) {
        // Perbarui item di state lokal menggunakan _id
        setTodos((prev) =>
          prev.map((t) => (t._id === selectedTodo._id ? result.data : t))
        );
        setSelectedTodo(null);
      } else {
        alert(result.message || 'Gagal menyimpan perubahan.');
      }
    } catch (err) {
      alert('Terjadi kesalahan jaringan.');
    } finally {
      setIsSaving(false);
    }
  };

  // Hapus todo — panggil API DELETE, baru hapus dari state
  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus tugas ini?')) return;
    setDeletingId(id);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/todos/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': token ? `Bearer ${token}` : ''
        }
      });
      if (res.ok) {
        // Hanya hapus item yang sesuai _id dari state
        setTodos((prev) => prev.filter((todo) => todo._id !== id));
        // Tutup side panel jika yang dihapus sedang diedit
        if (selectedTodo && selectedTodo._id === id) setSelectedTodo(null);
      } else {
        const result = await res.json();
        alert(result.message || 'Gagal menghapus tugas.');
      }
    } catch (err) {
      alert('Terjadi kesalahan jaringan.');
    } finally {
      setDeletingId(null);
    }
  };

  // Pencarian
  const filteredTodos = todos.filter((todo) =>
    todo.tugas.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Buat Todo Baru
  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify(newTodo),
      });

      const result = await response.json();

      if (response.ok) {
        // Backend mengembalikan { message: "...", data: {...} }
        // result.data adalah dokumen MongoDB dengan _id
        setTodos((prevTodos) => [result.data, ...prevTodos]);
        setNewTodo({ tugas: '', prioritas: 'Biasa aja' });
        setIsCreateOpen(false);
      } else {
        console.error('Gagal membuat todo baru:', result);
        alert(result.message || 'Gagal membuat todo baru.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Terjadi kesalahan jaringan.');
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      {/* Sidebar (Kiri) */}
      <aside className="w-64 bg-white border-r flex flex-col justify-between z-10">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-2">
            <span className="bg-blue-600 text-white p-2 rounded-lg"><Notebook size={24}/></span>
            TodoApp
          </h1>
          <nav>
            <ul>
              <li className="mb-2">
                <a href="#" className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-700 rounded-lg shadow-sm font-medium transition-colors">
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
              <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-2.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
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
          <h2 className="text-3xl font-extrabold text-gray-900 mb-8 tracking-tight">Todo List Dashboard</h2>
          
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
            
            <button 
              onClick={() => setIsCreateOpen(true)}
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
            >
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
                    <th className="px-6 py-4 text-gray-500 font-semibold text-sm uppercase tracking-wider">Tugas</th>
                    <th className="px-6 py-4 text-gray-500 font-semibold text-sm uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-gray-500 font-semibold text-sm uppercase tracking-wider">Prioritas</th>
                    <th className="px-6 py-4 text-gray-500 font-semibold text-sm uppercase tracking-wider">Tanggal Dibuat</th>
                    <th className="px-6 py-4 text-gray-500 font-semibold text-sm uppercase tracking-wider text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {isLoading && (
                    <tr>
                      <td colSpan="5" className="px-6 py-12 text-center">
                        <div className="flex flex-col items-center justify-center space-y-3">
                          <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                          <p className="text-gray-500 font-medium">Memuat data...</p>
                        </div>
                      </td>
                    </tr>
                  )}
                  {!isLoading && fetchError && (
                    <tr>
                      <td colSpan="5" className="px-6 py-12 text-center">
                        <div className="flex flex-col items-center justify-center space-y-3">
                          <p className="text-rose-500 font-medium">{fetchError}</p>
                          <button
                            onClick={fetchTodos}
                            className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                          >
                            Coba Lagi
                          </button>
                        </div>
                      </td>
                    </tr>
                  )}
                  {/* Gunakan todo._id (dari MongoDB) sebagai key — BUKAN todo.id */}
                  {!isLoading && !fetchError && filteredTodos.map((todo) => (
                    <tr key={todo._id} className="hover:bg-gray-50/80 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="max-w-[250px] truncate text-gray-800 font-medium" title={todo.tugas}>
                          {todo.tugas}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${todo.status ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                          {todo.status ? 'Selesai' : 'Belum'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                         <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider
                          ${todo.prioritas === 'Mendesak' ? 'bg-rose-100 text-rose-800' : 
                            todo.prioritas === 'Penting' ? 'bg-blue-100 text-blue-800' : 
                            'bg-slate-100 text-slate-800'}`}>
                          {todo.prioritas}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500 text-sm font-medium">
                        {formatTanggal(todo.tanggalDibuat)}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => handleOpenEdit(todo)}
                            title="Edit"
                            className="text-blue-600 hover:text-blue-800 p-2 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors shadow-sm"
                          >
                            <Pencil size={18} />
                          </button>
                          <button 
                            onClick={() => handleDelete(todo._id)}
                            title="Hapus"
                            disabled={deletingId === todo._id}
                            className="text-rose-600 hover:text-rose-800 p-2 bg-rose-50 rounded-lg hover:bg-rose-100 transition-colors shadow-sm disabled:opacity-50"
                          >
                            {deletingId === todo._id
                              ? <div className="w-[18px] h-[18px] border-2 border-rose-300 border-t-rose-600 rounded-full animate-spin" />
                              : <Trash2 size={18} />
                            }
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {!isLoading && !fetchError && filteredTodos.length === 0 && (
                    <tr>
                      <td colSpan="5" className="px-6 py-12 text-center">
                        <div className="flex flex-col items-center justify-center space-y-3">
                          <div className="p-4 bg-gray-50 rounded-full">
                            <Search className="h-8 w-8 text-gray-400" />
                          </div>
                          <p className="text-gray-500 font-medium">Tidak ada tugas yang ditemukan.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Side Panel / Drawer Edit */}
        <div 
          className={`absolute inset-y-0 right-0 w-96 bg-white shadow-2xl border-l transform transition-transform duration-300 ease-in-out z-30 ${
            selectedTodo ? 'translate-x-0' : 'translate-x-full'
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
                  <label className="block text-sm font-semibold text-gray-700">Nama Tugas</label>
                  <input 
                    type="text" 
                    value={editData.tugas}
                    onChange={(e) => setEditData({ ...editData, tugas: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-gray-50/50"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-gray-700">Status Penyelesaian</label>
                  <select
                    value={editData.status ? "true" : "false"}
                    onChange={(e) => setEditData({ ...editData, status: e.target.value === "true" })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-gray-50/50 cursor-pointer"
                  >
                    <option value="true">Selesai</option>
                    <option value="false">Belum Selesai</option>
                  </select>
                </div>
                
                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-gray-700">Prioritas</label>
                  <select
                    value={editData.prioritas}
                    onChange={(e) => setEditData({ ...editData, prioritas: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-gray-50/50 cursor-pointer"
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
                <button 
                  onClick={handleEditSubmit}
                  disabled={isSaving}
                  className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-semibold shadow-md hover:bg-blue-700 hover:shadow-lg transition-all disabled:opacity-70"
                >
                  {isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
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

        {/* Modal Create Todo */}
        {isCreateOpen && (
          <div className="absolute inset-0 flex items-center justify-center z-50">
            <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" onClick={() => setIsCreateOpen(false)}></div>
            <div className="bg-white p-8 rounded-2xl shadow-xl z-20 w-full max-w-md mx-4 relative transform transition-all">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900">Buat Tugas Baru</h3>
                <button onClick={() => setIsCreateOpen(false)} className="text-gray-400 hover:text-gray-700 hover:bg-gray-100 p-2 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>
              
              <form onSubmit={handleCreateSubmit} className="space-y-6">
                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-gray-700">Nama Tugas</label>
                  <input
                    type="text"
                    required
                    value={newTodo.tugas}
                    onChange={(e) => setNewTodo({ ...newTodo, tugas: e.target.value })}
                    placeholder="Masukkan nama tugas"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-gray-50/50"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-gray-700">Prioritas</label>
                  <select
                    value={newTodo.prioritas}
                    onChange={(e) => setNewTodo({ ...newTodo, prioritas: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-gray-50/50 cursor-pointer"
                  >
                    <option value="Biasa aja">Biasa aja</option>
                    <option value="Penting">Penting</option>
                    <option value="Mendesak">Mendesak</option>
                  </select>
                </div>
                
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsCreateOpen(false)}
                    className="flex-1 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-xl font-semibold shadow-sm hover:bg-gray-50 transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-semibold shadow-md hover:bg-blue-700 hover:shadow-lg transition-all"
                  >
                    Simpan
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default TodoListDashboard;
