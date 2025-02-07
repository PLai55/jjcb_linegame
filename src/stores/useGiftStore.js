import { list } from '@/api/v1/gift';
import constant from '@/utils/constant';
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

export const useGiftStore = defineStore('gift', () => {
    const giftList = ref([]);

    const hasNewGift = computed(() => {
        return giftList.value.some(
            (gift) =>
                gift.status === constant.GiftState.Pending && !gift.isExpired
        );
    });

    const hasExpiredGift = computed(() => {
        return giftList.value.some(
            (gift) =>
                gift.isExpired && gift.status !== constant.GiftState.Recycled
        );
    });

    const getGiftList = async (type) => {
        try {
            const result = await list({
                type: type
            });
            const { data } = result.data;
            const recivedList = data.map((d) => {
                return {
                    id: d.id,
                    time: d.send_time,
                    giverName: d.giver_nickname,
                    amount: d.gift_content.amount_apy,
                    status: d.status,
                    isExpired: d.is_expired
                };
            });
            giftList.value = recivedList;
        } catch (err) {
            console.error(err);
        }
    };

    return {
        giftList,
        hasNewGift,
        hasExpiredGift,
        getGiftList
    };
});
