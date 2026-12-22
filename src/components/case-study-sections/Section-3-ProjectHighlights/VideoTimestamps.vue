<template>
    <div class="case-study-content-con grid-con appearing-element-parent-wrapper">
        <div class="case-study-content-wrapper s-col-span-4 m-col-span-3 l-col-span-8 appearing-element-parent">
            <YouTubeEmbed
                class="youtube-embed-con appearing-element"
                ref="youTubeEmbedRef"
                :youTubeVideoId="caseStudyInfo.proj_video_id"
                :youTubeTitle="`Youtube video of ${caseStudyInfo.proj_name}`">
            </YouTubeEmbed>
        </div>
        <div class="case-study-content-wrapper s-col-span-4 m-col-span-3 l-col-span-4 appearing-element-parent">
            <div class="video-chapters-con">
                <div class="video-chapters-wrapper">
                    <h5>Project Highlights for {{ caseStudyInfo.proj_name }}</h5>

                    <ul class="case-study-list-ul appearing-element-group">
                        <li class="case-study-list-li appearing-element"
                            v-for="highlight in caseStudyInfo.highlights"
                            :key="highlight.proj_highlight_id">
                            <button class="case-study-button"
                                @click="highlight.open = !highlight.open; youTubeEmbedRef.seekTo(highlight.proj_highlight_start)">
                                {{ highlight.proj_highlight }}
                            </button>
                            
                            <span class="reveal-text"
                                v-show="highlight.open">
                                {{ highlight.proj_highlight_summary }}
                            </span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { ref, onMounted } from 'vue'
    import { useYouTubeApi } from '@/composables/useYouTubeApi'

    import YouTubeEmbed from '@/components/case-study-sections/Section-3-ProjectHighlights/YouTubeEmbed.vue'
    const props = defineProps({
        caseStudyInfo: Object
    })

    
    const youTubeEmbedRef = ref(null);

    const { loadYouTubeApi } = useYouTubeApi()

    onMounted(async () => {
        const YT = await loadYouTubeApi()
        console.log('YouTube Api ready:', YT)
    })
</script>

<style scoped lang="scss">
</style>