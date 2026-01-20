import Image from "next/image";
import { notFound } from "next/navigation";
import { restaurants } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import StarRating from "@/app/components/star-rating";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Utensils, Clock, Plus } from "lucide-react";

type RestaurantPageProps = {
  params: {
    id: string;
  };
};

export default function RestaurantPage({ params }: RestaurantPageProps) {
  const restaurant = restaurants.find((r) => r.id === params.id);

  if (!restaurant) {
    notFound();
  }

  const restaurantImage = PlaceHolderImages.find((p) => p.id === restaurant.imageId)!;

  return (
    <div>
      <section className="relative w-full h-80">
        <Image
          src={restaurantImage.imageUrl}
          alt={restaurant.name}
          data-ai-hint={restaurantImage.imageHint}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 text-white">
          <h1 className="text-4xl font-headline font-bold">{restaurant.name}</h1>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1">
              <Utensils className="w-4 h-4" />
              <span>{restaurant.cuisine}</span>
            </div>
            <StarRating rating={restaurant.rating} />
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{restaurant.deliveryTime} min</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-headline font-bold mb-8">Menu</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {restaurant.menu.map((item) => {
            const itemImage = PlaceHolderImages.find((p) => p.id === item.imageId)!;
            return (
              <Card key={item.id} className="flex flex-col">
                <CardHeader className="p-0">
                  <div className="relative h-48 w-full">
                    <Image
                      src={itemImage.imageUrl}
                      alt={item.name}
                      data-ai-hint={itemImage.imageHint}
                      fill
                      className="object-cover rounded-t-lg"
                    />
                    {!item.availability && (
                      <Badge variant="destructive" className="absolute top-2 right-2">
                        Unavailable
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="pt-4 flex-grow">
                  <CardTitle className="font-headline text-xl mb-2">{item.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
                <CardFooter className="flex justify-between items-center">
                  <span className="font-semibold text-lg">${item.price.toFixed(2)}</span>
                  <Button size="sm" disabled={!item.availability}>
                    <Plus className="mr-2 h-4 w-4" /> Add to Cart
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
