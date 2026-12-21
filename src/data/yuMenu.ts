import type { MenuSection } from './menu';

export const yuMenu: MenuSection[] = [
    {
        label: { en: 'House cocktails', es: 'De la casa', ca: 'De la casa', ja: 'オリジナル' },
        title: { en: 'House cocktails', es: 'De la casa', ca: 'De la casa', ja: 'オリジナル' },
        items: [
            {
                name: { en: 'Strong Passion' },
                price: 1800,
                description: {
                    en: 'Vodka, passion fruit and a dash of lime, topped with soda.',
                    es: 'Vodka, maracuyá, un toque de lima y soda.',
                    ca: 'Vodka, fruita de la passió, un toc de llima i soda.',
                    ja: 'ウォッカ、パッションフルーツ、ライム少々、ソーダ。',
                },
                signature: true,
            },
            {
                name: { en: 'The Grinch' },
                price: 1700,
                description: {
                    en: 'A shot of espresso, milk and blue curaçao.',
                    es: 'Espresso, leche y curaçao azul.',
                    ca: 'Cafè exprés, llet i curaçao blau.',
                    ja: 'エスプレッソ、ミルク、ブルーキュラソー。',
                },
                signature: true,
            },
            {
                name: { en: 'Kitahama Martini' },
                price: 2100,
                description: {
                    en: 'Japanese gin, dry vermouth and a twist of sudachi.',
                    es: 'Ginebra japonesa, vermut seco y piel de sudachi.',
                    ca: 'Ginebra japonesa, vermut sec i pell de sudachi.',
                    ja: '国産ジン、ドライベルモット、すだちの皮。',
                },
            },
            {
                name: { en: 'Maple After Dark' },
                price: 2000,
                description: {
                    en: 'Bourbon, maple syrup, black walnut bitters and orange peel.',
                    es: 'Bourbon, sirope de arce, bíter de nuez negra y piel de naranja.',
                    ca: 'Bourbon, xarop d’auró, bíter de nou negra i pell de taronja.',
                    ja: 'バーボン、メープルシロップ、黒くるみのビターズ、オレンジピール。',
                },
            },
        ],
    },
    {
        label: { en: 'Classics', es: 'Clásicos', ca: 'Clàssics', ja: '定番' },
        title: { en: 'The classics', es: 'Clásicos', ca: 'Clàssics', ja: '定番' },
        items: [
            {
                name: { en: 'Moscow Mule', ja: 'モスコミュール' },
                price: 1600,
                description: {
                    en: 'Vodka, fresh lime and ginger beer over ice.',
                    es: 'Vodka, lima fresca y cerveza de jengibre con hielo.',
                    ca: 'Vodka, llima fresca i cervesa de gingebre amb gel.',
                    ja: 'ウォッカ、ライム、ジンジャービアを氷とともに。',
                },
            },
            {
                name: { en: 'Old Fashioned', ja: 'オールドファッションド' },
                price: 1900,
                description: {
                    en: 'Bourbon, sugar, aromatic bitters and a twist of orange.',
                    es: 'Bourbon, azúcar, bíter aromático y piel de naranja.',
                    ca: 'Bourbon, sucre, bíter aromàtic i pell de taronja.',
                    ja: 'バーボン、砂糖、アロマティックビターズ、オレンジピール。',
                },
            },
            {
                name: { en: 'Negroni', ja: 'ネグローニ' },
                price: 1800,
                description: {
                    en: 'London dry gin, Campari and sweet vermouth.',
                    es: 'Ginebra London dry, Campari y vermut dulce.',
                    ca: 'Ginebra London dry, Campari i vermut dolç.',
                    ja: 'ロンドンドライジン、カンパリ、スイートベルモット。',
                },
            },
            {
                name: { en: 'Daiquiri', ja: 'ダイキリ' },
                price: 1600,
                description: {
                    en: 'White rum, fresh lime and cane sugar, shaken and served up.',
                    es: 'Ron blanco, lima fresca y azúcar de caña, agitados y servidos sin hielo.',
                    ca: 'Rom blanc, llima fresca i sucre de canya, sacsejats i servits sense gel.',
                    ja: 'ホワイトラム、ライム、きび砂糖をシェイクし、氷を入れずにご提供します。',
                },
            },
        ],
    },
    {
        label: { en: 'Highballs & sours', es: 'Highballs y sours', ca: 'Highballs i sours', ja: 'ハイボールとサワー' },
        title: { en: 'Highballs & sours', es: 'Highballs y sours', ca: 'Highballs i sours', ja: 'ハイボールとサワー' },
        items: [
            {
                name: { en: 'Yuzu Highball', es: 'Highball de yuzu', ca: 'Highball de yuzu', ja: 'ゆずハイボール' },
                price: 1800,
                description: {
                    en: 'Japanese whisky, fresh yuzu and chilled soda.',
                    es: 'Whisky japonés, yuzu fresco y soda fría.',
                    ca: 'Whisky japonès, yuzu fresc i soda freda.',
                    ja: '国産ウイスキー、生ゆず、冷たいソーダ。',
                },
                signature: true,
            },
            {
                name: { en: 'Shiso Collins', es: 'Collins de shiso', ca: 'Collins de shiso', ja: 'しそコリンズ' },
                price: 1700,
                description: {
                    en: 'Gin, green shiso, lemon, sugar and soda.',
                    es: 'Ginebra, shiso verde, limón, azúcar y soda.',
                    ca: 'Ginebra, shiso verd, llimona, sucre i soda.',
                    ja: 'ジン、青じそ、レモン、砂糖、ソーダ。',
                },
            },
            {
                name: { en: 'Ume Sour', es: 'Sour de ume', ca: 'Sour d’ume', ja: '梅サワー' },
                price: 1600,
                description: {
                    en: 'Plum wine, barley shochu and fresh lemon.',
                    es: 'Licor de ciruela, shochu de cebada y limón fresco.',
                    ca: 'Licor de pruna, shochu d’ordi i llimona fresca.',
                    ja: '梅酒、麦焼酎、生レモン。',
                },
            },
            {
                name: { en: 'Ginger Highball', es: 'Highball de jengibre', ca: 'Highball de gingebre', ja: 'ジンジャーハイボール' },
                price: 1600,
                description: {
                    en: 'Blended whisky, house ginger syrup and soda.',
                    es: 'Whisky de mezcla, sirope casero de jengibre y soda.',
                    ca: 'Whisky de mescla, xarop de gingebre casolà i soda.',
                    ja: 'ブレンデッドウイスキー、自家製ジンジャーシロップ、ソーダ。',
                },
            },
            {
                name: { en: 'Sudachi Sour', es: 'Sour de sudachi', ca: 'Sour de sudachi', ja: 'すだちサワー' },
                price: 1500,
                description: {
                    en: 'Rice shochu, fresh sudachi, cane sugar and soda.',
                    es: 'Shochu de arroz, sudachi fresco, azúcar de caña y soda.',
                    ca: 'Shochu d’arròs, sudachi fresc, sucre de canya i soda.',
                    ja: '米焼酎、すだち、きび砂糖、ソーダ。',
                },
            },
            {
                name: { en: 'Hojicha Highball', es: 'Highball de hojicha', ca: 'Highball de hojicha', ja: 'ほうじ茶ハイボール' },
                price: 1800,
                description: {
                    en: 'Roasted green tea, Japanese whisky and soda.',
                    es: 'Té verde tostado, whisky japonés y soda.',
                    ca: 'Te verd torrat, whisky japonès i soda.',
                    ja: 'ほうじ茶、国産ウイスキー、ソーダ。',
                },
            },
        ],
    },
    {
        label: { en: 'Cellar', es: 'Bodega', ca: 'Celler', ja: 'お酒' },
        title: { en: 'From the cellar', es: 'Bodega', ca: 'Celler', ja: 'お酒' },
        items: [
            {
                name: { en: 'Junmai ginjo', es: 'Junmai ginjo', ca: 'Junmai ginjo', ja: '純米吟醸' },
                price: 1500,
                description: {
                    en: 'Chilled sake with notes of pear and white peach. 90 ml.',
                    es: 'Sake frío con notas de pera y melocotón blanco. 90 ml.',
                    ca: 'Sake fred amb notes de pera i préssec blanc. 90 ml.',
                    ja: '洋梨と白桃が香る冷酒。90ml。',
                },
            },
            {
                name: { en: 'Japanese single malt', es: 'Whisky japonés de malta', ca: 'Whisky japonès de malt', ja: '国産シングルモルト' },
                price: 2400,
                description: {
                    en: 'Served neat or over a single cube of ice. 30 ml.',
                    es: 'Solo o con un cubito de hielo. 30 ml.',
                    ca: 'Sol o amb un glaçó. 30 ml.',
                    ja: 'ストレートまたはロックで。30ml。',
                },
            },
            {
                name: { en: 'Osaka lager', es: 'Lager de Osaka', ca: 'Lager d’Osaka', ja: '大阪のラガー' },
                price: 1100,
                description: {
                    en: 'A crisp local lager with a light malt finish. 330 ml.',
                    es: 'Cerveza local refrescante con un suave final de malta. 330 ml.',
                    ca: 'Cervesa local refrescant amb un final suau de malt. 330 ml.',
                    ja: 'ほのかに麦芽の余韻が残る爽やかな地ビール。330ml。',
                },
            },
        ],
    },
    {
        label: { en: 'Alcohol-free', es: 'Sin alcohol', ca: 'Sense alcohol', ja: 'ノンアルコール' },
        title: { en: 'Alcohol-free', es: 'Sin alcohol', ca: 'Sense alcohol', ja: 'ノンアルコール' },
        items: [
            {
                name: { en: 'Maple Orchard' },
                price: 1300,
                description: {
                    en: 'Crisp apple juice, maple syrup, fresh lemon and soda.',
                    es: 'Zumo de manzana, sirope de arce, limón fresco y soda.',
                    ca: 'Suc de poma, xarop d’auró, llimona fresca i soda.',
                    ja: 'りんごジュース、メープルシロップ、生レモン、ソーダ。',
                },
                signature: true,
            },
            {
                name: { en: 'Ginger & yuzu', es: 'Jengibre y yuzu', ca: 'Gingebre i yuzu', ja: '生姜とゆず' },
                price: 1200,
                description: {
                    en: 'Fresh yuzu, house ginger syrup and soda.',
                    es: 'Yuzu fresco, sirope casero de jengibre y soda.',
                    ca: 'Yuzu fresc, xarop de gingebre casolà i soda.',
                    ja: '生ゆず、自家製ジンジャーシロップ、ソーダ。',
                },
            },
            {
                name: { en: 'Cold-brew sencha', es: 'Sencha en frío', ca: 'Sencha en fred', ja: '水出し煎茶' },
                price: 900,
                description: {
                    en: 'Japanese green tea steeped overnight and served over ice.',
                    es: 'Té verde japonés infusionado durante la noche y servido con hielo.',
                    ca: 'Te verd japonès infusionat tota la nit i servit amb gel.',
                    ja: '一晩かけて水出しした煎茶を氷とともに。',
                },
            },
        ],
    },
];
