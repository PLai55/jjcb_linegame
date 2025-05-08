import { showReminder } from '@/components/play-now/popup/popupService';
import router from '@/router';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { computed } from 'vue';

export function useGameList() {
    const experienceGame = constant.GameType.Experience;

    const myVIPLevel = computed(() => {
        const { getVIPLevel } = useUserInfoStore();
        return getVIPLevel();
    });

    const isCanPlay = (game) => {
        return myVIPLevel.value >= game.vip;
    };

    const goToGame = async (game) => {
        // 維護中
        if (game.state === constant.GameState.Disabled) {
            await showReminder('遊戲維護中，請稍後再試');
            return;
        }
        // VIP等級不足
        if (game.vip > myVIPLevel.value) {
            await showReminder(
                `此遊戲VIP等級為${game.vip}，您的VIP等級為${myVIPLevel.value}\n請提升VIP等級`
            );
            return;
        }
        router.push({
            name: 'game-iframe',
            query: { id: game.id, screen: game.screen, type: game.type }
        });
    };

    return {
        experienceGame,
        myVIPLevel,
        isCanPlay,
        goToGame
    };
}
