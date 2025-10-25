import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getNews } from '@/lib/data';
import { Newspaper, Filter } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function NewsPage() {
  const articles = getNews();

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
          <Newspaper className="text-primary" /> News & Updates
        </h1>
        <p className="text-muted-foreground">The latest from the world of Kabaddi.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article, index) => (
          <Link href="#" key={article.id}>
            <Card className="group h-full overflow-hidden transition-all hover:shadow-lg hover:border-primary/50 flex flex-col">
              <div className="overflow-hidden">
                <Image
                  src={`https://picsum.photos/seed/news${index + 5}/600/400`}
                  alt={article.title}
                  width={600}
                  height={400}
                  className="w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint="kabaddi match"
                />
              </div>
              <CardHeader>
                <CardTitle className="group-hover:text-accent transition-colors">
                  {article.title}
                </CardTitle>
                <CardDescription>
                  By {article.author} - {article.date}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-white/80">{article.content.substring(0, 120)}...</p>
              </CardContent>
              <CardFooter>
                {article.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="mr-2">
                    {tag}
                  </Badge>
                ))}
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
