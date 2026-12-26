import AppKit

struct CatInfo {
    let id: Int
    let name: String
}

let allCats = [
    CatInfo(id: 0, name: "雪球"),
    CatInfo(id: 1, name: "橘猫大橘"),
    CatInfo(id: 2, name: "浪人小猫"),
    CatInfo(id: 3, name: "魔法小猫"),
    CatInfo(id: 4, name: "灰猫波波"),
    CatInfo(id: 5, name: "金黄团子"),
    CatInfo(id: 6, name: "粉猫嘟嘟"),
    CatInfo(id: 12, name: "小猫麦麦")
]
let nakedFrameDirs: [Int: String] = [
    0: "e191bc1d894e5792", 1: "213fbf118a1a5e9b", 2: "e6278d3b00a05a4a", 3: "a6ee19786751cef2",
    4: "ed94966793b18afe", 5: "d497028d52705282", 6: "5e7b924d6b33039d", 12: "39c6bf4c818053b0"
]

enum PetPose: String {
    case idle, walk, sleep, dance, touch

    var frameCount: Int {
        switch self {
        case .idle: return 3
        case .walk: return 4
        case .sleep: return 2
        case .dance: return 4
        case .touch: return 4
        }
    }

    var fps: Double {
        switch self {
        case .idle: return 2.0
        case .walk: return 6.0
        case .sleep: return 1.4
        case .dance: return 6.0
        case .touch: return 6.0
        }
    }
}

let petLines = [
    "喵呜~ 好舒服呀", "贴贴 ♥ 继续加油", "今天也超棒的！", "摸摸头，元气满满",
    "陪你一起专注喵", "休息一下下也好哦", "你最棒啦，喵~", "喝完水再加油喵"
]
let idleTips = [
    "记得喝口水喵~", "眼睛休息一下~", "今天也很棒哦", "我在旁边陪你呢", "加油加油，喵！"
]

let motivationQuotes = [
    "你只管努力，剩下的交给时间。",
    "看似不起波澜的日复一日，终会让你看到坚持的意义。",
    "追光的人，终会光芒万丈。",
    "你今天的努力，是幸运的伏笔。",
    "那些披星戴月走过的路，终会繁花满地。",
    "所有的横空出世，都是蓄谋已久的厚积薄发。",
    "你的坚持，终将美好。",
    "熬过无人问津的日子，才有诗和远方。",
    "半山腰太挤了，我们山顶见。",
    "总有人要赢的，为什么不能是你？",
    "乾坤未定，你我皆是黑马。",
    "没有白走的路，每一步都算数。",
    "你想要的未来，藏在当下的每一分努力里。",
    "与其担心未来，不如现在好好努力。",
    "世界上最亮的光芒，一个是太阳，一个是你努力的模样。",
    "慢慢来，谁还没有一个努力的过程。",
    "所有逆袭，都是有备而来；所有光芒，都需要时间被看到。",
    "每一次认真的积累，都在悄悄改变你的人生。",
    "愿你合上笔盖的那一刻，有着战士收刀入鞘的骄傲。",
    "你现在的气质里，藏着你走过的路、读过的书。",
    "坚持不下去的时候，想想当初为什么开始。",
    "努力不是为了超越别人，而是成为更好的自己。",
    "花会沿路盛开，你以后的路也是。",
    "那些你独自努力的时光，会让你变成闪闪发光的人。",
    "你的负担将变成礼物，你受的苦将照亮你的路。",
    "与其羡慕别人的光芒，不如点亮自己的灯。",
    "每一道错题都是台阶，每一次复盘都在靠近答案。",
    "你只管悄悄拔尖，然后惊艳所有人。",
    "专注当下这一题，剩下的交给时间。",
    "认真学习的你，真的在发光喵~",
    "休息是为了走更长远的路，加油喵~",
    "别怕，你走的每一步都在靠近想要的生活。",
    "今天也很棒呀，比昨天又多懂了一点点。",
    "生活不会辜负每一个认真努力的人。",
    "心里有光，脚下有路，未来可期。",
    "把普通的日子过得认真，就是不普通。",
    "你只管向阳生长，时间会给你答案。",
    "那些熬过的夜，终会变成照亮你的光。",
    "努力的意义，是拥有选择生活的底气。",
    "你远比自己想象的更强大，再坚持一下下。",
    "别着急，美好的东西都值得等待，包括你的蜕变。",
    "愿你眼里有光，心中有梦，笔下有力量。",
    "此刻的每一分专注，都在为未来积攒好运。",
    "累了就歇一歇，但千万别放弃，喵会一直陪着你。",
    "认真生活的人，运气都不会太差。",
    "小小的进步乘以每一天，就是大大的奇迹。",
    "别怕暂时的落后，人生是一场自己的马拉松。",
    "星光不负赶路人，你走的每一步都算数。",
    "愿你所有的努力，都能开花结果。",
    "把喜欢的事做到极致，生活自会温柔以待。",
    "今天也在好好长大，给你一朵小红花。",
    "心里的火永远不要灭，哪怕别人只能看到烟。",
    "你要悄悄努力，然后惊艳所有人。",
    "风很温柔，花很浪漫，认真努力的你很好看。",
    "只要还在往前走，就离梦想越来越近。",
    "别怕题目难，你多算的每一步都在变强。",
    "你的努力里，藏着父母晚年的欢喜和自己的底气。",
    "不为模糊的未来担忧，只为清晰的现在努力。",
    "每一次想要放弃却又坚持下来的瞬间，都很了不起。",
    "时间会回答成长，成长会回答梦想。",
    "保持热爱，奔赴山海，忠于自己，热爱生活。",
    "万物皆有裂痕，那是光照进来的地方。",
    "当你真心渴望一件事，全世界都会来帮你。",
    "你未来的样子，藏在你现在的努力里。",
    "人生值得，未来可期，今天的你也要加油鸭。",
    "把不开心丢掉，腾出地方装鲜花和知识。",
    "做自己的太阳，无需借谁的光。",
    "温柔半两，从容一生，认真读书的你最美。",
    "所有温柔浪漫，都值得你努力向前去遇见。",
    "日子渺小重复，却因奋斗而闪闪发光。",
    "慢慢来，别着急，你正在一点点变成更好的自己。",
    "今天的汗水，是明天惊喜的铺垫。",
    "相信尘埃里会开出一朵花，因为曾有漫天星光。",
    "专注的你最可爱，继续加油喵~",
    "喝完这碗鸡汤，咱们接着元气满满地冲喵~"
]

func bHex(_ h: String, _ alpha: CGFloat = 1) -> NSColor {
    var s = h.trimmingCharacters(in: .whitespacesAndNewlines)
    if s.hasPrefix("#") { s.removeFirst() }
    var v: UInt64 = 0
    Scanner(string: s).scanHexInt64(&v)
    return NSColor(srgbRed: CGFloat((v >> 16) & 0xff) / 255.0,
                   green: CGFloat((v >> 8) & 0xff) / 255.0,
                   blue: CGFloat(v & 0xff) / 255.0, alpha: alpha)
}

func bMix(_ a: NSColor, _ b: NSColor, _ t: CGFloat) -> NSColor {
    let ca = a.usingColorSpace(.sRGB) ?? a
    let cb = b.usingColorSpace(.sRGB) ?? b
    var ar: CGFloat = 0, ag: CGFloat = 0, ab: CGFloat = 0, aa: CGFloat = 0
    ca.getRed(&ar, green: &ag, blue: &ab, alpha: &aa)
    var r: CGFloat = 0, g: CGFloat = 0, bl: CGFloat = 0, al: CGFloat = 0
    cb.getRed(&r, green: &g, blue: &bl, alpha: &al)
    return NSColor(srgbRed: ar + (r - ar) * t, green: ag + (g - ag) * t, blue: ab + (bl - ab) * t, alpha: 1)
}

struct BubbleTheme {
    let top: NSColor
    let bot: NSColor
    let border: NSColor
    let text: NSColor
    let radius: CGFloat
    let borderWidth: CGFloat
    let decor: String
    var name: String = "经典奶白气泡"
    var shape: String = "round"
    var ears: String = ""
    var innerEar: NSColor? = nil
    var tape: NSColor? = nil
    var tailPos: CGFloat = 0.22
    var gloss: CGFloat = 0.28
    var mid: NSColor? = nil
    var inner: NSColor? = nil
    var neon: Bool = false
    var topper: String = ""

    static func make(_ id: String) -> BubbleTheme {
        switch id {
        case "bub_milk":
            return BubbleTheme(top: bHex("#ffffff"), bot: bHex("#d4eaff"), border: bHex("#69a5e0"), text: bHex("#1f4368"), radius: 24, borderWidth: 2.5, decor: "bubbles", name: "软萌牛乳", tailPos: 0.25)
        case "bub_lemon":
            return BubbleTheme(top: bHex("#fffef4"), bot: bHex("#ffe585"), border: bHex("#e6a91c"), text: bHex("#6b480d"), radius: 22, borderWidth: 2.8, decor: "dots", name: "柠檬气泡", tailPos: 0.76)
        case "bub_mint":
            return BubbleTheme(top: bHex("#f3fffa"), bot: bHex("#b4efd6"), border: bHex("#38b389"), text: bHex("#175c44"), radius: 24, borderWidth: 2.5, decor: "bubbles", name: "薄荷冰沙", tailPos: 0.24)
        case "bub_sakura":
            return BubbleTheme(top: bHex("#fff7fa"), bot: bHex("#ffc9dc"), border: bHex("#e36f96"), text: bHex("#7c2444"), radius: 22, borderWidth: 2.5, decor: "petals", name: "樱花来信", tailPos: 0.74)
        case "bub_pixel":
            return BubbleTheme(top: bHex("#fff5cc"), bot: bHex("#ffe284"), border: bHex("#2b2620"), text: bHex("#2b2620"), radius: 3, borderWidth: 3.2, decor: "pixel", name: "像素方块", tailPos: 0.25, gloss: 0.18)
        case "bub_berry":
            return BubbleTheme(top: bHex("#fff3f6"), bot: bHex("#ffabc3"), border: bHex("#d84367"), text: bHex("#7d1432"), radius: 22, borderWidth: 2.8, decor: "berries", name: "莓果甜心", tailPos: 0.75)
        case "bub_star":
            return BubbleTheme(top: bHex("#222a52"), bot: bHex("#4e5794"), border: bHex("#93a6ff"), text: bHex("#fff2ad"), radius: 22, borderWidth: 2.5, decor: "stars", name: "星夜追光", tailPos: 0.24, gloss: 0.1)
        case "bub_cat":
            return BubbleTheme(top: bHex("#faf4ff"), bot: bHex("#dec2ff"), border: bHex("#8a54d6"), text: bHex("#43206e"), radius: 20, borderWidth: 2.8, decor: "catEars", name: "紫薯猫耳", ears: "cat", innerEar: bHex("#ffb9d1"), tailPos: 0.78)
        case "bub_cloud":
            return BubbleTheme(top: bHex("#f8fdff"), bot: bHex("#cfe9ff"), border: bHex("#5b97d1"), text: bHex("#225280"), radius: 28, borderWidth: 2.6, decor: "clouds", name: "云朵棉花糖", shape: "cloud", tailPos: 0.24)
        case "bub_peach":
            return BubbleTheme(top: bHex("#fff8f6"), bot: bHex("#ffc4d1"), border: bHex("#e2698b"), text: bHex("#842947"), radius: 26, borderWidth: 2.6, decor: "peach", name: "蜜桃气泡水", tailPos: 0.77)
        case "bub_mocha":
            return BubbleTheme(top: bHex("#fff6e8"), bot: bHex("#e8c59a"), border: bHex("#8c5a32"), text: bHex("#4e2d16"), radius: 18, borderWidth: 2.6, decor: "beans", name: "焦糖拿铁", tailPos: 0.24)
        case "bub_ocean":
            return BubbleTheme(top: bHex("#dff7ff"), bot: bHex("#6cc6f2"), border: bHex("#2376ad"), text: bHex("#0f4975"), radius: 26, borderWidth: 2.6, decor: "waves", name: "海盐气泡水", tailPos: 0.28)
        case "bub_grape":
            return BubbleTheme(top: bHex("#fbf4ff"), bot: bHex("#d8b4fe"), border: bHex("#7e3af2"), text: bHex("#4c1d95"), radius: 26, borderWidth: 2.6, decor: "grapes", name: "多肉葡萄", tailPos: 0.75)
        case "bub_avocado":
            return BubbleTheme(top: bHex("#f8ffe9"), bot: bHex("#bfe39a"), border: bHex("#4e8b3a"), text: bHex("#264d1d"), radius: 26, borderWidth: 2.6, decor: "avocado", name: "牛油果抹茶", tailPos: 0.25)
        case "bub_sunset":
            return BubbleTheme(top: bHex("#fff3d6"), bot: bHex("#ffab88"), border: bHex("#c9513d"), text: bHex("#7a2618"), radius: 24, borderWidth: 2.6, decor: "sunset", name: "落日橘子海", tailPos: 0.5)
        case "bub_aurora":
            return BubbleTheme(top: bHex("#1e2754"), bot: bHex("#2c6f6d"), border: bHex("#8ef0d2"), text: bHex("#eafff7"), radius: 26, borderWidth: 2.6, decor: "aurora", name: "极光星夜", tailPos: 0.74, gloss: 0.12)
        case "bub_bear":
            return BubbleTheme(top: bHex("#fffaf0"), bot: bHex("#f3d5a5"), border: bHex("#9c6b3c"), text: bHex("#5c3a17"), radius: 28, borderWidth: 2.6, decor: "bearPaw", name: "小熊饼干", ears: "bear", innerEar: bHex("#f4b8a0"), tailPos: 0.5)
        case "bub_note":
            return BubbleTheme(top: bHex("#fffbe0"), bot: bHex("#ffef9f"), border: bHex("#b3932a"), text: bHex("#5e4a0d"), radius: 5, borderWidth: 2.2, decor: "noteDoodle", name: "手账便利贴", shape: "note", tape: bHex("#f49ab8"), gloss: 0)
        case "bub_comic":
            return BubbleTheme(top: bHex("#fffbe6"), bot: bHex("#ffe14d"), border: bHex("#262233"), text: bHex("#262233"), radius: 0, borderWidth: 3.2, decor: "comicLines", name: "漫画星爆弹", shape: "burst", gloss: 0)
        case "bub_paws":
            return BubbleTheme(top: bHex("#fff7fa"), bot: bHex("#ffd0e2"), border: bHex("#e06a98"), text: bHex("#8a2552"), radius: 24, borderWidth: 2.8, decor: "paws", name: "猫爪奶芙", ears: "cat", innerEar: bHex("#ff9ebb"), tailPos: 0.24)
        case "bub_bamboo":
            return BubbleTheme(top: bHex("#fbfaf2"), bot: bHex("#e3ecd8"), border: bHex("#466b50"), text: bHex("#24402c"), radius: 14, borderWidth: 2.4, decor: "bamboo", name: "青竹国风", tailPos: 0.78)
        case "bub_royal":
            return BubbleTheme(top: bHex("#2b2633"), bot: bHex("#1b1822"), border: bHex("#e8c470"), text: bHex("#f6dc96"), radius: 18, borderWidth: 2.6, decor: "royalCrest", name: "黑金典藏", tailPos: 0.25, gloss: 0.16, mid: bHex("#3a3142"), inner: bHex("#e8c470"))
        case "bub_lotus":
            return BubbleTheme(top: bHex("#fffaf3"), bot: bHex("#f6e7dc"), border: bHex("#b6453c"), text: bHex("#4a2622"), radius: 16, borderWidth: 2.6, decor: "inkSeal", name: "胭脂水墨", tailPos: 0.76, gloss: 0.35, inner: bHex("#d9a49a"))
        case "bub_prism":
            return BubbleTheme(top: bHex("#c8f7ff"), bot: bHex("#fff0c7"), border: bHex("#8b7bd8"), text: bHex("#3e3370"), radius: 26, borderWidth: 2.6, decor: "prismShards", name: "琉璃极光", tailPos: 0.24, gloss: 0.42, mid: bHex("#f6d4ff"), inner: bHex("#ffffff"))
        case "bub_bunny":
            return BubbleTheme(top: bHex("#fbf7ff"), bot: bHex("#dfd0ff"), border: bHex("#8e6bc8"), text: bHex("#49307a"), radius: 24, borderWidth: 2.6, decor: "moonBunny", name: "月光兔耳", ears: "bunny", innerEar: bHex("#ffb7d5"), tailPos: 0.74, gloss: 0.36, mid: bHex("#efe4ff"), inner: bHex("#ffffff"))
        case "bub_cyber":
            return BubbleTheme(top: bHex("#17162e"), bot: bHex("#2a1640"), border: bHex("#37f5e8"), text: bHex("#9ffcf4"), radius: 0, borderWidth: 2.6, decor: "neonCircuit", name: "霓虹矩阵", shape: "chamfer", tailPos: 0.25, gloss: 0, mid: bHex("#1e1b40"), inner: bHex("#ff4fd8"), neon: true)
        case "bub_candy":
            return BubbleTheme(top: bHex("#fff5fa"), bot: bHex("#ffd1e8"), border: bHex("#d9579b"), text: bHex("#7d2154"), radius: 24, borderWidth: 2.6, decor: "sprinkles", name: "糖霜派对", tailPos: 0.25, gloss: 0.45, mid: bHex("#ffe0f0"), inner: bHex("#ffffff"))
        case "bub_jade":
            return BubbleTheme(top: bHex("#f2fbf6"), bot: bHex("#b2dfc8"), border: bHex("#c9a24b"), text: bHex("#1f4d3b"), radius: 20, borderWidth: 2.6, decor: "auspicious", name: "翡翠鎏金", tailPos: 0.76, gloss: 0.38, mid: bHex("#d4f0e2"), inner: bHex("#c9a24b"))
        case "bub_galaxy":
            return BubbleTheme(top: bHex("#1d1b4b"), bot: bHex("#9e4f8c"), border: bHex("#b7a2ff"), text: bHex("#fff3ff"), radius: 24, borderWidth: 2.6, decor: "planet", name: "漫游星河", tailPos: 0.25, gloss: 0.12, mid: bHex("#4b2c82"), inner: bHex("#e7dcff"))
        case "bub_doge":
            return BubbleTheme(top: bHex("#fff8df"), bot: bHex("#ffd46e"), border: bHex("#5c3d15"), text: bHex("#4c2d0b"), radius: 20, borderWidth: 2.6, decor: "dogePaw", name: "狗头保命气泡", tailPos: 0.24, gloss: 0.34, mid: bHex("#ffeaa6"), inner: bHex("#fff3cb"), topper: "dogeBadge")
        case "bub_sweat":
            return BubbleTheme(top: bHex("#fffde8"), bot: bHex("#ffe169"), border: bHex("#c99015"), text: bHex("#5b3d06"), radius: 22, borderWidth: 2.6, decor: "sweatMini", name: "流汗黄豆气泡", tailPos: 0.24, gloss: 0.38, topper: "sweatFace")
        case "bub_fish":
            return BubbleTheme(top: bHex("#e9fffb"), bot: bHex("#6ad6cf"), border: bHex("#288689"), text: bHex("#0d4f54"), radius: 30, borderWidth: 2.6, decor: "fishBody", name: "摸鱼划水气泡", shape: "fish", tailPos: 0.3, gloss: 0.3, mid: bHex("#aef3eb"))
        case "bub_melon":
            return BubbleTheme(top: bHex("#fff3f5"), bot: bHex("#ff7f94"), border: bHex("#2e8b57"), text: bHex("#6d1228"), radius: 22, borderWidth: 3.0, decor: "melon", name: "前排吃瓜气泡", tailPos: 0.74, gloss: 0.32, mid: bHex("#ffb5c3"), inner: bHex("#d7f7b8"))
        case "bub_crack":
            return BubbleTheme(top: bHex("#f6faff"), bot: bHex("#bdd4f2"), border: bHex("#4a6285"), text: bHex("#233858"), radius: 12, borderWidth: 2.6, decor: "cracks", name: "心态裂开气泡", tailPos: 0.24, gloss: 0.3, mid: bHex("#dceafa"))
        case "bub_grass":
            return BubbleTheme(top: bHex("#f9fff2"), bot: bHex("#b4ea86"), border: bHex("#4e993c"), text: bHex("#23541a"), radius: 24, borderWidth: 2.6, decor: "meadow", name: "头上长草气泡", tailPos: 0.76, gloss: 0.34, mid: bHex("#dcf8bd"), topper: "sprout")
        case "bub_boba":
            return BubbleTheme(top: bHex("#fffaf1"), bot: bHex("#dfb07e"), border: bHex("#7c4a25"), text: bHex("#4e2a10"), radius: 22, borderWidth: 2.6, decor: "boba", name: "珍珠奶茶气泡", tailPos: 0.24, gloss: 0.32, mid: bHex("#f6dcc0"), inner: bHex("#fff5e4"), topper: "straw")
        case "bub_capy":
            return BubbleTheme(top: bHex("#f8ecdc"), bot: bHex("#c99a6e"), border: bHex("#6b4728"), text: bHex("#3d2613"), radius: 20, borderWidth: 2.6, decor: "capySteam", name: "卡皮巴拉气泡", ears: "capy", tailPos: 0.24, gloss: 0.26, topper: "orange")
        case "bub_cow":
            return BubbleTheme(top: bHex("#ffffff"), bot: bHex("#f2eef9"), border: bHex("#3b3348"), text: bHex("#2d2538"), radius: 26, borderWidth: 2.6, decor: "cow", name: "奶牛哞哞气泡", ears: "cow", innerEar: bHex("#ffb3c7"), tailPos: 0.76, gloss: 0.25)
        case "bub_floppy":
            return BubbleTheme(top: bHex("#ffffff"), bot: bHex("#eef5ff"), border: bHex("#232735"), text: bHex("#232735"), radius: 24, borderWidth: 2.6, decor: "puppy", name: "线条修勾气泡", ears: "floppy", innerEar: bHex("#ffc2d4"), tailPos: 0.5, gloss: 0.22)
        case "bub_gummy":
            return BubbleTheme(top: bHex("#fff0f7"), bot: bHex("#d8b8ff"), border: bHex("#a64d8e"), text: bHex("#5e1f52"), radius: 26, borderWidth: 2.5, decor: "gummy", name: "小熊软糖气泡", ears: "bear", innerEar: bHex("#ffb7d5"), tailPos: 0.25, gloss: 0.48, mid: bHex("#ffd1e8"), inner: bHex("#ffffff"))
        case "bub_strawbun":
            return BubbleTheme(top: bHex("#fff7fa"), bot: bHex("#ffc0d5"), border: bHex("#d94472"), text: bHex("#7c173b"), radius: 24, borderWidth: 2.6, decor: "strawbun", name: "草莓兔兔气泡", ears: "bunny", innerEar: bHex("#ff9ec2"), tailPos: 0.24, gloss: 0.4, mid: bHex("#ffe0eb"), inner: bHex("#ffffff"))
        default:
            return BubbleTheme(top: bHex("#fffdf8"), bot: bHex("#fff4e4"), border: bHex("#3d425c"), text: bHex("#26345c"), radius: 20, borderWidth: 2.6, decor: "none", name: "经典奶白气泡", tailPos: 0.24)
        }
    }
}

