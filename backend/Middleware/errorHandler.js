const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // respon yang mencatat di Terminal (Hanya untuk Developer)
  console.log(`[Error] ${req.method} ${req.url} :${message} `);
 

  // LOGIKA RAMAH: Jika errornya karena database MongoDB bermasalah
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = "Data yang dikirim belum lengkap";
  }

  if (err.name === "CastError") {
    statusCode = 404;

    if (req.method === "DELETE") {
      message = "Gagal menghapus tugas!";
    } else if (req.method === "POST") {
      message = "Gagal menambahkan tugas!";
    } else {
      message = "Gagal memproses permintaan!";
    }

  }

  //respon eror untuk User
  res.status(statusCode).json({
    succes: false,
    message: message,

    stack: process.env.NODE_ENV === "development" ? err.stack : null,
  });
};

module.exports = errorHandler;