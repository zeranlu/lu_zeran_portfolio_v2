import { gsap } from 'gsap';

import { useAppearingElements } from '@/composables/case-study-animations/useAppearingElements'
import { useAppearingElementsParents } from '@/composables/case-study-animations/useAppearingElementsParents'
import { useAppearingElementsParentsWrappers } from '@/composables/case-study-animations/useAppearingElementsParentsWrappers'

export function useCaseStudyAnimationTimeline() {
    const tl = gsap.timeline();

    tl.add(useAppearingElementsParentsWrappers());
    tl.add(useAppearingElementsParents());
    tl.add(useAppearingElements());

    return tl;
}