export enum CreationMode {
  Quick = 'Quick Create (1 page)',
  Batch = 'Batch Create (2-10 pages)'
}

export enum ActivityType {
  Coloring = 'Coloring Page',
  Maze = 'Maze',
  WordSearch = 'Word Search',
  DotToDot = 'Dot-to-Dot',
  SpotDifference = 'Spot the Difference',
  Crossword = 'Crossword',
  Tracing = 'Tracing',
  Sudoku = 'Sudoku',
  HiddenPictures = 'Hidden Pictures'
}

export enum ArtStyle {
  Simple = 'Simple (ages 3-6)',
  Detailed = 'Detailed (ages 7-12)',
  Mandala = 'Mandala',
  Geometric = 'Geometric',
  Zentangle = 'Zentangle',
  Realistic = 'Realistic',
  Whimsical = 'Whimsical',
  Cartoon = 'Cartoon'
}

export enum DetailLevel {
  Simple = 'Simple (young children)',
  Detailed = 'Detailed (school age)',
  Intricate = 'Intricate (teens/adults)'
}

export enum Ethnicity {
  NotApplicable = 'Not applicable',
  Asian = 'Asian',
  BlackAfrican = 'Black/African',
  HispanicLatino = 'Hispanic/Latino',
  WhiteCaucasian = 'White/Caucasian',
  MiddleEastern = 'Middle Eastern',
  DiverseMixed = 'Diverse/Mixed'
}

export enum Mood {
  None = 'None',
  Cute = 'Cute',
  Educational = 'Educational',
  Fantasy = 'Fantasy',
  Nature = 'Nature',
  Animals = 'Animals',
  Space = 'Space',
  Underwater = 'Underwater',
  Seasonal = 'Seasonal'
}

export enum PageSize {
  Letter = 'Letter (8.5" x 11")',
  A4 = 'A4 (210mm x 297mm)',
  Legal = 'Legal (8.5" x 14")'
}

export enum BorderStyle {
  None = 'None',
  Simple = 'Simple',
  Decorative = 'Decorative',
  Themed = 'Themed'
}

export interface GeneratorFormState {
  creationMode: CreationMode;
  quantity: number;
  activityType: ActivityType;
  theme: string;
  artStyle: ArtStyle;
  detailLevel: DetailLevel;
  ethnicity: Ethnicity;
  mood: Mood;
  pageSize: PageSize;
  borderStyle: BorderStyle;
  includeAnswerKey: boolean;
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  type: ActivityType;
  timestamp: number;
}