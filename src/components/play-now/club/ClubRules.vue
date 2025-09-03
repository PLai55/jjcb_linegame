<script setup>
import Divider from '@/components/play-now/Divider.vue';
</script>

<template>
    <div
        class="-translate-y-10 flex flex-col text-sm font-bold px-4 pb-10 overflow-y-auto club-rules-list"
    >
        <Divider
            :text="'建立公會'"
            :style="{ marginTop: '10px' }"
            :isNewStyleTitle="true"
        />
        <ul class="list-decimal text-left text-[#333333] text-sm px-8 mb-4">
            <li>無公會的玩家可建立公會</li>
            <li>玩家VIP等級必須達到6</li>
            <li>建立時需收取100萬寶幣</li>
        </ul>

        <Divider
            :text="'加入公會'"
            :style="{ marginTop: '10px' }"
            :isNewStyleTitle="true"
        />
        <ul class="list-decimal text-left text-[#333333] px-8 mb-4">
            <li>VIP1以上的玩家才可加入公會</li>
        </ul>
        <Divider
            :text="'退出公會'"
            :style="{ marginTop: '10px' }"
            :isNewStyleTitle="true"
        />
        <ul class="list-decimal text-left text-[#333333] px-8 mb-4">
            <li>退出公會後，必須等到隔日才可再申請加入公會</li>
        </ul>
        <Divider
            :text="'副會長'"
            :style="{ marginTop: '10px' }"
            :isNewStyleTitle="true"
        />
        <ul class="list-decimal text-left text-[#333333] px-8 mb-4">
            <li>公會長可以指派一名副會長</li>
            <li>副會長擁有協助「審核/踢除」公會成員的權限</li>
        </ul>
        <Divider
            :text="'會長交接'"
            :style="{ marginTop: '10px' }"
            :isNewStyleTitle="true"
        />
        <ul class="list-decimal text-left text-[#333333] px-8 mb-4">
            <li>公會長可以選擇交接「會長」職位給指定的會員</li>
            <li>公會長因違規被凍結帳號時，會長職位將轉移回創會會長</li>
            <li>若創會會長已不在公會，則轉移給副會長</li>
            <li>若公會也沒有副會長，則轉移給最早加入公會的一般會員</li>
            <li>公會除了會長無其他會員時，該公會直接解散</li>
        </ul>
        <Divider
            :text="'解散公會'"
            :style="{ marginTop: '10px' }"
            :isNewStyleTitle="true"
        />
        <ul class="list-decimal text-left text-[#333333] px-8 mb-4">
            <li>
                會長點選「解散公會」時，需再次確認是否確定解散，系統將直接解散公會，所有公會成員恢復成無公會狀態
            </li>
            <li>解散後不會退還建立時花費的「100萬寶幣」</li>
        </ul>
        <Divider
            :text="'公會金庫'"
            :style="{ marginTop: '10px' }"
            :isNewStyleTitle="true"
        />
        <div class="text-left flex flex-col gap-y-1 px-2">
            <div class="text-[#7D523D] pl-2 font-bold">玩家捐獻：</div>
            <ul class="list-decimal text-[#333333] text-left pl-6 mb-1">
                <li>公會會員可以自由捐獻指定金幣到「公會金庫」中</li>
                <li>藉由捐獻來拉近與公會、公會長之間的凝聚力</li>
            </ul>
            <div class="text-[#7D523D] pl-2 font-bold">領取與分配：</div>
            <ul class="list-decimal text-[#333333] text-left pl-6 mb-1">
                <li>公會會長可以自由領取「公會金庫」中的金幣</li>
                <li>也能分配給「指定會員」金幣</li>
            </ul>
            <div class="text-[#7D523D] pl-2 font-bold">回饋金幣：</div>
            <ul class="list-decimal text-[#333333] text-left pl-6 mb-1">
                <li>
                    每位公會成員進行遊戲時，皆會即時按照「回饋金幣比例」計算後增加至公會金庫中
                </li>
                <li>
                    公會成員不透過「任何連結」進行儲值時所購買的寶幣(不包含優惠加贈)也會按照「回饋金幣比例」計算後增加至公會金庫中
                </li>
            </ul>
            <div class="text-[#7D523D] pl-2 font-bold">回饋條件：</div>
            <ul class="list-decimal text-[#333333] text-left pl-6 mb-1">
                <li>每次進行遊戲，最少要押注「10寶幣」以上才會計算回饋</li>
                <li>進行儲值時，則按照購買寶幣數量才進行計算</li>
            </ul>
            <div class="bg-[#DFD3CC] rounded-[10px] px-2 py-2 mt-1">
                <div class="text-[#333333] text-base">範例:</div>
                <ul class="list-decimal text-left text-[#333333] px-4 ]">
                    <li>
                        小明加入等級0的公會A，並以單筆10寶幣進行遊玩，每次都會額外計算「10
                        x 0.2% = 0.02」金幣，增加到公會金庫
                    </li>
                    <li>
                        小美加入等級1的公會B，並以單筆5寶幣進行遊玩，因低於回饋門檻(10寶幣)，故不會計算回饋
                    </li>
                    <li>
                        小王加入等級7的公會C，並且不透過「任何連結」，直接在遊戲內商城進行儲值100獲得10,000寶幣，會額外計算「10,000
                        x 0.5% = 50」金幣，增加到公會金庫
                    </li>
                </ul>
            </div>
        </div>
        <Divider
            :text="'公會等級'"
            :style="{ marginTop: '20px' }"
            :isNewStyleTitle="true"
        />
        <div class="max-w-[400px]">
            <table
                class="table-auto border border-white text-center text-white w-full"
            >
                <thead class="bg-[#B37E67] sticky -top-[1px]">
                    <tr>
                        <th class="border text-sm p-1 whitespace-nowrap">
                            等級
                        </th>
                        <th class="border text-sm p-1 whitespace-nowrap">
                            人數上限
                        </th>
                        <th class="border text-sm p-1 whitespace-nowrap">
                            升級條件
                            <br />
                            (公會金庫累積金幣)
                        </th>
                    </tr>
                </thead>
                <tbody class="bg-white">
                    <tr class="border-b text-gray-800">
                        <td class="border text-sm p-1">0</td>
                        <td class="border text-sm p-1">100人</td>
                        <td class="border text-sm p-1">-</td>
                    </tr>
                    <tr class="border-b text-gray-800">
                        <td class="border text-sm p-1">1</td>
                        <td class="border text-sm p-1">120人</td>
                        <td class="border text-sm p-1">累積達10萬以上</td>
                    </tr>
                    <tr class="border-b text-gray-800">
                        <td class="border text-sm p-1">2</td>
                        <td class="border text-sm p-1">140人</td>
                        <td class="border text-sm p-1">累積達30萬以上</td>
                    </tr>
                    <tr class="border-b text-gray-800">
                        <td class="border text-sm p-1">3</td>
                        <td class="border text-sm p-1">160人</td>
                        <td class="border text-sm p-1">累積達60萬以上</td>
                    </tr>
                    <tr class="border-b text-gray-800">
                        <td class="border text-sm p-1">4</td>
                        <td class="border text-sm p-1">180人</td>
                        <td class="border text-sm p-1">累積達300萬以上</td>
                    </tr>
                    <tr class="border-b text-gray-800">
                        <td class="border text-sm p-1">5</td>
                        <td class="border text-sm p-1">200人</td>
                        <td class="border text-sm p-1">累積達1,000萬以上</td>
                    </tr>
                    <tr class="border-b text-gray-800">
                        <td class="border text-sm p-1">6</td>
                        <td class="border text-sm p-1">250人</td>
                        <td class="border text-sm p-1">累積達3,000萬以上</td>
                    </tr>
                    <tr class="border-b text-gray-800">
                        <td class="border text-sm p-1">7</td>
                        <td class="border text-sm p-1">300人</td>
                        <td class="border text-sm p-1">累積達4,500萬以上</td>
                    </tr>
                    <tr class="border-b text-gray-800">
                        <td class="border text-sm p-1">8</td>
                        <td class="border text-sm p-1">100人</td>
                        <td class="border text-sm p-1">累積達6000萬以上</td>
                    </tr>
                    <tr class="border-b text-gray-800">
                        <td class="border text-sm p-1">9</td>
                        <td class="border text-sm p-1">400人</td>
                        <td class="border text-sm p-1">累積達8,000萬以上</td>
                    </tr>
                    <tr class="border-b text-gray-800">
                        <td class="border text-sm p-1">10</td>
                        <td class="border text-sm p-1">500人</td>
                        <td class="border text-sm p-1">累積達1億以上</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<style scoped>
.club-rules-list {
    max-height: calc(100vh - 210px);
    /* 隱藏滾動條但保持滾動功能 */
    scrollbar-width: none;
    /* Firefox */
    -ms-overflow-style: none;

    /* IE and Edge */
    &::-webkit-scrollbar {
        display: none;
        /* Chrome, Safari and Opera */
    }
}
</style>
