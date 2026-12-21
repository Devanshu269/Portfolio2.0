import { useEffect, useRef } from 'react';
import hand from '../../assets/cursors/hand@2x.png';
import './CustomCursor.css';

// The arrow is a native cursor image. This tapping hand only stands in over clickable things.
const CustomCursor = () => {
    const handRef = useRef(null);
    const sparkRef = useRef(null);

    useEffect(() => {
        // Writes to the element directly: going through React state made it trail the mouse
        const follow = (e) => {
            handRef.current.style.translate = `${e.clientX}px ${e.clientY}px`;
            handRef.current.classList.toggle('visible', getComputedStyle(e.target).cursor === 'none');
        };
        const hide = () => handRef.current.classList.remove('visible');
        const spark = (e) => {
            if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            sparkRef.current.style.translate = `${e.clientX}px ${e.clientY}px`;
            sparkRef.current.animate(
                [{ opacity: 1, scale: 0.4 }, { opacity: 1, scale: 1.6 }, { opacity: 0, scale: 2 }],
                { duration: 320, easing: 'steps(4)' },
            );
        };

        // mouseover also fires when the page changes under a still mouse
        window.addEventListener('mousemove', follow);
        window.addEventListener('mouseover', follow);
        window.addEventListener('pointerdown', spark);
        document.documentElement.addEventListener('mouseleave', hide);
        return () => {
            window.removeEventListener('mousemove', follow);
            window.removeEventListener('mouseover', follow);
            window.removeEventListener('pointerdown', spark);
            document.documentElement.removeEventListener('mouseleave', hide);
        };
    }, []);

    return (
        <div aria-hidden="true">
            <div ref={handRef} className="hand-cursor"><img src={hand} alt="" /></div>
            <div ref={sparkRef} className="cursor-spark" />
        </div>
    );
};

export default CustomCursor;
