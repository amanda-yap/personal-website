// Films from my Letterboxd diary (letterboxd.com/amandayap), newest first.
export type Film = {
    title: string;
    director: string;
    /** Year the film came out. */
    released?: number;
    /** When you watched it, as YYYY-MM-DD. */
    watched?: string;
    note?: string;
};

export const films: Film[] = [
    { title: 'Sunset Boulevard', director: 'Billy Wilder', released: 1950, watched: '2026-11-29' },
    { title: 'Roofman', director: 'Derek Cianfrance', released: 2025, watched: '2026-11-21' },
    { title: '12 Angry Men', director: 'Sidney Lumet', released: 1957, watched: '2026-11-14' },
    { title: 'Tony', director: 'Matt Johnson', released: 2026, watched: '2026-10-25' },
    { title: 'Coyote vs. Acme', director: 'Dave Green', released: 2026, watched: '2026-09-18' },
    { title: 'Nine to Five', director: 'Colin Higgins', released: 1980, watched: '2026-09-05' },
    { title: 'The Invite', director: 'Olivia Wilde', released: 2026, watched: '2026-08-31' },
    { title: 'The Secret World of Arrietty', director: 'Hiromasa Yonebayashi', released: 2010, watched: '2026-08-28' },
    { title: 'Spider-Man: Brand New Day', director: 'Destin Daniel Cretton', released: 2026, watched: '2026-08-09' },
    { title: 'Before Sunset', director: 'Richard Linklater', released: 2004, watched: '2026-07-19' },
    { title: 'Napoleon Dynamite', director: 'Jared Hess', released: 2004, watched: '2026-07-06' },
];

export function formatWatched(date?: string): string | undefined {
    if (!date) return undefined;
    const d = new Date(date + 'T00:00:00');
    if (isNaN(d.getTime())) return undefined;
    return 'Watched ' + d.toLocaleDateString('en-NZ', { day: 'numeric', month: 'short', year: 'numeric' });
}
