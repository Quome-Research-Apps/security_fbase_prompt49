import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { orders } from "@/lib/data";
import OrderCard from "./order-card";
import { Badge } from "@/components/ui/badge";

export default function RestaurantDashboardPage() {
  // Assuming we are viewing for restaurant 'r1'
  const restaurantId = "r1";
  const restaurantOrders = orders.filter(o => o.restaurantId === restaurantId);

  const newOrders = restaurantOrders.filter(o => o.status === "new");
  const preparingOrders = restaurantOrders.filter(o => o.status === "preparing");
  const readyOrders = restaurantOrders.filter(o => o.status === "ready");

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-headline font-bold">Order Management</h1>
        <p className="text-muted-foreground">Manage incoming orders for your restaurant.</p>
      </div>

      <Tabs defaultValue="new">
        <TabsList className="grid w-full grid-cols-3 md:w-[400px]">
          <TabsTrigger value="new">
            New <Badge variant="destructive" className="ml-2">{newOrders.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="preparing">
            Preparing <Badge className="ml-2">{preparingOrders.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="ready">
            Ready <Badge variant="secondary" className="ml-2">{readyOrders.length}</Badge>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="new">
          {newOrders.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {newOrders.map(order => <OrderCard key={order.id} order={order} />)}
            </div>
          ) : (
            <p className="text-muted-foreground mt-4">No new orders.</p>
          )}
        </TabsContent>
        <TabsContent value="preparing">
           {preparingOrders.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {preparingOrders.map(order => <OrderCard key={order.id} order={order} />)}
            </div>
          ) : (
            <p className="text-muted-foreground mt-4">No orders are being prepared.</p>
          )}
        </TabsContent>
        <TabsContent value="ready">
           {readyOrders.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {readyOrders.map(order => <OrderCard key={order.id} order={order} />)}
            </div>
          ) : (
            <p className="text-muted-foreground mt-4">No orders are ready for pickup.</p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
