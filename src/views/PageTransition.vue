<template>
    <div ref="panel" class="transition-div">

    </div>
</template>

<script setup>
import { useTemplateRef, nextTick } from 'vue';
import { useRouter } from 'vue-router';

const panel = useTemplateRef('panel');
const router = useRouter();

router.beforeEach((to, from) => {
    if (from.matched.length === 0) return;

    return new Promise((resolve) => {
        panel.value.addEventListener('transitionend', resolve, {once: true});
        
        // creates a fallback in case transitionend does not fire
        const finish = () => {
            clearTimeout(fallback);

            panel.value.removeEventListener('transitionend', finish);

            resolve();
        }

        const fallback = setTimeout(finish, 500);

        // waits for the transition to finish before resolving the promise
        panel.value.addEventListener('transitionend', finish, {once: true});

        // removes and resets animation classes to trigger the transition
        panel.value.classList.remove('animate-out');
        panel.value.classList.add('animate-center');
    });
});

router.afterEach((to, from) => {
    if (from.matched.length === 0) return;

    nextTick(() => {
        panel.value.addEventListener('transitionend', () => {
            panel.value.style.transition = 'none';
            panel.value.classList.remove('animate-out');
            panel.value.offsetHeight;
            panel.value.style.transition = '';
        }, { once: true });

        panel.value.classList.remove('animate-center');
        panel.value.classList.add('animate-out');
    })
})
</script>

<style scoped lang="scss">
@use '@/styles/abstracts' as a;
.transition-div {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    background-color: pink;
    z-index: 10;

    transition: a.$transition;
    will-change: transform;

    transform: translateX(-100%);
}

.transition-div.animate-center {
    transform: translateX(0);
}

.transition-div.animate-out {
    transform: translateX(100%)
}
</style>