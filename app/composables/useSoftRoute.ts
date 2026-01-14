export const useSoftRoute = () => {
    const router = useRouter()
    const route = useRoute()

    // State to track if the modal is open
    const isModalOpen = useState('isModalOpen', () => false);
    // Store the selected item (e.g., photo ID)
    const selectedId = useState<string | null>('selectedId', () => null);

    // Function to open the modal
    const openModal = (id: string) => {
        selectedId.value = id;
        isModalOpen.value = true;

        // Change URL to /photo/:id without triggering a page load
        // This mimics the "intercept"
        window.history.pushState({ modal: true }, '', `/photo/${id}`);
    }

    // Function to close the modal
    const closeModal = () => {
        isModalOpen.value = false;
        selectedId.value = null;

        // Go back to the parent route (e.g., /)
        // We use router.back() to respect the browser history
        router.back();
    };

    return {
        isModalOpen,
        selectedId,
        openModal,
        closeModal
    };
};
