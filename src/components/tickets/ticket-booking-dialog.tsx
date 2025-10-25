
'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import { useFormState } from 'react-dom';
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
import { submitBooking, type FormState } from '@/app/tickets/actions';
import { SubmitButton } from '@/components/tickets/submit-button';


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
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const totalAmount = useMemo(() => {
    return seatCategories[category].price * quantity;
  }, [category, quantity]);

  const handleQuantityChange = (amount: number) => {
    setQuantity((prev) => Math.max(1, Math.min(10, prev + amount)));
  };

  const initialState: FormState = { message: '', success: false };
  const [state, formAction] = useFormState(submitBooking, initialState);

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast({
          title: 'Booking Successful!',
          description: state.message,
        });
        onClose();
      } else {
        toast({
          variant: 'destructive',
          title: 'Booking Failed',
          description: state.message,
        });
      }
    }
  }, [state, toast, onClose]);


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[480px]">
        <form ref={formRef} action={formAction}>
            <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
                <Ticket className="text-primary" /> Book Tickets
            </DialogTitle>
            <DialogDescription>
                {match.team1.name} vs {match.team2.name} on {match.date}
            </DialogDescription>
            </DialogHeader>

            {/* Hidden fields for the form */}
            <input type="hidden" name="matchId" value={match.id} />
            <input type="hidden" name="matchName" value={`${match.team1.name} vs ${match.team2.name}`} />
            <input type="hidden" name="category" value={category} />
            <input type="hidden" name="quantity" value={quantity} />
            <input type="hidden" name="totalAmount" value={totalAmount} />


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
                        <Label htmlFor="category-select">Seat Category</Label>
                        <Select value={category} onValueChange={(value) => setCategory(value as SeatCategory)}>
                            <SelectTrigger id="category-select">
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
                            <Button type="button" variant="outline" size="icon" onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}>
                                <Minus className="h-4 w-4" />
                            </Button>
                            <Input id="quantity" value={quantity} readOnly className="text-center" />
                            <Button type="button" variant="outline" size="icon" onClick={() => handleQuantityChange(1)} disabled={quantity >= 10}>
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
            <Button type="button" variant="outline" onClick={onClose}>
                Cancel
            </Button>
            <SubmitButton />
            </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
