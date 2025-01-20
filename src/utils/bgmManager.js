import BGMPath from '@/assets/media/background.mp3';

let isBGMAlreadyPlaying = false;

const BGM = new Audio(BGMPath);
BGM.loop = false;

export function BGMPlay() {
    if (!isBGMAlreadyPlaying) {
        BGM.play().catch((error) => {
            console.error('自動播放被阻止：', error);
            document.addEventListener(
                'click',
                () => {
                    BGM.play();
                    localStorage.setItem('is_bgm_playing', 'true');
                },
                { once: true }
            );
        });
        isBGMAlreadyPlaying = true;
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
