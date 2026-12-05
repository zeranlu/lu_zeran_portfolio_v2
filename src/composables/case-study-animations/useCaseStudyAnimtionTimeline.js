import { gsap } from 'gsap';

import { useAppearingElements } from '@/composables/case-study-animations/useAppearingElements'
import { useAppearingElementsParents } from '@/composables/case-study-animations/useAppearingElementsParents'

export function useCaseStudyAnimationTimeline() {
    const tl = gsap.timeline();

    tl.add(useAppearingElementsParents());
    tl.add(useAppearingElements());

    return tl;
}