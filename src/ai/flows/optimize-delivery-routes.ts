'use server';

/**
 * @fileOverview Optimizes delivery routes for drivers using AI.
 *
 * - optimizeDeliveryRoutes - A function that takes current traffic, restaurant preparation times, and customer locations to suggest the most efficient route.
 * - OptimizeDeliveryRoutesInput - The input type for the optimizeDeliveryRoutes function.
 * - OptimizeDeliveryRoutesOutput - The return type for the optimizeDeliveryRoutes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeDeliveryRoutesInputSchema = z.object({
  currentLocation: z.object({
    latitude: z.number().describe('Current latitude of the driver.'),
    longitude: z.number().describe('Current longitude of the driver.'),
  }).describe('The current location of the driver.'),
  restaurantLocations: z.array(z.object({
    restaurantId: z.string().describe('The ID of the restaurant.'),
    latitude: z.number().describe('Latitude of the restaurant.'),
    longitude: z.number().describe('Longitude of the restaurant.'),
    preparationTimeMinutes: z.number().describe('Estimated preparation time in minutes.'),
  })).describe('A list of restaurant locations and their preparation times.'),
  customerLocations: z.array(z.object({
    customerId: z.string().describe('The ID of the customer.'),
    latitude: z.number().describe('Latitude of the customer.'),
    longitude: z.number().describe('Longitude of the customer.'),
  })).describe('A list of customer locations.'),
  trafficConditions: z.string().describe('Real-time traffic conditions (e.g., light, moderate, heavy).'),
});
export type OptimizeDeliveryRoutesInput = z.infer<typeof OptimizeDeliveryRoutesInputSchema>;

const OptimizeDeliveryRoutesOutputSchema = z.object({
  optimizedRoute: z.array(z.object({
    locationId: z.string().describe('The ID of the location (restaurantId or customerId).'),
    type: z.enum(['restaurant', 'customer']).describe('The type of location.'),
    latitude: z.number().describe('Latitude of the location.'),
    longitude: z.number().describe('Longitude of the location.'),
  })).describe('An array of location IDs in the optimized delivery order.'),
  estimatedDeliveryTimeMinutes: z.number().describe('The estimated total delivery time in minutes for the optimized route.'),
  reasoning: z.string().describe('Explanation of why the route was chosen.'),
});
export type OptimizeDeliveryRoutesOutput = z.infer<typeof OptimizeDeliveryRoutesOutputSchema>;

export async function optimizeDeliveryRoutes(input: OptimizeDeliveryRoutesInput): Promise<OptimizeDeliveryRoutesOutput> {
  return optimizeDeliveryRoutesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeDeliveryRoutesPrompt',
  input: {schema: OptimizeDeliveryRoutesInputSchema},
  output: {schema: OptimizeDeliveryRoutesOutputSchema},
  prompt: `You are an AI-powered route optimization tool for delivery drivers. Given the driver's current location, a list of restaurant locations with preparation times, a list of customer locations, and real-time traffic conditions, you will suggest the most efficient delivery route.

Driver's current location: Latitude: {{{currentLocation.latitude}}}, Longitude: {{{currentLocation.longitude}}}

Restaurant Locations:
{{#each restaurantLocations}}
- Restaurant ID: {{{restaurantId}}}, Latitude: {{{latitude}}}, Longitude: {{{longitude}}}, Preparation Time: {{{preparationTimeMinutes}}} minutes
{{/each}}

Customer Locations:
{{#each customerLocations}}
- Customer ID: {{{customerId}}}, Latitude: {{{latitude}}}, Longitude: {{{longitude}}}
{{/each}}

Traffic Conditions: {{{trafficConditions}}}

Consider the following factors when determining the optimal route:
- Minimize total travel distance and time.
- Prioritize restaurants with shorter preparation times.
- Account for real-time traffic conditions.
- Ensure all restaurants are visited before delivering to customers.

Provide the optimized route as an ordered list of location IDs (restaurantId or customerId) and their type (restaurant or customer), along with the estimated total delivery time in minutes and a brief explanation of your reasoning.

Output the optimized route in JSON format adhering to the schema defined.`,
});

const optimizeDeliveryRoutesFlow = ai.defineFlow(
  {
    name: 'optimizeDeliveryRoutesFlow',
    inputSchema: OptimizeDeliveryRoutesInputSchema,
    outputSchema: OptimizeDeliveryRoutesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
