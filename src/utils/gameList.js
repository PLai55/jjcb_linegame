export const gameMenuList = [
    {
        text: 'HOT',
        image: new URL(
            '@/assets/images/play-now/game_type_01.png',
            import.meta.url
        ).href,
        type: 1
    },
    {
        text: '體驗',
        image: new URL(
            '@/assets/images/play-now/game_type_02.png',
            import.meta.url
        ).href,
        type: 2
    },
    {
        text: '電子',
        image: new URL(
            '@/assets/images/play-now/game_type_03.png',
            import.meta.url
        ).href,
        type: 3
    },
    {
        text: '棋牌',
        image: new URL(
            '@/assets/images/play-now/game_type_04.png',
            import.meta.url
        ).href,
        type: 4
    },
    {
        text: '捕魚',
        image: new URL(
            '@/assets/images/play-now/game_type_05.png',
            import.meta.url
        ).href,
        type: 6
    },
    {
        text: '真人',
        image: new URL(
            '@/assets/images/play-now/game_type_06.png',
            import.meta.url
        ).href,
        type: 5
    }
];

export const subMenuList = [
    {
        title: '電子遊戲',
        type: 3,
        children: [
            {
                name: 'ATG電子',
                logo: new URL(
                    '@/assets/images/play-now/game/ATG.webp',
                    import.meta.url
                ).href,
                image: new URL(
                    '@/assets/images/play-now/game/electronic/ATG.webp',
                    import.meta.url
                ).href
            },
            {
                name: 'BigPot電子',
                logo: new URL(
                    '@/assets/images/play-now/game/BP.webp',
                    import.meta.url
                ).href,
                image: new URL(
                    '@/assets/images/play-now/game/electronic/BP.webp',
                    import.meta.url
                ).href
            },
            {
                name: 'BT電子',
                logo: new URL(
                    '@/assets/images/play-now/game/BT.webp',
                    import.meta.url
                ).href,
                image: new URL(
                    '@/assets/images/play-now/game/electronic/BT.webp',
                    import.meta.url
                ).href
            },
            {
                name: 'EG電子',
                logo: new URL(
                    '@/assets/images/play-now/game/EG.webp',
                    import.meta.url
                ).href,
                image: new URL(
                    '@/assets/images/play-now/game/electronic/EG.webp',
                    import.meta.url
                ).href
            },
            {
                name: 'LG電子',
                logo: new URL(
                    '@/assets/images/play-now/game/LG.webp',
                    import.meta.url
                ).href,
                image: new URL(
                    '@/assets/images/play-now/game/electronic/LG.webp',
                    import.meta.url
                ).href
            },
            {
                name: 'RSG電子',
                logo: new URL(
                    '@/assets/images/play-now/game/RSG.webp',
                    import.meta.url
                ).href,
                image: new URL(
                    '@/assets/images/play-now/game/electronic/RSG.webp',
                    import.meta.url
                ).href
            },
            {
                name: 'GR電子',
                logo: new URL(
                    '@/assets/images/play-now/game/GR.webp',
                    import.meta.url
                ).href,
                image: new URL(
                    '@/assets/images/play-now/game/electronic/GR.webp',
                    import.meta.url
                ).href
            }
        ]
    }
];
