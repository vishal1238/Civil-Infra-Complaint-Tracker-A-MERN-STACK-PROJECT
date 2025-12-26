import { useRef } from 'react';
import { flushSync } from 'react-dom';

export const useThemeAnimation = ({ isDarkMode, onDarkModeChange }) => {
    const ref = useRef(null);

    const toggleSwitchTheme = async () => {
        if (
            !ref.current ||
            !document.startViewTransition ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            onDarkModeChange(!isDarkMode);
            return;
        }

        const { top, left, width, height } = ref.current.getBoundingClientRect();
        const x = left + width / 2;
        const y = top + height / 2;
        const right = window.innerWidth - left;
        const bottom = window.innerHeight - top;
        // Calculate the furthest corner
        const maxRadius = Math.hypot(
            Math.max(left, right),
            Math.max(top, bottom)
        );

        const transition = document.startViewTransition(() => {
            flushSync(() => {
                onDarkModeChange(!isDarkMode);
            });
        });

        await transition.ready;

        // Animate the root's new view
        document.documentElement.animate(
            {
                clipPath: [
                    `circle(0px at ${x}px ${y}px)`,
                    `circle(${maxRadius}px at ${x}px ${y}px)`,
                ],
            },
            {
                duration: 500,
                easing: 'ease-in-out',
                pseudoElement: '::view-transition-new(root)',
            }
        );
    };

    return {
        ref,
        toggleSwitchTheme,
    };
};
