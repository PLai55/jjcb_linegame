<script setup>
import { useUserInfoStore } from '@/stores/useUserInfoStore';

const uStore = useUserInfoStore();
</script>

<template>
    <div
        class="clearify lg:flex justify-center items-center w-full py-8 border-y border-b-white"
    >
        <!-- 遊戲聲明 -->
        <div
            class="flex justify-center items-center flex-row px-5 w-full lg:w-4/5"
        >
            <img
                src="@/assets/images/logo.png"
                alt=""
                class="hidden lg:block h-28 w-fit mr-4"
            />
            <div class="text-left">
                <p class="text-xs lg:text-sm">
                    ※登入並進行遊戲代表您同意並遵守隱私權條款、會員服務條款、遊戲管理規章
                    本遊戲情節涉及棋牌益智及娛樂，非現金交易賭博，使用者請勿進行非法遊戲幣交易。
                    注意使用時間、避免沉迷。遊戲為免費使用，遊戲另供購買虛擬遊戲幣、物品等付費服務。
                    <br />
                    <br />
                    本遊戲含有部分成人內容，未滿18歲的玩家請勿進入遊戲。為了保障未成年人的權益，我們堅定地禁止未滿18歲的玩家進行本遊戲，請您理解並遵守相關法規。如有違反，後果自負。謝謝您的合作。
                </p>
            </div>
        </div>
        <!-- APP & Payment -->
        <!-- <div
            class="payment-box hidden lg:flex justify-start items-start flex-col divider-left px-6"
        >
            <div class="device-box">
                <div class="ios">
                    <img src="@/assets/images/official/ios.png" alt="" />
                </div>
                <div class="android">
                    <img src="@/assets/images/official/android.png" alt="" />
                </div>
            </div>
            <div class="payment-logo-box">
                <img src="@/assets/images/official/payment-01.png" alt="" />
                <img src="@/assets/images/official/payment-02.png" alt="" />
                <img src="@/assets/images/official/payment-03.png" alt="" />
                <img src="@/assets/images/official/payment-04.png" alt="" />
                <img src="@/assets/images/official/payment-05.png" alt="" />
                <img src="@/assets/images/official/payment-06.png" alt="" />
            </div>
        </div> -->

        <!-- 儲值/登入 -->
        <div
            class="hidden lg:flex flex-col justify-center items-center gap-y-4 pl-6 border-l border-l-white"
        >
            <RouterLink
                to="/topup-points/"
                class="px-6 py-2 text-white bg-stone-700 rounded-2xl shadow-xl font-bold"
            >
                儲值點數
            </RouterLink>
            <button
                type="button"
                class="px-6 py-2 text-white bg-orange-500 rounded-2xl shadow-xl font-bold"
                @click="uStore.dialog.register = true"
            >
                註冊/登入
            </button>
        </div>
    </div>
</template>

<style scoped>
.clearify {
    /* display: flex;
    align-items: center;
    justify-content: center; */

    .device-box {
        width: 280px;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: row;
        margin: 16px 0;

        img {
            user-select: none;
        }

        div {
            background-color: rgba(178, 187, 196, 0.32);
            border-radius: 12px;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: row;
            margin: 0 8px;
        }

        .ios {
            width: 80px;
            height: 48px;

            img {
                width: 48px;
            }
        }

        .android {
            width: 124px;
            height: 48px;

            img {
                width: 92px;
            }
        }
    }

    .btn-box {
        display: none;
    }

    .payment-logo-box {
        width: 280px;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: row;

        img {
            width: auto;
            height: 24px;
            margin: 0 6px;
        }
    }
}

.payment-box,
.game-statement-box {
    width: 46%;
}

.double-btns {
    padding-left: 12px;
}

/* 最小桌機以上 */
@media only screen and (min-width: 1280px) {
    /* 顯示雙按鈕 */
    .double-btns {
        display: block;
    }

    .payment-box,
    .game-statement-box {
        width: 52%;
    }
}

/* 最小桌機以下 */
@media only screen and (min-width: 992px) and (max-width: 1279px) {
    /* 顯示雙按鈕 */
    .double-btns {
        display: block;
    }

    .payment-box,
    .game-statement-box {
        width: 64%;
    }
}

/* 平板以下 */
@media only screen and (max-width: 991px) {
    /* 隱藏雙按鈕 */
    /* .double-btns {
        display: none;
    } */

    .payment-box,
    .payment-box {
        width: 100%;
    }

    .game-logo {
        display: none;
    }
}

/* 平板 */
@media only screen and (min-width: 768px) and (max-width: 991px) {
    .game-statement-box {
        width: 72%;
    }
}

/* 平板 landscape */
@media only screen and (min-width: 768px) and (orientation: landscape) {
    .game-statement-box {
        width: 72%;
    }
}

/* 手機以下 */
@media only screen and (max-width: 480px) {
    .game-statement-box {
        width: 100%;
    }
}

@media (min-width: 992px) {
    .device-box {
        width: unset;
        margin: 0 0 24px 0;
        display: flex;
        justify-content: flex-start;
        align-items: center;
        flex-direction: row;
    }

    .payment-logo-box {
        width: unset;
        display: flex;
        justify-content: flex-start;
        align-items: center;
        flex-direction: row;
        flex-wrap: wrap;

        img {
            height: 32px;
            margin: 0 16px 8px 0;
        }
    }

    .btn-box {
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;

        .btn-go-add-value {
            width: 120px;
            height: 48px;
            background-image: linear-gradient(
                109deg,
                rgba(38, 61, 89, 0.72),
                #001b3b 99%
            );
            box-shadow:
                0 8px 16px 0 rgba(0, 27, 59, 0.32),
                inset 0 -3px 0 0 rgba(38, 61, 89, 0.72),
                inset 0 2px 4px 0 rgba(250, 250, 250, 0.32);
            color: #fafafa;
            text-shadow: 1px 1px 0 rgba(0, 27, 59, 0.48);
            border-radius: 12px;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: row;
            font-size: 14px;
            font-weight: 800;
            font-stretch: 90%;
            margin-bottom: 16px;
            position: relative;
            left: 0;
            margin-left: 12px;
        }

        .btn-go-login {
            width: 120px;
            height: 48px;
            background-image: linear-gradient(135deg, #ff8700, #ff3700);
            box-shadow:
                0 8px 16px 0 rgba(251, 87, 35, 0.48),
                inset 0 -3px 0 0 rgba(251, 141, 35, 0.72),
                inset 0 2px 4px 0 rgba(250, 250, 250, 0.32);
            color: #fafafa;
            text-shadow: 1px 1px 0 rgba(0, 27, 59, 0.48);
            border-radius: 12px;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: row;
            font-size: 14px;
            font-weight: 800;
            font-stretch: 90%;
            position: relative;
            left: 0;
            margin-left: 12px;
        }
    }
}
</style>
