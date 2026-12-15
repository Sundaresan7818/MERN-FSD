
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },

  password: {
    type: String,
    required: true,
    minlength: 8,
    select: false,
    validate: {
      validator: v =>
        /[A-Z]/.test(v) &&
        /[a-z]/.test(v) &&
        /[^A-Za-z0-9]/.test(v),
      message: "Password must contain uppercase, lowercase and special character"
    }
  },

  age: {
    type: Number,
    required: true,
    min: 18
  },

  role: {
    type: String,
    enum: ["USER", "ADMIN"],
    default: "USER"
  }
}, { timestamps: true });

userSchema.pre("save", async function () {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);
  }
});

userSchema.methods.comparePassword = function (p) {
  return bcrypt.compare(p, this.password);
};

export default mongoose.model("User", userSchema);
