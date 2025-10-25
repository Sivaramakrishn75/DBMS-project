
'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { promises as fs } from 'fs';
import path from 'path';

const bookingsFilePath = path.join(process.cwd(), 'db', 'bookings.json');

// This is a mock database. In a real app, you would interact with Firestore.
type Booking = {
    id: string;
    userId: string; // For now, we'll use a mock user ID
    matchId: string;
    matchName: string;
    seatType: string;
    quantity: number;
    totalAmount: number;
    bookingStatus: 'Confirmed' | 'Pending' | 'Cancelled';
    timestamp: string;
};

async function getBookings(): Promise<Booking[]> {
    try {
        const data = await fs.readFile(bookingsFilePath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        // If the file doesn't exist, return an empty array
        return [];
    }
}

async function saveBookings(bookings: Booking[]) {
    await fs.writeFile(bookingsFilePath, JSON.stringify(bookings, null, 2), 'utf-8');
}


const formSchema = z.object({
  matchId: z.string(),
  matchName: z.string(),
  category: z.enum(['Bronze', 'Silver', 'Gold', 'VIP']),
  quantity: z.coerce.number().int().min(1).max(10),
  totalAmount: z.coerce.number(),
});

export type FormState = {
  message: string;
  success: boolean;
};

export async function submitBooking(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    matchId: formData.get('matchId'),
    matchName: formData.get('matchName'),
    category: formData.get('category'),
    quantity: formData.get('quantity'),
    totalAmount: formData.get('totalAmount'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid data provided. Please check your selections.',
      success: false,
    };
  }
  
  const { matchId, matchName, category, quantity, totalAmount } = validatedFields.data;

  try {
    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      userId: 'mock-user-123', // In a real app, this would be the logged-in user's ID
      matchId,
      matchName,
      seatType: category,
      quantity,
      totalAmount,
      bookingStatus: 'Confirmed',
      timestamp: new Date().toISOString(),
    };

    const bookings = await getBookings();
    bookings.push(newBooking);
    await saveBookings(bookings);

    revalidatePath('/tickets');
    revalidatePath('/profile'); // Assuming we will have a profile page to show bookings

    return {
      message: `You've booked ${quantity} ${category} ticket(s) for ${matchName}.`,
      success: true,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'An error occurred while saving your booking. Please try again.',
      success: false,
    };
  }
}
