export type SceneId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface SceneMetadata {
  id: SceneId;
  roman: string;
  title: string;
  shortTitle: string;
}

export const SCENES: SceneMetadata[] = [
  { id: 1, roman: 'I', title: 'Scene 01 · The Invitation', shortTitle: 'The Invitation' },
  { id: 2, roman: 'II', title: 'Scene 02 · The Acceptance Letter', shortTitle: 'Acceptance Letter' },
  { id: 3, roman: 'III', title: 'Scene 03 · The Great Hall', shortTitle: 'The Great Hall' },
  { id: 4, roman: 'IV', title: 'Scene 04 · The Night We Met', shortTitle: 'The Night We Met' },
  { id: 5, roman: 'V', title: "Scene 05 · Alisha's Pensieve", shortTitle: 'The Pensieve' },
  { id: 6, roman: 'VI', title: 'Scene 06 · A Letter, Just for Alisha', shortTitle: 'Personal Letter' },
  { id: 7, roman: 'VII', title: 'Scene 07 · Final Magical Surprise', shortTitle: 'Final Surprise' },
];
