import PixelArt from '../PixelArt/PixelArt';

const COLOURS = { k: '#120d14', p: '#8d7bd6', u: '#5f50a3', g: '#ffd9d2', c: '#d9d3ea', n: '#0a1230', y: 'var(--primary-alt)' };

// A robot cat, one letter per pixel
const ROWS = [
    '.k............k...',
    'kpk..........kpk..',
    'kppk........kppk..',
    'kpgpk......kpgpk..',
    'kpggpkkkkkkpggpk..',
    'kppppppppppppppk..',
    'kppppppppppppppk..',
    'kpnnnnnnnnnnnnpk..',
    'kpnnynnnnnnynnpk..',
    'kpnynynnnnynynpk..',
    'kpnnnnynnynnnnpk..',
    'kpnnnnnyynnnnnpkk.',
    'kpnnnnnnnnnnnnpppk',
    'kpnnnnnnnnnnnnpppk',
    'kuuuuuuuuuuuuuuppk',
    '.kkkkkkkkkkkkkppk.',
    '...kpppyypppkkppk.',
    '...kppccccppkppk..',
    '...kppccccppkppk..',
    '...kppccccppkkk...',
    '..kuuuukkuuuuk....',
    '..kuuuukkuuuuk....',
    '...kkkk..kkkk.....',
];

const DevBit = ({ className }) => (
    <PixelArt rows={ROWS} colours={COLOURS} className={className}>
        <path className="sprite-blink" d="M3 8h3v1h-3zM10 8h3v1h-3z" fill={COLOURS.n} />
    </PixelArt>
);

export default DevBit;
