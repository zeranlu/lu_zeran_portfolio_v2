<template>
    <div class="case-study-content-con grid-con appearing-element-parent-wrapper">
        <div class="case-study-content-wrapper col-span-full appearing-element-parent">
            <h4 class="case-study-h4">Success Metrics</h4>
            
            <p class="appearing-element">{{ caseStudyInfo.retrospective.proj_retro_summary }}</p>

            <ul class="case-study-list-ul grid-con appearing-element-group">
                <li class="case-study-list-li s-col-span-4 m-col-span-2 l-col-span-4 appearing-element"
                    v-for="metric in caseStudyInfo.metrics"
                    :key="metric.success_metric_id">
                    <a>
                        <span v-html="metric.proj_metric"></span>
                    </a>
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup>
    const props = defineProps({
        caseStudyInfo: Object
    })
</script>

<style scoped lang="scss">
</style>