export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: number;
  imageId: string;
  location: {
    latitude: number;
    longitude: number;
  };
  menu: MenuItem[];
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageId: string;
  availability: boolean;
};

export type Order = {
  id: string;
  customerId: string;
  restaurantId: string;
  driverId: string | null;
  items: { menuItemId: string; quantity: number }[];
  status: "new" | "preparing" | "ready" | "in-transit" | "delivered" | "cancelled";
  total: number;
  createdAt: string;
  deliveryAddress: string;
};

export type Driver = {
  id: string;
  name: string;
  rating: number;
  currentLocation: {
    latitude: number;
    longitude: number;
  };
  avatarId: string;
};

export type Customer = {
  id: string;
  name: string;
  avatarId: string;
};

export type Rating = {
  id: string;
  orderId: string;
  fromUserId: string;
  toUserId: string;
  rating: number;
  comment?: string;
};
