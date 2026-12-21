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

const Dog = ({ className }) => (
    <PixelArt rows={ROWS} colours={COLOURS} className={`dog ${className ?? ''}`}>
        <path className="sprite-blink" d="M5 5h2v2h-2zM11 5h2v2h-2z" fill={COLOURS.c} />
        <path className="dog-pant" d="M8 13h2v1h-2z" fill={COLOURS.r} />
        <path className="dog-antenna" d="M8 0h2v1h-2z" fill={COLOURS.r} />
    </PixelArt>
);

export default Dog;
