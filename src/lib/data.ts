
import placeholderData from './placeholder-images.json';

const { placeholderImages } = placeholderData;

export type Comment = {
  id: number;
  user: {
    name: string;
    avatarImageId: string;
  };
  text: string;
  timestamp: string;
};


export type Movie = {
  id: number;
  title: string;
  description: string;
  posterImageId: string;
  videoUrl: string;
  genre: string;
  year: number;
  duration: string;
  comments: Comment[];
};

export type User = {
  name: string;
  email: string;
  avatarImageId: string;
};

export type Notification = {
  id: number;
  title: string;
  description: string;
  read: boolean;
};

export const genres = ['Romance', 'Drama', 'Horror', 'Slice of Life'];

export const movies: Movie[] = [
  {
    id: 1,
    title: 'Love in the Rainy Season',
    description:
      'A romantic story about two people who meet during the rainy season. A romantic drama full of conflict and deep feelings.',
    posterImageId: 'hero-cinta-musim-hujan',
    videoUrl: '/video1.MP4',
    genre: 'Romance',
    year: 2024,
    duration: '1h 55m',
    comments: [
      { id: 1, user: { name: "Rina", avatarImageId: "avatar-default" }, text: "So emotional watching this!", timestamp: "2 hours ago"},
      { id: 2, user: { name: "Joko", avatarImageId: "avatar-default" }, text: "The ending is amazing!", timestamp: "3 hours ago"},
    ]
  },
  {
    id: 2,
    title: 'Sunset at the Harbor',
    description: 'An old sailor reflects on his life as dusk falls on an old port full of memories.',
    posterImageId: 'movie-poster-1',
    videoUrl: '/video2.MP4',
    genre: 'Drama',
    year: 2022,
    duration: '1h 30m',
    comments: []
  },
  {
    id: 3,
    title: 'Echo in the Silent Valley',
    description: 'The adventure of a lost hiker who discovers an ancient secret in a remote valley.',
    posterImageId: 'movie-poster-2',
    videoUrl: '/video3.MP4',
    genre: 'Slice of Life',
    year: 2023,
    duration: '2h 10m',
    comments: []
  },
  {
    id: 4,
    title: 'Cursed Night',
    description: 'A group of teenagers is trapped in a haunted villa on a cursed night. Non-stop terror tests their courage.',
    posterImageId: 'movie-poster-3',
    videoUrl: '/video4.MP4',
    genre: 'Horror',
    year: 2021,
    duration: '1h 45m',
    comments: []
  },
  {
    id: 5,
    title: 'A Cup of Bitter Coffee',
    description: 'The story of a chance meeting in a coffee shop that changes the life perspective of two strangers.',
    posterImageId: 'movie-poster-4',
    videoUrl: '/video5.MP4',
    genre: 'Slice of Life',
    year: 2024,
    duration: '1h 40m',
    comments: []
  },
  {
    id: 6,
    title: 'Shadows of the Past',
    description: 'A detective must confront his past trauma while investigating a case similar to his personal tragedy.',
    posterImageId: 'movie-poster-5',
    videoUrl: '/video1.MP4',
    genre: 'Drama',
    year: 2023,
    duration: '2h 5m',
    comments: []
  },
  {
    id: 7,
    title: 'Footprints in the Sand',
    description: 'A touching family drama about a child\'s search for a father he never knew.',
    posterImageId: 'movie-poster-6',
    videoUrl: '/video2.MP4',
    genre: 'Drama',
    year: 2022,
    duration: '1h 50m',
    comments: []
  },
  {
    id: 8,
    title: 'Heartbreak Melody',
    description: 'The struggle of a street musician to achieve his dream in the harsh life of the capital city.',
    posterImageId: 'movie-poster-7',
    videoUrl: '/video3.MP4',
    genre: 'Romance',
    year: 2021,
    duration: '1h 35m',
    comments: []
  },
  {
    id: 9,
    title: 'Grandma\'s House',
    description: 'A school holiday turns into a nightmare when two grandchildren discover their grandmother is keeping a dark secret.',
    posterImageId: 'movie-poster-8',
    videoUrl: '/video4.MP4',
    genre: 'Horror',
    year: 2024,
    duration: '1h 28m',
    comments: []
  },
  {
    id: 10,
    title: 'Under the Jakarta Sky',
    description: 'A portrait of the lives of various layers of Jakarta society in one day full of unexpected events.',
    posterImageId: 'movie-poster-9',
    videoUrl: '/video5.MP4',
    genre: 'Slice of Life',
    year: 2022,
    duration: '2h 15m',
    comments: []
  },
  {
    id: 11,
    title: 'A Letter for You',
    description: 'A mysterious letter leads a woman on a love journey that transcends time.',
    posterImageId: 'movie-poster-10',
    videoUrl: '/video1.MP4',
    genre: 'Romance',
    year: 2023,
    duration: '1h 48m',
    comments: []
  },
];

export const user: User = {
  name: 'My Account',
  email: 'user@sopera.id',
  avatarImageId: 'avatar-default',
};

export const notifications: Notification[] = [
  {
    id: 1,
    title: 'New Recommendation!',
    description: 'The movie "Sunset at the Harbor" has been added to your watchlist.',
    read: false,
  },
  {
    id: 2,
    title: 'Subscription Expiring',
    description: 'Your premium subscription will expire in 3 days. Renew now!',
    read: false,
  },
  {
    id: 3,
    title: 'New Episode Available',
    description: 'Episode 5 of your favorite series is now available to watch.',
    read: true,
  },
];

export function getImageById(id: string) {
    return placeholderImages.find(img => img.id === id);
}

export function getMoviesByGenre(genre: string, limit: number = movies.length) {
  if (genre === 'For You') {
    return [...movies].sort(() => 0.5 - Math.random()).slice(0, limit);
  }
  return movies.filter(movie => movie.genre === genre).slice(0, limit);
}

export function searchMovies(query: string) {
  const lowerCaseQuery = query.toLowerCase();
  if (!lowerCaseQuery) return [];
  return movies.filter(movie => 
    movie.title.toLowerCase().includes(lowerCaseQuery) ||
    movie.genre.toLowerCase().includes(lowerCaseQuery) ||
    movie.year.toString().includes(lowerCaseQuery)
  );
}
