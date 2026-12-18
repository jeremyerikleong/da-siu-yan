import type { VillainOption } from '../types';

export const VILLAIN_OPTIONS: VillainOption[] = [
    {
        id: 'gossip',
        nameId: 'M00020',
        roleId: 'M00021',
        renderPaperDoll: () => (
            <svg viewBox="0 0 64 80" className="w-12 h-14 overflow-visible">
                <path
                    d="M32 6 C22 6 16 12 16 20 C16 25 19 29 24 31 L20 35 L27 32 C29 33 30 33 32 33 C42 33 48 27 48 20 C48 12 42 6 32 6 Z M22 36 L10 46 L14 50 L23 43 L22 62 L17 75 L23 76 L29 60 L35 60 L41 76 L47 75 L42 62 L41 43 L50 50 L54 46 L42 36 Z"
                    fill="#fef3c7"
                    stroke="#0f172a"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                />
                <circle cx="27" cy="18" r="2" fill="#0f172a" />
                <circle cx="37" cy="18" r="2" fill="#0f172a" />
                <ellipse cx="32" cy="25" rx="4" ry="3" fill="#dc2626" />
            </svg>
        ),
    },
    {
        id: 'bootlicker',
        nameId: 'M00022',
        roleId: 'M00023',
        renderPaperDoll: () => (
            <svg viewBox="0 0 64 80" className="w-12 h-14 overflow-visible">
                <path
                    d="M36 10 C28 10 23 16 23 23 C23 30 28 35 36 35 C44 35 49 30 49 23 C49 16 44 10 36 10 Z M26 37 L12 42 L11 48 L25 46 L21 63 L14 75 L20 77 L28 62 L34 62 L39 77 L45 75 L40 62 L42 46 L52 52 L55 47 L42 37 Z"
                    fill="#fde68a"
                    stroke="#0f172a"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                />
                <path d="M29 21 Q32 18 35 21" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
                <path d="M38 21 Q41 18 44 21" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
                <path d="M31 27 Q36 33 42 27 Z" fill="#dc2626" />
            </svg>
        ),
    },
    {
        id: 'rumor',
        nameId: 'M00024',
        roleId: 'M00025',
        renderPaperDoll: () => (
            <svg viewBox="0 0 64 80" className="w-12 h-14 overflow-visible">
                <path
                    d="M17 15 C12 15 10 20 12 24 C13 27 16 28 19 27 C21 32 26 35 32 35 C38 35 43 32 45 27 C48 28 51 27 52 24 C54 20 52 15 47 15 C45 10 39 7 32 7 C25 7 19 10 17 15 Z M23 37 L11 48 L15 52 L24 44 L23 62 L18 75 L24 76 L30 60 L34 60 L40 76 L46 75 L41 62 L40 44 L49 52 L53 48 L41 37 Z"
                    fill="#fef3c7"
                    stroke="#0f172a"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                />
                <circle cx="27" cy="20" r="2.5" fill="#0f172a" />
                <circle cx="37" cy="20" r="2.5" fill="#0f172a" />
                <circle cx="32" cy="28" r="2.5" fill="#dc2626" />
            </svg>
        ),
    },
    {
        id: 'bad-boss',
        nameId: 'M00026',
        roleId: 'M00027',
        renderPaperDoll: () => (
            <svg viewBox="0 0 64 80" className="w-12 h-14 overflow-visible">
                <path
                    d="M21 8 L25 14 L32 9 L39 14 L43 8 L45 21 C45 29 40 34 32 34 C24 34 19 29 19 21 Z M17 36 L8 49 L14 52 L20 44 L20 63 L16 76 L23 76 L29 61 L35 61 L41 76 L48 76 L44 63 L44 44 L50 52 L56 49 L47 36 Z"
                    fill="#fed7aa"
                    stroke="#0f172a"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                />
                <path d="M24 19 L30 22 M40 19 L34 22" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M27 29 Q32 25 37 29" fill="none" stroke="#dc2626" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        id: 'ex',
        nameId: 'M00028',
        roleId: 'M00029',
        renderPaperDoll: () => (
            <svg viewBox="0 0 64 80" className="w-12 h-14 overflow-visible">
                <path
                    d="M32 8 C24 8 19 14 19 22 C19 29 24 35 32 35 C40 35 45 29 45 22 C45 14 40 8 32 8 Z M23 37 L11 49 L15 53 L24 44 L23 62 L18 75 L24 76 L30 60 L34 60 L40 76 L46 75 L41 62 L40 44 L49 53 L53 49 L41 37 Z"
                    fill="#fecdd3"
                    stroke="#0f172a"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                />
                <line x1="25" y1="20" x2="29" y2="20" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="35" y1="20" x2="39" y2="20" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
                <path
                    d="M32 45 C29 42 25 44 26 48 C27 51 32 55 32 55 C32 55 37 51 38 48 C39 44 35 42 32 45 Z"
                    fill="#dc2626"
                />
            </svg>
        ),
    },
    {
        id: 'bad-luck',
        nameId: 'M00030',
        roleId: 'M00031',
        renderPaperDoll: () => (
            <svg viewBox="0 0 64 80" className="w-12 h-14 overflow-visible">
                <path
                    d="M21 11 C18 11 16 9 17 6 C18 3 22 2 25 4 C28 1 36 1 39 4 C42 2 46 3 47 6 C48 9 46 11 43 11 Z"
                    fill="#475569"
                    stroke="#0f172a"
                    strokeWidth="2"
                    strokeLinejoin="round"
                />
                <path
                    d="M32 14 C25 14 20 19 20 26 C20 33 25 38 32 38 C39 38 44 33 44 26 C44 19 39 14 32 14 Z M23 40 L11 51 L15 55 L24 47 L23 64 L18 76 L24 77 L30 62 L34 62 L40 77 L46 76 L41 64 L40 47 L49 55 L53 51 L41 40 Z"
                    fill="#e2e8f0"
                    stroke="#0f172a"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                />
                <path d="M25 22 L29 26 M29 22 L25 26" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
                <path d="M35 22 L39 26 M39 22 L35 26" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
                <path
                    d="M27 32 Q29.5 29 32 32 T37 32"
                    fill="none"
                    stroke="#0f172a"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
                <path
                    d="M33 44 L28 52 L32 52 L30 59 L37 50 L33 50 Z"
                    fill="#facc15"
                    stroke="#0f172a"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                />
            </svg>
        ),
    },
];