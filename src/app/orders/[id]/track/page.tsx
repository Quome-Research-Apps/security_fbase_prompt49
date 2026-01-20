import { notFound } from "next/navigation";
import Image from "next/image";
import { orders, restaurants, drivers } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import StarRating from "@/app/components/star-rating";
import { Utensils, Home, Bike, Timer } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type OrderTrackingPageProps = {
  params: {
    id: string;
  };
};

export default function OrderTrackingPage({ params }: OrderTrackingPageProps) {
  const order = orders.find((o) => o.id === params.id);
  if (!order) notFound();

  const restaurant = restaurants.find((r) => r.id === order.restaurantId)!;
  const driver = drivers.find((d) => d.id === order.driverId);
  const mapImage = PlaceHolderImages.find((p) => p.id === "map-placeholder")!;

  const statusSteps = ["new", "preparing", "ready", "in-transit", "delivered"];
  const currentStepIndex = statusSteps.indexOf(order.status);
  const progressPercentage = (currentStepIndex / (statusSteps.length - 1)) * 100;
  
  const driverAvatar = driver ? PlaceHolderImages.find(p => p.id === driver.avatarId)! : null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-headline font-bold">Track Your Order</h1>
        <p className="text-muted-foreground">Order #{order.id.slice(0, 4)} from {restaurant.name}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Live Tracking</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative w-full h-[400px] md:h-[500px] rounded-lg overflow-hidden bg-muted">
                <Image
                  src={mapImage.imageUrl}
                  alt={mapImage.description}
                  data-ai-hint={mapImage.imageHint}
                  fill
                  className="object-cover opacity-50"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Mocked positions */}
                  <div className="absolute top-[20%] left-[30%] transform -translate-x-1/2 -translate-y-1/2 text-center">
                    <div className="p-2 bg-background rounded-full shadow-lg">
                        <Utensils className="w-8 h-8 text-primary" />
                    </div>
                    <p className="font-semibold mt-1">{restaurant.name}</p>
                  </div>
                  
                  {driver && (
                    <div className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 text-center">
                      <div className="p-2 bg-background rounded-full shadow-lg">
                        <Bike className="w-8 h-8 text-primary animate-pulse" />
                      </div>
                      <p className="font-semibold mt-1">{driver.name}</p>
                    </div>
                  )}

                  <div className="absolute bottom-[20%] right-[30%] transform translate-x-1/2 translate-y-1/2 text-center">
                    <div className="p-2 bg-background rounded-full shadow-lg">
                      <Home className="w-8 h-8 text-primary" />
                    </div>
                     <p className="font-semibold mt-1">Your Location</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Timer className="w-5 h-5" />
                Delivery Estimate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold font-headline text-primary">15-20 min</p>
              <p className="text-sm text-muted-foreground">Arriving soon!</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Order Status</CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={progressPercentage} className="mb-4" />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Preparing</span>
                <span>On the way</span>
                <span>Delivered</span>
              </div>
              <Separator className="my-4" />
              <div className="space-y-2">
                 <p className="font-semibold">Current Status:</p>
                 <Badge className="text-sm capitalize">{order.status.replace('-', ' ')}</Badge>
              </div>
            </CardContent>
          </Card>

          {driver && driverAvatar && (
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Your Driver</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center gap-4">
                     <Avatar className="h-12 w-12">
                        <AvatarImage src={driverAvatar.imageUrl} alt={driver.name} data-ai-hint={driverAvatar.imageHint} />
                        <AvatarFallback>{driver.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-semibold">{driver.name}</p>
                        <StarRating rating={driver.rating}/>
                    </div>
                </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
