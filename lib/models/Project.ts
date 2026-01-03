import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  slug: string;
  url?: string;
  repo?: string;
  skills?: string[];
  coverImage?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>({
  title: { type: String, required: true },
  description: String,
  slug: { type: String, required: true, unique: true },
  url: String,
  repo: String,
  skills: [String],
  coverImage: String,
}, { timestamps: true });

const Project: Model<IProject> = mongoose.models.Project || mongoose.model('Project', ProjectSchema);
export default Project;