func bubbleBodyPath(_ br: NSRect, _ theme: BubbleTheme) -> NSBezierPath {
    if theme.shape == "cloud" {
        let w = br.width, h = br.height
        func X(_ f: CGFloat) -> CGFloat { br.minX + w * f }
        func Y(_ f: CGFloat) -> CGFloat { br.maxY - h * f }
        let p = NSBezierPath()
        p.move(to: NSPoint(x: X(0.1), y: Y(1)))
        p.curve(to: NSPoint(x: X(0.04), y: Y(0.64)), controlPoint1: NSPoint(x: X(0.02), y: Y(1)), controlPoint2: NSPoint(x: X(-0.03), y: Y(0.78)))
        p.curve(to: NSPoint(x: X(0.17), y: Y(0.2)), controlPoint1: NSPoint(x: X(-0.04), y: Y(0.42)), controlPoint2: NSPoint(x: X(0.04), y: Y(0.14)))
        p.curve(to: NSPoint(x: X(0.45), y: Y(0.08)), controlPoint1: NSPoint(x: X(0.2), y: Y(-0.16)), controlPoint2: NSPoint(x: X(0.4), y: Y(-0.18)))
        p.curve(to: NSPoint(x: X(0.77), y: Y(0.06)), controlPoint1: NSPoint(x: X(0.52), y: Y(-0.22)), controlPoint2: NSPoint(x: X(0.74), y: Y(-0.18)))
        p.curve(to: NSPoint(x: X(0.95), y: Y(0.34)), controlPoint1: NSPoint(x: X(0.88), y: Y(-0.08)), controlPoint2: NSPoint(x: X(1.0), y: Y(0.12)))
        p.curve(to: NSPoint(x: X(0.94), y: Y(0.78)), controlPoint1: NSPoint(x: X(1.05), y: Y(0.48)), controlPoint2: NSPoint(x: X(1.04), y: Y(0.74)))
        p.curve(to: NSPoint(x: X(0.84), y: Y(1)), controlPoint1: NSPoint(x: X(0.99), y: Y(0.94)), controlPoint2: NSPoint(x: X(0.94), y: Y(1.02)))
        p.curve(to: NSPoint(x: X(0.36), y: Y(1)), controlPoint1: NSPoint(x: X(0.66), y: Y(1.06)), controlPoint2: NSPoint(x: X(0.5), y: Y(0.96)))
        p.curve(to: NSPoint(x: X(0.1), y: Y(1)), controlPoint1: NSPoint(x: X(0.26), y: Y(1.04)), controlPoint2: NSPoint(x: X(0.18), y: Y(1)))
        p.close()
        return p
    }
    if theme.shape == "burst" {
        let pts: [(CGFloat, CGFloat)] = [(0.0, 0.32), (0.13, 0.26), (0.06, 0.02), (0.27, 0.12), (0.32, 0.0), (0.48, 0.1), (0.66, 0.01), (0.7, 0.13), (0.91, 0.04), (0.87, 0.24), (1, 0.3), (0.9, 0.46), (1, 0.62), (0.88, 0.68), (0.96, 0.94), (0.75, 0.86), (0.68, 1), (0.53, 0.9), (0.36, 0.99), (0.32, 0.86), (0.11, 0.94), (0.14, 0.73), (0, 0.66), (0.1, 0.5)]
        let p = NSBezierPath()
        for (i, pt) in pts.enumerated() {
            let np = NSPoint(x: br.minX + pt.0 * br.width, y: br.maxY - pt.1 * br.height)
            if i == 0 { p.move(to: np) } else { p.line(to: np) }
        }
        p.close()
        return p
    }
    if theme.shape == "note" {
        let fc = min(14, br.width * 0.12)
        let p = NSBezierPath()
        p.move(to: NSPoint(x: br.minX, y: br.maxY))
        p.line(to: NSPoint(x: br.maxX, y: br.maxY))
        p.line(to: NSPoint(x: br.maxX, y: br.minY + fc))
        p.line(to: NSPoint(x: br.maxX - fc, y: br.minY))
        p.line(to: NSPoint(x: br.minX, y: br.minY))
        p.close()
        return p
    }
    if theme.shape == "chamfer" {
        let fc = min(13, min(br.width, br.height) * 0.28)
        let p = NSBezierPath()
        p.move(to: NSPoint(x: br.minX + fc, y: br.maxY))
        p.line(to: NSPoint(x: br.maxX - fc, y: br.maxY))
        p.line(to: NSPoint(x: br.maxX, y: br.maxY - fc))
        p.line(to: NSPoint(x: br.maxX, y: br.minY + fc))
        p.line(to: NSPoint(x: br.maxX - fc, y: br.minY))
        p.line(to: NSPoint(x: br.minX + fc, y: br.minY))
        p.line(to: NSPoint(x: br.minX, y: br.minY + fc))
        p.line(to: NSPoint(x: br.minX, y: br.maxY - fc))
        p.close()
        return p
    }
    if theme.shape == "fish" {
        let off = min(24, br.width * 0.12)
        return NSBezierPath(ovalIn: NSRect(x: br.minX + off, y: br.minY, width: br.width - off, height: br.height))
    }
    let r = max(1, min(theme.radius, min(br.width, br.height) / 2 - 0.5))
    return NSBezierPath(roundedRect: br, xRadius: r, yRadius: r)
}

func bFillCircle(_ cx: CGFloat, _ cy: CGFloat, _ r: CGFloat, _ color: NSColor) {
    color.setFill()
    NSBezierPath(ovalIn: NSRect(x: cx - r, y: cy - r, width: r * 2, height: r * 2)).fill()
}

func bDrawStar4(_ cx: CGFloat, _ cy: CGFloat, _ s: CGFloat, _ color: NSColor) {
    color.setFill()
    let p = NSBezierPath()
    p.move(to: NSPoint(x: cx, y: cy + 9 * s))
    p.curve(to: NSPoint(x: cx + 9 * s, y: cy), controlPoint: NSPoint(x: cx + 1.5 * s, y: cy + 1.5 * s))
    p.curve(to: NSPoint(x: cx, y: cy - 9 * s), controlPoint: NSPoint(x: cx + 1.5 * s, y: cy - 1.5 * s))
    p.curve(to: NSPoint(x: cx - 9 * s, y: cy), controlPoint: NSPoint(x: cx - 1.5 * s, y: cy - 1.5 * s))
    p.curve(to: NSPoint(x: cx, y: cy + 9 * s), controlPoint: NSPoint(x: cx - 1.5 * s, y: cy + 1.5 * s))
    p.close()
    p.fill()
}

func bDrawHeart(_ cx: CGFloat, _ cy: CGFloat, _ s: CGFloat, _ color: NSColor) {
    color.setFill()
    let p = NSBezierPath()
    p.move(to: NSPoint(x: cx, y: cy - 6 * s))
    p.curve(to: NSPoint(x: cx - 6 * s, y: cy + 4.5 * s), controlPoint1: NSPoint(x: cx - 8 * s, y: cy + 1 * s), controlPoint2: NSPoint(x: cx - 10 * s, y: cy + 6 * s))
    p.curve(to: NSPoint(x: cx, y: cy + 3.5 * s), controlPoint1: NSPoint(x: cx - 1.5 * s, y: cy + 10 * s), controlPoint2: NSPoint(x: cx, y: cy + 6.5 * s))
    p.curve(to: NSPoint(x: cx + 6 * s, y: cy + 4.5 * s), controlPoint1: NSPoint(x: cx, y: cy + 6.5 * s), controlPoint2: NSPoint(x: cx + 1.5 * s, y: cy + 10 * s))
    p.curve(to: NSPoint(x: cx, y: cy - 6 * s), controlPoint1: NSPoint(x: cx + 10 * s, y: cy + 6 * s), controlPoint2: NSPoint(x: cx + 8 * s, y: cy + 1 * s))
    p.close()
    p.fill()
}

func bDrawPaw(_ cx: CGFloat, _ cy: CGFloat, _ s: CGFloat, _ color: NSColor) {
    color.setFill()
    NSBezierPath(ovalIn: NSRect(x: cx - 7 * s, y: cy - 3.2 * s - 5.6 * s, width: 14 * s, height: 11.2 * s)).fill()
    for (ox, oy) in [(-8.5, 2.5), (-3.0, 6.5), (3.0, 6.5), (8.5, 2.5)] {
        NSBezierPath(ovalIn: NSRect(x: cx + ox * s - 2.8 * s, y: cy + oy * s - 2.8 * s, width: 5.6 * s, height: 5.6 * s)).fill()
    }
}

func bStrokeFill(_ path: NSBezierPath, _ fill: NSColor, _ stroke: NSColor, _ lw: CGFloat) {
    path.lineJoinStyle = .round
    fill.setFill(); path.fill()
    stroke.setStroke(); path.lineWidth = lw; path.stroke()
}

func drawBubbleTopper(ctx: CGContext, br: NSRect, theme: BubbleTheme) {
    if theme.topper.isEmpty { return }
    let compact = br.height < 48
    let s: CGFloat = compact ? 0.34 : min(1.0, max(0.72, br.height / 60))
    let topX: CGFloat
    switch theme.topper {
    case "dogeBadge": topX = compact ? br.maxX - 12 : br.maxX - 34
    case "straw": topX = compact ? br.maxX - 16 : br.maxX - 44
    case "sweatFace", "sprout": topX = compact ? br.minX + 10 : br.minX + 36
    case "orange": topX = compact ? br.minX + 11 : br.minX + 30
    default: topX = br.midX
    }
    let originY = compact ? br.maxY - 1 : br.maxY
    ctx.saveGState()
    ctx.translateBy(x: topX, y: originY)
    ctx.scaleBy(x: s, y: s)
    switch theme.topper {
    case "dogeBadge":
        ctx.rotate(by: -12 * .pi / 180)
        let earL = NSBezierPath()
        earL.move(to: NSPoint(x: -21, y: 8)); earL.line(to: NSPoint(x: -23, y: 29)); earL.line(to: NSPoint(x: -6, y: 19)); earL.close()
        bStrokeFill(earL, bHex("#f2b44f"), bHex("#5c3d15"), 2.5)
        let earR = NSBezierPath()
        earR.move(to: NSPoint(x: 21, y: 8)); earR.line(to: NSPoint(x: 23, y: 29)); earR.line(to: NSPoint(x: 6, y: 19)); earR.close()
        bStrokeFill(earR, bHex("#f2b44f"), bHex("#5c3d15"), 2.5)
        bStrokeFill(NSBezierPath(ovalIn: NSRect(x: -24, y: -17, width: 48, height: 42)), bHex("#f6c45c"), bHex("#5c3d15"), 2.5)
        bHex("#fff8ea").setFill()
        NSBezierPath(ovalIn: NSRect(x: -20, y: -16, width: 40, height: 21)).fill()
        bHex("#3d2508").setStroke()
        for dir in [-1.0, 1.0] as [CGFloat] {
            let e = NSBezierPath()
            e.move(to: NSPoint(x: dir * 14, y: 5))
            e.curve(to: NSPoint(x: dir * 5, y: 4), controlPoint1: NSPoint(x: dir * 11, y: 8), controlPoint2: NSPoint(x: dir * 8, y: 7.5))
            e.lineWidth = 2.3; e.lineCapStyle = .round; e.stroke()
        }
        bFillCircle(-10.5, 0.5, 1.8, bHex("#3d2508"))
        bFillCircle(10.5, 0.5, 1.8, bHex("#3d2508"))
        NSBezierPath(ovalIn: NSRect(x: -3.2, y: -4.5, width: 6.4, height: 4.6)).fill()
        let m = NSBezierPath()
        m.move(to: NSPoint(x: -1, y: -8)); m.curve(to: NSPoint(x: 10, y: -7), controlPoint1: NSPoint(x: 4, y: -11), controlPoint2: NSPoint(x: 8, y: -10))
        m.lineWidth = 2.2; m.stroke()
        NSColor.white.setFill()
        NSBezierPath(ovalIn: NSRect(x: -17, y: -5, width: 7, height: 4)).fill()
    case "sweatFace":
        bStrokeFill(NSBezierPath(ovalIn: NSRect(x: -23, y: -21, width: 46, height: 46)), bHex("#ffe259"), bHex("#b98212"), 2.5)
        bHex("#fff7bd", 0.6).setFill()
        NSBezierPath(ovalIn: NSRect(x: -17, y: 10, width: 26, height: 11)).fill()
        bHex("#6b4308").setStroke()
        for dir in [-1.0, 1.0] as [CGFloat] {
            let e = NSBezierPath()
            e.move(to: NSPoint(x: dir * 14, y: 3)); e.line(to: NSPoint(x: dir * 7, y: 0)); e.line(to: NSPoint(x: dir * 13, y: -4))
            e.lineWidth = 2.5; e.lineCapStyle = .round; e.lineJoinStyle = .round; e.stroke()
        }
        let w = NSBezierPath()
        w.move(to: NSPoint(x: -9, y: -10))
        w.curve(to: NSPoint(x: 0, y: -10), controlPoint1: NSPoint(x: -5, y: -6), controlPoint2: NSPoint(x: -4, y: -14))
        w.curve(to: NSPoint(x: 9, y: -10), controlPoint1: NSPoint(x: 4, y: -6), controlPoint2: NSPoint(x: 5, y: -14))
        w.lineWidth = 2.3; w.stroke()
        bHex("#ffad66", 0.65).setFill()
        NSBezierPath(ovalIn: NSRect(x: -19, y: -6, width: 8, height: 4.5)).fill()
        NSBezierPath(ovalIn: NSRect(x: 11, y: -6, width: 8, height: 4.5)).fill()
        let d = NSBezierPath()
        d.move(to: NSPoint(x: 14, y: 33))
        d.curve(to: NSPoint(x: 23, y: 14), controlPoint1: NSPoint(x: 20, y: 23), controlPoint2: NSPoint(x: 23, y: 18))
        d.appendArc(withCenter: NSPoint(x: 14, y: 14), radius: 9, startAngle: 0, endAngle: 180, clockwise: true)
        d.close()
        bStrokeFill(d, bHex("#69d1ff"), bHex("#2b82b8"), 2.2)
    case "sprout":
        bHex("#4ea83e").setStroke()
        let st = NSBezierPath()
        st.move(to: NSPoint(x: 0, y: 0)); st.curve(to: NSPoint(x: 0, y: 17), controlPoint1: NSPoint(x: -2, y: 7), controlPoint2: NSPoint(x: 1, y: 11))
        st.lineWidth = 3.2; st.lineCapStyle = .round; st.stroke()
        let l1 = NSBezierPath()
        l1.move(to: NSPoint(x: -1, y: 14))
        l1.curve(to: NSPoint(x: -20, y: 28), controlPoint1: NSPoint(x: -14, y: 13), controlPoint2: NSPoint(x: -23, y: 23))
        l1.curve(to: NSPoint(x: -1, y: 14), controlPoint1: NSPoint(x: -6, y: 28), controlPoint2: NSPoint(x: -2, y: 23))
        l1.close()
        bStrokeFill(l1, bHex("#6fd45a"), bHex("#3d8c2e"), 2.1)
        let l2 = NSBezierPath()
        l2.move(to: NSPoint(x: 1, y: 14))
        l2.curve(to: NSPoint(x: 20, y: 32), controlPoint1: NSPoint(x: 12, y: 17), controlPoint2: NSPoint(x: 23, y: 26))
        l2.curve(to: NSPoint(x: 1, y: 14), controlPoint1: NSPoint(x: 3, y: 30), controlPoint2: NSPoint(x: 2, y: 25))
        l2.close()
        bStrokeFill(l2, bHex("#8be36f"), bHex("#3d8c2e"), 2.1)
    case "straw":
        ctx.saveGState()
        ctx.rotate(by: 14 * .pi / 180)
        bStrokeFill(NSBezierPath(roundedRect: NSRect(x: -6.5, y: -1, width: 13, height: 40), xRadius: 4, yRadius: 4), bHex("#ff85b3"), bHex("#b63a67"), 2.2)
        bHex("#ffd6e7").setFill()
        NSRect(x: -5.5, y: 20, width: 11, height: 3.4).fill()
        NSRect(x: -5.5, y: 28, width: 11, height: 3.4).fill()
        ctx.restoreGState()
        bStrokeFill(NSBezierPath(roundedRect: NSRect(x: -38, y: -5, width: 76, height: 11), xRadius: 5, yRadius: 5), bHex("#fff3e2"), bHex("#b88250"), 1.7)
    case "orange":
        let lf = NSBezierPath()
        lf.move(to: NSPoint(x: 0, y: 23))
        lf.curve(to: NSPoint(x: 16, y: 30), controlPoint1: NSPoint(x: 7, y: 30), controlPoint2: NSPoint(x: 17, y: 28))
        lf.curve(to: NSPoint(x: 0, y: 23), controlPoint1: NSPoint(x: 11, y: 18), controlPoint2: NSPoint(x: 4, y: 20))
        lf.close()
        bStrokeFill(lf, bHex("#5cc45a"), bHex("#2f8a31"), 2)
        bStrokeFill(NSBezierPath(ovalIn: NSRect(x: -12.5, y: -1.5, width: 25, height: 25)), bHex("#ff9f2e"), bHex("#a8560d"), 2.2)
        bHex("#ffd591", 0.75).setFill()
        NSBezierPath(ovalIn: NSRect(x: -8, y: 14, width: 9, height: 6)).fill()
    default:
        break
    }
    ctx.restoreGState()
}

