export interface Review {
  id: number;
  name: string;
  country: string;
  score: number;
  title: string;
  comment: string;
  travelType?: string;
  stayDate?: string;
}