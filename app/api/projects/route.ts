import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Project from '@/lib/models/Project';

export async function GET() {
  await connectDB();
  const list = await Project.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json(list);
}

export async function POST(req: Request) {
  await connectDB();
  const data = await req.json();
  // validation (Zod recommended)
  const created = await Project.create(data);
  return NextResponse.json(created, { status: 201 });
}
