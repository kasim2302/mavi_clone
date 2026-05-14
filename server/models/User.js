import mongoose from 'mongoose';

// User Schema - defines what data we store for each user
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,  // no duplicate emails
  },
  password: {
    type: String,
    required: true,
  },
}, { timestamps: true });  // adds createdAt and updatedAt automatically

export default mongoose.model('User', userSchema);
