export interface Cat {
  id: string;
  name: string;
  description: string;
  temperament: string;
  origin: string;
  lifeSpan: string;
  weight: { imperial: string; metric: string };
  wikipediaUrl?: string;
  imageUrl: string | null;
}
