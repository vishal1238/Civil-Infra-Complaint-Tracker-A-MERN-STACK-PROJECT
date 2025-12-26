import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const images = [
    '/banner1.png',
    '/banner2.png',
    '/banner3.png',
    '/banner4.png',
    '/banner5.png',
    '/banner6.png'
];

const getRandomImage = (current) => {
    let next;
    do {
        next = images[Math.floor(Math.random() * images.length)];
    } while (next === current);
    return next;
};

const MosaicTile = ({ initialImage, className, intervalRange = [5000, 8000] }) => {
    const [currentImage, setCurrentImage] = useState(initialImage || getRandomImage(null));

    useEffect(() => {
        const randomizeInterval = () => Math.floor(Math.random() * (intervalRange[1] - intervalRange[0] + 1) + intervalRange[0]);

        let timeoutId;

        const cycleImage = () => {
            setCurrentImage(prev => getRandomImage(prev));
            timeoutId = setTimeout(cycleImage, randomizeInterval());
        };

        timeoutId = setTimeout(cycleImage, randomizeInterval());

        return () => clearTimeout(timeoutId);
    }, [intervalRange]);

    return (
        <div className={className} style={{ position: 'relative', overflow: 'hidden', width: '100%', height: '100%' }}>
            <AnimatePresence mode='wait'>
                <motion.img
                    key={currentImage}
                    src={currentImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5 }}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: 'brightness(0.6) grayscale(20%)' // Restoration content if needed - placeholder
                    }}
                />
            </AnimatePresence>
        </div>
    );
};



// Redefining export to include style passing
// Let's rewrite the return of MosaicBanner to cleanly position tiles.

export default function MosaicBannerComponent() {
    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: '1.5fr 1fr 1fr',
            gridTemplateRows: '50% 50%',
            height: '100%',
            width: '100%',
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: 0
        }}>
            {/* Slot 1: Big Left */}
            <div style={{ gridColumn: '1 / span 1', gridRow: '1 / span 2', borderRight: '1px solid rgba(255,255,255,0.1)' }}>
                <MosaicTile initialImage={images[5]} intervalRange={[10000, 15000]} />
            </div>

            {/* Slot 2: Top Right 1 */}
            <div style={{ gridColumn: '2 / span 1', gridRow: '1 / span 1', borderBottom: '1px solid rgba(255,255,255,0.1)', borderRight: '1px solid rgba(255,255,255,0.1)' }}>
                <MosaicTile initialImage={images[1]} intervalRange={[5000, 8000]} />
            </div>

            {/* Slot 3: Top Right 2 */}
            <div style={{ gridColumn: '3 / span 1', gridRow: '1 / span 1', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <MosaicTile initialImage={images[2]} intervalRange={[6000, 9000]} />
            </div>

            {/* Slot 4: Bottom Right Wide */}
            <div style={{ gridColumn: '2 / span 2', gridRow: '2 / span 1' }}>
                <MosaicTile initialImage={images[3]} intervalRange={[7000, 11000]} />
            </div>

            {/* Overlay Gradient for Text Readability */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(to right, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.6) 50%, rgba(15, 23, 42, 0.4) 100%)',
                pointerEvents: 'none',
                zIndex: 1
            }}></div>
        </div>
    );
}
