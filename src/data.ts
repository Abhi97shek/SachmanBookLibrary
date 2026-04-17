import ielts15Img from './assets/ielts15.jpg';

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  category: 'IELTS' | 'PTE' | 'Spoken English';
  imageUrl: string;
  pages: number;
  rating: number;
  downloadSize: string;
  /** Google Drive share link — replace YOUR_FILE_ID with real IDs after uploading */
  driveUrl?: string;
}

export const bookCategories = ['All', 'IELTS', 'PTE', 'Spoken English'] as const;

export const books: Book[] = [
  {
    id: "ielts-1",
    title: "Cambridge IELTS Academic 15",
    author: "Marc Roche",
    description: "A comprehensive guide to cracking the IELTS exam with a band 8.0+. Includes practice tests and proven strategies.",
    category: "IELTS",
    imageUrl: ielts15Img,
    pages: 142,
    rating: 4.8,
    downloadSize: "12.4 MB",
    driveUrl: "https://drive.google.com/file/d/YOUR_FILE_ID_IELTS1/view"
  },
  {
    id: "ielts-2",
    title: "Vocabulary for IELTS Advanced",
    author: "Cambridge University Press",
    description: "Boost your lexical resource score with advanced vocabulary tailored for the IELTS writing and speaking modules.",
    category: "IELTS",
    imageUrl: "https://picsum.photos/seed/ielts22/400/600?blur=1",
    pages: 180,
    rating: 4.6,
    downloadSize: "8.1 MB",
    driveUrl: "https://drive.google.com/file/d/1xzr62_hccuz8SZbxCQpUsGy7Uenc8BVs/view?usp=drive_link"
  },
  {
    id: "pte-1",
    title: "PTE Academic Reading Practice",
    author: "Navjot Brar",
    description: "The official preparation material for PTE Academic. Includes realistic practice tests and scoring guides.",
    category: "PTE",
    imageUrl: "https://picsum.photos/seed/pte11/400/600?blur=1",
    pages: 250,
    rating: 4.7,
    downloadSize: "15.0 MB",
    driveUrl: "https://drive.google.com/file/d/YOUR_FILE_ID_PTE1/view"
  },
  {
    id: "pte-2",
    title: "Maximize Your PTE Score",
    author: "James Harrison",
    description: "Targeted strategies and templates for all four sections of the PTE Academic test. Perfect for aiming 79+.",
    category: "PTE",
    imageUrl: "https://picsum.photos/seed/pte22/400/600?blur=1",
    pages: 210,
    rating: 4.5,
    downloadSize: "9.2 MB",
    driveUrl: "https://drive.google.com/file/d/YOUR_FILE_ID_PTE2/view"
  },
  {
    id: "spoken-1",
    title: "Pronunciation in Use",
    author: "Mark Hancock",
    description: "A practical approach to spoken English focusing on everyday conversations and common idioms.",
    category: "Spoken English",
    imageUrl: "https://picsum.photos/seed/spoken11/400/600?blur=1",
    pages: 120,
    rating: 4.9,
    downloadSize: "5.5 MB",
    driveUrl: "https://drive.google.com/file/d/YOUR_FILE_ID_SPOKEN1/view"
  },
  {
    id: "spoken-2",
    title: "The Art of Public Speaking",
    author: "Dale Carnegie",
    description: "Master the art of expressing your ideas clearly and confidently in front of any audience.",
    category: "Spoken English",
    imageUrl: "https://picsum.photos/seed/spoken22/400/600?blur=1",
    pages: 280,
    rating: 4.8,
    downloadSize: "11.2 MB",
    driveUrl: "https://drive.google.com/file/d/YOUR_FILE_ID_SPOKEN2/view"
  },
  {
    id: "ielts-3",
    title: "The Official Cambridge Guide to IELTS",
    author: "Pauline Cullen, Amanda French, Vanessa Jakeman",
    description: "Tested formulas, tips and strategies to help you get a band 7.0+ in IELTS speaking.",
    category: "IELTS",
    imageUrl: "https://picsum.photos/seed/ielts33/400/600?blur=1",
    pages: 398,
    rating: 4.7,
    downloadSize: "6.8 MB",
    driveUrl: "https://drive.google.com/file/d/1O0_J1zg8J6kZimI-gdFPm2CsQi6OF97P/view?usp=drive_link"
  },
  {
    id: "pte-3",
    title: "PTE Reading Strategies",
    author: "Emma White",
    description: "Detailed breakdown of the most difficult reading question types in the PTE exam.",
    category: "PTE",
    imageUrl: "https://picsum.photos/seed/pte33/400/600?blur=1",
    pages: 130,
    rating: 4.4,
    downloadSize: "4.5 MB",
    driveUrl: "https://drive.google.com/file/d/YOUR_FILE_ID_PTE3/view"
  }
];
