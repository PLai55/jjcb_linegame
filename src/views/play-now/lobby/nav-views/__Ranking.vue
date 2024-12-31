// <script setup>
// import { ref, onMounted } from 'vue';
// import { ranking } from '@/api/leaderboard/ranking';
// import { useNickname } from '@/vue-hooks/useNickname';
// import { useAvatar } from '@/vue-hooks/useAvatar';
// import { useCoinStore } from '@/stores/useCoinStore';

// import user_img_1 from '@/assets/images/play-now/cat-avatar-01.png';
// import user_img_2 from '@/assets/images/play-now/cat-avatar-02.png';
// import user_img_3 from '@/assets/images/play-now/cat-avatar-03.png';
// import user_img_4 from '@/assets/images/play-now/cat-avatar-04.png';
// import user_img_5 from '@/assets/images/play-now/cat-avatar-05.png';
// import user_img_6 from '@/assets/images/play-now/cat-avatar-06.png';
// import user_img_7 from '@/assets/images/play-now/cat-avatar-07.png';
// import user_img_8 from '@/assets/images/play-now/cat-avatar-08.png';
// import user_img_9 from '@/assets/images/play-now/cat-avatar-09.png';
// import user_img_10 from '@/assets/images/play-now/cat-avatar-10.png';

// // 顯示暱稱 & 頭像
// const { nickname } = useNickname();
// const { avatar } = useAvatar();

// // 顯示用戶金幣
// const money = ref(0);
// const getMoneyValue = async () => {
//     const { coins } = useCoinStore();
//     money.value = coins;
// };

// const imgList = [
//     user_img_1,
//     user_img_2,
//     user_img_3,
//     user_img_4,
//     user_img_5,
//     user_img_6,
//     user_img_7,
//     user_img_8,
//     user_img_9,
//     user_img_10
// ];

// const randomImage = () => {
//     return imgList[Math.floor(Math.random() * imgList.length)];
// };

// const dataRanking = ref([]);
// const getRanking = async () => {
//     try {
//         const response = await ranking();
//         // console.log('ranking API Response:', response);
//         if (response.status === 'ok') {
//             dataRanking.value = response.data;
//         }
//     } catch (error) {
//         console.error('Fetching API Error:', error);
//     }
// };

// onMounted(() => {
//     getMoneyValue();
//     getRanking();
// });
// </script>

// <template>
//     <div class="max-w-[430px] w-full h-full content-wrapper">
//         <div class="content">
//             <div class="leaderboard-area w-full">
//                 <p>鳳幣餘額排名，每 15 分鐘更新</p>
//                 <ul class="ranking-list">
//                     <li
//                         class="top"
//                         v-for="(item, index) in dataRanking.slice(0, 3)"
//                         :key="index"
//                         :class="{ top: index === 0 }"
//                     >
//                         <div class="area-l">
//                             <div class="leader-img">{{ index + 1 }}</div>
//                             <div class="user-img">
//                                 <img
//                                     :src="randomImage()"
//                                     alt=""
//                                     class="ronded rounded-full"
//                                 />
//                             </div>
//                             <div class="user-name">{{ item.name }}</div>
//                         </div>
//                         <div class="area-r">
//                             <div class="icon-money">
//                                 <img
//                                     src="@/assets/images/play-now/icon-money.png"
//                                     alt=""
//                                 />
//                             </div>
//                             <div class="user-money">{{ item.money }}</div>
//                         </div>
//                     </li>

//                     <li
//                         v-for="(item, index) in dataRanking.slice(3)"
//                         :key="index"
//                         :class="{ top: index === 0 }"
//                     >
//                         <div class="area-l">
//                             <div class="leader-img">{{ index + 3 }}</div>
//                             <div class="user-img">
//                                 <img
//                                     :src="randomImage()"
//                                     alt=""
//                                     class="ronded rounded-full"
//                                 />
//                             </div>
//                             <div class="user-name">{{ item.name }}</div>
//                         </div>
//                         <div class="area-r">
//                             <div class="icon-money">
//                                 <img
//                                     src="@/assets/images/play-now/icon-money.png"
//                                     alt=""
//                                 />
//                             </div>
//                             <div class="user-money">{{ item.money }}</div>
//                         </div>
//                     </li>
//                 </ul>
//             </div>
//         </div>

//         <!-- 個人排行 -->
//         <div class="current-box">
//             <div class="area-l">
//                 <div class="leader-img">50+</div>
//                 <div class="user-img">
//                     <img :src="avatar" alt="" />
//                 </div>
//                 <div class="user-name">{{ nickname }}</div>
//             </div>
//             <div class="area-r">
//                 <div class="icon-money">
//                     <img src="@/assets/images/play-now/icon-money.png" alt="" />
//                 </div>
//                 <div class="user-money">{{ money }}</div>
//             </div>
//         </div>
//     </div>
// </template>

// <style scoped>
// .content-wrapper {
//     height: 100%;
//     padding: 24px 16px 130px 16px;
//     overflow-y: auto;
//     scrollbar-width: none;

//     .leaderboard-area {
//         p {
//             margin-bottom: 8px;
//             font-size: 12px;
//             color: #452201;
//             font-weight: 500;
//             font-stretch: 100%;
//             text-align: right;
//         }

//         li.top {
//             background-image: linear-gradient(to bottom, #fbc323, #fde397);
//             background-image: top;
//             background-size: cover;
//             box-shadow: 0 8px 16px 0 rgba(127, 63, 2, 0.32);
//             border: 4px solid #fafafa;
//             border-radius: 16px;
//         }

