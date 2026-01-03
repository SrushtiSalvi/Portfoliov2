import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Project from '@/lib/models/Project';
import mongoose from 'mongoose';

export async function GET(req: Request, { params }: { params: { id: string } }) {
  await connectDB();
  const { id } = params;
  if (!mongoose.isValidObjectId(id)) return NextResponse.json({ error: 'invalid id' }, { status: 400 });
  const item = await Project.findById(id).lean();
  if (!item) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json(item);
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  await connectDB();
  const { id } = params;
  const data = await req.json();
  const updated = await Project.findByIdAndUpdate(id, data, { new: true });
  return NextResponse.json(updated);
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  await connectDB();
  const { id } = params;
  await Project.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}
