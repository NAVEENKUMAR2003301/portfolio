import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    name: String,
    role: String,
    tagline: String,
    dob: Date,              // for dynamic age
    careerStartDate: Date,  // for dynamic experience
    location: String,
    email: String,
    phone: String,
    bio: String,
    socials: {
      github: String,
      linkedin: String,
      twitter: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Profile', profileSchema);