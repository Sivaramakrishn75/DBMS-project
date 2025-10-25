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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getPlayers, getTeams } from '@/lib/data';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Trophy } from 'lucide-react';

export default function LeaderboardPage() {
  const teams = getTeams().sort((a, b) => b.winPercentage - a.winPercentage);
  const players = getPlayers();
  const topRaiders = players
    .filter((p) => p.position === 'Raider' || p.position === 'All-Rounder')
    .sort((a, b) => b.stats.totalRaids - a.stats.totalRaids)
    .slice(0, 10);
  const topDefenders = players
    .filter((p) => p.position === 'Defender' || p.position === 'All-Rounder')
    .sort((a, b) => b.stats.successfulTackles - a.stats.successfulTackles)
    .slice(0, 10);

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
          <Trophy className="text-accent" /> Leaderboard
        </h1>
        <p className="text-muted-foreground">Season Rankings</p>
      </div>

      <Tabs defaultValue="teams" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="teams">Top Teams</TabsTrigger>
          <TabsTrigger value="raiders">Top Raiders</TabsTrigger>
          <TabsTrigger value="defenders">Top Defenders</TabsTrigger>
        </TabsList>
        <TabsContent value="teams">
          <Card>
            <CardHeader>
              <CardTitle>Team Rankings</CardTitle>
              <CardDescription>
                Based on win percentage.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[50px]">Rank</TableHead>
                    <TableHead>Team</TableHead>
                    <TableHead>Wins</TableHead>
                    <TableHead>Losses</TableHead>
                    <TableHead className="text-right">Win %</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {teams.map((team, index) => (
                    <TableRow key={team.id}>
                      <TableCell className="font-bold text-lg">{index + 1}</TableCell>
                      <TableCell className="font-medium flex items-center gap-4">
                        <Image src={`https://picsum.photos/seed/teamlogo${index + 1}/40/40`} alt={team.name} width={40} height={40} className="rounded-full" data-ai-hint="team logo" />
                        {team.name}
                      </TableCell>
                      <TableCell>{team.wins}</TableCell>
                      <TableCell>{team.losses}</TableCell>
                      <TableCell className="text-right font-semibold text-accent">{(team.winPercentage * 100).toFixed(1)}%</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="raiders">
          <Card>
            <CardHeader>
                <CardTitle>Top Raiders</CardTitle>
                <CardDescription>Based on total raid points.</CardDescription>
            </CardHeader>
            <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Rank</TableHead>
                        <TableHead>Player</TableHead>
                        <TableHead>Matches</TableHead>
                        <TableHead className="text-right">Raid Points</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {topRaiders.map((player, index) => (
                        <TableRow key={player.id}>
                            <TableCell className="font-bold text-lg">{index + 1}</TableCell>
                            <TableCell className="font-medium flex items-center gap-4">
                                <Avatar>
                                    <AvatarImage src={`https://picsum.photos/seed/player${index+1}/40/40`} data-ai-hint="player portrait" />
                                    <AvatarFallback>{player.name.substring(0, 2)}</AvatarFallback>
                                </Avatar>
                                {player.name}
                            </TableCell>
                            <TableCell>{player.stats.matchesPlayed}</TableCell>
                            <TableCell className="text-right font-semibold text-accent">{player.stats.successfulRaids}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            </CardContent>
          </Card>
        </TabsContent>
        {/* Defenders tab content would be similar */}
      </Tabs>
    </div>
  );
}
