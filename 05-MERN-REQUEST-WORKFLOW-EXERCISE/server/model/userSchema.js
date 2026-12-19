const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, match: emailRegex },
  password: { type: String, required: true, select: false, minlength: 8,
    validate: { validator: v => /[a-z]/.test(v) && /[A-Z]/.test(v) && /[^A-Za-z0-9]/.test(v), message: "Password must contain uppercase, lowercase and special characters" } },
  age: { type: Number, required: true, min: 18 },
  role: { type: String, enum: ["USER","ADMIN"], default: "USER" }
}, { timestamps: true });
userSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});
userSchema.methods.comparePassword = function(value) { return bcrypt.compare(value, this.password); };
module.exports = mongoose.model("User", userSchema);