func drawBubbleBox(ctx: CGContext, br: NSRect, tailTip: NSPoint?, theme: BubbleTheme, tailFrac: CGFloat? = nil, tailLean: CGFloat = -3, drawTail: Bool = true) {
    ctx.saveGState()
    ctx.interpolationQuality = .default
    ctx.setShouldAntialias(true)

    let earsKind = theme.ears.isEmpty ? (theme.decor == "catEars" ? "cat" : "") : theme.ears
    if earsKind == "cat" {
        let earH = max(9, min(16, br.height * 0.36))
        let innerC = theme.innerEar ?? bHex("#ffb9d1")
        for side in [0, 1] {
            let x0 = side == 0 ? br.minX + 14 : br.maxX - 38
            let outer = NSBezierPath()
            if side == 0 {
                outer.move(to: NSPoint(x: x0, y: br.maxY - 1))
                outer.line(to: NSPoint(x: x0 + 10, y: br.maxY + earH))
                outer.line(to: NSPoint(x: x0 + 24, y: br.maxY - 1))
            } else {
                outer.move(to: NSPoint(x: x0, y: br.maxY - 1))
                outer.line(to: NSPoint(x: x0 + 14, y: br.maxY + earH))
                outer.line(to: NSPoint(x: x0 + 24, y: br.maxY - 1))
            }
            outer.close()
            outer.lineJoinStyle = .round
            theme.top.setFill()
            outer.fill()
            theme.border.setStroke()
            outer.lineWidth = theme.borderWidth
            outer.stroke()

            let inn = NSBezierPath()
            if side == 0 {
                inn.move(to: NSPoint(x: x0 + 5, y: br.maxY - 1))
                inn.line(to: NSPoint(x: x0 + 10, y: br.maxY + earH * 0.62))
                inn.line(to: NSPoint(x: x0 + 18, y: br.maxY - 1))
            } else {
                inn.move(to: NSPoint(x: x0 + 6, y: br.maxY - 1))
                inn.line(to: NSPoint(x: x0 + 14, y: br.maxY + earH * 0.62))
                inn.line(to: NSPoint(x: x0 + 19, y: br.maxY - 1))
            }
            inn.close()
            innerC.setFill()
            inn.fill()
        }
    } else if earsKind == "bear" {
        let ro = max(7, min(12, br.height * 0.27))
        let innerC = theme.innerEar ?? bHex("#f4b8a0")
        for cx in [br.minX + 24, br.maxX - 24] {
            let cy = br.maxY + ro * 0.18
            bFillCircle(cx, cy, ro + 1.4, theme.border)
            bFillCircle(cx, cy, ro, theme.top)
            bFillCircle(cx, cy, ro * 0.52, innerC)
        }
    } else if earsKind == "bunny" {
        let ew = max(8, min(13, br.height * 0.26))
        let eh = max(10, min(16, br.height * 0.36))
        let innerC = theme.innerEar ?? bHex("#ffb7d5")
        for (cx, deg) in [(br.minX + 24, -11.0), (br.maxX - 24, 11.0)] {
            ctx.saveGState()
            ctx.translateBy(x: cx, y: br.maxY - 2.5)
            ctx.rotate(by: CGFloat(deg) * .pi / 180)
            let outer = NSBezierPath(roundedRect: NSRect(x: -ew / 2, y: 0, width: ew, height: eh + 2.5), xRadius: ew / 2, yRadius: ew / 2)
            outer.lineJoinStyle = .round
            theme.top.setFill()
            outer.fill()
            theme.border.setStroke()
            outer.lineWidth = theme.borderWidth
            outer.stroke()
            innerC.setFill()
            NSBezierPath(roundedRect: NSRect(x: -ew * 0.25, y: eh * 0.24, width: ew * 0.5, height: eh * 0.66), xRadius: ew * 0.25, yRadius: ew * 0.25).fill()
            ctx.restoreGState()
        }
    }

    if earsKind == "capy" {
        for cx in [br.minX + 24, br.maxX - 24] {
            let cy = br.maxY + 1
            bFillCircle(cx, cy, 7.6, theme.border)
            bFillCircle(cx, cy, 6.2, bHex("#b98c63"))
            bFillCircle(cx, cy, 2.7, bHex("#6e482b"))
        }
    } else if earsKind == "cow" {
        let ic = theme.innerEar ?? bHex("#ffb3c7")
        for side in [0, 1] {
            let ex = side == 0 ? br.minX + 12 : br.maxX - 12
            ctx.saveGState()
            ctx.translateBy(x: ex, y: br.maxY + 1)
            ctx.rotate(by: CGFloat(side == 0 ? 22 : -22) * .pi / 180)
            let ear = NSBezierPath(ovalIn: NSRect(x: -10, y: -4.6, width: 20, height: 9.2))
            NSColor.white.setFill(); ear.fill()
            theme.border.setStroke(); ear.lineWidth = max(1.6, theme.borderWidth * 0.85); ear.stroke()
            NSBezierPath(ovalIn: NSRect(x: -6, y: -2.4, width: 12, height: 4.8)).fill()
            ic.setFill()
            NSBezierPath(ovalIn: NSRect(x: -5.5, y: -2.2, width: 11, height: 4.4)).fill()
            ctx.restoreGState()
        }
        for (hx, dir) in [(br.minX + 32, -1.0), (br.maxX - 32, 1.0)] as [(CGFloat, CGFloat)] {
            let horn = NSBezierPath()
            horn.move(to: NSPoint(x: hx - 4, y: br.maxY - 1))
            horn.curve(to: NSPoint(x: hx + 4 * dir, y: br.maxY + 12), controlPoint1: NSPoint(x: hx - 3 * dir, y: br.maxY + 10), controlPoint2: NSPoint(x: hx + 1 * dir, y: br.maxY + 12))
            horn.curve(to: NSPoint(x: hx + 5, y: br.maxY - 1), controlPoint1: NSPoint(x: hx + 4 * dir, y: br.maxY + 5), controlPoint2: NSPoint(x: hx + 4, y: br.maxY + 1))
            horn.close()
            horn.lineJoinStyle = .round
            bHex("#fff3d6").setFill(); horn.fill()
            theme.border.setStroke(); horn.lineWidth = max(1.5, theme.borderWidth * 0.8); horn.stroke()
        }
    } else if earsKind == "floppy" {
        let eh = max(24, min(42, br.height * 0.9))
        for side in [0, 1] {
            let bx = side == 0 ? br.minX : br.maxX
            let d: CGFloat = side == 0 ? -1 : 1
            let ear = NSBezierPath()
            ear.move(to: NSPoint(x: bx + d * 12, y: br.maxY - 1))
            ear.curve(to: NSPoint(x: bx + d * 18, y: br.maxY - eh), controlPoint1: NSPoint(x: bx + d * 26, y: br.maxY - 6), controlPoint2: NSPoint(x: bx + d * 26, y: br.maxY - eh + 12))
            ear.curve(to: NSPoint(x: bx + d * 8, y: br.maxY - eh + 2), controlPoint1: NSPoint(x: bx + d * 10, y: br.maxY - eh - 5), controlPoint2: NSPoint(x: bx + d * 4, y: br.maxY - eh - 3))
            ear.close()
            ear.lineJoinStyle = .round
            NSColor.white.setFill(); ear.fill()
            theme.border.setStroke(); ear.lineWidth = theme.borderWidth; ear.stroke()
            let inn = NSBezierPath()
            inn.move(to: NSPoint(x: bx + d * 10, y: br.maxY - eh * 0.45))
            inn.curve(to: NSPoint(x: bx + d * 12, y: br.maxY - eh * 0.78), controlPoint1: NSPoint(x: bx + d * 14, y: br.maxY - eh * 0.55), controlPoint2: NSPoint(x: bx + d * 14, y: br.maxY - eh * 0.7))
            theme.innerEar?.setStroke()
            inn.lineWidth = 2.6; inn.lineCapStyle = .round; inn.stroke()
        }
    }

    if theme.shape == "fish" {
        let fx = br.minX + 30, cy = br.midY, th = max(10, min(24, br.height * 0.42))
        let tail = NSBezierPath()
        tail.move(to: NSPoint(x: fx, y: cy))
        tail.curve(to: NSPoint(x: br.minX + 2, y: cy + th), controlPoint1: NSPoint(x: fx - 12, y: cy + th * 0.65), controlPoint2: NSPoint(x: br.minX + 10, y: cy + th))
        tail.curve(to: NSPoint(x: fx - 6, y: cy), controlPoint1: NSPoint(x: br.minX + 12, y: cy + th * 0.3), controlPoint2: NSPoint(x: fx - 2, y: cy + th * 0.2))
        tail.curve(to: NSPoint(x: br.minX + 2, y: cy - th), controlPoint1: NSPoint(x: fx - 2, y: cy - th * 0.2), controlPoint2: NSPoint(x: br.minX + 12, y: cy - th * 0.3))
        tail.curve(to: NSPoint(x: fx, y: cy), controlPoint1: NSPoint(x: br.minX + 10, y: cy - th), controlPoint2: NSPoint(x: fx - 12, y: cy - th * 0.65))
        tail.close()
        tail.lineJoinStyle = .round
        theme.bot.setFill(); tail.fill()
        theme.border.setStroke(); tail.lineWidth = theme.borderWidth; tail.stroke()
        for (cx, cy2, r) in [(br.minX + br.width * 0.33, br.minY - 4.5, 3.8), (br.minX + br.width * 0.27, br.minY - 12, 2.2)] {
            let c = NSBezierPath(ovalIn: NSRect(x: cx - r, y: cy2 - r, width: r * 2, height: r * 2))
            theme.top.setFill(); c.fill()
            theme.border.setStroke(); c.lineWidth = max(1.1, theme.borderWidth * 0.7); c.stroke()
        }
    }

    var tailSpan: (CGFloat, CGFloat, NSPoint)? = nil
    if (theme.shape == "round" || theme.shape == "chamfer") && drawTail {
        if let tip = tailTip {
            let halfW: CGFloat = min(11, abs(br.minY - tip.y) * 0.95)
            let tailPoly = NSBezierPath()
            tailPoly.move(to: NSPoint(x: tip.x - halfW, y: br.minY + 3))
            tailPoly.line(to: tip)
            tailPoly.line(to: NSPoint(x: tip.x + halfW, y: br.minY + 3))
            tailPoly.close()
            theme.bot.setFill()
            tailPoly.fill()
        } else if let tf = tailFrac {
            let tx0 = br.minX + br.width * tf
            let halfW: CGFloat = 8.5
            let tip = NSPoint(x: tx0 + tailLean, y: br.minY - 10)
            let tailPoly = NSBezierPath()
            tailPoly.move(to: NSPoint(x: tx0 - halfW, y: br.minY + 3))
            tailPoly.line(to: tip)
            tailPoly.line(to: NSPoint(x: tx0 + halfW, y: br.minY + 3))
            tailPoly.close()
            theme.bot.setFill()
            tailPoly.fill()
            tailSpan = (tx0, halfW, tip)
        }
    } else if theme.shape == "cloud" && drawTail {
        for (cx, cy, r) in [(br.minX + 30, br.minY - 5, 4.4), (br.minX + 17, br.minY - 13, 2.6)] {
            let c = NSBezierPath(ovalIn: NSRect(x: cx - r, y: cy - r, width: r * 2, height: r * 2))
            theme.bot.setFill()
            c.fill()
            theme.border.setStroke()
            c.lineWidth = max(1.2, theme.borderWidth * 0.8)
            c.stroke()
        }
    }

    let body = bubbleBodyPath(br, theme)
    body.lineJoinStyle = .round
    if theme.neon {
        for (lw, al) in [(theme.borderWidth + 10, 0.14), (theme.borderWidth + 5, 0.3)] {
            let gp = bubbleBodyPath(br, theme)
            gp.lineJoinStyle = .round
            theme.border.withAlphaComponent(al).setStroke()
            gp.lineWidth = lw
            gp.stroke()
        }
    }
    ctx.saveGState()
    body.addClip()
    if let m = theme.mid, let grad3 = NSGradient(colors: [theme.top, m, theme.bot]) {
        grad3.draw(in: br, angle: -90)
    } else if let grad = NSGradient(starting: theme.top, ending: theme.bot) {
        grad.draw(in: br, angle: -90)
    }
    ctx.restoreGState()
    theme.border.setStroke()
    body.lineWidth = theme.borderWidth
    body.stroke()

    if let tip = tailTip, (theme.shape == "round" || theme.shape == "chamfer") {
        let halfW: CGFloat = min(11, abs(br.minY - tip.y) * 0.95)
        let baseY = br.minY + 3
        let tRatio = (tip.y - br.minY) / (tip.y - baseY)
        let xAtBase = max(1.5, halfW * tRatio - theme.borderWidth * 0.3)
        let sidePath = NSBezierPath()
        sidePath.move(to: NSPoint(x: tip.x - xAtBase, y: br.minY))
        sidePath.line(to: tip)
        sidePath.line(to: NSPoint(x: tip.x + xAtBase, y: br.minY))
        theme.border.setStroke()
        sidePath.lineWidth = theme.borderWidth
        sidePath.lineJoinStyle = .round
        sidePath.lineCapStyle = .round
        sidePath.stroke()
    } else if let (tx0, halfW, tip) = tailSpan {
        bMix(theme.top, theme.bot, 0.88).setFill()
        NSRect(x: tx0 - halfW + 0.8, y: br.minY - 1.5, width: halfW * 2 - 1.6, height: theme.borderWidth + 1.5).fill()
        let sidePath = NSBezierPath()
        sidePath.move(to: NSPoint(x: tx0 - halfW + 0.8, y: br.minY - 0.6))
        sidePath.line(to: tip)
        sidePath.line(to: NSPoint(x: tx0 + halfW - 0.8, y: br.minY - 0.6))
        theme.border.setStroke()
        sidePath.lineWidth = theme.borderWidth
        sidePath.lineJoinStyle = .round
        sidePath.lineCapStyle = .round
        sidePath.stroke()
    }

    if theme.shape == "note" {
        let fc = min(14, br.width * 0.12)
        let fold = NSBezierPath()
        fold.move(to: NSPoint(x: br.maxX - fc, y: br.minY + fc))
        fold.line(to: NSPoint(x: br.maxX, y: br.minY + fc))
        fold.line(to: NSPoint(x: br.maxX - fc, y: br.minY))
        fold.close()
        fold.lineJoinStyle = .round
        NSColor(calibratedWhite: 1, alpha: 0.72).setFill()
        fold.fill()
        theme.border.withAlphaComponent(0.7).setStroke()
        fold.lineWidth = max(1.2, theme.borderWidth * 0.7)
        fold.stroke()

        let ts: CGFloat = min(1.0, br.width / 175)
        ctx.saveGState()
        ctx.translateBy(x: br.minX + 48 * ts, y: br.maxY)
        ctx.scaleBy(x: ts, y: ts)
        ctx.rotate(by: -4 * .pi / 180)
        (theme.tape ?? bHex("#f49ab8")).withAlphaComponent(0.84).setFill()
        NSBezierPath(roundedRect: NSRect(x: -28, y: -7.5, width: 56, height: 15), xRadius: 2, yRadius: 2).fill()
        NSColor(calibratedWhite: 1, alpha: 0.32).setFill()
        NSRect(x: -28, y: 4, width: 56, height: 3.5).fill()
        ctx.restoreGState()
    }

    if theme.gloss > 0.01, theme.shape == "round" || theme.shape == "fish" {
        ctx.saveGState()
        body.addClip()
        NSColor(calibratedWhite: 1, alpha: min(0.32, theme.gloss)).setFill()
        let gw = max(16, br.width * 0.58)
        NSBezierPath(roundedRect: NSRect(x: br.minX + 12, y: br.maxY - 9.5, width: gw, height: 5), xRadius: 2.5, yRadius: 2.5).fill()
        ctx.restoreGState()
    }

    ctx.saveGState()
    body.addClip()
    let R = { (dx: CGFloat) in br.maxX - dx }
    let L = { (dx: CGFloat) in br.minX + dx }
    let T = { (dy: CGFloat) in br.maxY - dy }
    let B = { (dy: CGFloat) in br.minY + dy }
    if br.height < 48 {
        switch theme.decor {
        case "royalCrest", "moonBunny", "planet":
            bDrawStar4(R(10), T(10), 0.26, bHex("#ffe08a"))
            bFillCircle(L(10), B(10), 1.5, bHex("#ffb7d5", 0.8))
        case "inkSeal":
            bHex("#b6453c", 0.85).setFill()
            NSBezierPath(roundedRect: NSRect(x: R(11), y: T(12), width: 5.5, height: 5.5), xRadius: 1.2, yRadius: 1.2).fill()
        case "prismShards":
            bDrawStar4(R(10), T(6), 0.26, NSColor(calibratedWhite: 1, alpha: 0.95))
            bDrawStar4(L(10), B(6), 0.22, bHex("#8b7bd8", 0.45))
        case "neonCircuit":
            for (y0, col) in [(T(5.2), bHex("#ff4fd8", 0.85)), (B(5.2), bHex("#37f5e8", 0.85))] {
                let p = NSBezierPath()
                p.move(to: NSPoint(x: R(24), y: y0))
                p.line(to: NSPoint(x: R(6), y: y0))
                p.lineWidth = 1.3
                p.lineCapStyle = .round
                col.setStroke()
                p.stroke()
            }
        case "sprinkles":
            for (px, py, col) in [(R(14), T(5.5), bHex("#f45b7c", 0.85)), (L(14), B(5.5), bHex("#5ec4ae", 0.85))] {
                let p = NSBezierPath(roundedRect: NSRect(x: px - 3.5, y: py - 1.3, width: 7, height: 2.6), xRadius: 1.3, yRadius: 1.3)
                col.setFill()
                p.fill()
            }
        case "auspicious":
            bDrawStar4(R(10), T(9), 0.24, bHex("#c9a24b", 0.9))
            bDrawStar4(L(10), B(9), 0.2, bHex("#c9a24b", 0.7))
        case "dogePaw":
            bDrawPaw(R(8), B(8), 0.19, bHex("#b67b32", 0.45))
            bHex("#e0523d", 0.85).setFill()
            NSBezierPath(roundedRect: NSRect(x: L(4), y: T(10), width: 6, height: 6), xRadius: 1.4, yRadius: 1.4).fill()
        case "sweatMini":
            bHex("#69d1ff").setFill()
            bFillCircle(L(6), B(5.5), 2.2, bHex("#69d1ff"))
            bHex("#2b82b8").setStroke()
            for (cx, cy) in [(L(6), B(5.5)), (R(6), B(5.5))] {
                bFillCircle(cx, cy, 2.1, bHex("#69d1ff"))
                let d = NSBezierPath()
                d.move(to: NSPoint(x: cx, y: cy + 4.6))
                d.curve(to: NSPoint(x: cx + 2.1, y: cy), controlPoint1: NSPoint(x: cx + 2, y: cy + 2.8), controlPoint2: NSPoint(x: cx + 2.1, y: cy + 1.2))
                d.curve(to: NSPoint(x: cx, y: cy + 4.6), controlPoint1: NSPoint(x: cx - 2.1, y: cy), controlPoint2: NSPoint(x: cx - 2, y: cy + 2.8))
                d.close()
                bHex("#2b82b8").setStroke(); d.lineWidth = 0.9; d.stroke()
            }
        case "fishBody":
            bFillCircle(R(5.5), br.midY, 2.6, NSColor.white)
            bFillCircle(R(5.2), br.midY, 1.3, bHex("#124e54"))
        case "melon":
            bFillCircle(L(5.5), T(5), 1.3, bHex("#2b1d22", 0.8))
            bFillCircle(R(5.5), B(5), 1.3, bHex("#2b1d22", 0.8))
        case "cracks":
            let p = NSBezierPath()
            p.move(to: NSPoint(x: L(1), y: T(2)))
            p.line(to: NSPoint(x: L(6), y: T(6)))
            p.line(to: NSPoint(x: L(5), y: T(10)))
            p.lineWidth = 1.1; theme.border.setStroke(); p.stroke()
            bFillCircle(R(5.5), B(5.5), 1.2, theme.border.withAlphaComponent(0.35))
        case "meadow":
            bFillCircle(L(6), B(5.5), 2.3, NSColor.white)
            bFillCircle(L(6), B(5.5), 0.9, bHex("#f6c945"))
        case "boba":
            bFillCircle(R(5.5), B(4.8), 2.1, bHex("#3b2316"))
            bFillCircle(L(5.5), B(4.8), 1.9, bHex("#3b2316", 0.85))
        case "capySteam":
            let st = NSBezierPath()
            st.move(to: NSPoint(x: R(5), y: B(3)))
            st.curve(to: NSPoint(x: R(5), y: B(10)), controlPoint1: NSPoint(x: R(2.5), y: B(5)), controlPoint2: NSPoint(x: R(7.5), y: B(8)))
            NSColor.white.withAlphaComponent(0.85).setStroke(); st.lineWidth = 1.5; st.lineCapStyle = .round; st.stroke()
        case "cow":
            bHex("#3b3348", 0.88).setFill()
            NSBezierPath(ovalIn: NSRect(x: L(2), y: T(7.5), width: 7, height: 5.5)).fill()
            NSBezierPath(ovalIn: NSRect(x: R(9), y: B(8), width: 7, height: 5)).fill()
        case "puppy":
            bDrawHeart(L(6), T(6.5), 0.22, bHex("#ff7f9f", 0.85))
            bDrawPaw(R(6.5), B(6), 0.18, theme.border.withAlphaComponent(0.45))
        case "gummy":
            bDrawStar4(R(6), T(6), 0.2, NSColor.white)
            bFillCircle(L(6), B(5.5), 2.1, bHex("#f43f7f", 0.75))
        case "strawbun":
            bFillCircle(R(6), T(6.5), 2.5, bHex("#ff4d6d"))
            bFillCircle(R(6), T(4), 1.4, bHex("#46b862"))
            bFillCircle(L(6), B(5.5), 2, bHex("#ff8fb3", 0.85))
        default:
            break
        }
    } else {
    switch theme.decor {
    case "bubbles":
        bFillCircle(R(26), T(18), 4.2, NSColor(calibratedWhite: 1, alpha: 0.75))
        bFillCircle(R(15), T(28), 2.6, NSColor(calibratedWhite: 1, alpha: 0.85))
        bFillCircle(L(9), B(11), 2.8, NSColor(calibratedWhite: 1, alpha: 0.65))
    case "dots":
        bFillCircle(R(26), T(18), 3.8, NSColor(calibratedWhite: 1, alpha: 0.85))
        bFillCircle(R(15), T(28), 2.3, theme.border.withAlphaComponent(0.4))
        bFillCircle(L(9), B(11), 3.0, NSColor(calibratedWhite: 1, alpha: 0.8))
    case "petals":
        for (px, py, ang) in [(R(26), T(17), 30.0), (R(15), T(28), -25.0)] {
            ctx.saveGState()
            ctx.translateBy(x: px, y: py)
            ctx.rotate(by: CGFloat(ang) * .pi / 180)
            NSColor(calibratedWhite: 1, alpha: 0.85).setFill()
            NSBezierPath(ovalIn: NSRect(x: -4.5, y: -2.5, width: 9, height: 5)).fill()
            ctx.restoreGState()
        }
        ctx.saveGState()
        ctx.translateBy(x: L(9), y: B(11))
        ctx.rotate(by: 20 * .pi / 180)
        theme.border.withAlphaComponent(0.35).setFill()
        NSBezierPath(ovalIn: NSRect(x: -3.5, y: -2, width: 7, height: 4)).fill()
        ctx.restoreGState()
    case "pixel":
        bHex("#e6a91c").setFill()
        NSRect(x: R(30), y: T(14), width: 5, height: 5).fill()
        NSRect(x: R(25), y: T(19), width: 5, height: 5).fill()
        theme.border.withAlphaComponent(0.22).setFill()
        NSRect(x: L(7), y: B(10), width: 5, height: 5).fill()
    case "berries":
        bFillCircle(R(26), T(17), 4.2, theme.border.withAlphaComponent(0.72))
        bFillCircle(R(16), T(26), 3.3, theme.border.withAlphaComponent(0.58))
        bFillCircle(R(27.5), T(15.5), 1.2, NSColor(calibratedWhite: 1, alpha: 0.9))
        bFillCircle(L(9), B(11), 3.0, NSColor(calibratedWhite: 1, alpha: 0.8))
    case "stars":
        bDrawStar4(R(25), T(18), 0.85, bHex("#ffe37e"))
        bDrawStar4(R(14), T(30), 0.48, bHex("#ffffff"))
        bFillCircle(L(9), B(11), 2.4, bHex("#ffe37e"))
    case "catEars", "paws":
        bDrawPaw(R(25), T(20), 0.78, theme.border.withAlphaComponent(0.42))
        bDrawPaw(L(12), B(11), 0.5, theme.border.withAlphaComponent(0.3))
    case "clouds":
        bFillCircle(R(28), T(20), 6.5, NSColor(calibratedWhite: 1, alpha: 0.85))
        bFillCircle(R(35), T(22), 4.5, NSColor(calibratedWhite: 1, alpha: 0.85))
        bFillCircle(R(21), T(22), 4.5, NSColor(calibratedWhite: 1, alpha: 0.85))
        bDrawHeart(L(12), B(11), 0.55, bHex("#6ea8dc", 0.65))
    case "peach":
        ctx.saveGState()
        ctx.translateBy(x: R(26), y: T(21))
        bHex("#ff8aa5", 0.82).setFill()
        NSBezierPath(ovalIn: NSRect(x: -7.5, y: -6.5, width: 15, height: 13)).fill()
        let seam = NSBezierPath()
        seam.move(to: NSPoint(x: 0, y: 6))
        seam.curve(to: NSPoint(x: 0, y: -6), controlPoint1: NSPoint(x: 2.2, y: 2), controlPoint2: NSPoint(x: 2.2, y: -2))
        bHex("#d84c74", 0.6).setStroke()
        seam.lineWidth = 1.4
        seam.stroke()
        bHex("#63b36d").setFill()
        let leaf = NSBezierPath()
        leaf.move(to: NSPoint(x: 0.5, y: 6.5))
        leaf.curve(to: NSPoint(x: 10, y: 8), controlPoint1: NSPoint(x: 5, y: 13), controlPoint2: NSPoint(x: 10, y: 12))
        leaf.curve(to: NSPoint(x: 0.5, y: 6.5), controlPoint1: NSPoint(x: 7, y: 4), controlPoint2: NSPoint(x: 3, y: 5))
        leaf.fill()
        ctx.restoreGState()
        bDrawHeart(L(12), B(11), 0.55, bHex("#ff6f95", 0.55))
    case "beans":
        ctx.saveGState()
        ctx.translateBy(x: R(26), y: T(20))
        ctx.rotate(by: 30 * .pi / 180)
        bHex("#6f4220", 0.8).setFill()
        NSBezierPath(ovalIn: NSRect(x: -7, y: -5, width: 14, height: 10)).fill()
        let s = NSBezierPath()
        s.move(to: NSPoint(x: -5, y: 0))
        s.curve(to: NSPoint(x: 5, y: 0), controlPoint: NSPoint(x: 0, y: 4))
        bHex("#f3d9b8").setStroke()
        s.lineWidth = 1.4
        s.stroke()
        ctx.restoreGState()
        ctx.saveGState()
        ctx.translateBy(x: L(11), y: B(11))
        ctx.rotate(by: -25 * .pi / 180)
        bHex("#8c5a32", 0.55).setFill()
        NSBezierPath(ovalIn: NSRect(x: -4.5, y: -3, width: 9, height: 6)).fill()
        ctx.restoreGState()
    case "waves":
        for (ox, oy, ln) in [(R(42), T(17), 20.0), (R(38), T(26), 15.0)] {
            let w = NSBezierPath()
            w.move(to: NSPoint(x: ox, y: oy))
            var k: CGFloat = 0
            while k < ln {
                w.curve(to: NSPoint(x: ox + k + 10, y: oy), controlPoint1: NSPoint(x: ox + k + 2.5, y: oy + 4), controlPoint2: NSPoint(x: ox + k + 7.5, y: oy + 4))
                k += 10
            }
            NSColor(calibratedWhite: 1, alpha: 0.85).setStroke()
            w.lineWidth = 2.0
            w.lineCapStyle = .round
            w.stroke()
        }
        bFillCircle(L(9), B(11), 3.0, NSColor(calibratedWhite: 1, alpha: 0.8))
    case "grapes":
        bFillCircle(R(31), T(17), 4.2, bHex("#8e44ad", 0.72))
        bFillCircle(R(22), T(17), 4.2, bHex("#8e44ad", 0.72))
        bFillCircle(R(26.5), T(26), 4.2, bHex("#8e44ad", 0.72))
        bFillCircle(R(26.5), T(10.5), 3.8, bHex("#8e44ad", 0.72))
        bDrawStar4(L(10), B(11), 0.45, bHex("#9b59d0", 0.5))
    case "avocado":
        ctx.saveGState()
        ctx.translateBy(x: R(25), y: T(22))
        ctx.rotate(by: -20 * .pi / 180)
        bHex("#5d9c46", 0.85).setFill()
        NSBezierPath(ovalIn: NSRect(x: -6.5, y: -8.5, width: 13, height: 17)).fill()
        bFillCircle(0, -2.5, 4, bHex("#8c5a2e"))
        ctx.restoreGState()
        bFillCircle(L(10), B(11), 2.6, bHex("#4e8b3a", 0.5))
    case "sunset":
        bFillCircle(R(25), T(18), 8, bHex("#ff7b4d", 0.65))
        let ring = NSBezierPath(ovalIn: NSRect(x: R(25) - 10.5, y: T(18) - 10.5, width: 21, height: 21))
        NSColor(calibratedWhite: 1, alpha: 0.45).setStroke()
        ring.lineWidth = 1.6
        ring.stroke()
        bDrawStar4(L(20), B(15), 0.38, bHex("#b33e2e", 0.5))
    case "aurora":
        bDrawStar4(R(25), T(18), 0.85, bHex("#8ef0d2"))
        bDrawStar4(R(14), T(29), 0.5, bHex("#ffe98a"))
        bDrawStar4(L(20), B(16), 0.5, bHex("#b8ffe9", 0.85))
    case "bearPaw":
        bDrawPaw(L(13), B(12), 0.62, bHex("#b97b45", 0.5))
        bFillCircle(R(24), T(19), 4, NSColor(calibratedWhite: 1, alpha: 0.55))
    case "noteDoodle":
        bDrawHeart(R(24), T(20), 0.7, bHex("#e26a8d", 0.72))
        bFillCircle(L(10), B(11), 2.4, bHex("#b3932a", 0.5))
    case "comicLines":
        for (x1, y1, x2, y2) in [(R(38), T(14), R(26), T(6)), (R(34), T(28), R(22), T(25))] {
            let l = NSBezierPath()
            l.move(to: NSPoint(x: x1, y: y1))
            l.line(to: NSPoint(x: x2, y: y2))
            l.lineWidth = 2.6
            l.lineCapStyle = .round
            theme.border.withAlphaComponent(0.8).setStroke()
            l.stroke()
        }
    case "bamboo":
        ctx.saveGState()
        ctx.translateBy(x: R(26), y: T(22))
        bHex("#5d8f64", 0.85).setFill()
        NSBezierPath(roundedRect: NSRect(x: -2.2, y: -12, width: 4.4, height: 24), xRadius: 2, yRadius: 2).fill()
        bHex("#335c3a", 0.7).setFill()
        NSRect(x: -2.2, y: -1, width: 4.4, height: 1.6).fill()
        bHex("#466b50", 0.85).setFill()
        let leaf1 = NSBezierPath()
        leaf1.move(to: NSPoint(x: 1, y: 5))
        leaf1.curve(to: NSPoint(x: 14, y: 13), controlPoint1: NSPoint(x: 7, y: 12), controlPoint2: NSPoint(x: 12, y: 14))
        leaf1.curve(to: NSPoint(x: 1, y: 5), controlPoint1: NSPoint(x: 8, y: 2), controlPoint2: NSPoint(x: 4, y: 3))
        leaf1.fill()
        bHex("#6aa874", 0.8).setFill()
        let leaf2 = NSBezierPath()
        leaf2.move(to: NSPoint(x: -1, y: -3))
        leaf2.curve(to: NSPoint(x: -13, y: 5), controlPoint1: NSPoint(x: -7, y: 4), controlPoint2: NSPoint(x: -12, y: 6))
        leaf2.curve(to: NSPoint(x: -1, y: -3), controlPoint1: NSPoint(x: -8, y: -5), controlPoint2: NSPoint(x: -4, y: -4))
        leaf2.fill()
        ctx.restoreGState()
        bFillCircle(L(10), B(11), 2.4, bHex("#6aa874", 0.5))
    case "royalCrest":
        ctx.saveGState()
        ctx.translateBy(x: R(25), y: T(17))
        let sc = max(0.55, min(0.8, br.height / 66))
        ctx.scaleBy(x: sc, y: sc)
        let crown = NSBezierPath()
        crown.move(to: NSPoint(x: -12, y: -3))
        crown.line(to: NSPoint(x: -14, y: 8))
        crown.line(to: NSPoint(x: -6, y: 2))
        crown.line(to: NSPoint(x: 0, y: 11))
        crown.line(to: NSPoint(x: 6, y: 2))
        crown.line(to: NSPoint(x: 14, y: 8))
        crown.line(to: NSPoint(x: 12, y: -3))
        crown.close()
        bHex("#e8c470").setFill()
        crown.fill()
        bHex("#e8c470").setFill()
        NSBezierPath(roundedRect: NSRect(x: -12, y: -7, width: 24, height: 4), xRadius: 1.2, yRadius: 1.2).fill()
        for (px, py) in [(-14, 10), (0, 13), (14, 10)] { bFillCircle(CGFloat(px), CGFloat(py), 2, bHex("#fff1c2")) }
        ctx.restoreGState()
        bDrawStar4(L(14), B(11), 0.42, bHex("#e8c470", 0.85))
        bFillCircle(L(25), B(8), 1.6, bHex("#e8c470", 0.65))
    case "inkSeal":
        ctx.saveGState()
        let sx = R(24), sy = T(17)
        ctx.translateBy(x: sx, y: sy)
        ctx.rotate(by: 6 * .pi / 180)
        bHex("#b6453c", 0.9).setFill()
        NSBezierPath(roundedRect: NSRect(x: -7.5, y: -7.5, width: 15, height: 15), xRadius: 2.4, yRadius: 2.4).fill()
        let sp = NSBezierPath()
        for (x1, y1, x2, y2) in [(-4, 2.5, 4, 2.5), (0, 5.5, 0, -5), (-4, -1.5, 4, -1.5), (-2.5, -5.5, -4.5, -3.5), (2.5, -5.5, 4.5, -3.5)] as [(CGFloat, CGFloat, CGFloat, CGFloat)] {
            sp.move(to: NSPoint(x: x1, y: y1))
            sp.line(to: NSPoint(x: x2, y: y2))
        }
        bHex("#fffaf3").setStroke()
        sp.lineWidth = 1.3
        sp.lineCapStyle = .round
        sp.stroke()
        ctx.restoreGState()
        bFillCircle(L(14), B(11), 3.2, bHex("#b6453c", 0.22))
        bFillCircle(L(22), B(14), 2, bHex("#b6453c", 0.3))
        let ink = NSBezierPath()
        ink.move(to: NSPoint(x: L(8), y: B(9)))
        ink.curve(to: NSPoint(x: L(22), y: B(11)), controlPoint1: NSPoint(x: L(13), y: B(14)), controlPoint2: NSPoint(x: L(17), y: B(8)))
        bHex("#b6453c", 0.35).setStroke()
        ink.lineWidth = 1.3
        ink.stroke()
    case "prismShards":
        let shard: (CGFloat, CGFloat, CGFloat, CGFloat, NSColor) -> Void = { cx, cy, w, h, fillC in
            let p = NSBezierPath()
            p.move(to: NSPoint(x: cx, y: cy + h))
            p.line(to: NSPoint(x: cx + w, y: cy))
            p.line(to: NSPoint(x: cx, y: cy - h))
            p.line(to: NSPoint(x: cx - w, y: cy))
            p.close()
            fillC.setFill()
            p.fill()
        }
        shard(R(24), T(18), 7, 11, NSColor(calibratedWhite: 1, alpha: 0.58))
        shard(R(13), T(22), 4, 6.5, bHex("#9ef0ff", 0.65))
        shard(L(14), B(12), 5.5, 7, NSColor(calibratedWhite: 1, alpha: 0.6))
        bDrawStar4(R(33), T(12), 0.38, bHex("#ffffff"))
        bDrawStar4(L(26), B(13), 0.32, bHex("#ffffff"))
    case "moonBunny":
        ctx.saveGState()
        let msc = max(0.5, min(0.78, br.height / 64))
        ctx.translateBy(x: R(23), y: T(17))
        ctx.scaleBy(x: msc, y: msc)
        let outerC = NSPoint(x: 0, y: 0), cutC = NSPoint(x: 4.2, y: 1.2)
        let rr: CGFloat = 10, cr: CGFloat = 8.3
        let d = hypot(cutC.x - outerC.x, cutC.y - outerC.y)
        let a = (rr * rr - cr * cr + d * d) / (2 * d)
        let h = sqrt(max(0, rr * rr - a * a))
        let mxp = cutC.x * a / d, myp = cutC.y * a / d
        let ux = -(cutC.y - outerC.y) / d, uy = (cutC.x - outerC.x) / d
        let p1 = NSPoint(x: mxp + h * ux, y: myp + h * uy)
        let p2 = NSPoint(x: mxp - h * ux, y: myp - h * uy)
        let moon = NSBezierPath()
        moon.appendArc(withCenter: outerC, radius: rr, startAngle: atan2(p2.y, p2.x) * 180 / .pi, endAngle: atan2(p1.y, p1.x) * 180 / .pi, clockwise: false)
        moon.appendArc(withCenter: cutC, radius: cr, startAngle: atan2(p1.y - cutC.y, p1.x - cutC.x) * 180 / .pi, endAngle: atan2(p2.y - cutC.y, p2.x - cutC.x) * 180 / .pi, clockwise: true)
        moon.close()
        bHex("#f7c95c", 0.92).setFill()
        moon.fill()
        ctx.restoreGState()
        bDrawStar4(R(33), T(12), 0.34, bHex("#c9a2ff", 0.85))
        bFillCircle(L(15), B(11), 2.6, bHex("#ffb7d5", 0.65))
        bDrawStar4(L(25), B(14), 0.32, bHex("#b39af0", 0.6))
    case "neonCircuit":
        let line = { (pts: [NSPoint], color: NSColor) in
            let p = NSBezierPath()
            for (i, pt) in pts.enumerated() { if i == 0 { p.move(to: pt) } else { p.line(to: pt) } }
            p.lineWidth = 1.5
            p.lineCapStyle = .round
            p.lineJoinStyle = .round
            color.setStroke()
            p.stroke()
        }
        line([NSPoint(x: R(44), y: T(10)), NSPoint(x: R(31), y: T(10)), NSPoint(x: R(24), y: T(17)), NSPoint(x: R(11), y: T(17))], bHex("#ff4fd8", 0.85))
        bFillCircle(R(44), T(10), 1.9, bHex("#ff4fd8"))
        bFillCircle(R(11), T(17), 1.9, bHex("#37f5e8"))
        line([NSPoint(x: L(11), y: B(22)), NSPoint(x: L(11), y: B(11)), NSPoint(x: L(22), y: B(11))], bHex("#37f5e8", 0.85))
        bFillCircle(L(24), B(20), 1.8, bHex("#ff4fd8", 0.85))
        line([NSPoint(x: L(14), y: B(24)), NSPoint(x: L(24), y: B(20)), NSPoint(x: L(31), y: B(20))], bHex("#ff4fd8", 0.65))
    case "sprinkles":
        for (px, py, ang, hx) in [(R(24), T(16), 28.0, "#f45b7c"), (R(33), T(27), -24.0, "#5ec4ae"), (R(15), T(31), 40.0, "#f4b942"), (L(15), B(12), -20.0, "#a97ff0"), (L(26), B(17), 32.0, "#5ec4ae")] as [(CGFloat, CGFloat, Double, String)] {
            ctx.saveGState()
            ctx.translateBy(x: px, y: py)
            ctx.rotate(by: CGFloat(ang) * .pi / 180)
            bHex(hx, 0.9).setFill()
            NSBezierPath(roundedRect: NSRect(x: -4.2, y: -1.7, width: 8.4, height: 3.4), xRadius: 1.7, yRadius: 1.7).fill()
            ctx.restoreGState()
        }
        bDrawHeart(R(13), T(19), 0.42, NSColor(calibratedWhite: 1, alpha: 0.9))
    case "auspicious":
        let cloud = NSBezierPath()
        cloud.move(to: NSPoint(x: R(41), y: T(21)))
        cloud.curve(to: NSPoint(x: R(28), y: T(13)), controlPoint1: NSPoint(x: R(36), y: T(10)), controlPoint2: NSPoint(x: R(31), y: T(12)))
        cloud.curve(to: NSPoint(x: R(17), y: T(14)), controlPoint1: NSPoint(x: R(24), y: T(7)), controlPoint2: NSPoint(x: R(18), y: T(9)))
        cloud.curve(to: NSPoint(x: R(12), y: T(22)), controlPoint1: NSPoint(x: R(9), y: T(16)), controlPoint2: NSPoint(x: R(9), y: T(20)))
        bHex("#c9a24b", 0.85).setStroke()
        cloud.lineWidth = 1.6
        cloud.lineCapStyle = .round
        cloud.stroke()
        let cloud2 = NSBezierPath()
        cloud2.move(to: NSPoint(x: L(10), y: B(14)))
        cloud2.curve(to: NSPoint(x: L(22), y: B(11)), controlPoint1: NSPoint(x: L(14), y: B(8)), controlPoint2: NSPoint(x: L(18), y: B(9)))
        cloud2.curve(to: NSPoint(x: L(33), y: B(13)), controlPoint1: NSPoint(x: L(26), y: B(6)), controlPoint2: NSPoint(x: L(31), y: B(8)))
        bHex("#c9a24b", 0.6).setStroke()
        cloud2.lineWidth = 1.4
        cloud2.stroke()
        bDrawStar4(L(36), B(10), 0.3, bHex("#c9a24b", 0.7))
    case "planet":
        ctx.saveGState()
        let psc = max(0.52, min(0.82, br.height / 62))
        ctx.translateBy(x: R(23), y: T(18))
        ctx.scaleBy(x: psc, y: psc)
        ctx.rotate(by: -22 * .pi / 180)
        let ringB = NSBezierPath(ovalIn: NSRect(x: -15, y: -4.5, width: 30, height: 9))
        bHex("#ffe0a8", 0.55).setStroke()
        ringB.lineWidth = 2.2
        ringB.stroke()
        bHex("#c8a2ff").setFill()
        NSBezierPath(ovalIn: NSRect(x: -8.5, y: -8.5, width: 17, height: 17)).fill()
        let band = NSBezierPath()
        band.move(to: NSPoint(x: -7.5, y: 2.5))
        band.curve(to: NSPoint(x: 7.5, y: 2), controlPoint1: NSPoint(x: -2, y: -0.5), controlPoint2: NSPoint(x: 2, y: 0.5))
        band.curve(to: NSPoint(x: -7.5, y: 0.2), controlPoint1: NSPoint(x: 2, y: -2), controlPoint2: NSPoint(x: -3, y: -2.5))
        bHex("#9e6fd8", 0.6).setFill()
        band.fill()
        ctx.saveGState()
        ctx.scaleBy(x: 1, y: 4.5 / 15)
        let frontRing = NSBezierPath()
        frontRing.appendArc(withCenter: .zero, radius: 15, startAngle: 180, endAngle: 360, clockwise: false)
        bHex("#ffe0a8", 0.95).setStroke()
        frontRing.lineWidth = 2.4 / psc
        frontRing.stroke()
        ctx.restoreGState()
        ctx.restoreGState()
        bDrawStar4(R(32), T(12), 0.34, bHex("#fff6c4", 0.9))
        bDrawStar4(L(16), B(12), 0.44, bHex("#ffe9a8", 0.85))
        bFillCircle(L(27), B(9), 1.5, bHex("#b8f4ff", 0.85))
    case "dogePaw":
        bDrawPaw(L(12), B(14), 0.72, bHex("#b67b32", 0.5))
        bDrawPaw(R(14), B(14), 0.55, bHex("#b67b32", 0.38))
        ctx.saveGState()
        ctx.translateBy(x: L(11), y: T(17))
        ctx.rotate(by: 8 * .pi / 180)
        bHex("#e0523d", 0.88).setFill()
        NSBezierPath(roundedRect: NSRect(x: -8, y: -8, width: 16, height: 16), xRadius: 3, yRadius: 3).fill()
        ("保" as NSString).draw(at: NSPoint(x: -5.6, y: -6.2), withAttributes: [.font: NSFont.systemFont(ofSize: 10, weight: .bold), .foregroundColor: NSColor.white])
        ctx.restoreGState()
        bDrawStar4(R(11), T(13), 0.38, bHex("#d49a2a", 0.65))
    case "sweatMini":
        for (cx, cy, sc) in [(L(11), B(17), 0.78), (L(9), B(8), 0.5), (L(11), T(17), 0.48)] as [(CGFloat, CGFloat, CGFloat)] {
            let d = NSBezierPath()
            d.move(to: NSPoint(x: cx, y: cy + 12 * sc))
            d.curve(to: NSPoint(x: cx + 8 * sc, y: cy - 2 * sc), controlPoint1: NSPoint(x: cx + 7 * sc, y: cy + 5 * sc), controlPoint2: NSPoint(x: cx + 8 * sc, y: cy + 2 * sc))
            d.appendArc(withCenter: NSPoint(x: cx, y: cy - 2 * sc), radius: 8 * sc, startAngle: 0, endAngle: 180, clockwise: true)
            d.close()
            bHex("#6fd2ff").setFill(); d.fill()
            bHex("#2f86bd").setStroke(); d.lineWidth = 1.6; d.stroke()
        }
        bHex("#9c7a2c", 0.55).setStroke()
        for ox in [0, 10, 20] as [CGFloat] {
            let p = NSBezierPath()
            p.move(to: NSPoint(x: R(10 + ox), y: B(8)))
            p.line(to: NSPoint(x: R(16 + ox), y: B(8)))
            p.lineWidth = 2.1; p.lineCapStyle = .round; p.stroke()
        }
    case "fishBody":
        let ex = R(24), ey = br.midY + 2
        bFillCircle(ex, ey, 6.8, NSColor.white)
        let ec = NSBezierPath(ovalIn: NSRect(x: ex - 6.8, y: ey - 6.8, width: 13.6, height: 13.6))
        theme.border.setStroke(); ec.lineWidth = 1.5; ec.stroke()
        bFillCircle(ex + 1.2, ey, 3.2, bHex("#124e54"))
        bFillCircle(ex + 2.2, ey + 1.3, 1.1, NSColor.white)
        let gill = NSBezierPath()
        gill.move(to: NSPoint(x: R(43), y: T(13)))
        gill.curve(to: NSPoint(x: R(43), y: B(13)), controlPoint1: NSPoint(x: R(50), y: br.midY + 8), controlPoint2: NSPoint(x: R(50), y: br.midY - 8))
        bHex("#1f7478", 0.5).setStroke(); gill.lineWidth = 2; gill.lineCapStyle = .round; gill.stroke()
        for (cx, cy, r) in [(L(11), B(15), 4.2), (L(16), B(27), 2.8), (L(8), B(30), 2.0)] as [(CGFloat, CGFloat, CGFloat)] {
            bFillCircle(cx, cy, r, NSColor.white.withAlphaComponent(0.9))
            let c = NSBezierPath(ovalIn: NSRect(x: cx - r, y: cy - r, width: r * 2, height: r * 2))
            theme.border.setStroke(); c.lineWidth = 1.2; c.stroke()
        }
    case "melon":
        bHex("#2e9e5b", 0.58).setFill()
        NSRect(x: br.minX - 4, y: br.maxY - 7, width: br.width + 8, height: 7).fill()
        bHex("#c9f5a8", 0.85).setFill()
        NSRect(x: br.minX - 4, y: br.maxY - 9.5, width: br.width + 8, height: 2.6).fill()
        bHex("#2e9e5b", 0.45).setFill()
        NSRect(x: br.minX - 4, y: br.minY, width: br.width + 8, height: 4).fill()
        for (sx, sy, rot) in [(R(14), T(24), 15.0), (R(24), T(32), -14.0), (R(14), B(22), -10.0), (L(12), T(26), -18.0), (L(13), B(24), 14.0), (R(22), B(36), 12.0)] as [(CGFloat, CGFloat, Double)] {
            ctx.saveGState()
            ctx.translateBy(x: sx, y: sy)
            ctx.rotate(by: CGFloat(rot) * .pi / 180)
            bHex("#2b1d22", 0.8).setFill()
            NSBezierPath(ovalIn: NSRect(x: -1.8, y: -3, width: 3.6, height: 6)).fill()
            ctx.restoreGState()
        }
    case "cracks":
        theme.border.withAlphaComponent(0.6).setStroke()
        let segs: [[CGPoint]] = [
            [NSPoint(x: L(1), y: T(2)), NSPoint(x: L(13), y: T(12)), NSPoint(x: L(10), y: T(20)), NSPoint(x: L(19), y: T(28))],
            [NSPoint(x: L(13), y: T(12)), NSPoint(x: L(20), y: T(10))],
            [NSPoint(x: R(1), y: B(2)), NSPoint(x: R(14), y: B(14)), NSPoint(x: R(11), y: B(24)), NSPoint(x: R(22), y: B(32))],
            [NSPoint(x: R(14), y: B(14)), NSPoint(x: R(22), y: B(12))]
        ]
        for pts in segs {
            let p = NSBezierPath()
            for (i, pt) in pts.enumerated() { if i == 0 { p.move(to: pt) } else { p.line(to: pt) } }
            p.lineWidth = 1.6; p.lineJoinStyle = .round; p.stroke()
        }
    case "meadow":
        for (cx, cy, sc) in [(L(12), B(12), 0.9), (L(19), B(9), 0.6), (R(14), B(11), 0.8)] as [(CGFloat, CGFloat, CGFloat)] {
            for a in stride(from: 0.0, to: 360.0, by: 72.0) {
                let rad = CGFloat(a) * .pi / 180
                bFillCircle(cx + cos(rad) * 4.6 * sc, cy + sin(rad) * 4.6 * sc, 3 * sc, NSColor.white)
            }
            bFillCircle(cx, cy, 2.6 * sc, bHex("#f6c945"))
        }
        bFillCircle(R(13), T(11), 2.6, bHex("#aee9ff", 0.9))
    case "boba":
        ctx.saveGState()
        ctx.translateBy(x: L(12), y: B(20))
        ctx.rotate(by: 12 * .pi / 180)
        NSColor.white.withAlphaComponent(0.5).setFill()
        NSBezierPath(roundedRect: NSRect(x: -7, y: -7, width: 14, height: 14), xRadius: 3.5, yRadius: 3.5).fill()
        ctx.restoreGState()
        for (px, pr) in [(R(12), 4.4), (R(23), 5.0), (R(34), 4.3)] as [(CGFloat, CGFloat)] {
            bFillCircle(px, B(7.5), pr, bHex("#3b2316"))
            bFillCircle(px - pr * 0.3, B(7.5) + pr * 0.35, pr * 0.28, bHex("#a97855", 0.85))
        }
    case "capySteam":
        for (ox, hh) in [(12.0, 30.0), (22.0, 24.0), (31.0, 18.0)] as [(CGFloat, CGFloat)] {
            let p = NSBezierPath()
            p.move(to: NSPoint(x: R(ox), y: B(9)))
            p.curve(to: NSPoint(x: R(ox), y: B(9 + hh)), controlPoint1: NSPoint(x: R(ox - 5), y: B(9 + hh * 0.35)), controlPoint2: NSPoint(x: R(ox + 5), y: B(9 + hh * 0.65)))
            NSColor.white.withAlphaComponent(0.8).setStroke(); p.lineWidth = 2.2; p.lineCapStyle = .round; p.stroke()
        }
        ctx.saveGState()
        ctx.translateBy(x: L(12), y: B(14))
        ctx.rotate(by: 24 * .pi / 180)
        bHex("#58b957", 0.88).setFill()
        NSBezierPath(ovalIn: NSRect(x: -8, y: -4, width: 16, height: 8)).fill()
        ctx.restoreGState()
    case "cow":
        bHex("#3b3348", 0.9).setFill()
        let p1 = NSBezierPath(ovalIn: NSRect(x: L(-6), y: T(28), width: 28, height: 26))
        p1.fill()
        let p2 = NSBezierPath(ovalIn: NSRect(x: R(22), y: B(2), width: 30, height: 24))
        p2.fill()
        bFillCircle(L(11), T(34), 4.5, bHex("#3b3348", 0.85))
        ctx.saveGState()
        ctx.translateBy(x: L(13), y: B(14))
        bHex("#ffb3c7").setFill()
        NSBezierPath(ovalIn: NSRect(x: -9, y: -5.8, width: 18, height: 11.6)).fill()
        bHex("#d97796").setStroke()
        let sn = NSBezierPath(ovalIn: NSRect(x: -9, y: -5.8, width: 18, height: 11.6)); sn.lineWidth = 1.3; sn.stroke()
        bFillCircle(-3.5, 0, 1.5, bHex("#b34d6d"))
        bFillCircle(3.5, 0, 1.5, bHex("#b34d6d"))
        ctx.restoreGState()
    case "puppy":
        bDrawHeart(L(12), T(20), 0.52, bHex("#ff7f9f", 0.85))
        bDrawHeart(L(17), T(30), 0.34, bHex("#ffb3c7", 0.75))
        bFillCircle(L(10), B(22), 4.2, bHex("#ffb3c7", 0.5))
        bFillCircle(R(11), B(22), 4.2, bHex("#ffb3c7", 0.5))
        bDrawPaw(R(14), B(15), 0.5, bHex("#232735", 0.5))
        bDrawStar4(R(12), T(14), 0.3, bHex("#ffd166"))
    case "gummy":
        func gb(_ x: CGFloat, _ y: CGFloat, _ sc: CGFloat, _ col: NSColor) {
            ctx.saveGState()
            ctx.translateBy(x: x, y: y)
            ctx.scaleBy(x: sc, y: sc)
            col.setFill()
            NSBezierPath(ovalIn: NSRect(x: -12.4, y: 5, width: 8.8, height: 8.8)).fill()
            NSBezierPath(ovalIn: NSRect(x: 3.6, y: 5, width: 8.8, height: 8.8)).fill()
            NSBezierPath(ovalIn: NSRect(x: -8.6, y: -2, width: 17.2, height: 16)).fill()
            NSBezierPath(roundedRect: NSRect(x: -8.5, y: -15, width: 17, height: 16), xRadius: 7, yRadius: 7).fill()
            NSBezierPath(ovalIn: NSRect(x: -12.5, y: -10, width: 7, height: 7)).fill()
            NSBezierPath(ovalIn: NSRect(x: 5.5, y: -10, width: 7, height: 7)).fill()
            NSBezierPath(ovalIn: NSRect(x: -9, y: -19, width: 8, height: 8)).fill()
            NSBezierPath(ovalIn: NSRect(x: 1, y: -19, width: 8, height: 8)).fill()
            NSColor.white.withAlphaComponent(0.3).setFill()
            NSBezierPath(ovalIn: NSRect(x: -4.5, y: -11, width: 9, height: 8)).fill()
            ctx.restoreGState()
        }
        gb(R(21), T(26), 0.85, bHex("#ff8a3d", 0.95))
        gb(R(14), T(46), 0.62, bHex("#8a5cf6", 0.92))
        gb(L(13), B(20), 0.78, bHex("#f43f7f", 0.92))
        bDrawStar4(L(10), T(14), 0.34, NSColor.white)
    case "strawbun":
        let sx = R(21), sy = T(24)
        let berry = NSBezierPath()
        berry.move(to: NSPoint(x: sx, y: sy - 11))
        berry.curve(to: NSPoint(x: sx - 11, y: sy + 5), controlPoint1: NSPoint(x: sx - 11, y: sy - 4), controlPoint2: NSPoint(x: sx - 12, y: sy + 7))
        berry.curve(to: NSPoint(x: sx + 11, y: sy + 5), controlPoint1: NSPoint(x: sx - 3, y: sy + 10), controlPoint2: NSPoint(x: sx + 3, y: sy + 10))
        berry.curve(to: NSPoint(x: sx, y: sy - 11), controlPoint1: NSPoint(x: sx + 12, y: sy + 7), controlPoint2: NSPoint(x: sx + 11, y: sy - 4))
        berry.close()
        bHex("#ff4d6d").setFill(); berry.fill()
        bHex("#c9234b").setStroke(); berry.lineWidth = 1.5; berry.stroke()
        bHex("#46b862").setFill()
        NSBezierPath(ovalIn: NSRect(x: sx - 7, y: sy + 5, width: 14, height: 5)).fill()
        for (ox, oy) in [(-4.0, 1.0), (4.0, 1.0), (0.0, -4.0), (-4.5, -5.5), (4.5, -5.5)] as [(CGFloat, CGFloat)] {
            bFillCircle(sx + ox, sy + oy, 1, bHex("#ffe98a"))
        }
        let bx = L(11), by = B(12)
        for dir in [-1.0, 1.0] as [CGFloat] {
            let wing = NSBezierPath()
            wing.move(to: NSPoint(x: bx, y: by))
            wing.line(to: NSPoint(x: bx + dir * 9, y: by + 6))
            wing.line(to: NSPoint(x: bx + dir * 9, y: by - 6))
            wing.close()
            bHex("#ff8fb3").setFill(); wing.fill()
            bHex("#d94472").setStroke(); wing.lineWidth = 1.3; wing.stroke()
        }
        bFillCircle(bx, by, 3.4, bHex("#ffd6e5"))
        bDrawHeart(R(11), B(14), 0.42, bHex("#ff6f95", 0.8))
    default:
        break
    }
    }
    ctx.restoreGState()

    if let ic = theme.inner {
        let ins = theme.borderWidth * 2 + 1.4
        let ir = br.insetBy(dx: ins, dy: ins)
        if ir.width > 8 && ir.height > 8 {
            let ip = bubbleBodyPath(ir, theme)
            ip.lineJoinStyle = .round
            ic.withAlphaComponent(0.88).setStroke()
            ip.lineWidth = 1.35
            ip.stroke()
        }
    }
    drawBubbleTopper(ctx: ctx, br: br, theme: theme)
    ctx.restoreGState()
}

