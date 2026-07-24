const Todo = require('../model/Todomodel');

const getAlltodos = async (req,res, next) => {
    try {
        const todos = await Todo.find(). sort({createdAt: -1})
        res.status(200).json({
            message: 'Daftar tugas berhasil diambil',
            count: todos.length,
            data: todos
        })
    }catch (error){
        next(error)
    }
}

const addTodos = async (req,res, next)=> {
    try {
        const {tugas, prioritas}= req.body;

        // buat data baru
        const newTodo = new Todo({
            tugas: tugas,
            prioritas: prioritas || 'Biasa aja' 
        })
         // simpan data ke database
        const savedTodo = await newTodo.save();

         //kirim respon ke frontend
         res.status(201).json({
            message: 'Tugas berhasil ditambahkan!',
            data : savedTodo
         })
        
    }catch (error){
        next(error)
    }
}

const updateTodos = async (req, res, next) => {
    try {
        const idInput = req.params.id
        const { tugas, prioritas, status } = req.body

        const updateTodo = await Todo.findByIdAndUpdate(
            idInput,
            { tugas, prioritas, status },
            { new: true, runValidators: true }
        )

        if (!updateTodo) {
            return res.status(404).json({ message: 'Tugas tidak ditemukan' })
        }

        res.status(200).json({
            message: 'Tugas berhasil diupdate',
            data: updateTodo
        })
    }catch (error){
        next(error)
    }
}

const deleteTodos = async (req,res, next) => {
    try {
        const idInput = req.params.id
        const hapusTodo = await Todo.findByIdAndDelete(idInput)

        if (!hapusTodo) {
            return res.status(404).json({ message: 'Tugas tidak ditemukan' })
        }

        res.status(200).json({
            message: 'Tugas berhasil dihapus',
            data: hapusTodo
        })
    }catch (error){
        next(error)
    }
}

module.exports =  {
    getAlltodos,
    addTodos,
    updateTodos,
    deleteTodos
}
