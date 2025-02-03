import BGMPath from '@/assets/media/background.mp3';

let isBGMAlreadyPlaying = false;

const BGM = new Audio(BGMPath);
BGM.loop = false;

// 監聽頁面可見性變化 (當使用者切換或退出畫面)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // 頁面隱藏時，暫停音樂但不清除 `isBGMAlreadyPlaying`
        if (isBGMAlreadyPlaying) {
            BGM.pause();
        }
    } else {
        // 頁面回到可見時，恢復播放（僅當音樂原本正在播放）
        if (isBGMAlreadyPlaying) {
            BGM.play().catch((error) => {
                console.error('自動播放被阻止：', error);
            });
        }
    }
});

export function BGMPlay() {
    if (!isBGMAlreadyPlaying) {
        BGM.play()
            .then(() => {
                isBGMAlreadyPlaying = true;
            })
            .catch((error) => {
                console.error('自動播放被阻止：', error);
                document.addEventListener(
                    'click',
                    () => {
                        BGM.play().then(() => {
                            isBGMAlreadyPlaying = true;
                            localStorage.setItem('is_bgm_playing', 'true');
                        });
                    },
                    { once: true }
                );
            });
    }
}

export function BGMStop() {
    if (isBGMAlreadyPlaying) {
        BGM.pause();
        BGM.currentTime = 0;
        isBGMAlreadyPlaying = false;
    }
}

export function isBGMPlaying() {
    return isBGMAlreadyPlaying;
}
