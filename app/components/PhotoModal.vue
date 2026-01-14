<script setup>
const props = defineProps(['id']);
const { closeModal } = useSoftRoute();

const close = () => {
    closeModal();
};
</script>

<template>
    <div class="fixed inset-0 bg-black/80 flex items-center justify-center z-50" @click.self="close">
        <div class="bg-white p-4 rounded-lg max-w-2xl w-full relative">

            <button @click="close" class="absolute top-2 right-2 text-gray-500 hover:text-black">
                ✕ Close
            </button>

            <div class="mt-4">
                <h2 class="text-xl font-bold mb-2">Photo {{ id }}</h2>
                <img :src="`https://picsum.photos/id/${id}/600/400`" class="w-full rounded" />
                <p class="mt-4 text-gray-600">
                    This is the modal view of photo {{ id }}. The URL is updated, but the background is still the feed!
                </p>
            </div>

        </div>
    </div>
</template>
