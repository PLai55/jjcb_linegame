export default {
    ResponseCode: {
        Success: 0,
        Fail: 1,
        ErrorLocal: 2,
        ErrorPermission: 3,
        ErrorJWT: 4,
        /** Web Sokcet Error Code */
        ErrCodeCommonFailed: 813, // 通用錯誤碼
        ErrCodeParseFailed: 814, // 參數解析錯誤
        ErrCodeConnectClose: 815, // 連線關閉
        ErrCodeHandleError: 816, // 服務內部錯誤
        ErrCodeDidNotInsert: 817, // 無法新增資料
        ErrCodeDatabaseFailed: 818, // 資料庫錯誤
        ErrCodeIMHandleError: 819, // 第三方報警錯誤
        ErrCodeParamIlledge: 820, // 參數不合法
        ErrCodeUnknowRPC: 821, // 沒有定義的命令
        ErrCodeNoUser: 822, // 找不到這個用戶
        ErrCodeUserOffLine: 823, // 用戶不在線上
        ErrCodeUserNotInChannel: 824, // 用戶不在頻道內
        ErrCodeUserNoData: 825, // 沒有資料
        ErrCodeDatabaseParseRowsFailed: 826, // 資料庫資料解析錯誤
        ErrCodeDidNotUpdate: 827, // 無法更新資料
        ErrCodeUserVipNotEnough: 828 // 用戶VIP等級不夠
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
    }
};
