import PixelArt from '../PixelArt/PixelArt';
import './Dog.css';

const COLOURS = { k: '#120d14', c: '#fff1d6', d: '#c67f3f', p: '#ffc2b3', r: '#ef6f7a', w: '#fff', y: 'var(--primary-alt)' };

// A friendly dog with a little antenna, one letter per pixel. His collar follows the chosen class.
const ROWS = [
    '........yy........',
    '.....kkkkkkkk.....',
    '..kkkcccccccckkk..',
    '.kddccccccccccddk.',
    'kdddccccccccccdddk',
    'kdddcwkccccwkcdddk',
    'kdddckkcccckkcdddk',
    'kdddckkcccckkcdddk',
    'kdddccccccccccdddk',
    'kdddpccckkcccpdddk',
    'kdddpckckkckcpdddk',
    '.kkkcckkcckkcckkk.',
    '...kccccrrcccck...',
    '....kcccccccck....',
    '....kyyyyyyyyk....',
    '.....kkkyykkk.....',
];

const BODY = [
    '....kddcyycddk....',
    '...kdddccccdddk...',
    '...kddccccccddk...',
    '..kdddccccccdddk..',
    '..kdddccccccdddk..',
    '.kddddccccccddddk.',
    '.kdddkcckkcckdddk.',
    '.kdddkcckkcckdddk.',
    '.kddkccckkccckddk.',
    '..kkkkkkkkkkkkkk..',
];

// Only his face, or `sitting` for all of him with a wagging tail
const Dog = ({ className, sitting }) => (
    <PixelArt rows={sitting ? [...ROWS, ...BODY] : ROWS} colours={COLOURS} viewBox={sitting ? '0 0 23 26' : undefined} className={`dog ${className ?? ''}`}>
        {sitting && (
            <g className="dog-tail">
                <path d="M19 18h2v1h1v2h-1v1h-1v1h-1v1h-1v1h-2v-3h1v-1h1v-2h1z" fill={COLOURS.k} />
                <path d="M19 19h2v2h-1v1h-1v1h-1v1h-3v-2h3v-1h1z" fill={COLOURS.d} />
            </g>
        )}
        <path className="sprite-blink" d="M5 5h2v2h-2zM11 5h2v2h-2z" fill={COLOURS.c} />
        <path className="dog-pant" d="M8 13h2v1h-2z" fill={COLOURS.r} />
        <path className="dog-antenna" d="M8 0h2v1h-2z" fill={COLOURS.r} />
    </PixelArt>
);

export default Dog;
