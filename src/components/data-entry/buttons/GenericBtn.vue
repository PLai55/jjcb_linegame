<script setup>
import { computed, ref } from 'vue';

const btnClickOutAnimate = ref(false);
const props = defineProps({
    size: {
        type: String,
        default: 'medium'
    },
    text: {
        type: String,
        default: '確定'
    },
    color: {
        type: String,
        default: 'orange'
    },
    borderColor: {
        type: String,
        default: '#fff8e4'
    },
    icon: Function,
    btnFn: Function,
    disabled: {
        type: Boolean,
        default: false
    },
    iconSrc: String,
    isPlatinumBtn: {
        type: Boolean,
        default: false
    },
    isBorderExist: {
        type: Boolean,
        default: false
    }
});

const btnSize = computed(() => {
    const customSize = {
        inCharge: {
            width: '60px',
            height: '40px',
            fontSize: '16px',
            '--border-color': props.borderColor
        },
        inSquare: {
            width: '80px',
            height: '30px',
            fontSize: '15px',
            '--border-color': props.borderColor
        },
        xs: {
            width: '70px',
            height: '38px',
            fontSize: '16px',
            '--border-color': props.borderColor
        },
        mini: {
            width: '100px',
            height: '40px',
            fontSize: '13px',
            '--border-color': props.borderColor
        },
        small: {
            width: '120px',
            height: '42px',
            fontSize: '16px',
            '--border-color': props.borderColor
        },
        normal: {
            width: '180px',
            height: '45px',
            fontSize: '16px',
            '--border-color': props.borderColor
        },
        medium: {
            width: '240px',
            height: '56px',
            fontSize: '19px',
            '--border-color': props.borderColor
        },
        fullwidth: {
            width: '100%',
            height: '50px',
            fontSize: '19px',
            '--border-color': props.borderColor
        }
    };

    return customSize[props.size];
});

const iconSize = computed(() => {
    const customIcon = {
        mini: {
            width: '14px',
            height: '14px'
        },
        small: {
            width: '16px',
            height: '16px'
        },
        medium: {
            width: '24px',
            height: '24px'
        }
    };

    return customIcon[props.size];
});

const btnColor = computed(() => {
    const customColor = {
        green: {
            backgroundImage: `linear-gradient(-90deg, #00dda4, #03a57b)`,
            color: '#fff8e4',
            textShadow: `1px 1px 0 rgba(0, 0, 0, 1)`
        },
        lineGreen: {
            backgroundColor: '#06c755',
            boxShadow: `0 8px 16px 0 rgba(6, 199, 85, .48), inset -2px -4px 6px 0 rgba(6, 199, 85, .72), inset 0 2px 1px 0 rgba(255, 253, 247, .48)`,
            color: '#fafafa',
            textShadow: `1px 1px 0 rgba(69, 34, 1, 0.48)`
        },
        purple: {
            backgroundImage: `linear-gradient(-90deg, #d4008c, #ae0274)`,
            color: '#fff8e4',
            textShadow: `1px 1px 0 rgba(0, 0, 0, 1)`
        },
        blue: {
            backgroundImage: `linear-gradient(90deg, #0271af, #0088d4)`,
            color: '#fff8e4',
            textShadow: `1px 1px 0 rgba(0, 0, 0, 1)`
        },
        goldBorderPurple: {
            backgroundImage: `linear-gradient(90deg, #ad3757, #bd5079)`,
            '--border-color': '#f4b63f',
            color: '#f4b63f',
            textShadow: `1px 1px 0 rgba(0, 0, 0, 1)`
        },
        gray: {
            backgroundImage: `linear-gradient(135deg, #7d7d7d, #525252)`,
            boxShadow: `0 8px 16px 0 rgba(125, 125, 125, .48), inset -2px -4px 2px 0 rgba(82, 82, 82, .72), inset 0 2px 1px 0 rgba(255, 255, 255, .32)`,
            color: '#f5f5f5',
            textShadow: `1px 1px 0 rgba(0, 0, 0, 1)`
        },
        red: {
            backgroundImage: `linear-gradient(135deg, #c23c59, #d15c79)`,
            color: '#fff',
            textShadow: `1px 1px 2px rgba(0, 0, 0, 0.8)`
        },
        yellow: {
            backgroundImage: `linear-gradient(to bottom, #FFE9BB, #FFB44C)`,
            color: '#333'
        },
        newRed: {
            backgroundImage: `linear-gradient(to bottom, #FE9A9A, #E23B3E)`,
            color: '#fff'
        },
        gray: {
            backgroundImage: `linear-gradient(to bottom, #F8EADA, #E7CCB0)`,
            color: '#333333'
        },
        newLightGreen: {
            backgroundImage: `linear-gradient(to bottom, #05B974, #00894E)`,
            color: '#fff'
        },
        newCoffee: {
            backgroundImage: `linear-gradient(to bottom, #DE853C, #982300)`,
            color: '#fff'
        },
        newBrown: {
            backgroundImage: `linear-gradient(to bottom, #CCAC9C, #7F4726)`,
            color: '#fff'
        }
    };

    return customColor[props.color];
});

