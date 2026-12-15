import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { useAppearingElements } from '@/composables/case-study-animations/useAppearingElements'
import { useAppearingElementsParents } from '@/composables/case-study-animations/useAppearingElementsParents'
import { useAppearingElementsParentsWrappers } from '@/composables/case-study-animations/useAppearingElementsParentsWrappers'

export function useCaseStudyAnimationTimeline() {
    gsap.registerPlugin(ScrollTrigger);
    
    const tl = gsap.timeline();

    tl.add(useAppearingElementsParentsWrappers());
    tl.add(useAppearingElementsParents());
    tl.add(useAppearingElements());

    return tl;
}