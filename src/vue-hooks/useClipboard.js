export function useClipboard() {
    const copyToClipboard = async (text, successMsg = '複製完成') => {
        try {
            if (!text) {
                return;
            }
            await navigator.clipboard.writeText(text);
            alert(successMsg);
        } catch (err) {
            console.error('複製失敗:', err);
        }
    };

    return { copyToClipboard };
}
