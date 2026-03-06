export type AuthResponse = {
  userId: number;
  name: string;
  email: string;
};

export type AuctionListItem = {
  id: number;
  title: string;
  price: number;
  endDate: string;
  createdByUserId: number;
  createdByName: string;
  highestBid: number | null;
};

export type Bid = {
  id: number;
  amount: number;
  placedAt: string;
  userId: number;
  userName: string;
};

export type AuctionDetails = {
  id: number;
  title: string;
  description: string;
  price: number;
  startDate: string;
  endDate: string;
  createdByUserId: number;
  createdByName: string;
  isOpen: boolean;
  highestBid: number | null;
  canBid: boolean;
  bids: Bid[];
};