let gUserChatTheme = BubbleTheme(top: bHex("#EBF3FF"), bot: bHex("#D6E6FF"), border: bHex("#7A9EEB"), text: bHex("#1E3566"), radius: 17, borderWidth: 1.5, decor: "none", name: "我", gloss: 0.42)

func bDrawAvatarBadge(ctx: CGContext, rect: NSRect, img: NSImage?, ring: NSColor, fill: NSColor, textBadge: String? = nil) {
    ctx.saveGState()
    let oval = NSBezierPath(ovalIn: rect)
    fill.setFill()
    oval.fill()
    oval.addClip()
    if let im = img {
        ctx.interpolationQuality = .none
        im.draw(in: rect.insetBy(dx: 1.5, dy: 1.5), from: NSRect(origin: .zero, size: im.size), operation: .sourceOver, fraction: 1)
    }
    if img == nil || textBadge != nil {
        let t = textBadge ?? "喵"
        let attrs: [NSAttributedString.Key: Any] = [.font: NSFont(name: "PingFangSC-Semibold", size: 12) ?? NSFont.systemFont(ofSize: 12, weight: .semibold), .foregroundColor: ring]
        let sz = (t as NSString).size(withAttributes: attrs)
        (t as NSString).draw(at: NSPoint(x: rect.midX - sz.width / 2, y: rect.midY - sz.height / 2), withAttributes: attrs)
    }
    ctx.restoreGState()
    ring.setStroke()
    oval.lineWidth = 1.8
    oval.stroke()
}

final class ChatChipButton: NSButton {
    var accent = bHex("#8A6FD6")
    private var hovering = false
    private var trackingRef: NSTrackingArea? = nil

    init(label: String) {
        super.init(frame: .zero)
        setButtonType(.momentaryPushIn)
        self.title = label
        isBordered = false
        wantsLayer = true
        font = NSFont(name: "PingFangSC-Medium", size: 12.5) ?? NSFont.systemFont(ofSize: 12.5, weight: .medium)
    }
    required init?(coder: NSCoder) { fatalError("init(coder:) has not been implemented") }

    override func updateTrackingAreas() {
        super.updateTrackingAreas()
        if let t = trackingRef { removeTrackingArea(t) }
        let t = NSTrackingArea(rect: bounds, options: [.mouseEnteredAndExited, .activeAlways, .inVisibleRect], owner: self, userInfo: nil)
        addTrackingArea(t)
        trackingRef = t
    }
    override func mouseEntered(with event: NSEvent) { hovering = true; needsDisplay = true }
    override func mouseExited(with event: NSEvent) { hovering = false; needsDisplay = true }

    override func draw(_ dirtyRect: NSRect) {
        let r = bounds.insetBy(dx: 1, dy: 1)
        let p = NSBezierPath(roundedRect: r, xRadius: r.height / 2, yRadius: r.height / 2)
        let fill = isHighlighted ? accent.withAlphaComponent(0.24) : (hovering ? accent.withAlphaComponent(0.14) : NSColor(calibratedWhite: 1, alpha: 0.94))
        fill.setFill()
        p.fill()
        accent.withAlphaComponent(hovering || isHighlighted ? 0.72 : 0.36).setStroke()
        p.lineWidth = 1.4
        p.stroke()
        let f = font ?? NSFont.systemFont(ofSize: 12.5)
        let attrs: [NSAttributedString.Key: Any] = [.font: f, .foregroundColor: hovering || isHighlighted ? bHex("#45346E") : bHex("#554D66")]
        let sz = (title as NSString).size(withAttributes: attrs)
        (title as NSString).draw(at: NSPoint(x: (bounds.width - sz.width) / 2, y: (bounds.height - sz.height) / 2), withAttributes: attrs)
    }
}

