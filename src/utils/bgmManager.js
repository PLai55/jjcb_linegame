import BGMPath from '@/assets/media/background.mp3';

let isBGMAlreadyPlaying = false;

const BGM = new Audio(BGMPath);
BGM.loop = false;
// const BGMOne = new Audio(BGMPathOne);
// const BGMTwo = new Audio(BGMPathTwo);

// BGMOne.loop = false;
// BGMTwo.loop = false;

// BGMOne.addEventListener('ended', () => {
//     BGMTwo.play().catch((error) => {
//         console.error('自動播放被阻止：', error);
//     });
// });

// BGMTwo.addEventListener('ended', () => {
//     BGMOne.play().catch((error) => {
//         console.error('自動播放被阻止：', error);
//     });
// });

export function BGMPlay() {
    if (!isBGMAlreadyPlaying) {
        BGM.play().catch((error) => {
            console.error('自動播放被阻止：', error);
        });
        // BGMOne.play().catch((error) => {
        //     console.error('自動播放被阻止：', error);
        // });
        // isBGMAlreadyPlaying = true;
    }
}

export function BGMStop() {
    if (isBGMAlreadyPlaying) {
        BGM.pause();
        BGM.currentTime = 0;
        // BGMOne.pause();
        // BGMTwo.pause();
        // BGMOne.currentTime = 0;
        // BGMTwo.currentTime = 0;
        isBGMAlreadyPlaying = false;
    }
}

export function isBGMPlaying() {
    return isBGMAlreadyPlaying;
}
