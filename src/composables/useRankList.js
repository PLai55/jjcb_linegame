export function useRankList() {
    const rankingScore = [
        '100分',
        '80分',
        '60分',
        '50分',
        '48分',
        '45分',
        '42分',
        '39分',
        '36分',
        '33分',
        '30分',
        '27分',
        '24分',
        '21分',
        '18分',
        '15分',
        '12分',
        '9分',
        '6分',
        '3分'
    ];
    const rankListItem = {
        rank: undefined,
        integral: undefined,
        name: '-',
        rankImg: undefined,
        score: 0
    };
    const getAllRankList = (rankingData, length) => {
        let rankingAllData = rankingData;
        if (rankingData.length < length) {
            for (let i = rankingData.length; i < 20; i++) {
                rankingAllData.push({ ...rankListItem });
                rankingAllData[i].rank = i + 1;
                rankingAllData[i].integral = rankingScore[i];
            }
        }
        return rankingAllData;
    };

    const getUserRankingData = (rankList) => {
        let user;
        if (rankList[rankList.length - 1][0]?.rank === '未上榜') {
            user = rankList[rankList.length - 1][0];
            rankList.pop();
        } else {
            user = rankList.flat().find((item) => item.isSelf);
        }
        return user;
    };

    return {
        getAllRankList,
        getUserRankingData
    };
}
