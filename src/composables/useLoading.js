import { ref, onMounted, nextTick } from 'vue';

export function useLoading(componentName, parentEmit = null) {
    const isLoaded = ref(false);
    const childComponents = ref({});

    const setLoaded = () => {
        isLoaded.value = true;
        if (parentEmit) {
            parentEmit('componentLoaded', componentName);
        }
    };

    const registerChild = (childName) => {
        childComponents.value[childName] = false;
    };

    const setChildLoaded = (childName) => {
        childComponents.value[childName] = true;
        checkAllChildrenLoaded();
    };

    const checkAllChildrenLoaded = () => {
        const allLoaded = Object.values(childComponents.value).every(Boolean);
        if (allLoaded) {
            setLoaded();
        }
    };

    onMounted(() => {
        nextTick(() => {
            if (Object.keys(childComponents.value).length === 0) {
                setLoaded();
            } else {
                checkAllChildrenLoaded();
            }
        });
    });

    return {
        isLoaded,
        registerChild,
        setChildLoaded,
        setLoaded
    };
}