//         li {
//             width: 100%;
//             height: 48px;
//             margin-bottom: 8px;
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//             flex-direction: row;
//             background-color: #fff8e4;
//             box-shadow: 0 8px 16px 0 rgba(127, 63, 2, 0.32);
//             border: 4px solid #f4b63f;
//             border-radius: 16px;

//             .area-l {
//                 height: 100%;
//                 display: flex;
//                 justify-content: flex-start;
//                 align-items: center;
//                 flex-direction: row;

//                 .leader-img {
//                     width: 48px;
//                     height: 48px;
//                     display: flex;
//                     justify-content: center;
//                     align-items: center;
//                     flex-direction: row;
//                     flex-shrink: 0;
//                     font-size: 19px;
//                     font-weight: 800;
//                     font-stretch: 90%;
//                     color: #f4b63f;
//                     text-shadow:
//                         2px 2px 2px rgba(69, 34, 1, 0.72),
//                         1px 1px 1px rgba(69, 34, 1, 0.72),
//                         -1px -1px 0 #fafafa;

//                     img {
//                         width: 100%;
//                         height: 100%;
//                         border-radius: 100%;
//                     }
//                 }

//                 .user-img {
//                     width: 32px;
//                     height: 32px;
//                     border-radius: 100%;
//                     border: 2px solid #f4b63f;
//                     margin: 0 4px 0 -4px;
//                     flex-shrink: 0;
//                 }

//                 .user-name {
//                     font-size: 12px;
//                     font-weight: 800;
//                     font-stretch: 90%;
//                     color: #452201;
//                     text-shadow: 1px 1px 0 #fff8e4;
//                 }
//             }

//             .area-r {
//                 height: 100%;
//                 display: flex;
//                 justify-content: flex-end;
//                 align-items: center;
//                 flex-direction: row;

//                 .icon-money {
//                     width: 20px;
//                     height: 20px;
//                     margin: 0 2px 3px 2px;
//                     flex-shrink: 0;
//                     box-shadow: 0 4px 8px 0 rgba(69, 34, 1, 0.48);
//                     border-radius: 100%;

//                     img {
//                         width: 100%;
//                         height: 100%;
//                         pointer-events: none;
//                         vertical-align: middle;
//                         border: 0;
//                     }
//                 }

//                 .user-money {
//                     font-size: 16px;
//                     font-weight: 800;
//                     font-stretch: 90%;
//                     color: #452201;
//                     text-shadow: 1px 1px 0 #fff8e4;
//                     padding-right: 8px;
//                 }
//             }
//         }
//     }
// }

// .current-box {
//     height: 120px;
//     padding: 0px 16px 0 16px;
//     background-image: linear-gradient(135deg, #fafafa, #e9f0f4);
//     box-shadow:
//         0 8px 16px 0 rgba(69, 34, 1, 0.32),
//         inset -2px -4px 2px 0 rgba(127, 63, 2, 0.16),
//         inset 0 2px 1px 0 #fafafa;
//     text-shadow: 1px 1px 0 #fff8e4;
//     color: #452201;
//     border-radius: 24px 24px 0 0;
//     display: flex;
//     justify-content: space-between;
//     align-items: flex-start;
//     flex-direction: row;
//     position: fixed;
//     bottom: 0;
//     left: -8px;
//     right: -8px;
//     z-index: 10;

//     .area-l {
//         height: 48px;
//         display: flex;
//         justify-content: flex-start;
//         align-items: center;
//         flex-direction: row;

//         .leader-img {
//             width: 48px;
//             height: 48px;
//             display: flex;
//             justify-content: center;
//             align-items: center;
//             flex-direction: row;
//             flex-shrink: 0;
//             font-size: 19px;
//             font-weight: 800;
//             font-stretch: 90%;
//             color: #f4b63f;
//             text-shadow:
//                 2px 2px 2px rgba(69, 34, 1, 0.72),
//                 1px 1px 1px rgba(69, 34, 1, 0.72),
//                 -1px -1px 0 #fafafa;
//         }

//         .user-img {
//             width: 32px;
//             height: 32px;
//             border-radius: 100%;
//             border: 2px solid #f4b63f;
//             margin: 0 4px;
//             flex-shrink: 0;
//             position: relative;

//             img {
//                 width: 100%;
//                 height: 100%;
//                 border-radius: 100%;
//                 position: relative;
//                 pointer-events: none;
//                 vertical-align: middle;
//                 border: 0;
//             }
//         }

//         .user-name {
//             font-size: 12px;
//             font-weight: 800;
//             font-stretch: 90%;
//             color: #452201;
//             text-shadow: 1px 1px 0 #fff8e4;
//         }
//     }

//     .area-r {
//         height: 48px;
//         display: flex;
//         justify-content: flex-end;
//         align-items: center;
//         flex-direction: row;

//         .icon-money {
//             width: 20px;
//             height: 20px;
//             margin: 0 2px 3px 2px;
//             flex-shrink: 0;
//             box-shadow: 0 4px 8px 0 rgba(69, 34, 1, 0.48);
//             border-radius: 100%;

//             img {
//                 width: 100%;
//                 height: 100%;
//                 pointer-events: none;
//                 vertical-align: middle;
//                 border: 0;
//             }
//         }

//         .user-money {
//             font-size: 16px;
//             font-weight: 800;
//             font-stretch: 90%;
//             color: #452201;
//             text-shadow: 1px 1px 0 #fff8e4;
//             padding-right: 8px;
//         }
//     }
// }
// </style>
