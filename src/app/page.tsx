import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { ArrowRight, Trophy } from 'lucide-react';

import { getTeams, getPlayers, getNews, getMatches } from '@/lib/data';
import placeholderData from '@/lib/placeholder-images.json';

const heroImage = placeholderData.placeholderImages.find(
  (img) => img.id === 'hero-banner'
);

const LiveMatchTicker = () => {
  const liveMatches = getMatches().filter((m) => m.status === 'Ongoing');
  return (
    <div className="relative w-full overflow-hidden bg-primary/10 py-2">
      <div className="flex animate-marquee whitespace-nowrap">
        {liveMatches.map((match) => (
          <div
            key={match.id}
            className="mx-6 flex items-center gap-4 text-sm"
          >
            <Badge variant="destructive">LIVE</Badge>
            <span className="font-medium">{match.team1.name}</span>
            <span className="text-lg font-bold text-accent">
              {match.team1.score} - {match.team2.score}
            </span>
            <span className="font-medium">{match.team2.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function Home() {
  const teams = getTeams();
  const players = getPlayers().slice(0, 8);
  const news = getNews().slice(0, 4);

  return (
    <div className="flex flex-col gap-8 md:gap-12">
      <section className="relative h-[50vh] w-full rounded-xl overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 md:p-12">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white drop-shadow-lg font-headline">
            Experience the Spirit of Kabaddi
          </h1>
          <p className="mt-2 max-w-2xl text-lg text-white/90 drop-shadow-md">
            The ultimate hub for live scores, team stats, and all things
            Kabaddi.
          </p>
          <Button asChild size="lg" className="mt-6">
            <Link href="/matches">
              View Live Matches <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <LiveMatchTicker />

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold font-headline">Top Teams</h2>
          <Button variant="ghost" asChild>
            <Link href="/teams">
              View All <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {teams.map((team, index) => (
              <CarouselItem
                key={team.id}
                className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4"
              >
                <Link href={`/teams/${team.id}`}>
                  <Card className="overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                    <CardHeader className="p-0">
                      <Image
                        src={`https://picsum.photos/seed/teamlogo${index + 1}/400/200`}
                        alt={`${team.name} Logo`}
                        width={400}
                        height={200}
                        className="w-full object-cover"
                        data-ai-hint="team logo"
                      />
                    </CardHeader>
                    <CardContent className="p-4">
                      <CardTitle>{team.name}</CardTitle>
                      <CardDescription>{team.location}</CardDescription>
                      <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
                        <span>Captain: {team.captain}</span>
                        <div className="flex items-center gap-1 font-semibold text-accent">
                          <Trophy className="h-4 w-4" />
                          <span>{(team.winPercentage * 100).toFixed(0)}%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="ml-12" />
          <CarouselNext className="mr-12" />
        </Carousel>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold font-headline">Featured Players</h2>
          <Button variant="ghost" asChild>
            <Link href="/leaderboard">
              View Leaderboard <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
          {players.map((player, index) => (
            <Card key={player.id} className="text-center flex flex-col items-center p-4 transition-all duration-300 hover:bg-white/5 hover:shadow-accent/10 shadow-lg">
              <Avatar className="w-20 h-20 mb-4 border-2 border-accent">
                <AvatarImage src={`https://picsum.photos/seed/player${index + 1}/100/100`} data-ai-hint="player portrait" />
                <AvatarFallback>{player.name.substring(0, 2)}</AvatarFallback>
              </Avatar>
              <h3 className="font-semibold">{player.name}</h3>
              <p className="text-sm text-muted-foreground">{player.position}</p>
              <p className="text-lg font-bold text-accent mt-2">{player.stats.totalPoints} pts</p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold font-headline">Latest News</h2>
          <Button variant="ghost" asChild>
            <Link href="/news">
              More News <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {news.map((article, index) => (
            <Link key={article.id} href="/news">
              <Card className="group overflow-hidden h-full flex flex-col">
                <div className="overflow-hidden">
                  <Image
                    src={`https://picsum.photos/seed/news${index + 1}/400/250`}
                    alt={article.title}
                    width={400}
                    height={250}
                    className="w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    data-ai-hint="kabaddi action"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="group-hover:text-accent transition-colors">
                    {article.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{article.content.substring(0, 100)}...</CardDescription>
                </CardContent>
                <CardFooter>
                  <Badge variant="secondary">{article.tags[0]}</Badge>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
