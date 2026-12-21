import PixelArt from '../PixelArt/PixelArt';

const COLOURS = {
    a: '#120d14', // outline
    h: '#332b45', s: '#5b4f78', // hair
    e: '#dda271', f: '#b87a4c', q: '#8f4a32', // skin, mouth
    g: '#15101c', w: '#f6dcbf', j: '#fff', // glasses and eyes, lenses, white
    i: 'var(--primary)', k: 'var(--primary-dark)', b: 'var(--primary-alt)', // hoodie
    l: 'color-mix(in srgb, var(--primary), var(--primary-dark) 45%)',
    m: '#46699f', n: '#34507f', o: '#f2f2f2', // jeans, shoes
};

// One letter per pixel, 36x62
const ROWS = [
    '..............aa....aa..............',
    '.............ahha.aahha.............',
    '............ahhaaahhhaaa............',
    '........aaaahhhhhhhhhhhhaaaa........',
    '.......ahhhhshhhhhsshhhhhhhha.......',
    '........ahhshhhhhsshhhhhshha........',
    '.......ahhsshhhhsshhhhhshhhha.......',
    '.....aaahhshhhhshhhhhhshhhhha.......',
    '....ahhhhhhhhhhshhhhhhshhhhhhaa.....',
    '.....ahhhhhhhhhhhhhhhshhhhhhhhha....',
    '......ahhhhhhhhhhhhhhhhhhhhhhha.....',
    '......ahhhhhhhhhhhhhhhhhhhhhha......',
    '.....ahhhhhhhehhhhhhehhhhhhhhha.....',
    '.....ahhhhhheeehhhheeehhhehhhha.....',
    '......ahhhheeeeehheeeeeheehhha......',
    '......ahhheeeeeeeeeeeeeeeehhha......',
    '......ahheegggggeeeegggggeehha......',
    '......aeeegwwwwwgeegwwwwwgeeea......',
    '......aefggwwjgwggggwjgwwggfea......',
    '......aefegwwggwgeegwggwwgefea......',
    '......aeeegwwggwgeegwggwwgeeea......',
    '.......aaegwwwwwgffgwwwwwgeaa.......',
    '........aeegggggeffegggggeea........',
    '........aeeeeeeqeeeeqeeeeeea........',
    '.........aeeeeeeqqqqeeeeeea.........',
    '..........aaffffffffffffaa..........',
    '...........alllffffffllla...........',
    '..........ailllfffffflllia..........',
    '.......aaaiilkkkffffkkkliiaaa.......',
    '......aiiiiilkkkjjjjkkkllliiia......',
    '.....aiiiiiiiiijijjijiillliiiia.....',
    '.....aiiiiiiiiijikkijiillliiiia.....',
    '.....aiiikiiiiijikkijiilllkiiia.....',
    '.....aiiikiiiiijikkijiilllkiiia.....',
    '.....aiiikiiiiijikkijiilllkiiia.....',
    '.....aiiikiiiiiiikkiiiilllkiiia.....',
    '.....aiiikiiiiiiikkiiiilllkiiia.....',
    '.....abbbkiiiiiiikkiiiilllkbbba.....',
    '.....abbbkiiikkkkkkkkkklllkbbba.....',
    '.....aiiikiiiklllkklllklllkiiia.....',
    '.....aiiikiiillllkklllllllkiiia.....',
    '.....aiiikiiillllkklllllllkiiia.....',
    '.....akkkkiiillllkklllllllkkkka.....',
    '.....akkkkiiiiiiikkiiiilllkkkka.....',
    '.....aeeeakkkkkkkkkkkkkkkkaeeea.....',
    '.....aeeeakkkkkkkkkkkkkkkkaeeea.....',
    '.....aeeeaannnnnnnnnnnnnnaaeeea.....',
    '......aaa.ammmnnnmmmmmnnna.aaa......',
    '..........ammmnnnaammmnnna..........',
    '..........ammmnnnaammmnnna..........',
    '..........ammmnnnaammmnnna..........',
    '..........ammmnnnaammmnnna..........',
    '..........ammmnnnaammmnnna..........',
    '..........ammmnnnaammmnnna..........',
    '..........ammmnnnaammmnnna..........',
    '..........ammmnnnaammmnnna..........',
    '..........ammmnnnaammmnnna..........',
    '.........aaooooooaaooooooaa.........',
    '........aooooooooaaooooooooa........',
    '........aiiiiiiiiaaiiiiiiiia........',
    '........aooooooooaaooooooooa........',
    '.........aaaaaaaa..aaaaaaaa.........',
];

// `face` crops to the head and shoulders for small portraits
const PlayerSprite = ({ className, face }) => (
    <PixelArt rows={ROWS} colours={COLOURS} viewBox={face ? '0 -2 36 38' : undefined} className={className}>
        <path className="sprite-blink" d="M13 18h2v2h-2zM21 18h2v2h-2z" fill={COLOURS.w} />
    </PixelArt>
);

export default PlayerSprite;
