const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email wajib diisi"],
      unique: true, // memastikan email unik tidak di pastikan ada yang sama
      lowercase: true, // email akan diubah menjadi huruf kecil
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password wajib diisi"],
      minLength: [8, "Password minimal 8 karakter"],
    },
  },
  { timestamps: true }, // mencatat kapan user mendaftar
);

userSchema.pre("save", async function () {
  if (!this.isModified("password"))return;
  try {
    const salt = await bcrypt.genSalt(10); // Membuat bumbu acak (angka keamanan).

    this.password = await bcrypt.hash(this.password, salt); //HASHING: Hancurkan password asli (this.password) digabung dengan bumbu acak (salt)

   
  } catch (error) {
    throw error;
  }
});


module.exports = mongoose.model("UserBaru", userSchema);