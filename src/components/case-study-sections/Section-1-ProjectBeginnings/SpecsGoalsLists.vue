<template>
    <div class="content-wrapper appearing-element-parent-wrapper grid-con">
        <div class="content-box appearing-element-parent col-span-full m-col-span-3 l-col-span-6">
            <h4 class="case-study-h4">Project Specs</h4>

            <ul class="case-study-list-ul appearing-element-group">
                <li class="case-study-list-li appearing-element"
                    v-for="spec in caseStudyInfo.specs"
                    :key="spec.proj_spec_id">
                    <button class="case-study-button"
                        @click="spec.open = !spec.open">
                        {{ spec.proj_spec }}
                    </button>
                    
                    <Transition name="reveal">
                        <div class="reveal-con" v-show="spec.open">
                            <span class="reveal-text">{{ spec.proj_spec_expanded }}
                            </span>
                        </div>
                    </Transition>
                </li>
            </ul>
        </div>

        <div class="content-box appearing-element-parent col-span-full m-col-span-3 l-col-span-6">
            <h4 class="case-study-h4">Personal Goals</h4>

            <ul class="case-study-list-ul appearing-element-group">
                <li class="case-study-list-li appearing-element"
                    v-for="goal in caseStudyInfo.goals"
                    :key="goal.personal_goal_id">
                    <button class="case-study-button"
                        @click="goal.open = !goal.open">
                        {{ goal.personal_goal }}
                    </button>
                    
                    <Transition name="reveal">
                        <div class="reveal-con" v-show="goal.open">
                            <span class="reveal-text">{{ goal.personal_goal_expanded }}
                            </span>
                        </div>
                    </Transition>
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup>
import RevealText from '@/components/shared/RevealText.vue';

    defineProps({
        caseStudyInfo: Object
    })
</script>

<style scoped lang="scss">
</style>