final class ChatSendButton: NSButton {
    private var hovering = false
    private var trackingRef: NSTrackingArea? = nil

    init() {
        super.init(frame: .zero)
        setButtonType(.momentaryPushIn)
        self.title = "发送"
        isBordered = false
        wantsLayer = true
    }
    required init?(coder: NSCoder) { fatalError("init(coder:) has not been implemented") }

    override func updateTrackingAreas() {
        super.updateTrackingAreas()
        if let t = trackingRef { removeTrackingArea(t) }
        let t = NSTrackingArea(rect: bounds, options: [.mouseEnteredAndExited, .activeAlways, .inVisibleRect], owner: self, userInfo: nil)
        addTrackingArea(t)
        trackingRef = t
    }
    override func mouseEntered(with event: NSEvent) { hovering = true; needsDisplay = true }
    override func mouseExited(with event: NSEvent) { hovering = false; needsDisplay = true }

    override func draw(_ dirtyRect: NSRect) {
        let r = bounds.insetBy(dx: 0.5, dy: 0.5)
        let p = NSBezierPath(roundedRect: r, xRadius: r.height / 2, yRadius: r.height / 2)
        let c1 = isHighlighted ? bHex("#5B72F2") : (hovering ? bHex("#6585FF") : bHex("#728BFF"))
        let c2 = isHighlighted ? bHex("#8355E8") : bHex("#9C6BFF")
        if let g = NSGradient(starting: c1, ending: c2) { g.draw(in: p, angle: 0) }
        NSColor(calibratedWhite: 1, alpha: 0.35).setStroke()
        p.lineWidth = 1
        p.stroke()
        let f = NSFont(name: "PingFangSC-Semibold", size: 13.5) ?? NSFont.systemFont(ofSize: 13.5, weight: .semibold)
        let attrs: [NSAttributedString.Key: Any] = [.font: f, .foregroundColor: NSColor.white]
        let sz = (title as NSString).size(withAttributes: attrs)
        (title as NSString).draw(at: NSPoint(x: (bounds.width - sz.width) / 2, y: (bounds.height - sz.height) / 2), withAttributes: attrs)
    }
}

final class ChatInputBox: NSView {
    var isFocusedState = false { didSet { needsDisplay = true } }
    weak var field: NSTextField? = nil

    override func layout() {
        super.layout()
        field?.frame = NSRect(x: 14, y: (bounds.height - 22) / 2, width: max(40, bounds.width - 28), height: 22)
    }

    override func draw(_ dirtyRect: NSRect) {
        let r = bounds.insetBy(dx: 1, dy: 1)
        let p = NSBezierPath(roundedRect: r, xRadius: r.height / 2, yRadius: r.height / 2)
        NSColor(calibratedWhite: 1, alpha: 1).setFill()
        p.fill()
        (isFocusedState ? bHex("#8291F5") : bHex("#E8DECF")).setStroke()
        p.lineWidth = isFocusedState ? 2 : 1.5
        p.stroke()
    }
}

final class ChatRootView: NSView {
    weak var controller: PetController? = nil

    override func draw(_ dirtyRect: NSRect) {
        guard let ctx = NSGraphicsContext.current?.cgContext else { return }
        let W = bounds.width, H = bounds.height
        bHex("#FDF7EE").setFill()
        NSRect(x: 0, y: 0, width: W, height: H).fill()

        let theme = controller?.activeChatTheme() ?? BubbleTheme.make("")
        let card = NSBezierPath(roundedRect: NSRect(x: 14, y: H - 88, width: W - 28, height: 74), xRadius: 18, yRadius: 18)
        ctx.saveGState()
        card.addClip()
        if let g = NSGradient(starting: bMix(theme.top, bHex("#ffffff"), 0.88), ending: bMix(theme.bot, bHex("#ffffff"), 0.82)) {
            g.draw(in: NSRect(x: 14, y: H - 88, width: W - 28, height: 74), angle: -90)
        }
        ctx.restoreGState()
        theme.border.withAlphaComponent(0.42).setStroke()
        card.lineWidth = 1.6
        card.stroke()

        let avRect = NSRect(x: 26, y: H - 76, width: 50, height: 50)
        bDrawAvatarBadge(ctx: ctx, rect: avRect, img: controller?.image(.idle, 0), ring: theme.border.withAlphaComponent(0.6), fill: bHex("#ffffff"))

        ctx.saveGState()
        let miniH: CGFloat = theme.shape == "burst" ? 28 : (theme.shape == "cloud" ? 23 : 26)
        let miniY: CGFloat = theme.shape == "burst" ? (H - 67) : (theme.shape == "cloud" ? (H - 65) : (H - 68))
        let miniRect = NSRect(x: W - 148, y: miniY, width: 112, height: miniH)
        drawBubbleBox(ctx: ctx, br: miniRect, tailTip: nil, theme: theme, drawTail: false)
        let f = NSFont(name: "PingFangSC-Semibold", size: 11.5) ?? NSFont.systemFont(ofSize: 11.5, weight: .semibold)
        let attrs: [NSAttributedString.Key: Any] = [.font: f, .foregroundColor: theme.text]
        let sample = "喵~"
        let sz = (sample as NSString).size(withAttributes: attrs)
        let cxOff = theme.shape == "burst" ? -4 : (theme.shape == "fish" ? 6 : -3)
        let my = miniRect.midY + (theme.shape == "note" ? -2.5 : 0)
        (sample as NSString).draw(at: NSPoint(x: miniRect.midX - sz.width / 2 + CGFloat(cxOff), y: my - sz.height / 2), withAttributes: attrs)
        ctx.restoreGState()

        let cap = "当前气泡 · \(theme.name)"
        let capAttrs: [NSAttributedString.Key: Any] = [.font: NSFont(name: "PingFangSC-Medium", size: 9.5) ?? NSFont.systemFont(ofSize: 9.5), .foregroundColor: bHex("#6B6278")]
        let csz = (cap as NSString).size(withAttributes: capAttrs)
        (cap as NSString).draw(at: NSPoint(x: miniRect.midX - csz.width / 2, y: H - 82), withAttributes: capAttrs)
    }

    override func layout() {
        super.layout()
        let W = bounds.width, H = bounds.height
        controller?.chatNameLabel?.frame = NSRect(x: 88, y: H - 53, width: max(70, W - 88 - 158), height: 24)
        controller?.chatSubLabel?.frame = NSRect(x: 88, y: H - 75, width: max(70, W - 88 - 158), height: 18)
        controller?.chatScroll?.frame = NSRect(x: 14, y: 95, width: max(120, W - 28), height: max(120, H - 95 - 98))
        controller?.chatHintLabel?.frame = NSRect(x: 14, y: 82, width: max(120, W - 28), height: 11)

        let margin: CGFloat = 16, gap: CGFloat = 10
        let chipW = floor((W - margin * 2 - gap * 3) / 4)
        for (i, b) in (controller?.chatChips ?? []).enumerated() {
            b.frame = NSRect(x: margin + CGFloat(i) * (chipW + gap), y: 48, width: chipW, height: 32)
        }
        let sendW: CGFloat = 68
        let sendH: CGFloat = 34
        controller?.chatSendBtn?.frame = NSRect(x: W - margin - sendW, y: 10, width: sendW, height: sendH)
        controller?.chatInputBox?.frame = NSRect(x: margin, y: 10, width: max(100, W - margin * 2 - sendW - gap), height: sendH)
        if let sv = controller?.chatScroll, let lv = controller?.chatLogView {
            lv.rebuild(width: max(120, sv.contentView.bounds.width), clipH: max(120, sv.contentView.bounds.height))
        }
    }
}

final class BubbleCopyButton: NSButton {
    var copied = false
    var onTap: (() -> Void)? = nil
    override init(frame frameRect: NSRect) {
        super.init(frame: frameRect)
        isBordered = false
        wantsLayer = false
        focusRingType = .none
    }
    required init?(coder: NSCoder) { fatalError("init(coder:) has not been implemented") }
    override var isFlipped: Bool { false }
    override func mouseUp(with event: NSEvent) {
        let pt = convert(event.locationInWindow, from: nil)
        if bounds.contains(pt) { onTap?() }
    }
    override func draw(_ dirtyRect: NSRect) {
        let r = bounds.insetBy(dx: 0.5, dy: 0.5)
        let path = NSBezierPath(roundedRect: r, xRadius: 8, yRadius: 8)
        (copied ? bHex("#3f7fd9") : NSColor(calibratedWhite: 1, alpha: 0.97)).setFill()
        path.fill()
        (copied ? bHex("#2b5fb3") : bHex("#B8CBE8")).setStroke()
        path.lineWidth = 1
        path.stroke()
        let title = copied ? "已复制" : "复制"
        let f = NSFont(name: "PingFangSC-Medium", size: 9.5) ?? NSFont.systemFont(ofSize: 9.5, weight: .medium)
        let attrs: [NSAttributedString.Key: Any] = [.font: f, .foregroundColor: copied ? NSColor.white : bHex("#3F639E")]
        let sz = (title as NSString).size(withAttributes: attrs)
        (title as NSString).draw(at: NSPoint(x: (bounds.width - sz.width) / 2, y: (bounds.height - sz.height) / 2), withAttributes: attrs)
    }
}

