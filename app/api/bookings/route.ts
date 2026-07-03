import { NextRequest, NextResponse } from 'next/server';

// In-memory array for store. In production this would be database (e.g. Firestore).
// We initialize with some realistic seed bookings to make the dashboard look complete immediately!
let bookings: any[] = [
  {
    id: 'b-1',
    name: 'Rajesh Sharma',
    phone: '098765 43210',
    type: 'party',
    guests: 25,
    date: '2026-07-15',
    time: '19:00',
    itemDetails: 'Birthday Celebration - Decoration required',
    message: 'Need the balloon decoration as shown in your gallery. Total 25 people pure-veg dinner.',
    status: 'confirmed',
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
  },
  {
    id: 'b-2',
    name: 'Anjali Patel',
    phone: '091234 56789',
    type: 'cake',
    guests: 0,
    date: '2026-07-05',
    time: '16:00',
    itemDetails: 'Chocolate Cake 1KG',
    message: 'Write "Happy Birthday Mom" on the cake. Pick up at 4 PM.',
    status: 'pending',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
  {
    id: 'b-3',
    name: 'Amit Verma',
    phone: '099887 76655',
    type: 'table',
    guests: 6,
    date: '2026-07-03',
    time: '20:30',
    itemDetails: 'Family Dinner',
    message: 'Prefer sofa seating near the floral wall decoration.',
    status: 'pending',
    createdAt: new Date().toISOString(),
  },
];

export async function GET() {
  return NextResponse.json({ bookings });
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    
    if (!data.name || !data.phone || !data.type) {
      return NextResponse.json({ error: 'Missing required fields (name, phone, type)' }, { status: 400 });
    }
    
    const newBooking = {
      id: `b-${Date.now()}`,
      name: data.name,
      phone: data.phone,
      type: data.type,
      guests: Number(data.guests) || 0,
      date: data.date || new Date().toISOString().split('T')[0],
      time: data.time || '19:00',
      itemDetails: data.itemDetails || '',
      message: data.message || '',
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    
    bookings = [newBooking, ...bookings];
    return NextResponse.json({ success: true, booking: newBooking });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server Error' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const data = await req.json();
    const { id, status } = data;
    
    if (!id || !status) {
      return NextResponse.json({ error: 'Missing id or status' }, { status: 400 });
    }
    
    bookings = bookings.map(b => b.id === id ? { ...b, status } : b);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server Error' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'Missing id parameter' }, { status: 400 });
    }
    
    bookings = bookings.filter(b => b.id !== id);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server Error' }, { status: 500 });
  }
}
