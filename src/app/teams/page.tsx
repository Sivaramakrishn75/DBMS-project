import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getTeams } from '@/lib/data';
import { Users, Trophy } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function TeamsPage() {
  const teams = getTeams();

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
          <Users className="text-primary" /> Teams
        </h1>
        <p className="text-muted-foreground">Meet the titans of the league.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teams.map((team, index) => (
          <Link href={`/teams/${team.id}`} key={team.id}>
            <Card className="group h-full overflow-hidden transition-all hover:shadow-lg hover:border-primary/50">
              <CardHeader className="p-0 relative h-40">
                <Image
                  src={`https://picsum.photos/seed/teamhero${index + 1}/600/300`}
                  alt={`${team.name} Banner`}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint="sports stadium"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-4">
                  <Image
                    src={`https://picsum.photos/seed/teamlogo${index + 1}/80/80`}
                    alt={`${team.name} Logo`}
                    width={60}
                    height={60}
                    className="rounded-full bg-white/10 p-1 border-2 border-white/50"
                    data-ai-hint="team logo"
                  />
                  <div>
                    <CardTitle className="text-white text-2xl drop-shadow-lg">{team.name}</CardTitle>
                    <CardDescription className="text-white/80">{team.location}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="flex justify-between text-sm">
                  <div className="flex flex-col items-center">
                    <span className="font-bold text-lg">{team.wins}</span>
                    <span className="text-muted-foreground">Wins</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="font-bold text-lg">{team.losses}</span>
                    <span className="text-muted-foreground">Losses</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="font-bold text-lg text-accent">{(team.winPercentage * 100).toFixed(0)}%</span>
                    <span className="text-muted-foreground">Win Rate</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                 <p className="text-xs text-muted-foreground w-full text-center">Captain: {team.captain}</p>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
