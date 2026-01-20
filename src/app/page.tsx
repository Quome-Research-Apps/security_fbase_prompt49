import Image from "next/image";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import StarRating from "@/app/components/star-rating";
import { restaurants } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Utensils } from "lucide-react";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === "hero")!;

  return (
    <div>
      <section className="relative w-full h-[60vh] text-white">
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center p-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4">
            Craving something delicious?
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl">
            Get your favorite meals delivered hot and fresh from the best local
            restaurants.
          </p>
          <div className="w-full max-w-xl mx-auto">
            <div className="flex items-center bg-white rounded-full shadow-lg p-2">
              <Input
                type="text"
                placeholder="Find a restaurant..."
                className="flex-grow bg-transparent border-none focus:ring-0 text-foreground"
              />
              <Button type="submit" className="rounded-full">
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-headline font-bold text-center mb-10">
            Featured Restaurants
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {restaurants.map((restaurant) => {
              const restaurantImage = PlaceHolderImages.find(p => p.id === restaurant.imageId)!;
              return (
                <Link href={`/restaurants/${restaurant.id}`} key={restaurant.id} className="group">
                  <Card className="overflow-hidden h-full transition-shadow duration-300 group-hover:shadow-xl">
                    <CardHeader className="p-0">
                      <div className="relative h-48 w-full">
                        <Image
                          src={restaurantImage.imageUrl}
                          alt={restaurant.name}
                          data-ai-hint={restaurantImage.imageHint}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <CardTitle className="font-headline text-xl mb-2">{restaurant.name}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="px-4 pb-4">
                      <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                         <div className="flex items-center gap-2">
                          <Utensils className="w-4 h-4" />
                          <span>{restaurant.cuisine}</span>
                        </div>
                        <StarRating rating={restaurant.rating} />
                      </div>
                     <Badge variant="secondary">{restaurant.deliveryTime} min</Badge>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
