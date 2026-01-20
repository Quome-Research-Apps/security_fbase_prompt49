"use server";

import { optimizeDeliveryRoutes, type OptimizeDeliveryRoutesInput, type OptimizeDeliveryRoutesOutput } from "@/ai/flows/optimize-delivery-routes";

export type FormState = {
    message: string;
    data: OptimizeDeliveryRoutesOutput | null;
    status: 'idle' | 'loading' | 'success' | 'error';
};

export async function getOptimizedRoute(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const trafficConditions = formData.get("trafficConditions") as string;
    const orderData = formData.get("orderData") as string;

    if (!trafficConditions || !orderData) {
        return {
            message: "Missing required fields.",
            data: null,
            status: 'error',
        };
    }
    
    try {
        const parsedOrderData = JSON.parse(orderData);
        
        const input: OptimizeDeliveryRoutesInput = {
            currentLocation: parsedOrderData.driver.currentLocation,
            restaurantLocations: [
                {
                    restaurantId: parsedOrderData.restaurant.id,
                    latitude: parsedOrderData.restaurant.location.latitude,
                    longitude: parsedOrderData.restaurant.location.longitude,
                    preparationTimeMinutes: 15, // Mock prep time
                }
            ],
            customerLocations: [
                {
                    customerId: parsedOrderData.customer.id,
                    latitude: 34.07, // Mock customer lat
                    longitude: -118.26, // Mock customer long
                }
            ],
            trafficConditions: trafficConditions,
        };

        const result = await optimizeDeliveryRoutes(input);
        
        return {
            message: "Route optimized successfully.",
            data: result,
            status: 'success',
        };

    } catch (e) {
        const error = e instanceof Error ? e.message : "An unknown error occurred.";
        return {
            message: `Error: ${error}`,
            data: null,
            status: 'error',
        };
    }
}
