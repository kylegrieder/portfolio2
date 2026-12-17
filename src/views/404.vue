<template>
    <div class="flex flex-col items-center gap-4 text-center">
        <h1 class="text-5xl font-semibold">404</h1>
        <!-- Hidden for visitors who prefer reduced motion, since a GIF cannot be paused. -->
        <img
            class="h-auto max-w-[67vw] motion-reduce:hidden"
            src="../assets/images/404.gif"
            alt=""
            width="941"
            height="400"
        >
        <p class="text-neutral-200">this isn't the page you're looking for...</p>
        <router-link to="/" class="btn-primary">Back to home</router-link>
    </div>
</template>
