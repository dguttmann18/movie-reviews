import { MovieReview } from '../models/review.model';

export const companies: string[] = [
  "Saul",
  "Carys",
  "Holly",
  "Abbi",
  "Danny",
  "Barry"
];

export const locations: string[] = [
  "Cavendish",
  "V&A Waterfront",
  "Blue Route Mall",
  "The Labia"
];

export const movieReviews: MovieReview[] = [
  {
    movieId: 1,
    title: 'Midnight Signal',
    yearOfRelease: 2024,
    dateOfViewing: new Date('2026-01-14'),
    rating: 4.5,
    companyList: ['Maya Thompson', 'Daniel Brooks'],
    location: 'Cape Town',
    review:
      'Sunny Dancer is a coming-of-age comedy-drama romance centred on a group of teenagers spending their summer at a chemo recovery camp. Set in a classic holiday camp environment, the story follows Ivy, who is dropped off by her parents and forced to adapt to camp life. Initially resistant and rebellious towards authority, she soon finds a group of peers she can relate to, gradually working through her anger and finding romance along the way.\n\n' +
      '\n' +
      'Unfolding over four weeks, the film charts the youngsters as they bond, participate in camp activities, and discover common ground. While much of the young ensemble is relatively unknown, they deliver strong performances across the board. Bella Ramsey anchors the film as Ivy, effortlessly immersing herself in the role and capturing the emotional weight of her character with raw, lived-in authenticity.\n' +
      '\n' +
      'She is well supported by the enigmatic and effervescent Daniel Quinn Toye as Jake, her love interest, as well as Ruby Stokes as Ella, a teenager determined to lose her virginity who sets her sights on several campmates and an instructor. This reckless youthfulness and sexual awakening form a core thematic pillar of the narrative, while established actors such as Neil Patrick Harris, Jessica Gunning and James Norton round out the adult presence with steady support. While intermittent, Harris delivers one of his best dramatic performances in recent memory.\n' +
      '\n' +
      'A breezy charm and free-spirited attitude drive the dramedy, capturing an indie sensibility akin to Sing Street through its youthful rebellion and vibrant soundtrack – complete with an infectious, memorable dance routine set to the Scissor Sisters. Framed almost like a camp diary, the film highlights key moments in the group’s evolving dynamics. Beneath the sunny exterior lies a poignant awareness of their shared predicament, grief over lost campmates and the quiet reality of their illness. This shared bond creates an emotional undertow that enriches the situational comedy.\n' +
      '\n' +
      'sunny dancer film\n' +
      '\n' +
      '“Lean on me, kid.”\n' +
      '\n' +
      'Balancing joyful exuberance with deep-seated grief, Sunny Dancer explores a wide emotional spectrum, grounded by sharp writing and naturalistic dialogue. Director George Jaques strikes an upbeat, spirited tone, making the experience feel as intimate as pages torn from a personal journal.\n' +
      '\n' +
      'Echoing films like 50/50, Sunny Dancer is essentially a hang out movie that injects warmth, wit and energy into a heavy subject. While one might question the sheer lack of adult supervision at a medical recovery camp, the narrative asks you to embrace the freedom of its premise.\n' +
      '\n' +
      'A late narrative pivot leans briefly into quirky, Napoleon Dynamite-style humour before shifting into the poignant emotional weight reminiscent of The Fault in Our Stars. Though the transition borders on gimmicky, it never derails the film’s momentum. Ultimately, Sunny Dancer is a heartfelt, life-affirming character portrait that captures the fragility of life, the beauty of the present and the vital importance of human connection.',
  },
  {
    movieId: 2,
    title: 'The Last Horizon',
    yearOfRelease: 2023,
    dateOfViewing: new Date('2026-02-03'),
    rating: 3.5,
    companyList: ['James Carter', 'Sophie Williams', 'Saul Stein', 'Beverly Stein'],
    location: 'Johannesburg',
    review:
      'Beautiful visuals and an ambitious story, although the middle section feels a little slow.',
  },
  {
    movieId: 3,
    title: 'Paper Moons',
    yearOfRelease: 2025,
    dateOfViewing: new Date('2026-02-18'),
    rating: 4,
    companyList: ['Olivia Bennett', 'Ethan Parker'],
    location: 'Durban',
    review: 'A charming character-driven drama with memorable performances and plenty of warmth.',
  },
  {
    movieId: 4,
    title: 'Neon District',
    yearOfRelease: 2022,
    dateOfViewing: new Date('2026-03-01'),
    rating: 3,
    companyList: ['Lucas Morgan', 'Ava Mitchell'],
    location: 'Pretoria',
    review:
      'Stylish and energetic, but the plot relies a bit too heavily on familiar science-fiction ideas.',
  },
  {
    movieId: 5,
    title: 'Echoes of Summer',
    yearOfRelease: 2024,
    dateOfViewing: new Date('2026-03-12'),
    rating: 4.5,
    companyList: ['Noah Anderson'],
    location: 'Stellenbosch',
    review:
      'A beautiful coming-of-age story that manages to be nostalgic without becoming sentimental.',
  },
  {
    movieId: 6,
    title: 'Clockwork Hearts',
    yearOfRelease: 2025,
    dateOfViewing: new Date('2026-03-27'),
    rating: 5,
    companyList: ['Emma Richardson', 'William Turner'],
    location: 'Cape Town',
    review:
      'Inventive, funny and genuinely moving. One of those films that gets better the more you think about it.',
  },
  {
    movieId: 7,
    title: 'Seven Miles North',
    yearOfRelease: 2021,
    dateOfViewing: new Date('2026-04-08'),
    rating: 3,
    companyList: ['Benjamin Scott', 'Grace Walker'],
    location: 'Gqeberha',
    review:
      'A solid adventure film with some great scenery, though the characters could have used more development.',
  },
  {
    movieId: 8,
    title: 'Static Dreams',
    yearOfRelease: 2023,
    dateOfViewing: new Date('2026-04-21'),
    rating: 2.5,
    companyList: ['Henry Adams', 'Chloe Evans'],
    location: 'Bloemfontein',
    review:
      'The concept is interesting, but the uneven dialogue and rushed conclusion hold it back.',
  },
  {
    movieId: 9,
    title: 'The Orchard House',
    yearOfRelease: 2020,
    dateOfViewing: new Date('2026-05-05'),
    rating: 4,
    companyList: ['Jack Wilson', 'Isabella Moore'],
    location: 'Franschhoek',
    review:
      'A quiet and thoughtful family drama with gorgeous cinematography and a wonderful soundtrack.',
  },
  {
    movieId: 10,
    title: 'Orbitfall',
    yearOfRelease: 2025,
    dateOfViewing: new Date('2026-05-19'),
    rating: 4.5,
    companyList: ['Alexander Harris', 'Mia Collins'],
    location: 'Cape Town',
    review: 'Big ideas, spectacular effects and a surprisingly intimate story at its core.',
  },
  {
    movieId: 11,
    title: 'Laughing in Reverse',
    yearOfRelease: 2022,
    dateOfViewing: new Date('2026-06-02'),
    rating: 3.5,
    companyList: ['Samuel Cooper', 'Ella Richardson'],
    location: 'Durban',
    review:
      'An entertaining comedy with a few genuinely hilarious moments, even if some jokes miss the mark.',
  },
  {
    movieId: 12,
    title: 'Ashes Underwater',
    yearOfRelease: 2024,
    dateOfViewing: new Date('2026-06-17'),
    rating: 4,
    companyList: ['Matthew Clark', 'Lily Stewart'],
    location: 'East London',
    review:
      "Moody, mysterious and beautifully shot. The slow pace won't suit everyone, but it worked for me.",
  },
  {
    movieId: 13,
    title: "Tomorrow's Map",
    yearOfRelease: 2023,
    dateOfViewing: new Date('2026-07-04'),
    rating: 3,
    companyList: ['David Phillips', 'Amelia Ward'],
    location: 'Johannesburg',
    review: 'A fun time-travel adventure with an entertaining premise and a few clever twists.',
  },
  {
    movieId: 14,
    title: 'Glass Rivers',
    yearOfRelease: 2025,
    dateOfViewing: new Date('2026-07-16'),
    rating: 4.5,
    companyList: ['Christopher Hughes', 'Sophia Martin'],
    location: 'Knysna',
    review:
      'Gorgeous and melancholic, with excellent performances and a story that stays with you.',
  },
  {
    movieId: 15,
    title: 'The Forgotten Frequency',
    yearOfRelease: 2021,
    dateOfViewing: new Date('2026-08-01'),
    rating: 2,
    companyList: ['Andrew Foster'],
    location: 'Pretoria',
    review: 'An intriguing mystery that unfortunately loses focus in the final act.',
  },
  {
    movieId: 16,
    title: 'Wildflower Season',
    yearOfRelease: 2024,
    dateOfViewing: new Date('2026-08-14'),
    rating: 5,
    companyList: ['Thomas Murphy', 'Charlotte Hayes'],
    location: 'Cape Town',
    review:
      'Wonderful from beginning to end. Beautifully written, perfectly cast and surprisingly funny.',
  },
  {
    movieId: 17,
    title: 'Concrete Skies',
    yearOfRelease: 2022,
    dateOfViewing: new Date('2026-08-20'),
    rating: 3.5,
    companyList: ['Robert King', 'Emily Watson'],
    location: 'Johannesburg',
    review: 'A gritty urban drama with strong cinematography and an impressive lead performance.',
  },
  {
    movieId: 18,
    title: 'Stars Beyond the Sea',
    yearOfRelease: 2025,
    dateOfViewing: new Date('2026-08-27'),
    rating: 4,
    companyList: ['Jonathan Reed', 'Sophie Bennett'],
    location: 'Mossel Bay',
    review:
      'A heartfelt science-fiction film that focuses more on its characters than its spectacle.',
  },
];

