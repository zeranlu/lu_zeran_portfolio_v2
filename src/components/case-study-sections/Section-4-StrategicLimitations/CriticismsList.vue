<template>
    <div class="content-box s-col-span-4 m-col-span-3 l-col-span-6 grid-con appearing-element-parent">
        <div class="col-span-full">
            <h4 class="case-study-h4">Project Criticism</h4>
            
            <div class="appearing-element">
                <p>{{ caseStudyInfo.retrospective.proj_personal_review }}</p>
            </div>
                
            <ul class="case-study-list-ul appearing-element-group">
                <li class="case-study-list-li appearing-element"
                    v-for="criticism in caseStudyInfo.criticisms"
                    :key="criticism.proj_criticism_id">
                    <button class="case-study-button"
                        @click="criticism.open = !criticism.open">
                        {{ criticism.proj_criticism }}
                    </button>
                    <RevealText :open="criticism.open">
                        {{ criticism.proj_criticism_expanded }}
                    </RevealText>
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup>
    import RevealText from '@/components/shared/RevealText.vue'
    const props = defineProps({
        caseStudyInfo: Object
    })
</script>

<style scoped lang="scss">
</style>