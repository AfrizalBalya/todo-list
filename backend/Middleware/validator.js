const validator = ( req, res, next)=> {

    const inputTugas = req.body.tugas

    if (!inputTugas || inputTugas.trim() === '') {
        return res.status(400).json({message: 'Tugas tidak boleh kosong!'})
    }


    next();
}

module.exports =validator;