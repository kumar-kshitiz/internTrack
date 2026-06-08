import dbConnect from '@/lib/mongodb';
import Application from '@/models/Application';
import { NextResponse } from 'next/server';

export async function GET(request) {
  try {
    await dbConnect();
    
    // Check if there's a search query
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    
    let filter = {};
    if (query) {
      filter = {
        $or: [
          { companyName: { $regex: query, $options: 'i' } },
          { role: { $regex: query, $options: 'i' } },
        ]
      };
    }

    const applications = await Application.find(filter).sort({ dateApplied: -1 });
    return NextResponse.json({ success: true, data: applications });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    const application = await Application.create(body);
    return NextResponse.json({ success: true, data: application }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
