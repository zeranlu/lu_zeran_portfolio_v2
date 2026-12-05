import { gsap } from 'gsap';

export function useAppearingElementsParentsWrappers() {
    const tl = gsap.timeline();

    document.querySelectorAll('.appearing-element-parent-wrapper-container').forEach((wrapperContainer) => {
        tl.from(wrapperContainer.querySelectorAll('.appearing-element-parent-wrapper'), {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: "power2.out"
        }, 0);
    })

    return tl;
};