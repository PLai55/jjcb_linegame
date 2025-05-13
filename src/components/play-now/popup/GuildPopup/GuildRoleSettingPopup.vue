<script setup>
import { modifyvice } from '@/api/club';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { ref, watch, onUnmounted } from 'vue';
import { ChevronDown } from 'lucide-vue-next';
import { useAvatarStore } from '@/stores/useAvatarStore';
const { getAvatar } = useAvatarStore();
const selectedRole = ref(null);
const dropDownOpen = ref(false);
const toggleDropdown = () => {
    dropDownOpen.value = !dropDownOpen.value;
};
const props = defineProps({
    selectedMember: {
        type: Object,
        required: true
    }
});
const selectRole = (role) => {
    selectedRole.value = role;
    dropDownOpen.value = false;
};
const roles = [
    {
        label: '副會長',
        value: 'viceLeader'
    },
    {
        label: '一般會員',
        value: 'member'
    }
];

// 目前先這樣之後請後端升級為會長在驗證
const submitModifyVice = async () => {
    if (!selectedRole.value) {
        alert('請先選擇階級');
        return;
    }

    const userId =
        selectedRole.value.value === 'member'
            ? '00000000-0000-0000-0000-000000000000'
            : props.selectedMember?.user_id;

    try {
        const payload = { new_vice_leader_user_id: userId };
        const res = await modifyvice(payload);
        console.log('res', res);
        alert('階級調整成功');
    } catch (error) {
        console.error('修改失敗:', error);
        alert('階級調整失敗');
    }
};
</script>

<template>
    <BasePopup :title="'階級調整'">
        <template #content>
            <div class="px-6">
                <div
                    class="flex bg-[#39292D] p-2 gap-1 justify-between items-center rounded mb-4"
                >
                    <div class="flex gap-2 items-center">
                        <img
                            class="w-10 h-10"
                            :src="
                                getAvatar(
                                    props.selectedMember?.user_seq_id,
                                    props.selectedMember?.avatar
                                )
                            "
                            alt=""
                        />
                        <div class="w-full flex flex-col">
                            <div class="text-left">
                                <span class="text-white text-sm">
                                    {{ props.selectedMember?.nickname }}
                                </span>
                            </div>
                            <div class="flex gap-2 items-center">
                                <div
                                    class="text-[#452201] font-bold bg-[#FCCA43] px-3 rounded text-sm"
                                >
                                    vip {{ props.selectedMember?.vip }}
                                </div>
                                <div
                                    class="text-white flex items-center gap-1 text-sm whitespace-nowrap"
                                >
                                    <span
                                        v-if="props.selectedMember?.is_online"
                                        class="w-3 h-3 bg-[#0BE039] rounded-full inline-block"
                                    ></span>
                                    <span
                                        v-else
                                        class="w-3 h-3 bg-[#BF2A23] rounded-full inline-block"
                                    ></span>
                                    在線
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="mr-2 text-center">
                        <div class="text-white text-sm">階級</div>
                        <div
                            v-if="props.selectedMember?.is_leader"
                            class="text-[#FCCA43] text-sm whitespace-nowrap"
                        >
                            會長
                        </div>
                        <div
                            v-else-if="props.selectedMember?.is_vice_leader"
                            class="text-[#FCCA43] text-sm whitespace-nowrap"
                        >
                            副會長
                        </div>
                        <div
                            class="text-[#FCCA43] text-sm whitespace-nowrap"
                            v-else
                        >
                            一般會員
                        </div>
                    </div>
                </div>
                <div
                    @click="toggleDropdown"
                    class="text-center cursor-pointer text-white bg-[#39292D] rounded-md py-2 relative"
                >
                    {{ selectedRole?.label || '請選擇階級' }}

                    <div class="absolute top-[50%] right-4 -translate-y-1/2">
                        <ChevronDown :class="{ 'rotate-180': dropDownOpen }" />
                    </div>
                </div>
                <div
                    v-if="dropDownOpen"
                    class="text-center bg-[#C7CBD3] rounded-md cursor-pointer"
                >
                    <div
                        @click="selectRole(role)"
                        class="py-2"
                        v-for="role in roles"
                        :key="role.value"
                    >
                        {{ role.label }}
                    </div>
                </div>
                <div class="text-center my-4">
                    <span
                        class="text-sm bg-[#5BC699] text-[#fff] py-2 px-6 rounded-3xl cursor-pointer whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-3xl"
                        @click="submitModifyVice"
                    >
                        確定
                    </span>
                </div>
            </div>
        </template>
    </BasePopup>
</template>

<style></style>
