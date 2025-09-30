import alertSoundFile from '@/assets/media/alert_happy.mp3';
import closeSoundFile from '@/assets/media/close.mp3';
import gameCloseSoundFile from '@/assets/media/game_close.mp3';
import gameStartSoundFile from '@/assets/media/game_start.mp3';
import menuBtnSoundFile from '@/assets/media/menu_btn.mp3';
import normalBtnSoundFile from '@/assets/media/normal_btn.mp3';
import subMenuBtnSoundFile from '@/assets/media/sub_menu_btn.mp3';
import { useLocalStorage } from '@/composables/useLocalStorage';

// 引入所有的音效檔案
const normalBtnSound = new Audio(normalBtnSoundFile);
const closeSound = new Audio(closeSoundFile);
const menuBtnSound = new Audio(menuBtnSoundFile);
const subMenuBtnSound = new Audio(subMenuBtnSoundFile);
const alertSound = new Audio(alertSoundFile);
const gameStartSound = new Audio(gameStartSoundFile);
const gameCloseSound = new Audio(gameCloseSoundFile);

// 創建並導出 isSoundsOpen 的 useLocalStorage 狀態
const { data: isSoundsOpen } = useLocalStorage('is_sound_open', true);

// 初始化 isSoundsOpen 的方法
function defaultInit() {
    if (localStorage.getItem('is_sound_open') === null) {
        useLocalStorage.write('is_sound_open', true);
    }
}

function setSound(sound, isSoundsOpen) {
    if (isSoundsOpen.value) {
        sound.currentTime = 0;
        sound.play();
    }
}

export {
    alertSound,
    closeSound,
    defaultInit,
    setSound,
    gameCloseSound,
    gameStartSound,
    isSoundsOpen,
    menuBtnSound,
    normalBtnSound,
    subMenuBtnSound
};
