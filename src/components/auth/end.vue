<script setup>
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useRouter } from 'vue-router';
import { handleTelegramLogin } from '@/composables/useTelegramLogin';
const router = useRouter();
const route = useRoute();
// 為TG驗證完official重新導向callback頁面
onMounted(async () => {
    // 取得TG回傳參數
    const hash = window.location.hash; // e.g. "#tgAuthResult=eyJpZCI6NjAw..."
    const params = new URLSearchParams(hash.slice(1)); // 移除 '#' 再 parse

    const tgAuthResult = params.get('tgAuthResult');
    if (tgAuthResult) {
        try {
            const jsonStr = atob(tgAuthResult);
            const user = JSON.parse(jsonStr);
            await handleTelegramLogin(user, route, router);
        } catch (err) {
            console.error(err);
        }
    }
});
</script>
