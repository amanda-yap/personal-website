// Books I've read, from my Goodreads Year in Books.
// Newest first within each year. Add `note` for anything you want to say about a book.
export type Book = {
    title: string;
    author: string;
    /** The year you finished it. */
    year: number;
    /** A sentence or two on what you thought of it. */
    note?: string;
};

export const books: Book[] = [
    // 2026
    { title: 'The Odyssey', author: 'Homer', year: 2026 },
    { title: 'Careless People', author: 'Sarah Wynn-Williams', year: 2026 },
    { title: 'Heart the Lover', author: 'Lily King', year: 2026 },
    { title: 'The Humans', author: 'Matt Haig', year: 2026 },
    { title: 'Klara and the Sun', author: 'Kazuo Ishiguro', year: 2026 },
    { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis', year: 2026 },
    { title: 'I Who Have Never Known Men', author: 'Jacqueline Harpman', year: 2026 },
    { title: 'Mrs. Dalloway', author: 'Virginia Woolf', year: 2026 },
    { title: 'A Tale of Two Cities', author: 'Charles Dickens', year: 2026 },
    { title: 'Howl\'s Moving Castle', author: 'Diana Wynne Jones', year: 2026 },
    { title: 'Small Things Like These', author: 'Claire Keegan', year: 2026 },
    { title: 'Intermezzo', author: 'Sally Rooney', year: 2026 },
    { title: 'Animal Farm', author: 'George Orwell', year: 2026 },
    { title: 'The Phantom of the Opera', author: 'Gaston Leroux', year: 2026 },
    { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', year: 2026 },
    { title: 'The Iliad', author: 'Homer', year: 2026 },
    { title: 'The Professor', author: 'Charlotte Brontë', year: 2026 },

    // 2025
    { title: 'The Portrait of a Lady', author: 'Henry James', year: 2025 },
    { title: 'Persuasion', author: 'Jane Austen', year: 2025 },
    { title: 'Frankenstein', author: 'Mary Wollstonecraft Shelley', year: 2025 },
    { title: 'Emma', author: 'Jane Austen', year: 2025 },
    { title: 'When the Wind Blows', author: 'James Patterson', year: 2025 },
    { title: 'Sense and Sensibility', author: 'Jane Austen', year: 2025 },
    { title: 'The Secret History', author: 'Donna Tartt', year: 2025 },
    { title: 'The Picture of Dorian Gray', author: 'Oscar Wilde', year: 2025 },
    { title: 'Wuthering Heights', author: 'Emily Brontë', year: 2025 },
    { title: 'Mansfield Park', author: 'Jane Austen', year: 2025 },
    { title: 'White Nights', author: 'Fyodor Dostoevsky', year: 2025 },
    { title: 'Northanger Abbey', author: 'Jane Austen', year: 2025 },
    { title: 'East of Eden', author: 'John Steinbeck', year: 2025 },
    { title: 'Pride and Prejudice', author: 'Jane Austen', year: 2025 },
];

/** Newest year first; order within a year is kept as written above. */
export const sortedBooks = [...books].sort((a, b) => b.year - a.year);

// Spine heights and tones cycle so the shelf looks natural but stays the same between builds.
// Widths aren't set: each spine is as wide as its title and author need.
const heights = [204, 192, 214, 198, 210, 188, 206, 196];
const tones = [0, 1, 0, 0, 1, 0, 1, 1, 0, 1];
// Some books lean, by different amounts and in either direction: negative leans left onto the
// book before, positive leans right onto the book after. The pattern is irregular on purpose,
// and leaning books are never next to each other.
const leans = [0, 0, 0, -6, 0, 0, 7, 0, 0, 0, -10, 0, 0, 5, 0, 0, 0, -4, 0, 9, 0, 0, 0, -7, 0, 0, 6, 0];

export function spineStyle(i: number, book: Book) {
    const base = heights[i % heights.length];
    const h = book.title.length > 22 ? Math.max(base, 228) : base;
    const lean = leans[i % leans.length];
    // Room beside a leaning book so its top just rests on its neighbour.
    const room = Math.ceil(h * Math.sin((Math.abs(lean) * Math.PI) / 180));
    return {
        h,
        tone: tones[i % tones.length],
        lean,
        gapBefore: lean < 0 ? room : 0,
        gapAfter: lean > 0 ? room : 0,
    };
}
