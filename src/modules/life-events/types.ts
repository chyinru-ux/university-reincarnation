export type LifeStats = { academic: number; social: number; experience: number; wealth: number; stress: number };

export type LifeChoice = { id: string; text: string; description: string; effects: Partial<LifeStats> };

export type LifeEvent = { id: string; title: string; description: string; category: string; choices: LifeChoice[]; automaticEffects?: Partial<LifeStats> };

export type SpecialRoute = {
  id: string;
  name: string;
  summary: string;
  requirement: string;
  effects: Partial<LifeStats>;
  consequence: string;
};
