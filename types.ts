export interface Raffle {
  id: string;
  title: string;
  description: string;
  endDate: Date;
  ticketPrice: number;
  imageUrl: string;
  ticketsSold: number;
  totalTickets: number;
  status: 'active' | 'finished' | 'draft';
}

export interface Prize {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  comment: string;
  avatarUrl: string;
}