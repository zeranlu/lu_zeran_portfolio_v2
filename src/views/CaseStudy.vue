<template>
    <div>
        <h1 class="hidden">Specific Case Study</h1>

        <div v-if="isLoading">
            Loading this case study
        </div>

        <div v-if="error">{{ error }}</div>

        <section class="case-study-section" v-if="!isLoading && !error && caseStudyInfo">

            <template
                v-if="caseStudyInfo.goals.length || caseStudyInfo.specs.length">

                <!-- <BreakPoints :breakPoint="breakPoints[0]" /> -->

                <div class="parallax-con">
                    <ProjectBeginnings :caseStudyInfo="caseStudyInfo" />
                </div>

            </template>

            <template
                v-if="caseStudyInfo.references.length">

                <!-- <BreakPoints :breakPoint="breakPoints[1]" /> -->

                <div class="parallax-con">
                    <InspirationAndReferences :caseStudyInfo="caseStudyInfo" />
                </div>

            </template>

            <template
                v-if="caseStudyInfo.highlights.length">

                <!-- <BreakPoints :breakPoint="breakPoints[2]" /> -->
                
                <div class="parallax-con">
                    <ProjectHighlights :caseStudyInfo="caseStudyInfo" />
                </div>

            </template>

            <template
                v-if="caseStudyInfo.retrospective || caseStudyInfo.criticisms.length || caseStudyInfo.goals.length || caseStudyInfo.specs.length">

                <!-- <BreakPoints :breakPoint="breakPoints[3]" /> -->

                <div class="parallax-con">
                    <StrategicLimitations :caseStudyInfo="caseStudyInfo" />
                </div>

            </template>

            <template
                v-if="caseStudyInfo.retrospective || caseStudyInfo.metrics.length">
    
                <!-- <BreakPoints :breakPoint="breakPoints[4]" /> -->

                <div class="parallax-con">
                    <ProjectRetrospective :caseStudyInfo="caseStudyInfo" />
                </div>
                
            </template>

            <!-- <BreakPoints :breakPoint="breakPoints[5]" /> -->

        </section>
    </div>
</template>

<script setup>
    import { ref, onMounted, onUnmounted, nextTick, watch, computed } from 'vue'
    import { useRoute } from 'vue-router'
    // import BreakPoints from '@/components/case-studies-page/BreakPoints.vue'
    import { useParallax } from '@/composables/useParallax'
    // IMPORTING ANIMATIONS
    import { ScrollTrigger } from 'gsap/ScrollTrigger'
    import { useCaseStudyAnimationTimeline } from '@/composables/case-study-animations/useCaseStudyAnimationTimeline'

    // IMPORTING CASE STUDY COMPONENTS
    import ProjectBeginnings from '@/components/case-study-sections/Section-1-ProjectBeginnings/ProjectBeginnings.vue'
    import InspirationAndReferences from '@/components/case-study-sections/Section-2-Inspiration&References/Inspiration&References.vue'
    import ProjectHighlights from '@/components/case-study-sections/Section-3-ProjectHighlights/ProjectHighlights.vue'
    import StrategicLimitations from '@/components/case-study-sections/Section-4-StrategicLimitations/StrategicLimitations.vue'
    import ProjectRetrospective from '@/components/case-study-sections/Section-5-ProjectRetrospective/ProjectRetrospective.vue'


    const caseStudyInfo = ref(null)

    const caseStudyRoute = useRoute()

    const caseStudyId = computed(() => caseStudyRoute.params.id)

    watch(caseStudyId, async () => {
        await getCaseStudyInfo()
    })

    const isLoading = ref (false)

    const error = ref('')

    const { runParallax } = useParallax()

    const breakPoints = [
        'Project Beginnings',
        'Inspirations and References',
        'Project Highlights',
        'Strategic Limitations',
        'Project Retrospectives',
        'The End of This Case Study'
    ]

    const getCaseStudyInfo = async () => {

        isLoading.value = true
        
        try {
            // LIVE VERSION
            // const caseStudyInfoResponse = await fetch(`case_study.php?id=${caseStudyId.value}`)

            // LOCAL VERSION
            const caseStudyInfoResponse = await fetch(`http://localhost/lu_zeran_portfolio_v2/public/case_study.php?id=${caseStudyId.value}`)

            const caseStudyInfoJSON = await caseStudyInfoResponse.json()

            caseStudyInfo.value = caseStudyInfoJSON

            isLoading.value = false

            await nextTick()
            runParallax()
            useCaseStudyAnimationTimeline()

        } catch (err) {
            console.error('Error during fetch:', err)

            error.value = 'Sorry, could not connect to this case study. Please try again later.'
        } finally {
            isLoading.value = false
        }
    }

    onMounted(async () => {
        await getCaseStudyInfo()
    })

    onUnmounted(async () => {
        ScrollTrigger.killAll();
    })
</script>

<style lang="scss">
    @use "../styles/abstracts" as a;
    
    .case-study-img-con {
        width: 80%;
        margin: auto;
    }

    .case-study-img {
        object-fit: contain;
        width: 100%;
    }
</style>