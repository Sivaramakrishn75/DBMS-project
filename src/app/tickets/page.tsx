import { Ticket } from 'lucide-react';

export default function TicketsPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] text-center p-8">
      <Ticket className="w-24 h-24 text-primary mb-4" />
      <h1 className="text-4xl font-bold font-headline mb-2">Ticket Booking</h1>
      <p className="text-muted-foreground text-lg max-w-md">
        This is where users will be able to book tickets for their favorite matches. This feature is coming soon!
      </p>
    </div>
  );
}