const handleBtnClick = async () => {
    // 觸發 leave 動畫
    btnClickOutAnimate.value = true;

    setTimeout(() => {
        // 執行 btnFn 前，重設動畫初始值
        btnClickOutAnimate.value = false;

        // 執行按鈕外部功能
        props.btnFn();
    }, 50);
};
</script>

<template>
    <Transition
        v-show="!btnClickOutAnimate"
        leave-active-class="animate__animated animate__bounceOut"
    >
        <div
            v-if="!isPlatinumBtn"
            class="flex justify-center items-center flex-col hover:cursor-pointer"
        >
            <button
                type="button"
                class="relative flex justify-center items-center flex-row rounded-[28px]"
                :class="{
                    'main-btn': !isBorderExist && !isPlatinumBtn,
                    'main-platinum-btn': !(!isBorderExist && !isPlatinumBtn)
                }"
                :style="btnSize"
                @click="handleBtnClick"
                :disabled="props.disabled"
            >
                <div
                    class="w-full h-full flex justify-center items-center flex-row font-extrabold rounded-[28px] relative"
                    :style="btnColor"
                >
                    <img
                        :src="props.iconSrc"
                        :alt="`${text}圖片`"
                        v-if="props.iconSrc"
                        class="w-[25px] absolute top-[50%] left-6 translate-y-[-50%]"
                    />
                    <component
                        :is="props.icon"
                        class="w-fit h-fit mr-2"
                        :style="iconSize"
                    />
                    {{ text }}
                </div>

                <div
                    v-if="props.disabled"
                    class="mask absolute inset-0 bg-[#fafafa] opacity-50 flex justify-center items-center rounded-[8px]"
                ></div>
            </button>
        </div>
        <div
            v-else
            class="flex justify-center items-center flex-col hover:cursor-pointer"
        >
            <button
                type="button"
                class="main-platinum-btn relative flex justify-center items-center flex-row rounded-[8px]"
                :style="btnSize"
                @click="handleBtnClick"
                :disabled="props.disabled"
            >
                <div
                    class="w-full h-full flex justify-center items-center flex-row font-extrabold rounded-[8px] relative"
                    :style="btnColor"
                >
                    <img
                        :src="props.iconSrc"
                        :alt="`${text}圖片`"
                        v-if="props.iconSrc"
                        class="w-[25px] absolute top-[50%] left-6 translate-y-[-50%]"
                    />
                    <component
                        :is="props.icon"
                        class="w-fit h-fit mr-2"
                        :style="iconSize"
                    />
                    {{ text }}
                </div>

                <div
                    v-if="props.disabled"
                    class="mask absolute inset-0 bg-[#fafafa] opacity-50 flex justify-center items-center rounded-[8px]"
                ></div>
            </button>
        </div>
    </Transition>
</template>

<style scoped>
.main-btn {
    box-shadow: 0 3px 5px 0 rgba(0, 0, 0, 0.32);

    &::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translateY(-50%) translateX(-50%);
        width: 97%;
        height: 95%;
        border: 1px solid var(--border-color);
        border-radius: 28px;
    }
}

.main-platinum-btn {
    box-shadow: 0 3px 5px 0 rgba(0, 0, 0, 0.32);
}
</style>
