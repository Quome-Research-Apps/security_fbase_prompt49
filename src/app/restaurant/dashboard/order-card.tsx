import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Clock, List, CheckCircle, Truck } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import type { Order } from "@/lib/types";
import { menu } from "@/lib/data";

type OrderCardProps = {
  order: Order;
};

export default function OrderCard({ order }: OrderCardProps) {
  const timeAgo = formatDistanceToNow(new Date(order.createdAt), { addSuffix: true });

  const getAction = () => {
    switch (order.status) {
      case "new":
        return <Button className="w-full">Start Preparing</Button>;
      case "preparing":
        return <Button className="w-full">Mark as Ready</Button>;
      case "ready":
        return <Button className="w-full" disabled>Awaiting Driver</Button>;
      default:
        return null;
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>Order #{order.id.slice(0, 4)}</CardTitle>
                <CardDescription className="flex items-center gap-1"><Clock className="w-3 h-3"/>{timeAgo}</CardDescription>
            </div>
            <Badge variant="outline" className="capitalize">{order.status}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 mb-2">
            <List className="w-4 h-4 text-primary" />
            <h4 className="font-semibold">Items</h4>
        </div>
        <ul className="space-y-1 text-sm text-muted-foreground">
          {order.items.map(item => {
            const menuItem = menu.find(m => m.id === item.menuItemId);
            return (
              <li key={item.menuItemId} className="flex justify-between">
                <span>{menuItem?.name}</span>
                <span>x{item.quantity}</span>
              </li>
            );
          })}
        </ul>
        <Separator className="my-4" />
        <div className="flex justify-between font-semibold">
          <span>Total</span>
          <span>${order.total.toFixed(2)}</span>
        </div>
      </CardContent>
      <CardFooter>
        {getAction()}
      </CardFooter>
    </Card>
  );
}
