import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { useAppearingElements } from '@/composables/case-study-animations/useAppearingElements'
import { useAppearingElementsParents } from '@/composables/case-study-animations/useAppearingElementsParents'
import { useAppearingElementsParentsWrappers } from '@/composables/case-study-animations/useAppearingElementsParentsWrappers'

export function useCaseStudyAnimationTimeline() {
    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.killAll();
    
    document.querySelectorAll('.content-con').forEach((section) => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: 'bottom bottom',
                markers: true            
            }
        });

        tl.add(useAppearingElementsParentsWrappers(section));
        tl.add(useAppearingElementsParents(section));
        tl.add(useAppearingElements(section));
    })
}