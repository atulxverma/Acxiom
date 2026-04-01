export interface Book {
  id: string;
  name: string;
  author: string;
  category: string;
  type: 'Book' | 'Movie';
  available: boolean;
}

export const booksDatabase: Book[] = [
  { id: '1', name: 'Godan', author: 'Premchand', category: 'Fiction', type: 'Book', available: true },
  { id: '2', name: 'Discovery of India', author: 'J.L. Nehru', category: 'History', type: 'Book', available: true },
  { id: '3', name: 'Atomic Habits', author: 'James Clear', category: 'Self-Help', type: 'Book', available: false },
  { id: '4', name: 'Harry Potter', author: 'J.K. Rowling', category: 'Fiction', type: 'Book', available: true },
  { id: '5', name: 'Gitanjali', author: 'Rabindranath Tagore', category: 'Poetry', type: 'Book', available: true },
  { id: '6', name: '3 Idiots', author: 'Rajkumar Hirani', category: 'Comedy', type: 'Movie', available: true },
];