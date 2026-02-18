import { NextResponse } from 'next/server';
import {prisma} from '../../../../../lib/prisma';


export async function GET(request: Request,
    { params }: { params: Promise<{ id: string }> }) {
      const id = (await params).id;
  const items = await prisma.tag.findFirst({
    where : {id : Number(id)}
  });
  return NextResponse.json(items);
}


export async function PUT(request: Request,
    { params }: { params: Promise<{ id: string }> }) {
  const body = await request.json();
  const id = (await params).id;
  const updated = await prisma.tag.update({
    where: { id: Number(id) },
    data: body,
  });
  return NextResponse.json(updated);
}


export async function DELETE(request: Request,
    { params }: { params: Promise<{ id: string }>  }) {
        const id = (await params).id;
  await prisma.tag.delete({
    where: { id: Number(id) },
  });
  return NextResponse.json({ message: "Deleted successfully" });
}