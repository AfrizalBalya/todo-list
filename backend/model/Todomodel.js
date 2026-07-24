const mongoose = require('mongoose')

const TodoSchema = new mongoose.Schema({
    tugas: {
        type: String,
        required: [true, 'Nama tugas wajib di isi'],
        trim : true,
        maxlength: [100, 'Nama tugas tidak boleh lebih dari 100 karakter']
    },

    status:{
        type: Boolean,
        default: false
    },

    prioritas: {
        type: String,
        enum: ['Biasa aja', 'Penting', 'Mendesak'],
        default: 'Biasa aja'
    },

    tanggalDibuat: {
        type: Date,
        default: Date.now
    }
})

module.exports = mongoose.model('Todo', TodoSchema)