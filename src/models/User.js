const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

console.log("✅ User.js model loaded from:", __filename); // Debug log

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['Manager', 'SalesAgent'], required: true }
});

// Hash password before saving
userSchema.pre('save', function (next) {
  console.log("🔥 Pre-save hook fired for:", this.email); // Debug log

  const user = this;

  if (!user.isModified('password')) {
    console.log("⚠️ Password not modified, skipping hash.");
    return next();
  }

  bcrypt.genSalt(10, (err, salt) => {
    if (err) {
      console.error("❌ Error generating salt:", err);
      return next(err);
    }

    bcrypt.hash(user.password, salt, (err, hash) => {
      if (err) {
        console.error("❌ Error hashing password:", err);
        return next(err);
      }
      console.log("✅ Password hashed successfully for:", user.email);
      user.password = hash;
      next();
    });
  });
});

// Compare password method
userSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
