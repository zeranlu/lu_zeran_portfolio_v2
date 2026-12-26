<template>
    <Transition name="reveal">
        <div class="reveal-con" v-show="open">
            <div class="reveal-text">
                <slot />
            </div>
        </div>
    </Transition>
</template>

<script setup>
    defineProps({
        open: Boolean
    })
</script>

<style scoped lang="scss">
</style>