export default {
    ResponseCode: {
        Success: 0,
        Fail: 1,
        ErrorLocal: 2,
        ErrorPermission: 3,
        ErrorJWT: 4
    },
    GameType: {
        All: 0,
        Experience: 2,
        Electronic: 3,
        Chess: 4,
        Real: 5
    },
    GameTypeList: [
        {
            type: 0,
            label: '全部'
        },
        {
            type: 2,
            label: '體驗'
        },
        {
            type: 3,
            label: '電子'
        },
        {
            type: 4,
            label: ' 棋牌'
        },
        {
            type: 5,
            label: ' 真人'
        }
    ],
    FriendState: {
        Pending: 0,
        Approved: 1
    },
    GiftStatus: {
        enabled: 1,
        disabled: 2
    }
};
