import { onMounted, onUnmounted } from 'vue';
import { gsap } from 'gsap';

export function useAppearingElements(section) {
    const tl = gsap.timeline();

    section.querySelectorAll('.appearing-element-parent').forEach((elementParent) => {
        tl.from(elementParent.querySelectorAll('.appearing-element'), {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.2
        }, 0);
    })

    return tl;
};
