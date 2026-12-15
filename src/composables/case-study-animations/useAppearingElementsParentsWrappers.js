import { gsap } from 'gsap';

export function useAppearingElementsParentsWrappers(section) {
    const tl = gsap.timeline();

    section.querySelectorAll('.appearing-element-parent-wrapper-container').forEach((wrapperContainer) => {
        tl.from(wrapperContainer.querySelectorAll('.appearing-element-parent-wrapper'), {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: "power2.out"
        }, 0);
    })

    return tl;
};