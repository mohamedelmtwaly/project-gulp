import React, { useEffect, useState } from 'react';

const MouseAnimation = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isClicking, setIsClicking] = useState(false);
    const [ripples, setRipples] = useState([]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        const handleMouseDown = () => setIsClicking(true);
        const handleMouseUp = () => setIsClicking(false);

        const handleClick = (e) => {
            const newRipple = {
                id: Date.now(),
                x: e.clientX,
                y: e.clientY,
                size: 0
            };
            
            setRipples(prev => [...prev, newRipple]);
            
            // Remove ripple after animation
            setTimeout(() => {
                setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
            }, 800);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mousedown', handleMouseDown);
        document.addEventListener('mouseup', handleMouseUp);
        document.addEventListener('click', handleClick);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mousedown', handleMouseDown);
            document.removeEventListener('mouseup', handleMouseUp);
            document.removeEventListener('click', handleClick);
        };
    }, []);

    // Animate ripples
    useEffect(() => {
        const interval = setInterval(() => {
            setRipples(prev => 
                prev.map(ripple => ({
                    ...ripple,
                    size: ripple.size + 8
                }))
            );
        }, 16);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            {/* Custom Cursor */}
            <div
                className="custom-cursor transition-transform duration-100 ease-out"
                style={{
                    left: mousePosition.x - 10,
                    top: mousePosition.y - 10,
                    width: 20,
                    height: 20,
                    backgroundColor: '#EC2224',
                    borderRadius: '50%',
                    transform: `scale(${isClicking ? 0.7 : 1})`,
                    mixBlendMode: 'difference'
                }}
            />
            
            {/* Cursor Trail */}
            <div
                className="custom-cursor transition-all duration-300 ease-out"
                style={{
                    left: mousePosition.x - 20,
                    top: mousePosition.y - 20,
                    width: 40,
                    height: 40,
                    border: '2px solid #EC2224',
                    borderRadius: '50%',
                    opacity: 0.3,
                    transform: `scale(${isClicking ? 1.5 : 1})`,
                    zIndex: 99998
                }}
            />

            {/* Click Ripples */}
            {ripples.map(ripple => (
                <div
                    key={ripple.id}
                    className="fixed pointer-events-none rounded-full border-2"
                    style={{
                        left: ripple.x - ripple.size / 2,
                        top: ripple.y - ripple.size / 2,
                        width: ripple.size,
                        height: ripple.size,
                        borderColor: '#EC2224',
                        opacity: Math.max(0, 1 - ripple.size / 150),
                        animation: 'pulse 0.8s cubic-bezier(0, 0, 0.2, 1)',
                        zIndex: 9997
                    }}
                />
            ))}
        </>
    );
};

export default MouseAnimation;
