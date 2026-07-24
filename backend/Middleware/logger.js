const logger = (req, res, next) => {
    const waktu = new Date().toLocaleTimeString()


    const method = req.method
    const url = req.url

    console.log(`[${waktu}, ${method}, Akses Ke ${url}]`)

    next()
}

module.exports = logger;


