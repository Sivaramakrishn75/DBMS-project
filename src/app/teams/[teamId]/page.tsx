import { getTeamById } from '@/lib/data';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function TeamDetailPage({ params }: { params: { teamId: string } }) {
  const team = getTeamById(params.teamId);

  if (!team) {
    notFound();
  }

  const teamIndex = parseInt(team.id.replace('t', ''), 10);

  return (
    <div className="p-4 md:p-8">
      <Card className="overflow-hidden">
        <div className="relative h-60 w-full">
          <Image
            src={`https://picsum.photos/seed/teamhero${teamIndex}/1200/400`}
            alt={`${team.name} Banner`}
            fill
            className="object-cover"
            data-ai-hint="stadium lights"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
          <div className="absolute bottom-6 left-6 flex items-end gap-4">
             <Image
                src={`https://picsum.photos/seed/teamlogo${teamIndex}/100/100`}
                alt={`${team.name} Logo`}
                width={100}
                height={100}
                className="rounded-full bg-background/50 p-1 border-2 border-border"
                data-ai-hint="team logo"
              />
              <div>
                <h1 className="text-4xl font-extrabold text-white drop-shadow-lg font-headline">{team.name}</h1>
                <p className="text-lg text-white/80 drop-shadow-md">{team.location}</p>
              </div>
          </div>
        </div>
        <CardContent className="p-6">
            <div className="grid md:grid-cols-4 gap-4 text-center mb-8">
                <div className="bg-white/5 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">Captain</p>
                    <p className="text-lg font-semibold">{team.captain}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">Coach</p>
                    <p className="text-lg font-semibold">{team.coach}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">Wins</p>
                    <p className="text-lg font-semibold">{team.wins}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">Win %</p>
                    <p className="text-lg font-semibold text-accent">{(team.winPercentage * 100).toFixed(0)}%</p>
                </div>
            </div>

          <h2 className="text-2xl font-bold mb-4 font-headline">Player Roster</h2>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Player</TableHead>
                <TableHead>Position</TableHead>
                <TableHead>Matches</TableHead>
                <TableHead className="text-right">Total Points</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {team.players.map((player, index) => (
                <TableRow key={player.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={`https://picsum.photos/seed/player${index + 1}/40/40`} data-ai-hint="person portrait"/>
                        <AvatarFallback>{player.name.slice(0, 2)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{player.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{player.position}</Badge>
                  </TableCell>
                  <TableCell>{player.stats.matchesPlayed}</TableCell>
                  <TableCell className="text-right font-bold text-accent">{player.stats.totalPoints}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
