<script setup>
const route = useRoute();
const photoId = route.params.id;

useSeoMeta({
    title: `Amazing Photo ${photoId} - My Gallery`,
    description: `Check out this detailed view of photo ${photoId} in my portfolio.`,
    ogTitle: `Photo ${photoId}`,
    ogImage: `https://picsum.photos/id/${photoId}/800/600`, // Crucial for social sharing
    twitterCard: 'summary_large_image',
});
</script>

<template>
    <div class="container mx-auto p-10">
        <NuxtLink to="/" class="text-blue-500 hover:underline">← Back to Feed</NuxtLink>

        <div class="mt-8 border p-8 rounded-xl shadow-lg">
            <h1 class="text-3xl font-bold mb-4">Photo {{ route.params.id }}</h1>
            <img :src="`https://picsum.photos/id/${route.params.id}/800/600`" class="w-full rounded-lg" />
            <p class="mt-6 text-lg text-gray-700">
                This is the FULL PAGE view. You are seeing this because you accessed the URL directly or refreshed the
                page.
            </p>
        </div>
    </div>
</template>
