<template>
    <div class="case-study-content-con grid-con appearing-element-parent-wrapper">
        <div class="case-study-content-wrapper col-span-full appearing-element-parent">
            <div class="retro-button-con">
                <a :href="caseStudyInfo.retrospective.proj_link_github"
                    v-if="caseStudyInfo.retrospective.proj_link_github"
                    class="appearing-element">
                    View the GitHub Repo Here
                </a>
                <a :href="caseStudyInfo.retrospective.proj_link_live"
                    v-if="caseStudyInfo.retrospective.proj_link_live"
                    class="appearing-element">
                    View the Live Link Here
                </a>
            </div>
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