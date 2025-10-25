
'use client';

import { useState, useMemo } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Armchair, Minus, Plus, Ticket } from 'lucide-react';
import type { Match } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';


const seatCategories = {
  Bronze: { price: 500, color: 'bg-yellow-700/50' },
  Silver: { price: 1000, color: 'bg-gray-400/50' },
  Gold: { price: 2000, color: 'bg-yellow-400/50' },
  VIP: { price: 5000, color: 'bg-purple-400/50' },
};

type SeatCategory = keyof typeof seatCategories;

export function TicketBookingDialog({
  match,
  isOpen,
  onClose,
}: {
  match: Match;
  isOpen: boolean;
  onClose: () => void;
}) {
  const [category, setCategory] = useState<SeatCategory>('Bronze');
  const [quantity, setQuantity] = useState(1);
  const [isBooking, setIsBooking] = useState(false);
  const { toast } = useToast();

  const totalAmount = useMemo(() => {
    return seatCategories[category].price * quantity;
  }, [category, quantity]);

  const handleQuantityChange = (amount: number) => {
    setQuantity((prev) => Math.max(1, Math.min(10, prev + amount)));
  };

  const handleBooking = async () => {
    setIsBooking(true);
    // Mock booking process
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // In a real app, you would save this to Firestore
    console.log({
        matchId: match.id,
        seatType: category,
        quantity,
        totalAmount,
        bookingStatus: "Confirmed",
        timestamp: new Date().toISOString()
    });

    setIsBooking(false);
    onClose();

    toast({
        title: "Booking Successful!",
        description: `You've booked ${quantity} ${category} ticket(s) for ${match.team1.name} vs ${match.team2.name}.`,
    })
  };


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Ticket className="text-primary" /> Book Tickets
          </DialogTitle>
          <DialogDescription>
            {match.team1.name} vs {match.team2.name} on {match.date}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
            {/* Simplified Stadium Layout */}
            <div className="p-4 bg-background/50 rounded-lg border">
                <p className="text-center text-sm text-muted-foreground mb-4">Stadium Layout (Simplified)</p>
                <div className="flex flex-col gap-2">
                    {Object.entries(seatCategories).map(([cat, {color}]) => (
                        <div key={cat} onClick={() => setCategory(cat as SeatCategory)} className={cn("p-3 rounded-md text-center text-xs font-semibold cursor-pointer border-2", category === cat ? 'border-primary' : 'border-transparent', color )}>
                            {cat} Zone
                        </div>
                    ))}
                </div>
                 <div className="mt-4 p-2 bg-foreground text-background text-center text-xs rounded">SCREEN</div>
            </div>

            <div className="grid grid-cols-2 gap-4 items-end">
                <div>
                    <Label htmlFor="category">Seat Category</Label>
                    <Select value={category} onValueChange={(value) => setCategory(value as SeatCategory)}>
                        <SelectTrigger id="category">
                            <SelectValue placeholder="Select seat category" />
                        </SelectTrigger>
                        <SelectContent>
                        {Object.keys(seatCategories).map((cat) => (
                            <SelectItem key={cat} value={cat}>
                                {cat} - ₹{seatCategories[cat as SeatCategory].price}
                            </SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                </div>
                 <div>
                    <Label htmlFor="quantity">Quantity</Label>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}>
                            <Minus className="h-4 w-4" />
                        </Button>
                        <Input id="quantity" value={quantity} readOnly className="text-center" />
                        <Button variant="outline" size="icon" onClick={() => handleQuantityChange(1)} disabled={quantity >= 10}>
                            <Plus className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </div>

            <div className="mt-4 p-4 bg-muted/50 rounded-lg flex justify-between items-center">
                <span className="text-muted-foreground">Total Amount:</span>
                <span className="text-2xl font-bold text-accent">₹{totalAmount.toLocaleString()}</span>
            </div>
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose} disabled={isBooking}>
            Cancel
          </Button>
          <Button type="submit" onClick={handleBooking} disabled={isBooking}>
            {isBooking ? 'Booking...' : 'Confirm Booking'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
