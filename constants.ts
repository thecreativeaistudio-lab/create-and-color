import { ActivityType, ArtStyle, DetailLevel, CreationMode, PageSize, BorderStyle, Ethnicity, Mood } from './types';

export const ACTIVITY_OPTIONS = Object.values(ActivityType);
export const STYLE_OPTIONS = Object.values(ArtStyle);
export const DETAIL_OPTIONS = Object.values(DetailLevel);
export const SIZE_OPTIONS = Object.values(PageSize);
export const MODE_OPTIONS = Object.values(CreationMode);
export const BORDER_OPTIONS = Object.values(BorderStyle);
export const ETHNICITY_OPTIONS = Object.values(Ethnicity);
export const MOOD_OPTIONS = Object.values(Mood);

export const ACTIVITY_TEMPLATES: Record<ActivityType, string[]> = {
  [ActivityType.Coloring]: [
    "A magical forest with fairies and mushrooms",
    "Cute dinosaurs having a picnic",
    "Underwater coral reef with tropical fish",
    "Space astronaut exploring a new planet",
    "Mandala flower garden pattern",
    "Medieval castle with a friendly dragon",
    "Farm animals playing in a barn",
    "Robots building a futuristic city"
  ],
  [ActivityType.Maze]: [
    "Help the pirate find the buried treasure chest",
    "Guide the rabbit to the carrot patch",
    "Help the astronaut return to the rocket ship",
    "A mouse finding cheese in a kitchen",
    "A knight reaching the castle tower",
    "A bee flying back to the hive",
    "A race car driving to the finish line",
    "A diver swimming to the sunken ship"
  ],
  [ActivityType.WordSearch]: [
    "Summer Vacation (Beach, Sun, Sand, Ice Cream)",
    "Back to School (Pencil, Book, Teacher, Desk)",
    "Zoo Animals (Lion, Tiger, Bear, Zebra)",
    "Solar System (Mars, Venus, Earth, Saturn)",
    "Fruits and Vegetables",
    "Sports and Games",
    "Holidays and Celebrations",
    "Musical Instruments"
  ],
  [ActivityType.DotToDot]: [
    "A cute puppy playing with a ball",
    "A flying butterfly",
    "A sailing boat on the ocean",
    "A roaring T-Rex",
    "A magical unicorn",
    "A christmas tree with star",
    "A birthday cake with candles",
    "A friendly dolphin jumping"
  ],
  [ActivityType.SpotDifference]: [
    "Two messy bedrooms with toys",
    "A picnic scene in the park",
    "Aliens landing in a backyard",
    "A busy city street",
    "Animals in the jungle",
    "A bakery display window",
    "Under the sea mermaid party",
    "Winter snow day fun"
  ],
  [ActivityType.Crossword]: [
    "Opposites (Hot/Cold, Up/Down)",
    "Animal Sounds",
    "Colors and Shapes",
    "Capital Cities",
    "Types of Food",
    "Weather Terms",
    "Jobs and Professions",
    "Transportation methods"
  ],
  [ActivityType.Tracing]: [
    "Alphabet A-Z with animals",
    "Numbers 1-10 with fruit counters",
    "Basic shapes (Circle, Square, Triangle)",
    "Cursive writing practice lines",
    "Trace the path of the butterfly",
    "Connect the train cars",
    "Draw the other half of the face",
    "Simple words (Cat, Dog, Sun)"
  ],
  [ActivityType.Sudoku]: [
    "Classic Numbers (Easy)",
    "Fruit shapes (Apple, Banana, Grape, Orange)",
    "Geometric shapes (Circle, Square, Triangle, Star)",
    "Planets and Stars symbols",
    "Farm animals icons",
    "Weather symbols (Sun, Cloud, Rain, Snow)",
    "Colored gem stones",
    "Classic Numbers (Hard)"
  ],
  [ActivityType.HiddenPictures]: [
    "A busy kitchen with hidden utensils",
    "A forest campsite with hidden animals",
    "A toy store shelf with hidden candy",
    "A classroom with hidden numbers",
    "A beach scene with hidden shells",
    "A garden with hidden bugs",
    "A pirate ship with hidden coins",
    "A space station with hidden stars"
  ]
};