"use client";

import { useFormState, useFormStatus } from "react-dom";
import { getOptimizedRoute, type FormState } from "./actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ArrowRight, Bot, CheckCircle, ListOrdered, Loader2, MapPin, Milestone, Timer } from "lucide-react";
import type { Driver, Restaurant, Customer } from "@/lib/types";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
      Optimize Route
    </Button>
  );
}

type RouteOptimizerProps = {
    orderData: {
        driver: Driver;
        restaurant: Restaurant;
        customer: Customer;
    };
};

export default function RouteOptimizer({ orderData }: RouteOptimizerProps) {
  const initialState: FormState = {
    message: "",
    data: null,
    status: 'idle',
  };
  const [state, formAction] = useFormState(getOptimizedRoute, initialState);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline text-xl">AI Route Optimizer</CardTitle>
        <CardDescription>
          Get the most efficient route based on real-time conditions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="traffic">Traffic Conditions</Label>
            <Select name="trafficConditions" defaultValue="moderate" required>
              <SelectTrigger id="traffic">
                <SelectValue placeholder="Select traffic condition" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="moderate">Moderate</SelectItem>
                <SelectItem value="heavy">Heavy</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <input type="hidden" name="orderData" value={JSON.stringify(orderData)} />
          <SubmitButton />
        </form>

        {state.status === "error" && (
          <Alert variant="destructive" className="mt-6">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{state.message}</AlertDescription>
          </Alert>
        )}
        
        {state.status === "success" && state.data && (
          <div className="mt-6 space-y-4">
             <Card>
                <CardHeader className="pb-2">
                    <CardDescription>Estimated Delivery Time</CardDescription>
                    <CardTitle className="text-4xl font-headline flex items-center gap-2">
                        <Timer className="w-8 h-8"/>
                        {state.data.estimatedDeliveryTimeMinutes} mins
                    </CardTitle>
                </CardHeader>
             </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="text-lg font-headline flex items-center gap-2"><ListOrdered/> Optimized Route</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {state.data.optimizedRoute.map((step, index) => (
                            <li key={index} className="flex items-center gap-4 text-sm">
                               <div className="flex-shrink-0 bg-primary text-primary-foreground rounded-full h-8 w-8 flex items-center justify-center font-bold">
                                   {index + 1}
                               </div>
                               <div className="flex-grow">
                                    <span className="font-semibold capitalize flex items-center gap-2">
                                        {step.type === 'restaurant' ? <Milestone className="w-4 h-4"/> : <MapPin className="w-4 h-4"/>}
                                        {step.type === 'restaurant' ? 'Pick up at' : 'Deliver to'}
                                    </span>
                                    <span className="text-muted-foreground ml-2">
                                        {step.type === 'restaurant' ? orderData.restaurant.name : orderData.customer.name}
                                    </span>
                               </div>
                               {index < state.data!.optimizedRoute.length - 1 && <ArrowRight className="w-5 h-5 text-muted-foreground"/>}
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>

            <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertTitle>AI Reasoning</AlertTitle>
                <AlertDescription>{state.data.reasoning}</AlertDescription>
            </Alert>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
