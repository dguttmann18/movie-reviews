import { MovieRow } from '../models/movie-row.model';

export const movieHeadings: string[] = [
  "ID",
  "Title",
  "Year",
  "Watched",
  "Rating"
];

export const movieRows: MovieRow[] = [
  {
    id: 1,
    title: 'Tuner',
    year: 2025,
    watched: new Date('2026-05-29'),
    rating: 7.0,
  },
  {
    id: 2,
    title: 'The Shawshank Redemption',
    year: 1994,
    watched: new Date('2020-01-03'),
    rating: 8.5,
  },
  {
    id: 3,
    title: 'The Prestige',
    year: 2006,
    watched: new Date('2017-08-14'),
    rating: 8.0,
  },
  {
    id: 4,
    title: 'Men in Black III',
    year: 2012,
    watched: new Date('2013-04-12'),
    rating: 7.5,
  },
  {
    id: 5,
    title: 'Oz: the Great and Powerful',
    year: 2013,
    watched: new Date('2014-05-29'),
    rating: 6.5,
  },
  {
    id: 6,
    title: 'Saving Mr Banks',
    year: 2014,
    watched: new Date('2014-09-04'),
    rating: 7.0,
  },
  {
    id: 7,
    title: 'Harry Potter and the Deathly Hallows: Part 1',
    year: 2010,
    watched: new Date('2010-07-10'),
    rating: 6.5,
  },
  {
    id: 8,
    title: 'The Wolf of Wall Street',
    year: 2013,
    watched: new Date('2014-02-24'),
    rating: 7.5,
  },
  {
    id: 9,
    title: "What's Eating Gilbert Grape?",
    year: 1993,
    watched: new Date('2014-06-16'),
    rating: 7.5,
  },
  {
    id: 10,
    title: 'Spiderman 2',
    year: 2004,
    watched: new Date('2004-05-29'),
    rating: 7.0,
  },
];
