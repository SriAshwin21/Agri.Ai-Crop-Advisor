
export type Language = 'en' | 'ta' | 'hi' | 'te' | 'mr' | 'bn' | 'gu' | 'kn' | 'ml' | 'pa' | 'or' | 'ne';

export interface UserProfile {
  name: string;
  farmName: string;
  joinedAt: number;
}

export interface ActionStep {
  title: string;
  description: string;
}

export interface PlantingGuide {
  season: string;
  sowingTime: string;
  soilRequirements: string;
  temperatureRange: string;
  wateringNeeds: string;
  harvestDuration: string;
  preventionTips: string[];
}

export interface CropScan {
  id: string;
  timestamp: number;
  image?: string;
  cropType: string;
  disease?: string;
  confidence: number;
  npk: {
    n: string;
    p: string;
    k: string;
    ph: string;
  };
  actions: ActionStep[];
  plantingGuide?: PlantingGuide; 
}

export interface MarketPrice {
  id: string;
  name: string;
  emoji: string;
  price: number;
  unit: string;
  change: number;
  category: 'fruit' | 'vegetable' | 'grain';
}

export interface FarmActivity {
  id: string;
  title: string;
  description: string;
  date: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
}

export enum AspectRatio {
  SQUARE = '1:1',
  PORTRAIT_FAST = '3:4',
  LANDSCAPE_FAST = '4:3',
  TALL = '9:16',
  WIDE = '16:9',
  CINEMATIC = '21:9',
  CLASSIC_P = '2:3',
  CLASSIC_L = '3:2'
}
