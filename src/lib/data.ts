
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

export const genres = ['Romantis', 'Drama', 'Horor', 'Slice of Life'];

export const movies: Movie[] = [
  {
    id: 1,
    title: 'Cinta di Musim Hujan',
    description:
      'Kisah romantis tentang dua insan yang dipertemukan saat musim hujan. Drama romantis yang penuh dengan konflik dan perasaan mendalam.',
    posterImageId: 'hero-cinta-musim-hujan',
    videoUrl: '/video1.MP4',
    genre: 'Romantis',
    year: 2024,
    duration: '1j 55m',
    comments: [
      { id: 1, user: { name: "Rina", avatarImageId: "avatar-default" }, text: "Baper banget nontonnya!", timestamp: "2 jam lalu"},
      { id: 2, user: { name: "Joko", avatarImageId: "avatar-default" }, text: "Endingnya aaaaa!", timestamp: "3 jam lalu"},
    ]
  },
  {
    id: 2,
    title: 'Senja di Pelabuhan',
    description: 'Seorang pelaut tua merenungkan kehidupannya saat senja tiba di pelabuhan tua yang penuh kenangan.',
    posterImageId: 'movie-poster-1',
    videoUrl: '/video2.MP4',
    genre: 'Drama',
    year: 2022,
    duration: '1j 30m',
    comments: []
  },
  {
    id: 3,
    title: 'Gema di Lembah Sunyi',
    description: 'Petualangan seorang pendaki yang tersesat dan menemukan sebuah rahasia kuno di lembah terpencil.',
    posterImageId: 'movie-poster-2',
    videoUrl: '/video3.MP4',
    genre: 'Slice of Life',
    year: 2023,
    duration: '2j 10m',
    comments: []
  },
  {
    id: 4,
    title: 'Malam Terkutuk',
    description: 'Sekelompok remaja terjebak di sebuah villa angker pada malam Jumat Kliwon. Teror tak henti-hentinya menguji keberanian mereka.',
    posterImageId: 'movie-poster-3',
    videoUrl: '/video4.MP4',
    genre: 'Horor',
    year: 2021,
    duration: '1j 45m',
    comments: []
  },
  {
    id: 5,
    title: 'Secangkir Kopi Pahit',
    description: 'Kisah pertemuan tak sengaja di sebuah kedai kopi yang mengubah pandangan hidup dua orang asing.',
    posterImageId: 'movie-poster-4',
    videoUrl: '/video5.MP4',
    genre: 'Slice of Life',
    year: 2024,
    duration: '1j 40m',
    comments: []
  },
  {
    id: 6,
    title: 'Bayang-Bayang Masa Lalu',
    description: 'Seorang detektif harus menghadapi trauma masa lalunya saat menyelidiki kasus yang mirip dengan tragedi pribadinya.',
    posterImageId: 'movie-poster-5',
    videoUrl: '/video1.MP4',
    genre: 'Drama',
    year: 2023,
    duration: '2j 05m',
    comments: []
  },
  {
    id: 7,
    title: 'Jejak Langkah di Pasir',
    description: 'Sebuah drama keluarga yang mengharukan tentang pencarian seorang anak terhadap ayah yang tak pernah ia kenal.',
    posterImageId: 'movie-poster-6',
    videoUrl: '/video2.MP4',
    genre: 'Drama',
    year: 2022,
    duration: '1j 50m',
    comments: []
  },
  {
    id: 8,
    title: 'Melodi Patah Hati',
    description: 'Perjuangan seorang musisi jalanan untuk meraih mimpinya di tengah kerasnya kehidupan ibukota.',
    posterImageId: 'movie-poster-7',
    videoUrl: '/video3.MP4',
    genre: 'Romantis',
    year: 2021,
    duration: '1j 35m',
    comments: []
  },
  {
    id: 9,
    title: 'Rumah Nenek',
    description: 'Liburan sekolah berubah menjadi mimpi buruk ketika dua cucu menemukan bahwa nenek mereka menyimpan rahasia kelam.',
    posterImageId: 'movie-poster-8',
    videoUrl: '/video4.MP4',
    genre: 'Horor',
    year: 2024,
    duration: '1j 28m',
    comments: []
  },
  {
    id: 10,
    title: 'Di Bawah Langit Jakarta',
    description: 'Potret kehidupan berbagai lapisan masyarakat Jakarta dalam satu hari yang penuh peristiwa tak terduga.',
    posterImageId: 'movie-poster-9',
    videoUrl: '/video5.MP4',
    genre: 'Slice of Life',
    year: 2022,
    duration: '2j 15m',
    comments: []
  },
  {
    id: 11,
    title: 'Surat Untukmu',
    description: 'Sebuah surat misterius membawa seorang wanita pada perjalanan cinta yang melintasi waktu.',
    posterImageId: 'movie-poster-10',
    videoUrl: '/video1.MP4',
    genre: 'Romantis',
    year: 2023,
    duration: '1j 48m',
    comments: []
  },
];

export const user: User = {
  name: 'Akun Saya',
  email: 'user@sopera.id',
  avatarImageId: 'avatar-default',
};

export const notifications: Notification[] = [
  {
    id: 1,
    title: 'Rekomendasi Baru!',
    description: 'Film "Senja di Pelabuhan" telah ditambahkan ke daftar tontonan Anda.',
    read: false,
  },
  {
    id: 2,
    title: 'Langganan Akan Berakhir',
    description: 'Langganan premium Anda akan berakhir dalam 3 hari. Perbarui sekarang!',
    read: false,
  },
  {
    id: 3,
    title: 'Episode Baru Tersedia',
    description: 'Episode 5 dari serial favoritmu sudah bisa ditonton.',
    read: true,
  },
];

export function getImageById(id: string) {
    return placeholderImages.find(img => img.id === id);
}

export function getMoviesByGenre(genre: string, limit: number = movies.length) {
  if (genre === 'Untuk Kamu') {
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
