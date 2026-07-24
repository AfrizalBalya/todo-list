const user = require("../model/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const register = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Langkah A: Cek apakah email ini sudah pernah didaftarkan sebelumnya?
    const userExit = await user.findOne({ email });
    if (userExit) {
      const error = new Error("Email sudah terdaftar");
      error.status = 400;
      return next(error);
    }

    // Langkah B: Jika belum, buat data user baru
    const newUser = new user({
      email: email,
      password: password,
    });

    // Langkah C: Simpan data user baru ke database
    await newUser.save();

    // Langkah D: Kirim respon sukses ke frontend
    res.status(201).json({
      success: true,
      message: "Registrasi berhasil! Silakan login untuk melanjutkan.",
      data: {
        newUserId: newUser._id,
        email: newUser.email,
      },
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    //validasi input
    if (!email || !password) {
      const error = new Error("Email dan password wajib diisi");
      error.statusCode = 400;
      return next(error);
    }

    const userEmail = await user.findOne({ email });
    if (!userEmail) {
      const error = new Error("Email atau password salah");
      error.statusCode = 401;
      return next(error);
    }

    const isPasswordMatch = await bcrypt.compare(password, userEmail.password);
    if (!isPasswordMatch) {
      const error = new Error("Email atau password salah");
      error.statusCode = 401;
      return next(error);
    }

    // Create Token JWT

    const token = jwt.sign(
      {
        id: userEmail._id,
        email: userEmail.email,
      },
      "KUNCIRAHASIA123",
      { expiresIn: "1d" },
    );

    return res.status(200).json({
      success: true,
      message: "Login berhasil",
      token: token,
      data: {
        userId: userEmail._id,
        email: userEmail.email,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login };
