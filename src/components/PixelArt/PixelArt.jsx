// Draws rows of letters as pixels: each letter is a colour, a dot is empty
const PixelArt = ({ rows, colours, viewBox, className, children }) => (
    <svg className={className} viewBox={viewBox ?? `0 0 ${rows[0].length} ${rows.length}`} shapeRendering="crispEdges" aria-hidden="true">
        {rows.flatMap((row, y) => [...row.matchAll(/([a-z])\1*/g)].map(({ 0: run, index: x }) => (
            <rect key={`${x}-${y}`} x={x} y={y} width={run.length} height="1" style={{ fill: colours[run[0]] }} />
        )))}
        {children}
    </svg>
);

export default PixelArt;
