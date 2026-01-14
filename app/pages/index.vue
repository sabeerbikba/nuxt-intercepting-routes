<script setup>
const { openModal, isModalOpen, selectedId } = useSoftRoute();

// This ensures that if you come back from a different page, the modal is closed.
isModalOpen.value = false;
selectedId.value = null;

const handleImageClick = (id) => {
    openModal(id)
};

// FIX 3: Robust Back Button Support
const handlePopState = () => {
    if (isModalOpen.value) {
        // If modal is open, just close it. 
        // Do NOT call router.back() here because the browser back button ALREADY moved history.
        isModalOpen.value = false;
        selectedId.value = null;
    }
};

onMounted(() => {
    window.addEventListener('popstate', handlePopState)
});

onUnmounted(() => {
    window.removeEventListener('popstate', handlePopState)
});
</script>

<template>
    <div class="p-10">
        <h1 class="text-2xl font-bold mb-6">Photo Feed</h1>

        <div class="grid grid-cols-3 gap-4">
            <div v-for="id in ['1', '2', '3', '4']" :key="id">

                <a :href="`/photo/${id}`" @click.prevent="handleImageClick(id)"
                    class="block border rounded-lg overflow-hidden hover:opacity-80 transition cursor-pointer">
                    <img :src="`https://picsum.photos/id/${id}/400/300`" class="w-full h-auto" />
                </a>

            </div>
        </div>

        <PhotoModal v-if="isModalOpen" :id="selectedId" />
    </div>
</template>
