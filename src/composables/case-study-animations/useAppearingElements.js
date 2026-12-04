import { onMounted, onUnmounted } from 'vue';
import { gsap } from 'gsap';

export function useAppearingElements() {
    document.querySelectorAll('.appearing-element-parent').forEach((parentElement) => {
        gsap.from(parentElement.querySelectorAll('.appearing-element'), {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.2
        });
    })
};