final class SelectableBubbleTextView: NSTextView {
    weak var logView: ChatLogView? = nil
    var rowIdx: Int = 0
    override func scrollWheel(with event: NSEvent) {
        superview?.scrollWheel(with: event)
    }
    override func keyDown(with event: NSEvent) {
        if event.modifierFlags.contains(.command), event.charactersIgnoringModifiers?.lowercased() == "c" {
            copy(nil)
            return
        }
        super.keyDown(with: event)
    }
    override func copy(_ sender: Any?) {
        let r = selectedRange()
        if r.length > 0 {
            let sel = (string as NSString).substring(with: r)
            logView?.copySelectionText(sel)
        } else {
            logView?.copyRow(at: rowIdx)
        }
    }
    override func menu(for event: NSEvent) -> NSMenu? {
        let m = NSMenu()
        let i1 = NSMenuItem(title: "复制所选文字", action: #selector(menuCopySelection(_:)), keyEquivalent: "c")
        i1.target = self
        m.addItem(i1)
        let i2 = NSMenuItem(title: "复制此条消息", action: #selector(menuCopyRow(_:)), keyEquivalent: "")
        i2.target = self
        m.addItem(i2)
        let i3 = NSMenuItem(title: "复制全部对话", action: #selector(menuCopyAll(_:)), keyEquivalent: "")
        i3.target = self
        m.addItem(i3)
        m.addItem(.separator())
        let i4 = NSMenuItem(title: "全选此条文字", action: #selector(selectAll(_:)), keyEquivalent: "a")
        i4.target = self
        m.addItem(i4)
        return m
    }
    @objc func menuCopySelection(_ sender: Any?) { copy(nil) }
    @objc func menuCopyRow(_ sender: Any?) { logView?.copyRow(at: rowIdx) }
    @objc func menuCopyAll(_ sender: Any?) { logView?.copyAllRows() }
}

final class ChatLogView: NSView {
    weak var controller: PetController? = nil
    struct Row {
        let isUser: Bool
        let text: String
        let br: NSRect
        let textRect: NSRect
        let avatarRect: NSRect
        let font: NSFont
        let textColor: NSColor
        let topExtra: CGFloat
    }
    var rows: [Row] = []
    var pillY: CGFloat = 0
    private var textViews: [SelectableBubbleTextView] = []
    private var copyButtons: [BubbleCopyButton] = []
    private var appliedSigs: [String] = []
    private var copiedRowIdx: Int? = nil
    private var copyToken = 0
    private let hintDefault = "文字可拖选 · ⌘C 复制 · 右键或点「复制」快捷复制"

    private func measure(_ t: String, font: NSFont, maxW: CGFloat) -> NSSize {
        let r = (t as NSString).boundingRect(with: NSSize(width: maxW, height: 100000), options: [.usesLineFragmentOrigin, .usesFontLeading], attributes: [.font: font])
        return NSSize(width: min(maxW, ceil(r.width) + 3), height: ceil(r.height) + 2)
    }

    func rebuild(width: CGFloat, clipH: CGFloat) {
        let chat = controller?.chatHistory ?? []
        let theme = controller?.activeChatTheme() ?? BubbleTheme.make("")
        let maxTextW = max(110, min(252, width - 168))
        var placed: [(isUser: Bool, text: String, br: NSRect, ts: NSSize, pl: CGFloat, pb: CGFloat, font: NSFont, color: NSColor, avatarYOff: CGFloat, topExtra: CGFloat)] = []
        var yCursor: CGFloat = (controller?.chatPendingCount ?? 0) > 0 ? 70 : 18
        var topMost: CGFloat = 40

        for item in chat.reversed() {
            if item.isUser {
                let font = NSFont(name: "PingFangSC-Regular", size: 13.5) ?? NSFont.systemFont(ofSize: 13.5)
                let ts = measure(item.text, font: font, maxW: maxTextW)
                let bh = max(40, ts.height + 22)
                let bw = min(width - 122, ts.width + 30)
                let br = NSRect(x: max(52, width - 58 - bw), y: yCursor + 12, width: bw, height: bh)
                placed.append((true, item.text, br, ts, 15, 11, font, bHex("#1E3566"), br.maxY - 32 - br.minY, 0))
                yCursor = br.maxY + 26
                topMost = max(topMost, br.maxY + 22)
            } else {
                let fontName = theme.shape == "burst" ? "PingFangSC-Semibold" : "PingFangSC-Medium"
                let font = NSFont(name: fontName, size: 13.5) ?? NSFont.systemFont(ofSize: 13.5)
                var pl: CGFloat = 22, pr: CGFloat = 40, pt: CGFloat = 12, pb: CGFloat = 12, minH: CGFloat = 46
                var topExtra: CGFloat = 5, botExtra: CGFloat = 13
                switch theme.shape {
                case "cloud":
                    pl = 25; pr = 44; pt = 20; pb = 20; minH = 56
                case "burst":
                    pl = 36; pr = 36; pt = 18; pb = 18; minH = 64
                case "note":
                    pl = 20; pr = 40; pt = 20; pb = 13; minH = 56
                    topExtra = 13; botExtra = 9
                case "chamfer":
                    pl = 24; pr = 42; topExtra = 5; botExtra = 13
                case "fish":
                    pl = 56; pr = 66; topExtra = 6; botExtra = 16; minH = 64
                default:
                    if theme.decor == "none" { pl = 17; pr = 17 }
                    topExtra = theme.ears == "bunny" ? 21 : ((theme.ears != "" && theme.ears != "floppy" || theme.decor == "catEars") ? 18 : 5)
                    botExtra = 13
                    if theme.ears == "capy" { topExtra = 12 }
                    if theme.ears == "floppy" { pl = 24; botExtra = 14 }
                    if theme.topper == "sweatFace" || theme.topper == "sprout" { pl = 62 }
                    if theme.topper == "orange" { pl = 52 }
                    if theme.topper == "dogeBadge" { pr = 58 }
                    if theme.topper == "straw" { pr = 52 }
                    if theme.topper != "" { topExtra = max(topExtra, 28) }
                }
                let ts = measure(item.text, font: font, maxW: max(80, maxTextW - (pl + pr - 32)))
                var bw = ts.width + pl + pr
                var bh = max(minH, ts.height + pt + pb)
                if theme.shape == "fish" {
                    bw = min(width - 64, max(200, ts.width / 0.64 + 28))
                    bh = max(66, ts.height / 0.66)
                    pl = 24 + (bw - 24 - ts.width) / 2 - 5
                    pr = bw - pl - ts.width
                    pb = (bh - ts.height) / 2
                    pt = pb
                }
                if theme.shape == "burst" {
                    bw = max(208, ts.width / 0.64)
                    bh = max(66, ts.height / 0.5)
                    pl = (bw - ts.width) / 2
                    pr = pl
                    pb = (bh - ts.height) / 2
                    pt = pb
                }
                if theme.shape == "cloud" {
                    topExtra = bh * 0.20 + 6
                    botExtra = 20
                }
                let br = NSRect(x: 56, y: yCursor + botExtra, width: bw, height: bh)
                placed.append((false, item.text, br, ts, pl, pb, font, theme.text, br.maxY - 34 - br.minY, topExtra))
                yCursor = br.maxY + topExtra + 28
                topMost = max(topMost, br.maxY + topExtra + 26)
            }
        }

        let neededH = topMost + 14 + 23 + 14
        let contentH = max(clipH, neededH)
        let extraY = contentH - neededH
        pillY = extraY + topMost + 12

        var newRows: [Row] = []
        for p in placed {
            let br = p.br.offsetBy(dx: 0, dy: extraY)
            let tr = NSRect(x: br.minX + p.pl, y: br.minY + p.pb, width: p.ts.width, height: p.ts.height)
            let av: NSRect = p.isUser
                ? NSRect(x: width - 46, y: br.maxY - 32, width: 32, height: 32)
                : NSRect(x: 13, y: br.maxY - 34, width: 34, height: 34)
            newRows.append(Row(isUser: p.isUser, text: p.text, br: br, textRect: tr, avatarRect: av, font: p.font, textColor: p.color, topExtra: p.topExtra))
        }
        rows = newRows
        if frame.width != width || frame.height != contentH {
            frame = NSRect(x: 0, y: 0, width: width, height: contentH)
        }
        syncSubviews()
        needsDisplay = true
    }

    override func draw(_ dirtyRect: NSRect) {
        guard let ctx = NSGraphicsContext.current?.cgContext, let controller = controller else { return }
        let theme = controller.activeChatTheme()

        let df = DateFormatter()
        df.locale = Locale(identifier: "zh_CN")
        df.dateFormat = "M月d日"
        let pillText = "\(df.string(from: Date())) · 今天也和\(controller.petDisplayName())一起加油"
        let pf = NSFont(name: "PingFangSC-Medium", size: 10.5) ?? NSFont.systemFont(ofSize: 10.5, weight: .medium)
        let pAttrs: [NSAttributedString.Key: Any] = [.font: pf, .foregroundColor: bHex("#948A9E")]
        let psz = (pillText as NSString).size(withAttributes: pAttrs)
        let pw = psz.width + 26
        let pill = NSBezierPath(roundedRect: NSRect(x: (bounds.width - pw) / 2, y: pillY, width: pw, height: 23), xRadius: 11.5, yRadius: 11.5)
        NSColor(calibratedWhite: 1, alpha: 0.88).setFill()
        pill.fill()
        bHex("#EBE2D4").setStroke()
        pill.lineWidth = 1
        pill.stroke()
        (pillText as NSString).draw(at: NSPoint(x: (bounds.width - psz.width) / 2, y: pillY + (23 - psz.height) / 2), withAttributes: pAttrs)

        for row in rows {
            if row.isUser {
                drawBubbleBox(ctx: ctx, br: row.br, tailTip: nil, theme: gUserChatTheme, tailFrac: 0.86, tailLean: 4)
                bDrawAvatarBadge(ctx: ctx, rect: row.avatarRect, img: nil, ring: bHex("#7A9EEB"), fill: bHex("#E8F1FF"), textBadge: "我")
            } else {
                drawBubbleBox(ctx: ctx, br: row.br, tailTip: nil, theme: theme, tailFrac: (theme.shape == "round" || theme.shape == "chamfer") ? 0.18 : nil)
                bDrawAvatarBadge(ctx: ctx, rect: row.avatarRect, img: controller.image(.idle, 0), ring: theme.border.withAlphaComponent(0.5), fill: bHex("#ffffff"))
            }
        }

        if controller.chatPendingCount > 0 {
            let bottomY = rows.map { $0.br.minY }.min() ?? 80
            let tBr = NSRect(x: 56, y: bottomY - 52, width: 112, height: 38)
            drawBubbleBox(ctx: ctx, br: tBr, tailTip: nil, theme: theme, tailFrac: (theme.shape == "round" || theme.shape == "chamfer") ? 0.18 : nil)
            bDrawAvatarBadge(ctx: ctx, rect: NSRect(x: 13, y: tBr.maxY - 32, width: 32, height: 32), img: controller.image(.idle, 0), ring: theme.border.withAlphaComponent(0.5), fill: bHex("#ffffff"))
            let tf = NSFont(name: "PingFangSC-Medium", size: 12) ?? NSFont.systemFont(ofSize: 12)
            let tAttrs: [NSAttributedString.Key: Any] = [.font: tf, .foregroundColor: theme.text]
            let tsz = ("思考中…" as NSString).size(withAttributes: tAttrs)
            ("思考中…" as NSString).draw(at: NSPoint(x: tBr.midX - tsz.width / 2 - 8, y: tBr.midY - tsz.height / 2), withAttributes: tAttrs)
        }
    }

    private func textViewForRow(_ i: Int) -> SelectableBubbleTextView? {
        return (0..<min(textViews.count, rows.count)).contains(i) ? textViews[i] : nil
    }

    func textView(at idx: Int) -> NSTextView? { textViewForRow(idx) }
    func copyButton(at idx: Int) -> NSButton? { copyButtons.indices.contains(idx) ? copyButtons[idx] : nil }

    private func syncSubviews() {
        while textViews.count > rows.count { textViews.removeLast().removeFromSuperview() }
        while copyButtons.count > rows.count { copyButtons.removeLast().removeFromSuperview() }
        while appliedSigs.count < rows.count { appliedSigs.append("") }
        while appliedSigs.count > rows.count { appliedSigs.removeLast() }
        while textViews.count < rows.count {
            let tv = SelectableBubbleTextView(frame: NSRect(x: 0, y: 0, width: 100, height: 40))
            tv.logView = self
            tv.isEditable = false
            tv.isSelectable = true
            tv.drawsBackground = false
            tv.textContainerInset = .zero
            tv.isRichText = false
            tv.isVerticallyResizable = false
            tv.isHorizontallyResizable = false
            tv.textContainer?.lineFragmentPadding = 0
            tv.textContainer?.widthTracksTextView = true
            tv.textContainer?.lineBreakMode = .byWordWrapping
            tv.selectedTextAttributes = [
                .backgroundColor: bHex("#A9CEFF"),
                .foregroundColor: bHex("#1A294F")
            ]
            addSubview(tv)
            textViews.append(tv)
        }
        while copyButtons.count < rows.count {
            let b = BubbleCopyButton(frame: NSRect(x: 0, y: 0, width: 46, height: 16))
            b.toolTip = "复制这条消息的文字"
            addSubview(b)
            copyButtons.append(b)
        }
        for (i, row) in rows.enumerated() {
            let tv = textViews[i]
            tv.logView = self
            tv.rowIdx = i
            if tv.frame != row.textRect { tv.frame = row.textRect }
            if abs((tv.textContainer?.containerSize.width ?? 0) - row.textRect.width) > 0.01 {
                tv.textContainer?.containerSize = NSSize(width: row.textRect.width, height: CGFloat.greatestFiniteMagnitude)
            }
            let sig = "\(row.text)|\(row.font.fontName)|\(row.font.pointSize)|\(row.textColor.description)"
            if appliedSigs[i] != sig {
                let attr = NSAttributedString(string: row.text, attributes: [.font: row.font, .foregroundColor: row.textColor])
                tv.textStorage?.setAttributedString(attr)
                appliedSigs[i] = sig
            }
            let btn = copyButtons[i]
            btn.copied = (copiedRowIdx == i)
            btn.frame = NSRect(x: row.isUser ? row.br.maxX - 46 : row.br.minX, y: row.br.maxY + (row.isUser ? 5 : row.topExtra + 6), width: 46, height: 16)
            btn.onTap = { [weak self] in self?.copyRow(at: i) }
            btn.needsDisplay = true
        }
    }

    func flashCopiedHint(_ msg: String) {
        copyToken += 1
        let tok = copyToken
        if let lbl = controller?.chatHintLabel {
            lbl.stringValue = msg
            lbl.textColor = bHex("#2B5FB3")
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) { [weak self] in
            guard let self = self, self.copyToken == tok else { return }
            if let lbl = self.controller?.chatHintLabel {
                lbl.stringValue = self.hintDefault
                lbl.textColor = bHex("#8A8098")
            }
            self.copiedRowIdx = nil
            for b in self.copyButtons { b.copied = false; b.needsDisplay = true }
        }
    }

    private func writePasteboard(_ s: String) {
        NSPasteboard.general.clearContents()
        NSPasteboard.general.setString(s, forType: .string)
    }

    func copySelectionText(_ s: String) {
        writePasteboard(s)
        flashCopiedHint("已复制所选文字 ✓")
    }

    func copyRow(at idx: Int) {
        guard rows.indices.contains(idx) else { return }
        writePasteboard(rows[idx].text)
        copiedRowIdx = idx
        for (j, b) in copyButtons.enumerated() {
            b.copied = (j == idx)
            b.needsDisplay = true
        }
        flashCopiedHint("已复制该条对话 ✓")
    }

    func copyAllRows() {
        let petName = controller?.petDisplayName() ?? "伙伴"
        let lines = rows.reversed().map { ($0.isUser ? "我" : petName) + "：" + $0.text }
        guard !lines.isEmpty else { return }
        writePasteboard(lines.joined(separator: "\n"))
        copiedRowIdx = nil
        flashCopiedHint("已复制全部对话 ✓")
    }

    @objc func copy(_ sender: Any?) {
        if let fr = window?.firstResponder as? SelectableBubbleTextView, textViews.contains(fr) {
            fr.copy(sender)
            return
        }
        if !rows.isEmpty { copyRow(at: 0) }
    }

    override func menu(for event: NSEvent) -> NSMenu? {
        let pt = convert(event.locationInWindow, from: nil)
        guard let idx = rows.firstIndex(where: { $0.br.insetBy(dx: -4, dy: -4).contains(pt) }) else { return nil }
        let m = NSMenu()
        let i1 = NSMenuItem(title: "复制此条消息", action: #selector(menuCopyRowItem(_:)), keyEquivalent: "")
        i1.target = self
        i1.tag = idx
        m.addItem(i1)
        let i2 = NSMenuItem(title: "复制全部对话", action: #selector(menuCopyAllItem(_:)), keyEquivalent: "")
        i2.target = self
        m.addItem(i2)
        return m
    }

    @objc private func menuCopyRowItem(_ sender: NSMenuItem) { copyRow(at: sender.tag) }
    @objc private func menuCopyAllItem(_ sender: Any?) { copyAllRows() }
}

final class PetController: NSObject, NSTextFieldDelegate, NSWindowDelegate {
    var window: NSWindow!
    var petView: PetView!
    var catIndex = 0
    var pose: PetPose = .idle
    var frameFloat = 0.0
    var modeUntil = Date.distantPast
    var bubbleText = ""
    var bubbleUntil = Date.distantPast
    var focusEnd: Date?
    var facingLeft = false
    var walkRemaining: CGFloat = 0
    var hopStart: Date?
    var nextAmbient = Date().addingTimeInterval(12)
    var lastTick = Date()
    var imageCache: [String: NSImage] = [:]
    var frameDir: URL
    var defaultFrameDir: URL
    var livePetType: Int? = nil
    var liveName = ""
    var liveOutfit = ""
    var liveHead = ""
    var livePetId = ""
    var liveUid = ""
    var livePets: [[String: Any]] = []
    var switchingPet = false
    var liveLoaded = false
    var lastLookKey: String? = nil
    var lastStateMod: Date? = nil
    var lastStateCheck = Date.distantPast
    var lastCareTime: Double = 0
    var lastHintUntil: Double = 0
    var webFocusActive = false
    var webFocusRunning = false
    var webFocusMode = "down"
    var webFocusElapsed: Double = 0
    var webFocusTarget: Double = 0
    var webFocusUpdatedAt = Date.distantPast
    var webFocusHadActive = false
    var lastPauseTip = Date.distantPast
    var bubbleStyle = ""
    var bubbleSkin = ""
    var webOpener: ((URL) -> Void)? = nil
    var chatWin: NSWindow? = nil
    var chatRootView: ChatRootView? = nil
    var chatLogView: ChatLogView? = nil
    var chatScroll: NSScrollView? = nil
    var chatNameLabel: NSTextField? = nil
    var chatSubLabel: NSTextField? = nil
    var chatHintLabel: NSTextField? = nil
    var chatInput: NSTextField? = nil
    var chatInputBox: ChatInputBox? = nil
    var chatSendBtn: ChatSendButton? = nil
    var chatChips: [ChatChipButton] = []
    var chatHistory: [(isUser: Bool, text: String)] = []
    var chatPetName = ""
    var chatPendingCount = 0
    var chatAiReady: Bool? = nil
    var lastFallbackIdx = -1
    let stateFileURL: URL? = {
        if let env = ProcessInfo.processInfo.environment["FOCUSPET_STATE_FILE"], !env.isEmpty {
            return URL(fileURLWithPath: env)
        }
        if let env = ProcessInfo.processInfo.environment["FOCUSPET_DESKTOP_STATE"], !env.isEmpty {
            return URL(fileURLWithPath: env)
        }
        if let exec = Bundle.main.executableURL {
            var root = exec.deletingLastPathComponent()
            for _ in 0..<4 { root = root.deletingLastPathComponent() }
            return root.appendingPathComponent("data/desktop-pet-live.json")
        }
        return nil
    }()

    override init() {
        let execDir = Bundle.main.executableURL?.deletingLastPathComponent()
        if let res = Bundle.main.resourceURL?.appendingPathComponent("frames"),
           FileManager.default.fileExists(atPath: res.path) {
            frameDir = res
        } else if let ed = execDir?.appendingPathComponent("frames") {
            frameDir = ed
        } else {
            frameDir = URL(fileURLWithPath: FileManager.default.currentDirectoryPath + "/desktop-pet/frames")
        }
        defaultFrameDir = frameDir
        super.init()
        catIndex = min(max(UserDefaults.standard.integer(forKey: "fpCatIndex"), 0), allCats.count - 1)
        let rect = NSRect(x: 0, y: 0, width: 240, height: 198)
        window = NSWindow(contentRect: rect, styleMask: [.borderless], backing: .buffered, defer: false)
        window.isOpaque = false
        window.backgroundColor = .clear
        window.hasShadow = false
        window.level = NSWindow.Level(rawValue: NSWindow.Level.statusBar.rawValue - 1)
        window.collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary]
        window.isReleasedWhenClosed = false
        petView = PetView(frame: rect)
        petView.controller = self
        window.contentView = petView

        let defaults = UserDefaults.standard
        if let envOrigin = ProcessInfo.processInfo.environment["FOCUSPET_ORIGIN"], !envOrigin.isEmpty {
            window.setFrameOrigin(NSPointFromString(envOrigin))
        } else if let saved = defaults.string(forKey: "fpCatOrigin") {
            let p = NSPointFromString(saved)
            window.setFrameOrigin(p)
        } else {
            let vf = NSScreen.main?.visibleFrame ?? NSRect(x: 0, y: 0, width: 1440, height: 900)
            window.setFrameOrigin(NSPoint(x: vf.maxX - 280, y: vf.minY + 24))
        }
        clampToScreen()
#if !CHAT_TEST_HARNESS && !DOUBLECLICK_TEST_HARNESS
        window.orderFrontRegardless()
#endif
        syncFromFile(force: true)

        let timer = Timer(timeInterval: 0.1, repeats: true) { [weak self] _ in self?.tick() }
        RunLoop.main.add(timer, forMode: .common)
        say("我来陪你啦，喵~", seconds: 4)
    }

    func currentCat() -> CatInfo { allCats[catIndex] }

    func numVal(_ v: Any?) -> Double {
        if let n = v as? NSNumber { return n.doubleValue }
        return 0
    }

    func image(_ pose: PetPose, _ idx: Int) -> NSImage? {
        let pid = livePetType ?? currentCat().id
        let fileKey = "\(pid)_\(pose.rawValue)_\(idx)"
        let key = "\(frameDir.path)#\(fileKey)"
        if let im = imageCache[key] { return im }
        let url = frameDir.appendingPathComponent(fileKey + ".png")
        if let im = NSImage(contentsOf: url) {
            imageCache[key] = im
            return im
        }
        let bKey = "bf_\(pid)_\(pose.rawValue)_\(idx)"
        if let im = imageCache[bKey] { return im }
        let bUrl = defaultFrameDir.appendingPathComponent("\(pid)_\(pose.rawValue)_\(idx).png")
        if let im = NSImage(contentsOf: bUrl) {
            imageCache[bKey] = im
            return im
        }
        let fbKey = "fb_\(currentCat().id)_\(pose.rawValue)_\(idx)"
        if let im = imageCache[fbKey] { return im }
        let fbUrl = defaultFrameDir.appendingPathComponent("\(currentCat().id)_\(pose.rawValue)_\(idx).png")
        guard let im = NSImage(contentsOf: fbUrl) else { return nil }
        imageCache[fbKey] = im
        return im
    }

    func syncFromFile(force: Bool = false) {
        guard let sf = stateFileURL else { return }
        let fm = FileManager.default
        guard fm.fileExists(atPath: sf.path) else { return }
        let attrs = try? fm.attributesOfItem(atPath: sf.path)
        let mod = attrs?[.modificationDate] as? Date
        if !force, let mod = mod, let last = lastStateMod, mod == last { return }
        guard let raw = try? Data(contentsOf: sf),
              let json = try? JSONSerialization.jsonObject(with: raw),
              let obj = json as? [String: Any] else { return }
        lastStateMod = mod
        let now = Date()
        let wasLoaded = liveLoaded
        liveLoaded = true

        if let fdir = obj["frameDir"] as? String, !fdir.isEmpty {
            let url = URL(fileURLWithPath: fdir)
            if url.path != frameDir.path {
                frameDir = url
                imageCache.removeAll()
            }
        }
        if let pet = obj["pet"] as? [String: Any] {
            let t = Int(numVal(pet["type"]))
            let name = (pet["name"] as? String) ?? ""
            let outfit = (pet["outfit"] as? String) ?? ""
            let head = (pet["head"] as? String) ?? ""
            if wasLoaded && livePetType != nil {
                if t != livePetType {
                    setTemporary(.touch, seconds: 2.4)
                    say("我是\(name.isEmpty ? "你的伙伴" : name)，请多关照~", seconds: 3)
                } else if outfit != liveOutfit {
                    setTemporary(.dance, seconds: 3.5)
                    say("换上新衣服啦，好看吗喵~", seconds: 4)
                } else if head != liveHead {
                    setTemporary(.touch, seconds: 3.0)
                    say("戴上新饰品啦，好看吗~", seconds: 3.5)
                }
            }
            if t != livePetType || outfit != liveOutfit || head != liveHead || livePetId != ((pet["id"] as? String) ?? livePetId) {
                imageCache.removeAll()
            }
            livePetType = t
            if let ci = allCats.firstIndex(where: { $0.id == t }) { catIndex = ci }
            livePetId = (pet["id"] as? String) ?? livePetId
            liveName = name
            liveOutfit = outfit
            liveHead = head
        }
        if let u = obj["uid"] as? String { liveUid = u }
        let prevBubKey = bubbleSkin + "|" + bubbleStyle
        if let bs = obj["bubbleStyle"] as? String { bubbleStyle = bs }
        if let bsk = obj["bubbleSkin"] as? String { bubbleSkin = bsk }
        if prevBubKey != bubbleSkin + "|" + bubbleStyle { refreshChatAppearance(); renderChatLog() }
        if let arr = obj["pets"] as? [[String: Any]] {
            livePets = arr.filter { !(($0["id"] as? String) ?? "").isEmpty }
        }
        if let lk = obj["lookKey"] as? String {
            if lk != lastLookKey { imageCache.removeAll() }
            lastLookKey = lk
        }

        if let care = obj["care"] as? [String: Any] {
            let ct = numVal(care["time"])
            if !wasLoaded { lastCareTime = ct }
            else if ct > lastCareTime + 0.5 {
                lastCareTime = ct
                switch care["kind"] as? String ?? "" {
                case "feed": setTemporary(.touch, seconds: 3.5); say("好吃好吃，谢谢投喂喵~", seconds: 3.5)
                case "bath": setTemporary(.touch, seconds: 3.5); say("洗香香啦，毛毛蓬蓬的~", seconds: 3.5)
                case "touch": setTemporary(.touch, seconds: 2.8); say(petLines.randomElement() ?? "喵呜~", seconds: 3)
                case "play", "train": setTemporary(.dance, seconds: 3.5); say("一起玩好开心喵~", seconds: 3)
                case "rest": setTemporary(.sleep, seconds: 7); say("睡饱饱，精神好！Zzz", seconds: 3)
                default: break
                }
            }
        }

        if let hint = obj["hint"] as? [String: Any] {
            let hu = numVal(hint["until"])
            if hu > lastHintUntil {
                lastHintUntil = hu
                let rem = hu / 1000.0 - now.timeIntervalSince1970
                if wasLoaded && rem > 0.3, let p = PetPose(rawValue: (hint["pose"] as? String) ?? "") {
                    setTemporary(p, seconds: min(12, rem))
                }
            } else { lastHintUntil = max(lastHintUntil, hu) }
        }

        if let focus = obj["focus"] as? [String: Any] {
            let active = (focus["active"] as? Bool) ?? false
            let running = (focus["running"] as? Bool) ?? false
            if active { focusEnd = nil }
            if wasLoaded && active && !webFocusHadActive && now >= modeUntil {
                say("开始专注啦，我陪你一起！喵~", seconds: 3.5)
            }
            if wasLoaded && !active && webFocusHadActive {
                setTemporary(.dance, seconds: 6.0)
                say("专注完成啦！好棒，喵~ ♥", seconds: 8)
                NSSound(named: "Glass")?.play()
            }
            webFocusActive = active
            webFocusRunning = running
            webFocusMode = (focus["mode"] as? String) ?? "down"
            webFocusElapsed = numVal(focus["elapsed"])
            webFocusTarget = numVal(focus["target"])
            webFocusUpdatedAt = now
            webFocusHadActive = active
        }
    }

    func say(_ text: String, seconds: Double = 3.2) {
        bubbleText = text
        bubbleUntil = Date().addingTimeInterval(seconds)
    }

    func setTemporary(_ p: PetPose, seconds: Double) {
        pose = p
        frameFloat = 0
        modeUntil = Date().addingTimeInterval(seconds)
    }

    func petClicked() {
        hopStart = Date()
        setTemporary(.touch, seconds: 2.4)
        say(petLines.randomElement() ?? "喵呜~", seconds: 2.8)
    }

    func startWalk() {
        let vf = window.screen?.visibleFrame ?? NSScreen.main?.visibleFrame ?? NSRect(x: 0, y: 0, width: 1440, height: 900)
        let x = window.frame.origin.x
        let nearRight = x > vf.maxX - 260
        let nearLeft = x < vf.minX + 200
        facingLeft = nearRight ? true : (nearLeft ? false : Bool.random())
        let dist = CGFloat.random(in: 70...140)
        walkRemaining = dist
        setTemporary(.walk, seconds: Double(dist / 85.0) + 0.2)
    }

    func tick() {
        let now = Date()
        let dt = min(0.3, now.timeIntervalSince(lastTick))
        lastTick = now

        if let hs = hopStart {
            let el = now.timeIntervalSince(hs)
            // hop stored separately via computed offset in view
            if el > 0.42 { self.hopStart = nil }
        }

        if now.timeIntervalSince(lastStateCheck) >= 0.8 {
            lastStateCheck = now
            syncFromFile()
        }

        if webFocusActive {
            focusEnd = nil
            if webFocusRunning {
                let el = webFocusElapsed + max(0, now.timeIntervalSince(webFocusUpdatedAt))
                _ = el
                if now >= modeUntil && pose != .idle { pose = .idle; frameFloat = 0 }
            } else {
                if now >= modeUntil && pose != .idle { pose = .idle; frameFloat = 0 }
                if now.timeIntervalSince(lastPauseTip) > 45 && now >= bubbleUntil {
                    lastPauseTip = now
                    say("暂停休息中，喝口水喵~", seconds: 4)
                }
            }
        } else if let fe = focusEnd {
            let remain = max(0, Int(ceil(fe.timeIntervalSince(now))))
            if remain <= 0 {
                focusEnd = nil
                setTemporary(.dance, seconds: 6.0)
                say("专注完成啦！好棒，喵~ ♥", seconds: 8)
                NSSound(named: "Glass")?.play()
            } else {
                _ = remain
                if pose == .walk || pose == .touch || pose == .dance {
                    if now >= modeUntil { pose = .idle; frameFloat = 0 }
                } else if pose != .idle {
                    pose = .idle
                }
            }
        } else if now >= modeUntil {
            if pose != .idle { pose = .idle; frameFloat = 0 }
        }

        if pose == .walk {
            let speed: CGFloat = 85
            let step = min(walkRemaining, speed * CGFloat(dt))
            var origin = window.frame.origin
            origin.x += facingLeft ? -step : step
            window.setFrameOrigin(origin)
            walkRemaining -= step
            clampToScreen()
            let vf = window.screen?.visibleFrame ?? NSRect(x: 0, y: 0, width: 1440, height: 900)
            if window.frame.origin.x <= vf.minX + 6 { facingLeft = false }
            if window.frame.origin.x >= vf.maxX - window.frame.width - 6 { facingLeft = true }
        }

        if focusEnd == nil && !webFocusActive && now >= nextAmbient && now >= modeUntil {
            nextAmbient = now.addingTimeInterval(Double.random(in: 16...30))
            let r = Int.random(in: 0...6)
            if r <= 2 {
                startWalk()
            } else if r == 3 {
                setTemporary(.sleep, seconds: 8)
                say("小睡一下… Zzz", seconds: 2.5)
            } else if r == 4 {
                setTemporary(.dance, seconds: 3.2)
            } else {
                say(idleTips.randomElement() ?? "喵~", seconds: 3.2)
            }
        }


        frameFloat += dt * pose.fps
        petView.needsDisplay = true
    }

    func petDisplayName() -> String {
        return liveName.isEmpty ? currentCat().name : liveName
    }

    @objc func menuOpenChat() {
        openPetChat()
    }

    func activeChatBubbleId() -> String { return bubbleSkin.isEmpty ? bubbleStyle : bubbleSkin }

    func activeChatTheme() -> BubbleTheme { return BubbleTheme.make(activeChatBubbleId()) }

    func openPetChat() {
        setTemporary(.touch, seconds: 2.0)
        say("我在呢，想和我聊什么喵~", seconds: 3.5)
        if chatWin == nil { buildChatWindow() }
        guard let cw = chatWin else { return }
        let nm = petDisplayName()
        if chatPetName != nm {
            if !chatHistory.isEmpty {
                chatHistory.append((false, "换我来陪你啦～我是\(nm)，学习累了、有心事、或者想让我夸夸你，都可以直接跟我说喵~"))
            }
            chatPetName = nm
        }
        if chatHistory.isEmpty {
            chatHistory.append((false, "喵呜～我是\(nm)！学习累了、有心事、或者想让我夸夸你，都可以直接跟我说喵~"))
        }
        cw.title = "\(nm) · 聊聊天"
        refreshChatAppearance()
        renderChatLog()
        let vf = window.screen?.visibleFrame ?? NSScreen.main?.visibleFrame ?? NSRect(x: 0, y: 0, width: 1440, height: 900)
        let pf = window.frame
        var ox = pf.minX - cw.frame.width - 16
        if ox < vf.minX + 8 { ox = min(pf.maxX + 16, vf.maxX - cw.frame.width - 8) }
        ox = min(max(ox, vf.minX + 8), max(vf.minX + 8, vf.maxX - cw.frame.width - 8))
        let oy = min(max(pf.maxY - cw.frame.height + 40, vf.minY + 12), vf.maxY - cw.frame.height - 12)
        cw.setFrameOrigin(NSPoint(x: ox, y: max(oy, vf.minY + 12)))
        NSApp.activate(ignoringOtherApps: true)
        cw.makeKeyAndOrderFront(nil)
        if let inp = chatInput { cw.makeFirstResponder(inp) }
        refreshChatAiStatus()
    }

    func buildChatWindow() {
        let rect = NSRect(x: 0, y: 0, width: 460, height: 600)
        let cw = NSWindow(contentRect: rect, styleMask: [.titled, .closable, .miniaturizable, .resizable], backing: .buffered, defer: false)
        cw.isReleasedWhenClosed = false
        cw.level = .floating
        cw.titleVisibility = .hidden
        cw.titlebarAppearsTransparent = true
        cw.title = "\(petDisplayName()) · 聊聊天"
        cw.contentMinSize = NSSize(width: 400, height: 500)
        cw.backgroundColor = bHex("#FDF7EE")
        cw.delegate = self

        let root = ChatRootView(frame: rect)
        root.controller = self
        root.autoresizingMask = [.width, .height]
        root.wantsLayer = true
        root.layer?.backgroundColor = bHex("#FDF7EE").cgColor

        let nameLbl = NSTextField(labelWithString: petDisplayName())
        nameLbl.font = NSFont(name: "PingFangSC-Semibold", size: 17) ?? NSFont.systemFont(ofSize: 17, weight: .semibold)
        nameLbl.textColor = bHex("#2D2A3E")
        root.addSubview(nameLbl)
        chatNameLabel = nameLbl

        let subLbl = NSTextField(labelWithString: "学习搭子 · 文字可拖选复制")
        subLbl.font = NSFont(name: "PingFangSC-Regular", size: 11.5) ?? NSFont.systemFont(ofSize: 11.5)
        subLbl.textColor = bHex("#7C7488")
        root.addSubview(subLbl)
        chatSubLabel = subLbl

        let hintLbl = NSTextField(labelWithString: "文字可拖选 · ⌘C 复制 · 右键或点「复制」快捷复制")
        hintLbl.font = NSFont(name: "PingFangSC-Regular", size: 9.5) ?? NSFont.systemFont(ofSize: 9.5)
        hintLbl.textColor = bHex("#8A8098")
        hintLbl.alignment = .center
        root.addSubview(hintLbl)
        chatHintLabel = hintLbl

        let scroll = NSScrollView(frame: NSRect(x: 14, y: 95, width: 432, height: 407))
        scroll.hasVerticalScroller = true
        scroll.autohidesScrollers = true
        scroll.scrollerStyle = .overlay
        scroll.drawsBackground = true
        scroll.backgroundColor = bHex("#FFFCF8")
        scroll.borderType = .noBorder
        scroll.wantsLayer = true
        scroll.layer?.cornerRadius = 16
        scroll.layer?.masksToBounds = true
        scroll.layer?.borderWidth = 1.5
        scroll.layer?.borderColor = bHex("#EAE0D1").cgColor
        let lv = ChatLogView(frame: NSRect(x: 0, y: 0, width: 432, height: 407))
        lv.controller = self
        lv.autoresizingMask = [.width]
        scroll.documentView = lv
        root.addSubview(scroll)
        chatScroll = scroll
        chatLogView = lv

        let chipTitles = ["我有点累", "夸夸我", "陪我加油", "摸摸你"]
        var chips: [ChatChipButton] = []
        for t in chipTitles {
            let b = ChatChipButton(label: t)
            b.target = self
            b.action = #selector(quickChatChip(_:))
            root.addSubview(b)
            chips.append(b)
        }
        chatChips = chips

        let ibox = ChatInputBox(frame: NSRect(x: 16, y: 10, width: 350, height: 34))
        ibox.wantsLayer = true
        let inp = NSTextField(frame: NSRect(x: 14, y: 6, width: 322, height: 22))
        inp.isBezeled = false
        inp.drawsBackground = false
        inp.focusRingType = .none
        inp.font = NSFont(name: "PingFangSC-Regular", size: 13.5) ?? NSFont.systemFont(ofSize: 13.5)
        inp.textColor = bHex("#2B2640")
        inp.delegate = self
        inp.target = self
        inp.action = #selector(sendChatFromInput)
        ibox.addSubview(inp)
        ibox.field = inp
        root.addSubview(ibox)
        chatInput = inp
        chatInputBox = ibox

        let sendB = ChatSendButton()
        sendB.keyEquivalent = "\r"
        sendB.target = self
        sendB.action = #selector(sendChatFromInput)
        root.addSubview(sendB)
        chatSendBtn = sendB

        cw.contentView = root
        chatRootView = root
        chatWin = cw
        refreshChatAppearance()
        refreshChatAiStatus()
    }

    func refreshChatAppearance() {
        guard chatWin != nil else { return }
        let theme = activeChatTheme()
        chatNameLabel?.stringValue = petDisplayName()
        let pStr = "和\(petDisplayName())说点什么…（回车发送）"
        chatInput?.placeholderAttributedString = NSAttributedString(string: pStr, attributes: [
            .font: NSFont(name: "PingFangSC-Regular", size: 13) ?? NSFont.systemFont(ofSize: 13),
            .foregroundColor: bHex("#A79FB2")
        ])
        for c in chatChips {
            c.accent = theme.border
            c.needsDisplay = true
        }
        chatRootView?.needsDisplay = true
    }

    func pinChatToBottom() {
        guard let scroll = chatScroll else { return }
        scroll.contentView.scroll(to: NSPoint(x: 0, y: 0))
        scroll.reflectScrolledClipView(scroll.contentView)
    }

    func renderChatLog() {
        guard let scroll = chatScroll, let lv = chatLogView else { return }
        let clipW = max(120, scroll.contentView.bounds.width)
        let clipH = max(120, scroll.contentView.bounds.height)
        lv.rebuild(width: clipW, clipH: clipH)
        chatRootView?.needsDisplay = true
        pinChatToBottom()
        DispatchQueue.main.async { [weak self] in self?.pinChatToBottom() }
    }

    func serverOrigin() -> String? {
        guard let raw = ProcessInfo.processInfo.environment["FOCUSPET_SERVER_ORIGIN"]?.trimmingCharacters(in: .whitespacesAndNewlines), !raw.isEmpty else { return nil }
        let trimmed = raw.replacingOccurrences(of: "/+$", with: "", options: .regularExpression)
        guard URL(string: trimmed)?.scheme != nil else { return nil }
        return trimmed
    }

    func chatServerBase() -> String {
        if let origin = serverOrigin() { return origin }
        let port = ProcessInfo.processInfo.environment["FOCUSPET_SERVER_PORT"] ?? "8765"
        return "http://127.0.0.1:\(port)"
    }

    func sessionCookieHeader() -> String {
        let env = ProcessInfo.processInfo.environment
        let url: URL?
        if let p = env["FOCUSPET_SESSION_COOKIE_FILE"], !p.isEmpty {
            url = URL(fileURLWithPath: p)
        } else {
            url = stateFileURL?.deletingLastPathComponent().appendingPathComponent("pet-session-cookie")
        }
        guard let u = url, let raw = try? String(contentsOf: u, encoding: .utf8) else { return "" }
        let v = raw.trimmingCharacters(in: .whitespacesAndNewlines)
        if v.isEmpty { return "" }
        return v.contains("fp_session=") ? v : "fp_session=\(v)"
    }

    func applySessionCookie(_ req: inout URLRequest) {
        let ck = sessionCookieHeader()
        if !ck.isEmpty { req.setValue(ck, forHTTPHeaderField: "Cookie") }
    }

    func chatToken() -> String {
        guard let sf = stateFileURL else { return "" }
        let f = sf.deletingLastPathComponent().appendingPathComponent("pet-chat-token")
        guard let raw = try? String(contentsOf: f, encoding: .utf8) else { return "" }
        return raw.trimmingCharacters(in: .whitespacesAndNewlines)
    }

    func updateChatSubLabel() {
        guard let lbl = chatSubLabel else { return }
        if chatAiReady == true {
            lbl.stringValue = "AI 已开启 · 文字可拖选复制"
            lbl.textColor = bHex("#5B7A6E")
        } else if chatAiReady == false {
            lbl.stringValue = "本地话术 · 文字可拖选复制"
            lbl.textColor = bHex("#9A8A78")
        } else {
            lbl.stringValue = "学习搭子 · 文字可拖选复制"
            lbl.textColor = bHex("#7C7488")
        }
        chatRootView?.needsDisplay = true
    }

    func refreshChatAiStatus() {
        guard let url = URL(string: chatServerBase() + "/api/pet-chat") else { return }
        var req = URLRequest(url: url, timeoutInterval: 4)
        req.httpMethod = "GET"
        let tok = chatToken()
        if !tok.isEmpty { req.setValue(tok, forHTTPHeaderField: "X-Chat-Token") }
        applySessionCookie(&req)
        URLSession.shared.dataTask(with: req) { [weak self] data, _, _ in
            guard let data = data, let o = try? JSONSerialization.jsonObject(with: data) as? [String: Any] else { return }
            DispatchQueue.main.async {
                guard let self = self else { return }
                self.chatAiReady = o["configured"] as? Bool
                self.updateChatSubLabel()
            }
        }.resume()
    }

    func shortBubbleSnippet(_ s: String) -> String {
        let firstLine = s.components(separatedBy: CharacterSet.newlines).first ?? s
        let parts = firstLine.components(separatedBy: CharacterSet(charactersIn: "。！？!?"))
        let head = (parts.first ?? firstLine).trimmingCharacters(in: .whitespacesAndNewlines)
        let base = head.isEmpty ? s.trimmingCharacters(in: .whitespacesAndNewlines) : head
        if base.count <= 18 { return base.isEmpty ? "收到啦喵~" : base }
        return String(base.prefix(17)) + "…"
    }

    func chatMoodPose(_ s: String) -> PetPose {
        if s.range(of: "晚安|早点睡|好好休息", options: .regularExpression) != nil { return .sleep }
        if s.range(of: "加油|太棒|真棒|厉害|冲呀", options: .regularExpression) != nil { return .dance }
        return .touch
    }

    func pushChat(_ userText: String) {
        let t = userText.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !t.isEmpty else { return }
        if chatWin == nil { buildChatWindow() }
        chatPetName = petDisplayName()
        let hist = chatHistory.suffix(10).map { ["role": $0.isUser ? "user" : "assistant", "content": String($0.text.prefix(800))] }
        chatHistory.append((true, t))
        if chatHistory.count > 60 { chatHistory.removeFirst(chatHistory.count - 60) }
        chatPendingCount += 1
        renderChatLog()
        setTemporary(.touch, seconds: 1.6)
        guard let url = URL(string: chatServerBase() + "/api/pet-chat") else {
            finishChatReply(for: t, aiReply: nil, aiConfigured: nil)
            return
        }
        var req = URLRequest(url: url, timeoutInterval: 45)
        req.httpMethod = "POST"
        req.setValue("application/json", forHTTPHeaderField: "Content-Type")
        let tok = chatToken()
        if !tok.isEmpty { req.setValue(tok, forHTTPHeaderField: "X-Chat-Token") }
        applySessionCookie(&req)
        let body: [String: Any] = ["message": t, "petName": petDisplayName(), "history": hist]
        req.httpBody = try? JSONSerialization.data(withJSONObject: body)
        URLSession.shared.dataTask(with: req) { [weak self] data, _, _ in
            DispatchQueue.main.async {
                guard let self = self else { return }
                var replyStr: String? = nil
                var configured: Bool? = nil
                if let d = data, let o = try? JSONSerialization.jsonObject(with: d) as? [String: Any] {
                    if (o["ok"] as? Bool) == true, let r = o["reply"] as? String {
                        let trimmed = r.trimmingCharacters(in: .whitespacesAndNewlines)
                        if !trimmed.isEmpty { replyStr = trimmed }
                    }
                    if let c = o["configured"] as? Bool { configured = c }
                }
                self.finishChatReply(for: t, aiReply: replyStr, aiConfigured: configured)
            }
        }.resume()
    }

    func finishChatReply(for t: String, aiReply: String?, aiConfigured: Bool?) {
        chatPendingCount = max(0, chatPendingCount - 1)
        if let c = aiConfigured { chatAiReady = c }
        let reply: String, bubble: String, pose: PetPose
        if let r = aiReply {
            chatAiReady = true
            reply = r
            bubble = shortBubbleSnippet(r)
            pose = chatMoodPose(r + " " + t)
        } else {
            let (r0, b0, p0) = petReply(to: t)
            reply = r0; bubble = b0; pose = p0
        }
        updateChatSubLabel()
        chatHistory.append((false, reply))
        if chatHistory.count > 60 { chatHistory.removeFirst(chatHistory.count - 60) }
        renderChatLog()
        say(bubble, seconds: 6.0)
        setTemporary(pose, seconds: 2.8)
        hopStart = Date()
    }

    @objc func quickChatChip(_ sender: NSButton) {
        pushChat(sender.title)
    }

    @objc func sendChatFromInput() {
        guard let inp = chatInput else { return }
        let t = inp.stringValue
        inp.stringValue = ""
        pushChat(t)
        if let cw = chatWin, let input = chatInput { cw.makeFirstResponder(input) }
    }

    func controlTextDidBeginEditing(_ obj: Notification) {
        chatInputBox?.isFocusedState = true
    }

    func controlTextDidEndEditing(_ obj: Notification) {
        chatInputBox?.isFocusedState = false
    }

    func control(_ control: NSControl, textView: NSTextView, doCommandBy commandSelector: Selector) -> Bool {
        if commandSelector == #selector(NSResponder.insertNewline(_:)) {
            sendChatFromInput()
            return true
        }
        return false
    }

    func windowWillClose(_ notification: Notification) {
        if let w = notification.object as? NSWindow, w == chatWin {
            NSApp.deactivate()
        }
    }

    func petReply(to raw: String) -> (String, String, PetPose) {
        let t = raw.lowercased()
        let nm = petDisplayName()
        func has(_ words: String...) -> Bool { words.contains { t.contains($0.lowercased()) } }
        let cheers = Array(motivationQuotes.prefix(55))
        if has("累", "烦", "焦虑", "压力", "难过", "崩溃", "不想学", "内耗", "emo", "想哭", "挫败", "丧气") {
            return ("抱抱你呀，最近一定很辛苦吧。累了就先停下来喝口水、伸个懒腰，休息五分钟不算偷懒，那是在给大脑充电。你不用一直逼自己完美，我会一直蹲在这里陪着你的喵~", "辛苦啦，抱抱你喵~", .touch)
        }
        if has("考试", "复习", "作业", "论文", "背书", "刷题", "计概", "数据结构", "雅思", "考研", "期末") {
            let list = [
                "备考不用一口气吃成胖子呀，把任务拆成 25 分钟一小段，先专心拿下眼前这一小节。错题也是藏宝图，每弄懂一道就离高分更近一点，我相信你喵！",
                "复习这条路上你已经走了这么久，很厉害啦！现在深呼吸一下，从最容易上手的那一小节开始，我们会一点一点把所有难点啃下来的喵~",
                "别怕题目多，也别怕进度慢。今天把这三件事做好就是胜利：专注 25 分钟、认真改一道错题、好好睡一觉。\(nm)陪你一起冲喵！"
            ]
            let r = list.randomElement()!
            return (r, "一小段一小段来，能行的喵~", .dance)
        }
        if has("夸夸", "夸我", "棒不棒", "鼓励", "加油", "鸡汤", "给我力量") {
            let q = cheers.randomElement() ?? "你只管努力，剩下的交给时间。"
            return ("认真说给你听：\(q) 在我心里，愿意为梦想努力的你本来就闪闪发光，继续往前走吧喵~", "你超棒的，加油喵~", .dance)
        }
        if has("摸", "乖", "可爱", "喜欢", "抱抱", "贴贴", "亲亲") {
            let list = [
                "喵呜～被你喜欢我也好开心！蹭蹭你的手，毛茸茸的能量全部传给你，今天也要记得按时吃饭、对自己好一点喵。",
                "贴贴！我在这儿最幸福的时刻就是陪你学习，哪怕你安静刷题，我安静蹲着，我们也是最棒的搭档喵~"
            ]
            return (list.randomElement()!, "喵呜~最喜欢你了喵~", .touch)
        }
        if has("困", "熬夜", "睡觉", "失眠", "睡不好") {
            return ("熬夜伤身也伤效率呀，今晚试试早点合上电脑，让大脑好好睡一觉。睡饱了的早晨，记忆力和好心情都会回来找你。晚安前我也会乖乖守着你的喵~", "早点休息，睡饱才有力气喵~", .sleep)
        }
        if has("饿", "吃饭", "吃什么", "外卖", "奶茶") {
            return ("学习的脑子很需要能量补给！去吃点热乎乎的东西吧，别太油太辣，配杯温水或者热茶更舒服。吃饱了再回来，我等你喵~", "先吃点好吃的补充能量喵~", .idle)
        }
        if has("早安", "早上好", "早呀", "hello", "hi", "你好", "在吗", "晚上好", "嗨") {
            let list = [
                "在呢在呢！今天见到你真好，阳光正好，你也正好。想让我陪你专注一会儿，还是先聊聊天放松放松喵？",
                "喵呜～欢迎回来！\(nm)刚刚还在想你什么时候来看我。今天有什么小目标，我们一起完成它吧！"
            ]
            return (list.randomElement()!, "在呢在呢，今天也好想你喵~", .dance)
        }
        if has("无聊", "陪我", "聊天", "聊聊", "发呆", "寂寞") {
            let list = [
                "那我们来聊聊天呀。不管今天过得顺不顺，你都愿意花几分钟跟我说说话，我真的很开心。如果你愿意，也可以跟我说说今天遇到的最小的一件好事喵~",
                "我在呢，哪儿也不去。累了就靠着我发会儿呆也可以，等电量回满 10% 了，我们再慢慢往前走喵~"
            ]
            return (list.randomElement()!, "我陪着你，不无聊喵~", .touch)
        }
        if has("名字", "你是谁", "叫什么") {
            return ("我是你的专属伙伴\(nm)呀！不管你是认真刷题、疲惫叹气，还是开心想庆祝，我都会蹲在这里用气泡回应你的喵~", "我是\(nm)，你的专属伙伴喵~", .idle)
        }
        if has("谢谢", "感谢", "辛苦你") {
            return ("不用谢呀，我们是最好的搭档！你的每一句谢谢我都悄悄收进小口袋里啦，继续加油，我一直都在喵~", "不客气，我们是好搭档喵~", .dance)
        }
        let fallbacks: [(String, String)] = [
            ("你说的「%@」我认真记下啦。虽然我只是只小猫，但我愿意当你的专属树洞。想把开心的事多讲一点，还是让我陪你安静待一会儿喵？", "我在认真听你说喵~"),
            ("嗯嗯，我在听呢！关于「%@」，不管你怎么想的，我都站在你这边。说出来是不是感觉心里松快了一点点喵？", "嗯嗯，我懂你的意思喵~"),
            ("原来你在想「%@」呀～有时候把事情说出口，答案就悄悄浮现了。别着急，慢慢想，我会一直陪你把这团线理顺的喵~", "慢慢想，不着急喵~"),
            ("收到你的心声啦！「%@」这件事听起来很重要。要不要先深呼吸三次，然后我们把它拆成一个小小的、现在就能做的第一步？我陪着你喵！", "先迈出一小步就好喵~")
        ]
        var idx = Int.random(in: 0..<fallbacks.count)
        if idx == lastFallbackIdx { idx = (idx + 1) % fallbacks.count }
        lastFallbackIdx = idx
        let snip = String(t.prefix(14))
        return (String(format: fallbacks[idx].0, snip), fallbacks[idx].1, .idle)
    }

    func clampToScreen() {
        let vf = window.screen?.visibleFrame ?? NSScreen.main?.visibleFrame ?? NSRect(x: 0, y: 0, width: 1440, height: 900)
        var o = window.frame.origin
        o.x = min(max(o.x, vf.minX), vf.maxX - window.frame.width)
        o.y = min(max(o.y, vf.minY), vf.maxY - window.frame.height)
        window.setFrameOrigin(o)
    }

    func makeMenu() -> NSMenu {
        let menu = NSMenu()
        if livePetType != nil {
            let info = NSMenuItem(title: "当前伙伴：\(liveName.isEmpty ? currentCat().name : liveName)", action: nil, keyEquivalent: "")
            info.isEnabled = false
            menu.addItem(info)
            if !livePets.isEmpty {
                let tip = NSMenuItem(title: "换猫（点击直接切换）：", action: nil, keyEquivalent: "")
                tip.isEnabled = false
                menu.addItem(tip)
                for p in livePets.prefix(16) {
                    let pid = (p["id"] as? String) ?? ""
                    let nm = (p["name"] as? String) ?? "小伙伴"
                    let isCur = pid == livePetId || (livePetId.isEmpty && numVal(p["type"]) == Double(livePetType ?? -1))
                    let it = NSMenuItem(title: "  \(nm)", action: #selector(switchLivePet(_:)), keyEquivalent: "")
                    it.target = self
                    it.representedObject = pid
                    it.state = isCur ? .on : .off
                    menu.addItem(it)
                }
            } else {
                let switchItem = NSMenuItem(title: "换一只小猫", action: nil, keyEquivalent: "")
                let sub = NSMenu()
                for (i, c) in allCats.enumerated() {
                    let it = NSMenuItem(title: c.name, action: #selector(pickCat(_:)), keyEquivalent: "")
                    it.target = self
                    it.tag = i
                    it.state = i == catIndex ? .on : .off
                    sub.addItem(it)
                }
                switchItem.submenu = sub
                menu.addItem(switchItem)
            }
            let changeItem = NSMenuItem(title: "去网页换装 / 切换伙伴", action: #selector(openWeb), keyEquivalent: "")
            changeItem.target = self
            menu.addItem(changeItem)
        } else {
            let switchItem = NSMenuItem(title: "换一只小猫", action: nil, keyEquivalent: "")
            let sub = NSMenu()
            for (i, c) in allCats.enumerated() {
                let it = NSMenuItem(title: c.name, action: #selector(pickCat(_:)), keyEquivalent: "")
                it.target = self
                it.tag = i
                it.state = i == catIndex ? .on : .off
                sub.addItem(it)
            }
            switchItem.submenu = sub
            menu.addItem(switchItem)
        }

        let walkItem = NSMenuItem(title: "散步溜达", action: #selector(menuWalk), keyEquivalent: "")
        walkItem.target = self; menu.addItem(walkItem)
        let danceItem = NSMenuItem(title: "跳个舞", action: #selector(menuDance), keyEquivalent: "")
        danceItem.target = self; menu.addItem(danceItem)
        let sleepItem = NSMenuItem(title: "睡一会儿", action: #selector(menuSleep), keyEquivalent: "")
        sleepItem.target = self; menu.addItem(sleepItem)

        menu.addItem(.separator())
        if webFocusActive {
            let wf = NSMenuItem(title: webFocusRunning ? "正在陪你完成网页专注" : "网页专注暂停中", action: nil, keyEquivalent: "")
            wf.isEnabled = false
            menu.addItem(wf)
        }
        let focusItem = NSMenuItem(title: focusEnd == nil ? "陪我专注 25 分钟" : "结束当前专注", action: #selector(toggleFocus), keyEquivalent: "")
        focusItem.isEnabled = !webFocusActive
        focusItem.target = self
        focusItem.state = focusEnd != nil ? .on : .off
        menu.addItem(focusItem)
        let longFocus = NSMenuItem(title: "陪我专注 45 分钟", action: #selector(startFocus45), keyEquivalent: "")
        longFocus.target = self; longFocus.isEnabled = !webFocusActive; menu.addItem(longFocus)

        menu.addItem(.separator())
        let chatItem = NSMenuItem(title: "和\(petDisplayName())聊聊天", action: #selector(menuOpenChat), keyEquivalent: "")
        chatItem.target = self
        menu.addItem(chatItem)
        menu.addItem(.separator())
        let openItem = NSMenuItem(title: "打开学宠伴读网页", action: #selector(openWeb), keyEquivalent: "")
        openItem.target = self; menu.addItem(openItem)
        let quitItem = NSMenuItem(title: "退出桌面小猫", action: #selector(quitApp), keyEquivalent: "q")
        quitItem.target = self; menu.addItem(quitItem)
        return menu
    }

    func postDesktopSwitch(_ body: [String: Any], completion: @escaping (Bool) -> Void) {
        let env = ProcessInfo.processInfo.environment
        if let origin = serverOrigin() {
            let payload = try? JSONSerialization.data(withJSONObject: body)
            func postJSON(_ urlStr: String, _ timeout: TimeInterval, _ done: @escaping (Bool) -> Void) {
                guard let url = URL(string: urlStr) else { DispatchQueue.main.async { done(false) }; return }
                var req = URLRequest(url: url, timeoutInterval: timeout)
                req.httpMethod = "POST"
                req.setValue("application/json", forHTTPHeaderField: "Content-Type")
                applySessionCookie(&req)
                req.httpBody = payload
                URLSession.shared.dataTask(with: req) { data, resp, _ in
                    let code = (resp as? HTTPURLResponse)?.statusCode ?? 0
                    var ok = code == 200
                    if ok, let d = data, let o = try? JSONSerialization.jsonObject(with: d) as? [String: Any], let b = o["ok"] as? Bool { ok = b }
                    DispatchQueue.main.async { done(ok) }
                }.resume()
            }
            postJSON(origin + "/api/cloud-pet/switch", 8) { [weak self] ok in
                if ok { completion(true) } else { postJSON(origin + "/api/desktop-pet", 8) { ok2 in completion(ok2) } }
                _ = self
            }
            return
        }
        let hubPort = env["FOCUSPET_HUB_PORT"] ?? "18765"
        let nativePort = env["FOCUSPET_SERVER_PORT"] ?? "8765"
        let payload = try? JSONSerialization.data(withJSONObject: body)
        func makeReq(_ urlStr: String, _ timeout: TimeInterval) -> URLRequest? {
            guard let url = URL(string: urlStr) else { return nil }
            var req = URLRequest(url: url, timeoutInterval: timeout)
            req.httpMethod = "POST"
            req.setValue("application/json", forHTTPHeaderField: "Content-Type")
            req.httpBody = payload
            return req
        }
        func isOK(_ data: Data?, _ resp: URLResponse?) -> Bool {
            let code = (resp as? HTTPURLResponse)?.statusCode ?? 0
            guard code == 200, let d = data,
                  let o = try? JSONSerialization.jsonObject(with: d) as? [String: Any] else { return false }
            if let b = o["ok"] as? Bool { return b }
            return (o["ok"] as? NSNumber)?.boolValue ?? false
        }
        func fallbackNative() {
            guard let req = makeReq("http://127.0.0.1:\(nativePort)/api/desktop-pet", 6) else {
                DispatchQueue.main.async { completion(false) }
                return
            }
            URLSession.shared.dataTask(with: req) { data, resp, _ in
                let ok = isOK(data, resp)
                DispatchQueue.main.async { completion(ok) }
            }.resume()
        }
        if hubPort != nativePort, let hubReq = makeReq("http://127.0.0.1:\(hubPort)/api/hub/desktop-pet", 5) {
            URLSession.shared.dataTask(with: hubReq) { data, resp, _ in
                if isOK(data, resp) {
                    DispatchQueue.main.async { completion(true) }
                } else {
                    fallbackNative()
                }
            }.resume()
        } else {
            fallbackNative()
        }
    }

    @objc func switchLivePet(_ sender: NSMenuItem) {
        guard let pid = sender.representedObject as? String, !pid.isEmpty, !switchingPet else { return }
        if pid == livePetId { return }
        switchingPet = true
        let body: [String: Any] = ["action": "switchBuddy", "petId": pid, "uid": liveUid]
        postDesktopSwitch(body) { [weak self] ok in
            guard let self = self else { return }
            self.switchingPet = false
            self.lastStateMod = nil
            self.syncFromFile(force: true)
            if ok && self.serverOrigin() != nil {
                DispatchQueue.main.asyncAfter(deadline: .now() + 2.2) { [weak self] in
                    self?.lastStateMod = nil
                    self?.syncFromFile(force: true)
                }
            }
            if ok {
                self.setTemporary(.touch, seconds: 2.4)
                self.say("我是\(self.liveName)，请多关照~", seconds: 3)
            } else {
                self.say("暂时没连上服务，稍后再换试试", seconds: 4)
            }
        }
    }

    @objc func pickCat(_ sender: NSMenuItem) {
        let idx = sender.tag
        guard idx >= 0 && idx < allCats.count else { return }
        catIndex = idx
        UserDefaults.standard.set(catIndex, forKey: "fpCatIndex")
        let c = allCats[catIndex]
        livePetType = c.id
        livePetId = ""
        liveName = c.name
        liveOutfit = ""
        liveHead = ""
        imageCache.removeAll()
        setTemporary(.touch, seconds: 2.2)
        say("我是\(c.name)，请多关照~", seconds: 3.2)
        let body: [String: Any] = ["action": "switchBuddy", "breedType": c.id, "uid": liveUid]
        postDesktopSwitch(body) { [weak self] _ in
            guard let self = self else { return }
            self.lastStateMod = nil
            self.syncFromFile(force: true)
        }
    }

    @objc func menuWalk() { startWalk() }
    @objc func menuDance() { setTemporary(.dance, seconds: 4.5); say("喵呜~ 跳舞时间！", seconds: 3.5) }
    @objc func menuSleep() { setTemporary(.sleep, seconds: 12); say("晚安… Zzz", seconds: 3.5) }

    @objc func toggleFocus() {
        if focusEnd != nil {
            focusEnd = nil
            say("休息一下吧，喵~", seconds: 3)
        } else {
            focusEnd = Date().addingTimeInterval(25 * 60)
            pose = .idle
            say("开始25分钟专注，我陪你！", seconds: 4)
        }
    }

    @objc func startFocus45() {
        focusEnd = Date().addingTimeInterval(45 * 60)
        pose = .idle
        say("开始45分钟专注，我陪你！", seconds: 4)
    }

    func webURL() -> URL? {
        if let origin = serverOrigin() { return URL(string: origin + "/index.html") }
        let port = ProcessInfo.processInfo.environment["FOCUSPET_SERVER_PORT"] ?? "8765"
        return URL(string: "http://127.0.0.1:\(port)/index.html")
    }

    @objc func openWeb() {
        if let url = webURL() {
            if let opener = webOpener { opener(url) } else { NSWorkspace.shared.open(url) }
        }
    }

    @objc func quitApp() {
        UserDefaults.standard.set(NSStringFromPoint(window.frame.origin), forKey: "fpCatOrigin")
        NSApp.terminate(nil)
    }
}

final class PetView: NSView {
    weak var controller: PetController?
    private var downPoint = NSPoint.zero
    private var startOrigin = NSPoint.zero
    private var dragged = false

    override var isFlipped: Bool { false }

    override func draw(_ dirtyRect: NSRect) {
        guard let controller = controller else { return }
        guard let ctx = NSGraphicsContext.current?.cgContext else { return }
        ctx.interpolationQuality = .none

        let nowDraw = Date()
        var bubbleText = ""
        var steadyFocus = false
        if !controller.bubbleText.isEmpty && nowDraw < controller.bubbleUntil {
            bubbleText = controller.bubbleText
        } else if controller.webFocusActive && controller.webFocusRunning {
            let el = controller.webFocusElapsed + max(0, nowDraw.timeIntervalSince(controller.webFocusUpdatedAt))
            steadyFocus = true
            if controller.webFocusMode == "down" && controller.webFocusTarget > 0 {
                let remain = max(0, Int(ceil(controller.webFocusTarget - el)))
                bubbleText = remain > 0 ? String(format: "专注中 %02d:%02d 喵~", remain / 60, remain % 60) : "马上就完成啦，坚持住喵！"
            } else {
                bubbleText = String(format: "已专注 %02d:%02d，继续加油喵~", Int(el) / 60, Int(el) % 60)
            }
        } else if let fe = controller.focusEnd {
            let remain = max(0, Int(ceil(fe.timeIntervalSince(nowDraw))))
            steadyFocus = true
            bubbleText = String(format: "专注中 %02d:%02d 喵~", remain / 60, remain % 60)
        }
        if !bubbleText.isEmpty {
            let theme = BubbleTheme.make(controller.bubbleStyle)
            let font = NSFont(name: "PingFangSC-Semibold", size: 12) ?? NSFont.systemFont(ofSize: 12, weight: .semibold)
            let attrs: [NSAttributedString.Key: Any] = [.font: font, .foregroundColor: theme.text]
            let size = (bubbleText as NSString).size(withAttributes: attrs)
            let bw = theme.shape == "fish" ? min(232, max(156, ceil(size.width) * 1.32 + 46)) : (steadyFocus ? max(184, min(226, ceil(size.width) + 26)) : min(226, max(64, ceil(size.width) + 22)))
            let bx = (bounds.width - bw) / 2
            let br = NSRect(x: bx, y: 152, width: bw, height: 32)
            drawBubbleBox(ctx: ctx, br: br, tailTip: NSPoint(x: bounds.width / 2, y: 142), theme: theme)
            let tx = theme.shape == "fish" ? (bx + 24 + (bw - 24 - size.width) / 2) : (bx + (bw - size.width) / 2)
            (bubbleText as NSString).draw(at: NSPoint(x: tx, y: br.minY + (br.height - size.height) / 2), withAttributes: attrs)
        }
        ctx.interpolationQuality = .none

        let frameIdx = Int(controller.frameFloat) % controller.pose.frameCount
        if let im = controller.image(controller.pose, frameIdx) {
            var hop: CGFloat = 0
            if let hs = controller.hopStart {
                let el = nowTime().timeIntervalSince(hs)
                if el < 0.42 { hop = CGFloat(sin(Double.pi * el / 0.42) * 12) }
            }
            let dest = NSRect(x: 48, y: hop, width: 144, height: 144)
            ctx.saveGState()
            if controller.facingLeft {
                ctx.translateBy(x: bounds.width, y: 0)
                ctx.scaleBy(x: -1, y: 1)
            }
            im.draw(in: dest, from: NSRect(x: 0, y: 0, width: 48, height: 48), operation: .sourceOver, fraction: 1)
            ctx.restoreGState()
        }

        if controller.pose == .sleep {
            let phase = Int(Date().timeIntervalSince1970) % 2
            let zFont = NSFont.systemFont(ofSize: 16, weight: .heavy)
            let zAttrs: [NSAttributedString.Key: Any] = [
                .font: zFont,
                .foregroundColor: NSColor(calibratedRed: 0.3, green: 0.36, blue: 0.68, alpha: 1)
            ]
            ("z" as NSString).draw(at: NSPoint(x: 138, y: CGFloat(112 + phase * 8)), withAttributes: zAttrs)
            ("Z" as NSString).draw(at: NSPoint(x: 152, y: CGFloat(126 + (1 - phase) * 8)), withAttributes: zAttrs)
        }
    }

    private func nowTime() -> Date { Date() }

    override func mouseDown(with event: NSEvent) {
        downPoint = NSEvent.mouseLocation
        startOrigin = window?.frame.origin ?? .zero
        dragged = false
    }

    override func mouseDragged(with event: NSEvent) {
        guard let window = window else { return }
        let p = NSEvent.mouseLocation
        let dx = p.x - downPoint.x, dy = p.y - downPoint.y
        if abs(dx) + abs(dy) > 4 { dragged = true }
        if dragged {
            window.setFrameOrigin(NSPoint(x: startOrigin.x + dx, y: startOrigin.y + dy))
            controller?.clampToScreen()
        }
    }

    override func mouseUp(with event: NSEvent) {
        if dragged {
            UserDefaults.standard.set(NSStringFromPoint(window?.frame.origin ?? .zero), forKey: "fpCatOrigin")
        } else { controller?.petClicked() }
    }

    override func menu(for event: NSEvent) -> NSMenu? {
        controller?.makeMenu()
    }
}

#if CHAT_TEST_HARNESS
let app = NSApplication.shared
app.setActivationPolicy(.accessory)
guard CommandLine.arguments.count > 2 else { fatalError("usage: test <outDir>") }
let outDir = CommandLine.arguments[1]
let seedMode = CommandLine.arguments[2]
let tc = PetController()
tc.frameDir = URL(fileURLWithPath: "/Users/qingfengjixu/Desktop/FocusPet_v0.15-像素版/desktop-pet/frames")
tc.defaultFrameDir = tc.frameDir
tc.buildChatWindow()
guard let cw = tc.chatWin, let root = cw.contentView else { fatalError("no chat window") }

func snapshot(_ name: String) {
    root.layoutSubtreeIfNeeded()
    if let scroll = tc.chatScroll, let lv = tc.chatLogView {
        lv.rebuild(width: scroll.contentView.bounds.width, clipH: scroll.contentView.bounds.height)
        tc.pinChatToBottom()
    }
    root.layoutSubtreeIfNeeded()
    guard let rep = root.bitmapImageRepForCachingDisplay(in: root.bounds) else { return }
    root.cacheDisplay(in: root.bounds, to: rep)
    if let png = rep.representation(using: .png, properties: [:]) {
        try? png.write(to: URL(fileURLWithPath: outDir + "/" + name + ".png"))
    }
}

if seedMode == "scroll" {
    for i in 1...12 {
        tc.pushChat("第\(i)轮：今天复习计概有点头大，\(i > 6 ? "题目好多不知道能不能复习完，感觉有一点点焦虑怎么办呀" : "求鼓励")")
    }
} else {
    tc.chatHistory = [
        (false, "喵呜～我是\(tc.petDisplayName())！学习累了、有心事、或者想让我夸夸你，都可以直接跟我说喵~"),
        (true, "我有点累，今天背了好多知识点"),
        (false, "抱抱你呀，最近一定很辛苦吧。累了就先停下来喝口水、伸个懒腰，休息五分钟不算偷懒，那是在给大脑充电。你不用一直逼自己完美，我会一直蹲在这里陪着你的喵~"),
        (true, "夸夸我，今天专注了两个小时！"),
        (false, "认真说给你听：你本来就闪闪发光！愿意为目标努力的你真的超棒，继续往前走吧喵~")
    ]
}
tc.chatPetName = tc.petDisplayName()
tc.renderChatLog()

let themes: [(String, String)] = [
    ("classic", ""), ("bub_milk", "bub_milk"), ("bub_lemon", "bub_lemon"), ("bub_mint", "bub_mint"),
    ("bub_sakura", "bub_sakura"), ("bub_pixel", "bub_pixel"), ("bub_berry", "bub_berry"), ("bub_star", "bub_star"),
    ("bub_cat", "bub_cat"), ("bub_cloud", "bub_cloud"), ("bub_peach", "bub_peach"), ("bub_mocha", "bub_mocha"),
    ("bub_ocean", "bub_ocean"), ("bub_grape", "bub_grape"), ("bub_avocado", "bub_avocado"), ("bub_sunset", "bub_sunset"),
    ("bub_aurora", "bub_aurora"), ("bub_bear", "bub_bear"), ("bub_note", "bub_note"), ("bub_comic", "bub_comic"),
    ("bub_paws", "bub_paws"), ("bub_bamboo", "bub_bamboo"),
    ("bub_royal", "bub_royal"), ("bub_lotus", "bub_lotus"), ("bub_prism", "bub_prism"), ("bub_bunny", "bub_bunny"),
    ("bub_cyber", "bub_cyber"), ("bub_candy", "bub_candy"), ("bub_jade", "bub_jade"), ("bub_galaxy", "bub_galaxy"),
    ("bub_doge", "bub_doge"), ("bub_sweat", "bub_sweat"), ("bub_fish", "bub_fish"), ("bub_melon", "bub_melon"),
    ("bub_crack", "bub_crack"), ("bub_grass", "bub_grass"), ("bub_boba", "bub_boba"), ("bub_capy", "bub_capy"),
    ("bub_cow", "bub_cow"), ("bub_floppy", "bub_floppy"), ("bub_gummy", "bub_gummy"), ("bub_strawbun", "bub_strawbun")
]
for (label, id) in themes {
    if seedMode == "skin" { tc.bubbleSkin = id; tc.bubbleStyle = "bub_milk" }
    else { tc.bubbleStyle = id; tc.bubbleSkin = "" }
    tc.refreshChatAppearance()
    tc.renderChatLog()
    snapshot("chat_\(label)")
}

do {
    let cellW: CGFloat = 260, cellH: CGFloat = 215, cols = 4
    let ids = Array(themes.suffix(12))
    let rows = (ids.count + cols - 1) / cols
    let img = NSImage(size: NSSize(width: CGFloat(cols) * cellW, height: CGFloat(rows) * cellH))
    img.lockFocus()
    bHex("#2b2f3d").setFill()
    NSRect(x: 0, y: 0, width: CGFloat(cols) * cellW, height: CGFloat(rows) * cellH).fill()
    let ctx = NSGraphicsContext.current!.cgContext
    for (i, item) in ids.enumerated() {
        let cx = CGFloat(i % cols) * cellW, cy = CGFloat(rows - 1 - i / cols) * cellH
        let theme = BubbleTheme.make(item.1)
        let text = "今晚也要好梦喵~" as NSString
        let font = NSFont(name: "PingFangSC-Semibold", size: 12) ?? NSFont.systemFont(ofSize: 12, weight: .semibold)
        let attrs: [NSAttributedString.Key: Any] = [.font: font, .foregroundColor: theme.text]
        let sz = text.size(withAttributes: attrs)
        let bw = theme.shape == "fish" ? min(232, max(156, ceil(sz.width) * 1.32 + 46)) : min(226, max(96, ceil(sz.width) + 22))
        let bx = cx + (cellW - bw) / 2
        let br = NSRect(x: bx, y: cy + 152, width: bw, height: 32)
        drawBubbleBox(ctx: ctx, br: br, tailTip: NSPoint(x: cx + cellW / 2, y: cy + 142), theme: theme)
        text.draw(at: NSPoint(x: theme.shape == "fish" ? (bx + 24 + (bw - 24 - sz.width) / 2) : (bx + (bw - sz.width) / 2), y: br.minY + (br.height - sz.height) / 2), withAttributes: attrs)
        (item.0 as NSString).draw(at: NSPoint(x: cx + 12, y: cy + 120), withAttributes: [.font: NSFont.systemFont(ofSize: 12), .foregroundColor: NSColor.white])
    }
    img.unlockFocus()
    if let tiff = img.tiffRepresentation, let rep = NSBitmapImageRep(data: tiff), let png = rep.representation(using: .png, properties: [:]) {
        try? png.write(to: URL(fileURLWithPath: outDir + "/overhead_new12.png"))
    }
}

do {
    let cellW: CGFloat = 260, cellH: CGFloat = 215, cols = 4
    let ids = Array(themes.suffix(8))
    let rows = (ids.count + cols - 1) / cols
    let img = NSImage(size: NSSize(width: CGFloat(cols) * cellW, height: CGFloat(rows) * cellH))
    img.lockFocus()
    bHex("#2b2f3d").setFill()
    NSRect(x: 0, y: 0, width: CGFloat(cols) * cellW, height: CGFloat(rows) * cellH).fill()
    let ctx = NSGraphicsContext.current!.cgContext
    for (i, item) in ids.enumerated() {
        let cx = CGFloat(i % cols) * cellW, cy = CGFloat(rows - 1 - i / cols) * cellH
        let theme = BubbleTheme.make(item.1)
        let text = "今晚也要好梦喵~" as NSString
        let font = NSFont(name: "PingFangSC-Semibold", size: 12) ?? NSFont.systemFont(ofSize: 12, weight: .semibold)
        let attrs: [NSAttributedString.Key: Any] = [.font: font, .foregroundColor: theme.text]
        let sz = text.size(withAttributes: attrs)
        let bw = theme.shape == "fish" ? min(232, max(156, ceil(sz.width) * 1.32 + 46)) : min(226, max(96, ceil(sz.width) + 22))
        let bx = cx + (cellW - bw) / 2
        let br = NSRect(x: bx, y: cy + 152, width: bw, height: 32)
        drawBubbleBox(ctx: ctx, br: br, tailTip: NSPoint(x: cx + cellW / 2, y: cy + 142), theme: theme)
        text.draw(at: NSPoint(x: theme.shape == "fish" ? (bx + 24 + (bw - 24 - sz.width) / 2) : (bx + (bw - sz.width) / 2), y: br.minY + (br.height - sz.height) / 2), withAttributes: attrs)
        (item.0 as NSString).draw(at: NSPoint(x: cx + 12, y: cy + 120), withAttributes: [.font: NSFont.systemFont(ofSize: 12), .foregroundColor: NSColor.white])
    }
    img.unlockFocus()
    if let tiff = img.tiffRepresentation, let rep = NSBitmapImageRep(data: tiff), let png = rep.representation(using: .png, properties: [:]) {
        try? png.write(to: URL(fileURLWithPath: outDir + "/overhead_new8.png"))
    }
}

// Test interactive send + input + resize to minimum width
tc.bubbleSkin = ""
tc.bubbleStyle = "bub_cat"
tc.refreshChatAppearance()
let beforeCount = tc.chatHistory.count
if let inp = tc.chatInput {
    inp.stringValue = "快考试了好紧张，陪我加油"
    tc.sendChatFromInput()
}
assert(tc.chatHistory.count == beforeCount + 1, "user message appended immediately")
assert(tc.chatInput?.stringValue == "", "input not cleared")
snapshot("chat_typing_state")
let deadline = Date().addingTimeInterval(15)
while tc.chatPendingCount > 0 && Date() < deadline {
    RunLoop.main.run(until: Date(timeIntervalSinceNow: 0.1))
}
assert(tc.chatPendingCount == 0, "pending count cleared")
assert(tc.chatHistory.count == beforeCount + 2, "reply appended after async finish")
snapshot("chat_after_send")

if let cwRoot = cw.contentView {
    cwRoot.setFrameSize(NSSize(width: 400, height: 500))
    cw.setContentSize(NSSize(width: 400, height: 500))
    root.layoutSubtreeIfNeeded()
    snapshot("chat_min_width")
}
print("CHAT_TEST_OK snapshots written to", outDir)
#elseif COPY_CHAT_TEST_HARNESS
let app = NSApplication.shared
app.setActivationPolicy(.accessory)
guard CommandLine.arguments.count > 1 else { fatalError("usage: copytest <outDir>") }
let copyOutDir = CommandLine.arguments[1]
try? FileManager.default.createDirectory(atPath: copyOutDir, withIntermediateDirectories: true)
let tc = PetController()
let framesPath = ProcessInfo.processInfo.environment["FOCUSPET_TEST_FRAMES"] ?? "/Users/qingfengjixu/Desktop/FocusPet_v0.15-像素版/desktop-pet/frames"
tc.frameDir = URL(fileURLWithPath: framesPath)
tc.defaultFrameDir = tc.frameDir
tc.bubbleSkin = ""
tc.bubbleStyle = "bub_cat"
tc.buildChatWindow()
guard let cw = tc.chatWin, let root = cw.contentView, let lv = tc.chatLogView else { fatalError("no chat window") }
cw.setFrameOrigin(NSPoint(x: -5000, y: -5000))
cw.orderFrontRegardless()

tc.chatHistory = [
    (false, "喵呜～我是" + tc.petDisplayName() + "！聊天里的每一段文字现在都可以直接用鼠标拖选，按 ⌘C 就能复制啦～"),
    (true, "今天计概复习到缓存映射，有点绕，想先把笔记里这段话存下来慢慢看"),
    (false, "当然可以呀！直接按住鼠标左键划过文字就能选中，也可以点气泡上方的「复制」，或者右键选「复制此条消息」。给你一句小结：直接映射看低位，组相联看组号，全相联靠标记位慢慢比对，别慌，我们一步一步来喵～"),
    (true, "好耶，那先复制这句鼓励我的话：认真走过的每一步都算数！"),
    (false, "认真走过的每一步都算数，你已经做得很棒啦喵～")
]
tc.chatPetName = tc.petDisplayName()
tc.chatAiReady = true
tc.updateChatSubLabel()
tc.refreshChatAppearance()
tc.renderChatLog()

func copySnapshot(_ name: String) {
    root.layoutSubtreeIfNeeded()
    if let scroll = tc.chatScroll {
        lv.rebuild(width: scroll.contentView.bounds.width, clipH: scroll.contentView.bounds.height)
    }
    root.layoutSubtreeIfNeeded()
    RunLoop.main.run(until: Date().addingTimeInterval(0.15))
    guard let rep = root.bitmapImageRepForCachingDisplay(in: root.bounds) else { fatalError("no bitmap") }
    root.cacheDisplay(in: root.bounds, to: rep)
    if let png = rep.representation(using: .png, properties: [:]) {
        try? png.write(to: URL(fileURLWithPath: copyOutDir + "/" + name + ".png"))
    }
}

assert(lv.rows.count == 5, "expected 5 rows")
assert(lv.textView(at: 0) != nil, "text views installed")
assert(lv.copyButton(at: 0) != nil, "copy buttons installed")

// Verify geometry: copy buttons never intersect bubble rects or date pill
for (i, row) in lv.rows.enumerated() {
    if let b = lv.copyButton(at: i) {
        assert(!b.frame.intersects(row.br), "button \(i) overlaps its own bubble")
        assert(row.br.maxY + row.topExtra <= b.frame.minY + 0.01 || row.isUser, "pet button above decoration zone")
        for (j, other) in lv.rows.enumerated() where j != i {
            assert(!b.frame.intersects(other.br), "button \(i) overlaps bubble \(j)")
        }
    }
}

copySnapshot("copy_01_normal")

// Drag-style programmatic selection inside pet bubble and copy via ⌘C handler
guard let petTV = lv.textView(at: 2) else { fatalError("missing pet tv") }
_ = cw.makeFirstResponder(petTV)
let selRange = NSRange(location: 6, length: 12)
petTV.setSelectedRange(selRange)
RunLoop.main.run(until: Date().addingTimeInterval(0.2))
// Re-apply selection after any layout and scroll row 2 into visible area
if let scroll = tc.chatScroll {
    scroll.contentView.scroll(to: NSPoint(x: 0, y: max(0, lv.rows[2].br.minY - 60)))
    scroll.reflectScrolledClipView(scroll.contentView)
}
root.layoutSubtreeIfNeeded()
petTV.setSelectedRange(selRange)
assert(cw.firstResponder === petTV, "petTV is first responder, got \(String(describing: cw.firstResponder))")
assert(petTV.selectedRange().length == 12, "selection preserved")
do {
    guard let rep = root.bitmapImageRepForCachingDisplay(in: root.bounds) else { fatalError("no bitmap") }
    root.cacheDisplay(in: root.bounds, to: rep)
    if let png = rep.representation(using: .png, properties: [:]) {
        try? png.write(to: URL(fileURLWithPath: copyOutDir + "/copy_02_selection.png"))
    }
}
petTV.copy(nil)
let expectedSel = (petTV.string as NSString).substring(with: selRange)
let pbSel = NSPasteboard.general.string(forType: .string) ?? ""
assert(pbSel == expectedSel, "⌘C copy mismatch: got \(pbSel), expected \(expectedSel)")

// Per-message copy button action + 已复制 visual feedback
let row2Text = lv.rows[1].text
lv.copyRow(at: 1)
RunLoop.main.run(until: Date().addingTimeInterval(0.05))
if let scroll = tc.chatScroll {
    scroll.contentView.scroll(to: NSPoint(x: 0, y: max(0, lv.rows[1].br.minY - 90)))
    scroll.reflectScrolledClipView(scroll.contentView)
}
root.layoutSubtreeIfNeeded()
for (j, b) in (0..<5).compactMap({ lv.copyButton(at: $0) }).enumerated() { _ = j; _ = b }
assert(((lv.copyButton(at: 1)) as? BubbleCopyButton)?.copied == true, "row 1 button copied flag")
let pbRow = NSPasteboard.general.string(forType: .string) ?? ""
assert(pbRow == row2Text, "copyRow mismatch")
assert((lv.copyButton(at: 1) as? BubbleCopyButton)?.copied == true, "button shows copied state")
copySnapshot("copy_03_copied_flash")

// Copy all rows preserves chronological order and exact content
lv.copyAllRows()
let pbAll = NSPasteboard.general.string(forType: .string) ?? ""
assert(pbAll.contains("直接映射看低位") && pbAll.contains("认真走过的每一步都算数"), "copyAll content missing")
assert(pbAll.components(separatedBy: "\n").count == 5, "copyAll line count")

// Context menu items present on text view
if let tv0 = lv.textView(at: 0) {
    let ptInWin = tv0.convert(NSPoint(x: 10, y: 10), to: nil)
    if let ev = NSEvent.mouseEvent(with: .rightMouseDown, location: ptInWin, modifierFlags: [], timestamp: Date().timeIntervalSince1970, windowNumber: cw.windowNumber, context: nil, eventNumber: 1, clickCount: 1, pressure: 0.5) {
        let menu = tv0.menu(for: ev)
        let titles = menu?.items.map { $0.title } ?? []
        assert(titles.contains("复制此条消息") && titles.contains("复制全部对话"), "context menu missing items: \(titles)")
    } else { fatalError("could not create right click event") }
}

// Min width layout still clean and buttons not overlapping
cw.setContentSize(NSSize(width: 400, height: 500))
root.layoutSubtreeIfNeeded()
for (i, row) in lv.rows.enumerated() {
    if let b = lv.copyButton(at: i) {
        assert(!b.frame.intersects(row.br), "minwidth button \(i) overlaps bubble")
        for (j, other) in lv.rows.enumerated() where j != i {
            assert(!b.frame.intersects(other.br), "minwidth button \(i) overlaps bubble \(j)")
        }
    }
}
RunLoop.main.run(until: Date().addingTimeInterval(1.6))
lv.copyRow(at: 0)
RunLoop.main.run(until: Date().addingTimeInterval(0.05))
if let scroll = tc.chatScroll { scroll.contentView.scroll(to: NSPoint(x: 0, y: 0)); scroll.reflectScrolledClipView(scroll.contentView) }
copySnapshot("copy_04_min_width")

print("COPY_CHAT_TEST_OK sel=\(pbSel.count) row2=\(row2Text.count) allLines=\(pbAll.components(separatedBy: "\n").count)")
#elseif DOUBLECLICK_TEST_HARNESS
let app = NSApplication.shared
app.setActivationPolicy(.accessory)
let tc = PetController()
tc.window.orderOut(nil)
let port = ProcessInfo.processInfo.environment["FOCUSPET_SERVER_PORT"] ?? "8765"
let expectedURL = "http://127.0.0.1:\(port)/index.html"
var openedURLs: [String] = []
tc.webOpener = { url in openedURLs.append(url.absoluteString) }

func fakeMouse(_ type: NSEvent.EventType, _ clickCount: Int) -> NSEvent {
    NSEvent.mouseEvent(with: type, location: NSPoint(x: 60, y: 60), modifierFlags: [], timestamp: Date().timeIntervalSince1970, windowNumber: tc.window.windowNumber, context: nil, eventNumber: Int(Date().timeIntervalSince1970 * 1000), clickCount: clickCount, pressure: 1.0)!
}

if let pv = tc.petView {
    pv.mouseDown(with: fakeMouse(.leftMouseDown, 1))
    pv.mouseUp(with: fakeMouse(.leftMouseUp, 1))
    assert(openedURLs.isEmpty, "single click must not open web")
    assert(tc.pose == .touch, "single click keeps touch reaction")

    openedURLs.removeAll()
    pv.mouseDown(with: fakeMouse(.leftMouseDown, 2))
    pv.mouseUp(with: fakeMouse(.leftMouseUp, 2))
    assert(openedURLs.isEmpty, "double click must not open web: \(openedURLs)")
    assert(tc.pose == .touch, "double click behaves like normal touch reaction")
}

openedURLs.removeAll()
tc.openWeb()
assert(openedURLs == [expectedURL], "menu openWeb works")
let testMenu = tc.makeMenu()
assert(testMenu.items.contains { $0.action == #selector(PetController.openWeb) }, "right-click menu keeps open item")

print("DOUBLECLICK_TEST_OK url=\(expectedURL)")
#else
let app = NSApplication.shared
app.setActivationPolicy(.accessory)
if ProcessInfo.processInfo.environment["FOCUSPET_CLOUD_TEST_ONCE"] == "1" {
    let tc = PetController()
    tc.window.orderOut(nil)
    var failed: String? = nil
    tc.lastStateMod = nil
    tc.syncFromFile(force: true)
    let env = ProcessInfo.processInfo.environment
    if let wantType = env["FOCUSPET_CLOUD_TEST_EXPECT_TYPE"], Int(wantType) != tc.livePetType {
        failed = "livePetType mismatch: got \(String(describing: tc.livePetType)) want \(wantType)"
    }
    if failed == nil, let wantId = env["FOCUSPET_CLOUD_TEST_EXPECT_ID"], tc.livePetId != wantId {
        failed = "livePetId mismatch: got \(tc.livePetId) want \(wantId)"
    }
    if failed == nil {
        let idle0 = URL(fileURLWithPath: tc.frameDir.path).appendingPathComponent("\(tc.livePetType ?? 0)_idle_0.png")
        if NSImage(contentsOf: idle0) == nil { failed = "frame idle_0 not loadable at \(idle0.path)" }
    }
    if failed == nil, let origin = tc.serverOrigin() {
        if let u = URL(string: origin + "/api/cloud-pet/state") {
            var req = URLRequest(url: u, timeoutInterval: 6)
            tc.applySessionCookie(&req)
            let done = DispatchSemaphore(value: 0)
            URLSession.shared.dataTask(with: req) { data, resp, _ in
                let code = (resp as? HTTPURLResponse)?.statusCode ?? 0
                if code != 200 || data == nil { failed = "cookie auth state status \(code)" }
                done.signal()
            }.resume()
            _ = done.wait(timeout: .now() + 8)
        }
        if failed == nil, let pid = env["FOCUSPET_CLOUD_TEST_SWITCH_PID"], !pid.isEmpty {
            var swDone = false
            var swOK = false
            tc.postDesktopSwitch(["action": "switchBuddy", "petId": pid, "uid": tc.liveUid]) { ok in
                swOK = ok
                swDone = true
            }
            let deadline = Date().addingTimeInterval(20)
            while !swDone && Date() < deadline {
                RunLoop.main.run(until: Date().addingTimeInterval(0.05))
            }
            if !swDone || !swOK { failed = "cloud switch POST failed (done=\(swDone), ok=\(swOK))" }
        }
    }
    if let f = failed {
        print("CLOUD_ONCE_FAIL " + f)
        exit(2)
    }
    print("CLOUD_ONCE_OK type=\(String(describing: tc.livePetType)) id=\(tc.livePetId) web=\(tc.webURL()?.absoluteString ?? "")")
    exit(0)
}
let controller = PetController()
app.run()
#endif
