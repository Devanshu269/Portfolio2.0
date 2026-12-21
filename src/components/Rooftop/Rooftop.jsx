import scene from '../../assets/rooftop.png';
import './Rooftop.css';

// Positions are pixels on the 480x270 scene, so the lights stay on the artwork at any window size
const at = (x, y, width = 1, height = 1) => ({
    left: `${x / 4.8}%`, top: `${y / 2.7}%`, width: `${width / 4.8}%`, height: `${height / 2.7}%`,
});

const STARS = [[213, 20], [270, 40], [310, 16], [340, 70], [233, 60], [90, 14], [150, 78], [440, 22]];
const WINDOWS = [[351, 142], [285, 149], [301, 155], [405, 164], [445, 167], [9, 170], [182, 172]];
const BEACONS = [[460, 136], [462, 164]];

const Rooftop = () => (
    <div className="rooftop" aria-hidden="true">
        <img src={scene} alt="" />
        {STARS.map(([x, y], i) => <i key={x} className="roof-star" style={{ ...at(x, y), animationDelay: `${i * -0.7}s` }} />)}
        {WINDOWS.map(([x, y], i) => <i key={x} className="roof-window" style={{ ...at(x, y, 2, 3), animationDelay: `${i * -3.1}s` }} />)}
        {BEACONS.map(([x, y]) => <i key={x} className="roof-beacon" style={at(x, y)} />)}
        <i className="roof-comet" style={at(130, 24, 7)} />
    </div>
);

export default Rooftop;
