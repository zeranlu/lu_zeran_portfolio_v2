import { gsap } from 'gsap';

export function useAppearingElementsParents(section) {
    const tl = gsap.timeline();

    section.querySelectorAll('.appearing-element-parent-wrapper').forEach((parentWrapper) => {
        tl.from(parentWrapper.querySelectorAll('.appearing-element-parent'), {
            opacity: 0,
            x: -20,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.2
        }, 0);
    })

    return tl;
};