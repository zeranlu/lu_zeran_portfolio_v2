<template>
    <div class="case-study-content-con grid-con appearing-element-parent-wrapper">
        <div class="case-study-content-wrapper col-span-full appearing-element-parent">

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

                    <span class="reference-card-con reveal-text"
                    v-for="detail in reference.details"
                    :key="detail.proj_reference_id"
                    v-show="reference.open">
                        <div class="reference-card-box">
                            {{ detail.proj_reference_link }}
                            
                            {{ detail.proj_reference_explanation }}

                            {{ detail.proj_reference_video_link }}
                        </div>
                    </span>

                </li>
            </ul>
        </div>
    </div>
</template>

<script setup>
    defineProps({
        caseStudyInfo: Object
    })
</script>

<style scoped lang="scss">
</style>