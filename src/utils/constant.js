export default {
    ResponseCode: {
        Success: 0,
        Fail: 1,
        ErrorCodeRequestData: 2,
        ErrorCodeErrorJWT: 5,
        ErrorCodePermission: 6,
        ErrorCodeAccountDisabled: 9,
        ErrorCodeUserNotExist: 34,
        ErrorCdoeAnalyzeFailed: 36,
        ErrorCodeErrorPassword: 39,
        ErrorCodeUserAlreadyInGame: 53,
        ErrorCodeUserVIPNotEnough: 55,
        ErrorCodeUserAmountNotEnough: 72,
        ErrorCodeAlreadyUserByAnotherUser: 76,
        ErrorCodeTooManyWords: 77,
        ErrorCodeErrorSensitiveWords: 78,
        ErrorCodeInviteCodeBeUsed: 79,
        ErrorCodeInviteCodeNotFound: 80,
        ErrorCodeCantBindSelf: 81,
        ErrorCodeTargetNotFriend: 82,
        ErrrorCodeUserAlreadyJoinClub: 85,
        ErrorCodeJoinClubFail: 86,
        ErrorCodeSendGiftDisabled: 91,
        // 聊天
        ErrorCodeLeavedClubRecently: 94,
        ErrorCodeUnauthorized: 401,
        ErrorCodeManyRequest: 429,
        /** Web Sokcet Error Code */
        ErrorCodeCommonFailed: 813, // 通用錯誤碼
        ErrorCodeParseFailed: 814, // 參數解析錯誤
        ErrorCodeConnectClose: 815, // 連線關閉
        ErrorCodeHandleError: 816, // 服務內部錯誤
        ErrorCodeDidNotInsert: 817, // 無法新增資料
        ErrorCodeDatabaseFailed: 818, // 資料庫錯誤
        ErrorCodeIMHandleError: 819, // 第三方報警錯誤
        ErrorCodeParamIlledge: 820, // 參數不合法
        ErrorCodeUnknowRPC: 821, // 沒有定義的命令
        ErrorCodeNoUser: 822, // 找不到這個用戶
        ErrorCodeUserOffLine: 823, // 用戶不在線上
        ErrorCodeUserNotInChannel: 824, // 用戶不在頻道內
        ErrorCodeUserNoData: 825, // 沒有資料
        ErrorCodeDatabaseParseRowsFailed: 826, // 資料庫資料解析錯誤
        ErrorCodeDidNotUpdate: 827, // 無法更新資料
        ErrorCodeUserVipNotEnough: 828, // 用戶VIP等級不夠
        ErrorCodeUserChatDisabled: 829
    },
    ErrorCodeMessage: {
        9: '帳號無法登入，請與客服聯繫',
        34: '玩家不存在',
        36: '資料錯誤',
        39: '密碼錯誤，請重新操作',
        53: '前一次遊戲未正常退出，請重新進入遊戲',
        55: 'VIP等級不足',
        72: '持有分數不足',
        76: '暱稱已被使用，請重新輸入',
        77: '字數超過上限，請重新輸入',
        78: '修改資料內含有敏感字詞，請重新輸入',
        79: '已有綁定好友',
        80: '查無此邀請碼！請確認後重新輸入',
        81: '不能綁定自己，請重新輸入',
        82: '對方不是好友',
        85: '您已加入公會',
        86: '目前已申請加入公會，待審核中',
        91: '禁止贈禮，詳情請洽客服',
        401: '帳號已登出，請重新登入',
        429: '操作過於頻繁，請稍後再試',
        813: '操作錯誤',
        814: '參數解析錯誤',
        815: '連線關閉',
        816: '內部服務錯誤',
        817: '新增資料失敗',
        818: '資料庫錯誤',
        819: '第三方錯誤',
        820: '參數錯誤',
        821: '未知的命令',
        822: '找不到該用戶',
        823: '用戶不在線上',
        824: '用戶不在頻道內',
        825: '沒有資料',
        826: '資料庫解析錯誤',
        827: '更新資料失敗',
        828: 'VIP等級不夠',
        829: '您已被禁言，若有疑問請洽客服'
    },
    GameType: {
        All: 0,
        Hot: 1,
        Experience: 2,
        Electronic: 3,
        Chess: 4,
        Real: 5,
        Fish: 6,
        Max: 7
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
        // {
        //     type: 5,
        //     label: ' 真人'
        // },
        {
            type: 6,
            label: '捕魚'
        }
    ],
    GiftStatus: {
        enabled: 1,
        disabled: 2
    },
    FriendState: {
        WaitToBeConfirm: 0, // 邀請人等待被確認
        WaitConfirm: 1, // 被邀請人等待確認
        Approved: 2
    },
    GameState: {
        All: -1,
        Offline: 0,
        Online: 1,
        MainTain: 2
    },
    GiftState: {
        Pending: 'pending',
        Received: 'received',
        Expired: 'expired',
        Recycled: 'recycled'
    },
    ScreenType: {
        Protrait: 0,
        Landscape: 1
    },
    GameState: {
        Enabled: 1,
        Disabled: 2
    },
    RankListTab: {
        Star: 0,
        Recommend: 1,
        Recharge: 2,
        Lucky: 3,
        Victories: 4,
        Rich: 5
    },
    ClubOperateType: {
        Deposit: 1,
        Withdraw: 2,
        Assign: 3,
        Donate: 4,
        ViceAllocation: 5,
        GameFeedback: 6,
        TopUpFeedback: 7
    },
    ClubRecordType: {
        1: '會長存入',
        2: '會長領取',
        3: '會長分配',
        4: '會員捐獻',
        5: '副會長分配',
        6: '投注貢獻',
        7: '儲值貢獻'
    },
    GameListTopTab: {
        All: 0,
        Hot: 1,
        Experience: 2,
        Recent: 3,
        Collect: 4
    },
    MaxRecentCount: 30,
    MaxRecords: 10,
    MaxCountMsg: `收藏遊戲已達上限30個\n請刪除後再進行新的收藏`,
    createClubMiniumFee: 1000000
};
