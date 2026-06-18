export interface PortfolioItem {
  id: string;
  name: string;
  slogan: string;
  industry: string;
  neighborhood: string;
  aboutText: string;
  details: string[];
  imageUrl: string;
}

export interface GeneratedBrand {
  headline: string;
  subheading: string;
  paragraph: string;
  details: string[];
}

export interface RamsPrinciple {
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  webApplication: string;
}
