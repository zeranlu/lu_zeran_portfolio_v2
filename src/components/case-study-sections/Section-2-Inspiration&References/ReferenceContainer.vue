<template>
    <div class="content-wrapper grid-con appearing-element-parent-wrapper">
        <div class="content-box col-span-full appearing-element-parent">

            <h4 class="case-study-h4">Project Inspirations</h4>

            <ul class="case-study-list-ul grid-con appearing-element-group">
                <li class="case-study-list-li s-col-span-1 m-col-span-2 l-col-span-3 appearing-element"
                    v-for="reference in caseStudyInfo.references"
                    :key="reference.proj_reference_id">
                    <button class="case-study-button"
                        @click="reference.open = !reference.open">
                        {{ reference.proj_reference }}

                        <img :src="reference.proj_reference_thumbnail" :alt="`Reference image 1 for ${reference.proj_reference}`"> 
                    </button>

                    <RevealText :open="reference.open">
                        <div class="reference-card-con" v-for="detail in reference.details"
                        :key="detail.proj_reference_id">
                            {{ detail.proj_reference_link }}
                            
                            {{ detail.proj_reference_explanation }}

                            {{ detail.proj_reference_video_link }}
                        </div>
                    </RevealText>
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup>
    import RevealText from '@/components/shared/RevealText.vue'

    defineProps({
        caseStudyInfo: Object
    })
</script>

<style scoped lang="scss">
</style>