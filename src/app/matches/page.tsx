import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getMatches } from '@/lib/data';
import type { Match } from '@/lib/types';
import { Swords, Calendar, Clock } from 'lucide-react';
import Image from 'next/image';

function MatchCard({ match }: { match: Match }) {
  return (
    <Card className="w-full transition-all hover:shadow-lg hover:border-primary/50">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>{match.date}</span>
            <Clock className="w-4 h-4 ml-2" />
            <span>{match.time}</span>
          </div>
          {match.status === 'Ongoing' && (
            <Badge variant="destructive" className="animate-pulse">
              LIVE
            </Badge>
          )}
          {match.status === 'Completed' && <Badge variant="secondary">Completed</Badge>}
          {match.status === 'Upcoming' && <Badge variant="outline">Upcoming</Badge>}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center">
          <div className="flex flex-col items-center gap-2 w-1/3 text-center">
            <Image
              src={`https://picsum.photos/seed/${match.team1.name}/100/100`}
              alt={match.team1.name}
              width={60}
              height={60}
              className="rounded-full"
              data-ai-hint="team logo"
            />
            <span className="font-semibold text-lg">{match.team1.name}</span>
          </div>
          <div className="text-center">
            {match.status === 'Upcoming' ? (
                <span className="text-4xl font-bold text-muted-foreground">vs</span>
            ) : (
                <div className="flex items-center gap-4">
                    <span className="text-4xl font-bold text-white">{match.team1.score}</span>
                    <span className="text-2xl font-bold text-muted-foreground">-</span>
                    <span className="text-4xl font-bold text-white">{match.team2.score}</span>
                </div>
            )}
          </div>
          <div className="flex flex-col items-center gap-2 w-1/3 text-center">
            <Image
              src={`https://picsum.photos/seed/${match.team2.name}/100/100`}
              alt={match.team2.name}
              width={60}
              height={60}
              className="rounded-full"
              data-ai-hint="team logo"
            />
            <span className="font-semibold text-lg">{match.team2.name}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="text-xs text-muted-foreground justify-center">
        <p>{match.venue}</p>
      </CardFooter>
    </Card>
  );
}

export default function MatchesPage() {
  const matches = getMatches();
  const upcoming = matches.filter((m) => m.status === 'Upcoming');
  const ongoing = matches.filter((m) => m.status === 'Ongoing');
  const completed = matches.filter((m) => m.status === 'Completed');

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
          <Swords className="text-primary" /> Match Center
        </h1>
        <p className="text-muted-foreground">Stay updated with all the action.</p>
      </div>
      <Tabs defaultValue="ongoing" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="ongoing">Ongoing</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
        <TabsContent value="ongoing" className="mt-6 space-y-4">
          {ongoing.length > 0 ? (
            ongoing.map((match) => <MatchCard key={match.id} match={match} />)
          ) : (
            <p className="text-center text-muted-foreground py-10">No ongoing matches right now.</p>
          )}
        </TabsContent>
        <TabsContent value="upcoming" className="mt-6 space-y-4">
          {upcoming.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </TabsContent>
        <TabsContent value="completed" className="mt-6 space-y-4">
          {completed.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
