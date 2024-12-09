import BGMPathOne from '@/assets/media/pineapple_music_01.wav';
import BGMPathTwo from '@/assets/media/pineapple_music_02.wav';

let isBGMAlreadyPlaying = false;

const BGMOne = new Audio(BGMPathOne);
const BGMTwo = new Audio(BGMPathTwo);

BGMOne.loop = false;
BGMTwo.loop = false;

BGMOne.addEventListener('ended', () => {
    BGMTwo.play().catch((error) => {
        console.error('自動播放被阻止：', error);
    });
});

BGMTwo.addEventListener('ended', () => {
    BGMOne.play().catch((error) => {
        console.error('自動播放被阻止：', error);
    });
});

export function BGMPlay() {
    if (!isBGMAlreadyPlaying) {
        BGMOne.play().catch((error) => {
            console.error('自動播放被阻止：', error);
        });
        isBGMAlreadyPlaying = true;
    }
}

export function BGMStop() {
    if (isBGMAlreadyPlaying) {
        BGMOne.pause();
        BGMTwo.pause();
        BGMOne.currentTime = 0;
        BGMTwo.currentTime = 0;
        isBGMAlreadyPlaying = false;
    }
}

export function isBGMPlaying() {
    return isBGMAlreadyPlaying;
}
