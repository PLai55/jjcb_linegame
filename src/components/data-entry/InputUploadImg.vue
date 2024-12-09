<script setup>
import { ref } from 'vue';
import { Image } from 'lucide-vue-next';

const props = defineProps({
    label: {
        type: String,
        required: false,
        default: '上傳圖片'
    },
    icon: {
        type: [Object, Function],
        required: false
    },
    buttonTitle: {
        type: String,
        required: false
    }
});

const emit = defineEmits(['fileSelected']);
const fileInput = ref(null);

const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
        emit('fileSelected', file);
    } else {
        alert('請選擇 JPG 或 PNG 格式的圖片');
    }
    event.target.value = '';
};

const triggerFileInput = () => {
    fileInput.value.click();
};
</script>

<template>
    <div
        class="w-full h-auto flex justify-center items-center flex-row pt-[24px]"
    >
        <label
            v-if="label"
            class="w-[30%] label flex justify-start items-start flex-col text-[18px] text-[#452201] font-extrabold font-stretch-90 mb-[2px]"
        >
            {{ label }}
        </label>
        <div class="w-[70%]">
            <button
                @click="triggerFileInput"
                class="upload-button w-[64px] h-[64px] text-[18px] text-[#452201] font-extrabold font-stretch-90 bg-[#fff8e4] border border-[#cdc2a2] rounded-[8px] flex justify-center items-center flex-col"
                :title="buttonTitle"
            >
                <Image v-if="!icon" />
                <component :is="icon" v-if="icon" />
                <p class="text-[10px]">{{ buttonTitle }}</p>
            </button>
            <input
                ref="fileInput"
                type="file"
                accept="image/jpeg,image/png"
                class="hidden"
                @change="handleFileChange"
            />
        </div>
    </div>
</template>

<style scoped>
.label {
    text-shadow: 1px 1px 0 #fff8e4;
}

.upload-button {
    text-shadow: 1px 1px 0 #fff8e4;
    outline: none;
    transition: all 0.3s ease;
}

.upload-button:hover {
    background-color: #f5e9c6;
    border-color: #9e8332;
}

.upload-button:focus {
    border-color: #9e8332;
    box-shadow: 0 0 0 2px rgba(158, 131, 50, 0.2);
}
</style>
