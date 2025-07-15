import { showReminder } from '@/components/play-now/popup/popupService';
import router from '@/router';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { computed } from 'vue';
import { useLocalStorage } from './useLocalStorage';

export function useGameList() {
    const maxRecent = 30;
    const experienceGame = constant.GameType.Experience;
    const myVIPLevel = computed(() => {
        const { getVIPLevel } = useUserInfoStore();
        return getVIPLevel();
    });

    const isCanPlay = (game) => {
        return myVIPLevel.value >= game.vip;
    };

    const goToGame = async (game) => {
        const { data: recentGameList } = useLocalStorage('recentGame', []);
        const index = recentGameList.value.indexOf(game.id);
        if (index !== -1) {
            recentGameList.value.splice(index, 1);
        }
        if (recentGameList.value.length >= maxRecent) {
            recentGameList.value.shift();
        }

        recentGameList.value.push(game.id);
        useLocalStorage.write('recentGame', recentGameList.value);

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
