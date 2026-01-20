import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StarRating from "@/app/components/star-rating";
import { drivers, orders, restaurants, customers } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import RouteOptimizer from "./route-optimizer";
import { MapPin, Phone, User, Utensils } from "lucide-react";

export default function DriverDashboardPage() {
  const driver = drivers[0];
  const activeOrder = orders.find(o => o.driverId === driver.id && o.status === 'in-transit');
  
  if (!activeOrder) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-3xl font-headline font-bold mb-4">Driver Dashboard</h1>
        <p className="text-lg text-muted-foreground">No active deliveries.</p>
      </div>
    );
  }

  const restaurant = restaurants.find(r => r.id === activeOrder.restaurantId)!;
  const customer = customers.find(c => c.id === activeOrder.customerId)!;
  const driverAvatar = PlaceHolderImages.find(p => p.id === driver.avatarId)!;
  const orderData = { driver, restaurant, customer };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left column for driver info and order details */}
        <div className="w-full lg:w-1/3 flex flex-col gap-8">
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src={driverAvatar.imageUrl} alt={driver.name} data-ai-hint={driverAvatar.imageHint} />
                            <AvatarFallback>{driver.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="font-headline text-2xl">{driver.name}</CardTitle>
                            <StarRating rating={driver.rating} />
                        </div>
                    </div>
                </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-xl">Current Delivery</CardTitle>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Order #{activeOrder.id.slice(0, 4)}</p>
                  <Badge className="capitalize">{activeOrder.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h3 className="font-semibold flex items-center gap-2"><Utensils className="w-4 h-4 text-primary" /> Pickup From:</h3>
                  <p className="font-bold">{restaurant.name}</p>
                  <p className="text-sm text-muted-foreground">{restaurant.cuisine}</p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold flex items-center gap-2"><User className="w-4 h-4 text-primary" /> Deliver To:</h3>
                  <p className="font-bold">{customer.name}</p>
                  <p className="text-sm text-muted-foreground">{activeOrder.deliveryAddress}</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="w-full"><Phone className="mr-2 h-4 w-4"/>Call Restaurant</Button>
                    <Button variant="outline" className="w-full"><Phone className="mr-2 h-4 w-4"/>Call Customer</Button>
                </div>
                <Button className="w-full">Mark as Delivered</Button>
              </CardContent>
            </Card>
        </div>

        {/* Right column for Route Optimizer */}
        <div className="w-full lg:w-2/3">
          <RouteOptimizer orderData={orderData} />
        </div>
      </div>
    </div>
  );
}
