
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getMatches } from '@/lib/data';
import type { Match } from '@/lib/types';
import { Ticket, Calendar, Clock } from 'lucide-react';
import Image from 'next/image';
import { TicketBookingDialog } from '@/components/tickets/ticket-booking-dialog';

function MatchTicketCard({
  match,
  onBookClick,
}: {
  match: Match;
  onBookClick: () => void;
}) {
  return (
    <Card className="w-full transition-all hover:shadow-lg hover:border-primary/50">
      <CardHeader>
        <div className="flex justify-between items-center">
            <div className="flex flex-col gap-1">
                <CardTitle className="text-xl">
                    {match.team1.name} vs {match.team2.name}
                </CardTitle>
                <CardDescription className="flex items-center gap-4 text-xs">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {match.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {match.time}</span>
                </CardDescription>
            </div>
            <div className="flex items-center gap-4">
                <Image
                src={`https://picsum.photos/seed/${match.team1.name}/40/40`}
                alt={match.team1.name}
                width={40}
                height={40}
                className="rounded-full"
                data-ai-hint="team logo"
                />
                <span className="text-muted-foreground">vs</span>
                <Image
                src={`https://picsum.photos/seed/${match.team2.name}/40/40`}
                alt={match.team2.name}
                width={40}
                height={40}
                className="rounded-full"
                data-ai-hint="team logo"
                />
            </div>
        </div>
      </CardHeader>
      <CardFooter className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground">{match.venue}</p>
        <Button onClick={onBookClick}>
          <Ticket className="mr-2 h-4 w-4" /> Book Tickets
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function TicketsPage() {
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const matches = getMatches();
  const upcoming = matches.filter((m) => m.status === 'Upcoming' || m.status === 'Ongoing');

  const handleBookClick = (match: Match) => {
    setSelectedMatch(match);
  };

  const handleCloseDialog = () => {
    setSelectedMatch(null);
  };

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
          <Ticket className="text-primary" /> Ticket Booking
        </h1>
        <p className="text-muted-foreground">
          Secure your spot at the next big game.
        </p>
      </div>

      <div className="space-y-6">
        {upcoming.length > 0 ? (
          upcoming.map((match) => (
            <MatchTicketCard
              key={match.id}
              match={match}
              onBookClick={() => handleBookClick(match)}
            />
          ))
        ) : (
          <div className="text-center text-muted-foreground py-16">
            <p className="text-lg">No upcoming matches available for booking right now.</p>
            <p>Please check back later!</p>
          </div>
        )}
      </div>

      {selectedMatch && (
        <TicketBookingDialog
          match={selectedMatch}
          isOpen={!!selectedMatch}
          onClose={handleCloseDialog}
        />
      )}
    </div>
  );
}
