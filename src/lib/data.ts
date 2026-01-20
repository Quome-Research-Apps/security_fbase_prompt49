import type { Restaurant, MenuItem, Order, Driver, Customer } from "./types";

export const menu: MenuItem[] = [
  { id: "m1", name: "Classic Burger", description: "A juicy beef patty with lettuce, tomato, and our special sauce.", price: 9.99, imageId: "menu-item-1", availability: true },
  { id: "m2", name: "Pepperoni Pizza", description: "Classic pizza with rich tomato sauce, mozzarella, and pepperoni.", price: 12.50, imageId: "menu-item-2", availability: true },
  { id: "m3", name: "Quinoa Salad", description: "A healthy mix of quinoa, fresh vegetables, and lemon vinaigrette.", price: 8.75, imageId: "menu-item-3", availability: true },
  { id: "m4", name: "Sushi Platter", description: "An assortment of fresh nigiri and maki rolls.", price: 18.00, imageId: "menu-item-4", availability: true },
  { id: "m5", name: "Grilled Steak", description: "Perfectly grilled sirloin steak served with a side of asparagus.", price: 22.99, imageId: "menu-item-5", availability: true },
  { id: "m6", name: "Margherita Pizza", description: "Simple and delicious, with fresh mozzarella, tomatoes, and basil.", price: 11.00, imageId: "menu-item-6", availability: true },
  { id: "m7", name: "Green Smoothie Bowl", description: "A vibrant and nutritious bowl of blended greens, fruits, and seeds.", price: 7.50, imageId: "menu-item-7", availability: true },
  { id: "m8", name: "Salmon Avocado Roll", description: "Fresh salmon and creamy avocado wrapped in seasoned rice.", price: 9.00, imageId: "menu-item-8", availability: true },
];

export const restaurants: Restaurant[] = [
  {
    id: "r1",
    name: "The Burger Joint",
    cuisine: "American",
    rating: 4.5,
    deliveryTime: 25,
    imageId: "restaurant-1",
    location: { latitude: 34.0522, longitude: -118.2437 },
    menu: [menu[0], menu[4]],
  },
  {
    id: "r2",
    name: "Pizza Palace",
    cuisine: "Italian",
    rating: 4.2,
    deliveryTime: 30,
    imageId: "restaurant-2",
    location: { latitude: 34.0550, longitude: -118.2500 },
    menu: [menu[1], menu[5]],
  },
  {
    id: "r3",
    name: "Green Garden",
    cuisine: "Vegan",
    rating: 4.8,
    deliveryTime: 20,
    imageId: "restaurant-3",
    location: { latitude: 34.0600, longitude: -118.2450 },
    menu: [menu[2], menu[6]],
  },
  {
    id: "r4",
    name: "Sushi House",
    cuisine: "Japanese",
    rating: 4.6,
    deliveryTime: 35,
    imageId: "restaurant-4",
    location: { latitude: 34.0480, longitude: -118.2480 },
    menu: [menu[3], menu[7]],
  },
];

export const customers: Customer[] = [
    { id: "c1", name: "Alice", avatarId: "avatar-1" },
    { id: "c2", name: "Bob", avatarId: "avatar-2" },
];

export const drivers: Driver[] = [
    { id: "d1", name: "Charlie", rating: 4.9, currentLocation: { latitude: 34.0500, longitude: -118.2400 }, avatarId: "avatar-3" },
];

export const orders: Order[] = [
    {
        id: "o1",
        customerId: "c1",
        restaurantId: "r2",
        driverId: "d1",
        items: [{ menuItemId: "m2", quantity: 1 }, { menuItemId: "m6", quantity: 1 }],
        status: "in-transit",
        total: 23.50,
        createdAt: new Date(Date.now() - 15 * 60000).toISOString(),
        deliveryAddress: "123 Main St, Los Angeles, CA",
    },
    {
        id: "o2",
        customerId: "c2",
        restaurantId: "r1",
        driverId: null,
        items: [{ menuItemId: "m1", quantity: 2 }],
        status: "new",
        total: 19.98,
        createdAt: new Date(Date.now() - 5 * 60000).toISOString(),
        deliveryAddress: "456 Oak Ave, Los Angeles, CA",
    },
    {
        id: "o3",
        customerId: "c1",
        restaurantId: "r3",
        driverId: null,
        items: [{ menuItemId: "m3", quantity: 1 }],
        status: "preparing",
        total: 8.75,
        createdAt: new Date(Date.now() - 10 * 60000).toISOString(),
        deliveryAddress: "123 Main St, Los Angeles, CA",
    },
    {
        id: "o4",
        customerId: "c2",
        restaurantId: "r4",
        driverId: null,
        items: [{ menuItemId: "m4", quantity: 1 }],
        status: "ready",
        total: 18.00,
        createdAt: new Date(Date.now() - 20 * 60000).toISOString(),
        deliveryAddress: "456 Oak Ave, Los Angeles, CA",
    }
];
