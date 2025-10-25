import { Hotel } from 'lucide-react';

export default function HotelsPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] text-center p-8">
      <Hotel className="w-24 h-24 text-primary mb-4" />
      <h1 className="text-4xl font-bold font-headline mb-2">Hotel Booking</h1>
      <p className="text-muted-foreground text-lg max-w-md">
        This is where users will find and book hotels near match venues. This feature is coming soon!
      </p>
    </div>
  );
}
