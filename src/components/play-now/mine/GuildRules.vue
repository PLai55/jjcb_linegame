<script setup>
const guildLevels = [
    { level: 0, maxPeople: '30人', condition: '-' },
    { level: 1, maxPeople: '40人', condition: '累積達10萬以上' },
    { level: 2, maxPeople: '50人', condition: '累積達30萬以上' },
    { level: 3, maxPeople: '60人', condition: '累積達60萬以上' },
    { level: 4, maxPeople: '70人', condition: '累積達300萬以上' },
    { level: 5, maxPeople: '80人', condition: '累積達1000萬以上' },
    { level: 6, maxPeople: '100人', condition: '累積達3000萬以上' },
    { level: 7, maxPeople: '120人', condition: '累積達4500萬以上' },
    { level: 8, maxPeople: '150人', condition: '累積達6000萬以上' },
    { level: 9, maxPeople: '180人', condition: '累積達8000萬以上' },
    { level: 10, maxPeople: '250人', condition: '累積達1億以上' }
];
</script>

<template>
    <div>
        <div class="mb-[20px] gradient-divider-text">
            <span
                class="text-[#fff] bg-[#B07F61] inline-block py-[5px] px-[25px] rounded-[100px] inset-shadow-custom"
            >
                加入公會
            </span>
        </div>
        <div class="text-left mb-[20px]">
            <div class="text-[#fff] text-[14px]">
                1.若是透過公會長邀請進入遊戲，便會直接所屬該公會
            </div>
            <div class="text-[#fff] text-[14px]">
                2.未透過邀請的新玩家進入遊戲會加入預設公會
            </div>
            <div class="text-[#fff] text-[14px]">
                3.若有變更公會的需求，請洽公會長或客服進行詢問
            </div>
        </div>

        <div class="mb-[20px] gradient-divider-text">
            <span
                class="text-[#fff] bg-[#B07F61] inline-block py-[5px] px-[25px] rounded-[100px] inset-shadow-custom"
            >
                副會長
            </span>
        </div>
        <div class="text-left mb-[20px]">
            <div class="text-[#fff] text-[14px]">
                1.公會長可以指派一名副會長
            </div>
            <div class="text-[#fff] text-[14px]">
                2.副會長擁有剔除公會成員、群發公會站內信功能
            </div>
        </div>
        <div class="mb-[20px] gradient-divider-text">
            <span
                class="text-[#fff] bg-[#B07F61] inline-block py-[5px] px-[25px] rounded-[100px] inset-shadow-custom"
            >
                公會金庫
            </span>
        </div>
        <div class="text-left mb-[20px]">
            <div class="text-[#fff] text-[14px]">
                1.每位公會會員「進行遊戲時」每一筆押注金額皆會按照 「回饋金幣比例」額外返還至公會金庫中
            </div>
            <div class="text-[#00B682] text-[14px]">累積條件:</div>
            <div class="text-[#EBE5D4] text-[14px]">
                1.單筆遊戲押注需達 10 金幣以上才會計算回饋
            </div>
            <div class="bg-[#C1AB9C] rounded-[10px] py-[15px] px-[10px]">
                <div class="text-[#FFF8E2] text-[14px]">範例</div>

                <div class="text-[#FFF8E2] text-[14px]">
                    1.會員小明在金光公會，金光公會的等級為「0」 小明遊玩宙斯機台，單筆遊戲押注為「10」金幣 這筆押注將累積「10x0.2%=
                    0.02」金幣到公會金庫當中
                </div>
                <div class="text-[#FFF8E2] text-[14px]">
                    2.會員小美在銀光公會，銀光公會的等級為「3」 但小美遊玩宙斯機台時，單筆遊戲押注為「5」金幣 未達最低門檻，因此押注沒有返還
                </div>
                <div class="text-[#FFF8E2] text-[14px]">
                    3.每筆返還都會即時的進入「公會金庫」中
                </div>
            </div>
            <div class="text-[#00B682] text-[14px]">領取與分配：</div>
            <div class="text-[#EBE5D4] text-[14px]">
                1.公會會長可以自由領取「公會金庫」中的金幣
            </div>
            <div class="text-[#EBE5D4] text-[14px]">
                2.也能分配給「指定會員」金幣
            </div>
            <div class="bg-[#C1AB9C] rounded-[10px] py-[15px] px-[10px]">
                <div class="text-[#FFF8E2] text-[14px]">備註</div>
                <div class="text-[#FFF8E2] text-[14px]">
                    1.公會金庫內的金幣必須超過「10萬」才可進行操作
                </div>
                <div class="text-[#FFF8E2] text-[14px]">
                    2.公會金庫內的金幣 等同於 遊戲金幣
                </div>
            </div>
        </div>
        <div class="mb-[20px] gradient-divider-text">
            <span
                class="text-[#fff] bg-[#B07F61] inline-block py-[5px] px-[25px] rounded-[100px] inset-shadow-custom"
            >
                公會等級
            </span>
        </div>
        <table
            class="min-w-full table-auto border border-gray-300 text-center text-white mb-[100px]"
        >
            <thead class="bg-[#C1AB9C]">
                <tr>
                    <th class="px-4 py-2 border whitespace-nowrap">等級</th>
                    <th class="px-4 py-2 border whitespace-nowrap">人數上限</th>
                    <th class="px-4 py-2 border">
                        升級條件
                        <br />
                        <span class="text-sm">(公會金庫累積金幣)</span>
                    </th>
                </tr>
            </thead>
            <tbody class="bg-[#fff]">
                <tr
                    v-for="item in guildLevels"
                    :key="item.level"
                    class="border-b text-[#333]"
                >
                    <td class="px-3 py-2 border">{{ item.level }}</td>
                    <td class="px-3 py-2 border">
                        {{ item.maxPeople || '-' }}
                    </td>
                    <td class="px-3 py-2 border">
                        {{ item.condition || '-' }}
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<style scoped>
.gradient-divider-text {
    position: relative;
    z-index: 5;
}
.gradient-divider-text::after {
    content: '';
    width: 100%;
    height: 1px;
    background-image: linear-gradient(
        to right,
        rgba(255, 255, 255, 0),
        #bc805d,
        rgba(255, 255, 255, 0)
    );
    display: block;
    position: absolute;
    top: 50%;
    z-index: -4;
}
.inset-shadow-custom {
    box-shadow:
        inset 2px 2px 1px 0 rgba(255, 255, 255, 0.247),
        inset -2px -2px 1px 0 #68343f;
}
</style>
