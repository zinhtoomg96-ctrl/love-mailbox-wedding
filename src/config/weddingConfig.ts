/**
 * Client-specific wedding invitation config for Love Mailbox.
 * Swap these fields when reusing the template for a new couple.
 */

export const weddingConfig = {
  groomName: "Ko",
  brideName: "Chit",
  groomInitial: "K",
  brideInitial: "C",
  weddingDate: "2027-03-21",

  brand: {
    templateName: "Love Mailbox",
    designer: "Yuika-jp-digital invitation",
    metadataTitle: "Ko & Chit — Love Mailbox | YUIKA-JP",
    metadataDescription:
      "A burgundy mailbox wedding invitation for Ko & Chit — March 21, 2027 in Tokyo. Crafted by YUIKA-JP.",
  },

  couple: {
    groom: { en: "KO", my: "ကို", ja: "KO", formalMy: "မောင်ကို" },
    bride: { en: "CHIT", my: "ချစ်", ja: "CHIT", formalMy: "မချစ်" },
    display: {
      en: "KO & CHIT",
      my: "ကို & ချစ်",
      ja: "KO & CHIT",
      hero: "Ko & Chit",
    },
  },

  event: {
    weddingAt: "2027-03-21T17:30:00+09:00",
    rsvpDeadlineAt: "2027-02-28T23:59:59+09:00",
    arrivalTime: "5:30 PM",
    dateLine: {
      en: "21 MAR 2027",
      my: "၂၀၂၇ ခုနှစ်၊ မတ်လ ၂၁ ရက်",
      ja: "2027年3月21日",
    },
    heroDateLine: {
      en: "March 21, 2027 • Tokyo",
      my: "၂၀၂၇ ခုနှစ်၊ မတ်လ ၂၁ ရက် ၊ တိုကျို",
      ja: "2027年3月21日 • 東京",
    },
    placeLine: {
      en: "Tokyo",
      my: "တိုကျို",
      ja: "東京",
    },
    rsvpDeadlineCopy: {
      en: "Kindly submit your response by February 28, 2027",
      my: "၂၀၂၇ ခုနှစ်၊ ဖေဖော်ဝါရီလ ၂၈ ရက်နေ့ နောက်ဆုံးထား၍ ဖြည့်သွင်းပေးပါရန်",
      ja: "誠に勝手ながら 2027年2月28日 までにご返信をお願いいたします",
    },
  },

  venue: {
    name: "NEEDS青山 by T&G WEDDING",
    addressJa: "〒107-0062 東京都港区南青山4丁目9-26",
    addressEn: "Minami-Aoyama 4-9-26, Minato-ku, Tokyo 107-0062",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=NEEDS%E9%9D%92%E5%B1%B1+by+T%26G+WEDDING+%E6%9D%B1%E4%BA%AC%E9%83%BD%E6%B8%AF%E5%8C%BA%E5%8D%97%E9%9D%92%E5%B1%B14%E4%B8%81%E7%9B%AE9-26",
    transport: {
      en: "Nearest station: Omotesando (Ginza / Hanzomon / Chiyoda lines) — Exit A4, about 4 minutes on foot.",
      my: "အနီးဆုံးဘူတာ - Omotesando (Ginza / Hanzomon / Chiyoda) — Exit A4 မှ လမ်းလျှောက် ၄ မိနစ်ခန့်။",
      ja: "最寄駅：表参道駅（銀座線・半蔵門線・千代田線）A4出口より徒歩約4分。",
    },
  },

  families: {
    groomParents: {
      en: "U --- & Daw --- (Dala Township, Yangon)",
      my: "ရန်ကုန်တိုင်းဒေသကြီး၊ ဒလမြို့နယ်နေ\nဦး--- နှင့် ဒေါ် ---",
    },
    brideParents: {
      en: "U --- & Daw --- (Thanlyin Township, Yangon)",
      my: "ရန်ကုန်တိုင်းဒေသကြီး၊ သန်လျင်မြို့နယ်နေ\nဦး--- နှင့် ဒေါ် ---",
    },
  },

  rsvp: {
    localStorageKey: "yuika_love_mailbox_rsvp_v1",
    wishesStorageKey: "yuika_love_mailbox_wishes_v1",
  },

  assets: {
    opening: "/images/opening.jpeg",
    hero: "/images/hero.jpeg",
    introRef: "/images/intro-ref.png",
    coupleCutout: "/images/couple-cutout.png",
    invitation: "/images/invitation-ornate.jpeg",
    invitationOrnate: "/images/invitation-ornate.jpeg",
    venue: "/images/venue.png",
    countdown: "/images/time.jpeg",
    envelopeOpen: "/videos/envelope-open.mp4",
    music: "/audio/bgm.mp3",
    gallery: [
      "/images/gallery/01.jpeg",
      "/images/gallery/02.jpeg",
      "/images/gallery/03.jpg",
      "/images/gallery/04.jpg",
      "/images/gallery/05.jpg",
      "/images/gallery/06.jpg",
      "/images/gallery/07.jpg",
    ],
  },

  opening: {
    failsafeMs: 9000,
    crossfadeMs: 800,
    playbackRate: 1.35,
    musicVolume: 0.65,
  },
} as const;

export const FORMAL_MY = `${weddingConfig.families.groomParents.my}
တို့၏သား
${weddingConfig.couple.groom.formalMy}
နှင့်
${weddingConfig.families.brideParents.my}
တို့၏သမီး
${weddingConfig.couple.bride.formalMy}
တို့၏
မင်္ဂလာပွဲသို့ ကြွရောက်
ချီးမြှင့်ပေးပါရန်
ခင်မင်ရင်းနှီးစွာ
ဖိတ်ကြားအပ်ပါသည်။`;

export const FORMAL_JA = `謹啓

皆様におかれましては
ますますご清祥のことと
お慶び申し上げます

このたび ${weddingConfig.couple.groom.ja} と ${weddingConfig.couple.bride.ja} は
結婚することになりました
つきましては 日頃お世話になっております皆様に
感謝を込めて ささやかな小宴を
催したく存じます

ご多用中 誠に恐縮ではございますが
ぜひご出席をいただきたく
ご案内申し上げます

謹白
${weddingConfig.couple.display.ja}`;

export const FORMAL_EN = `Together with their families,
${weddingConfig.families.groomParents.en}
and
${weddingConfig.families.brideParents.en}
cordially request the honor of your presence
at the wedding celebration of
${weddingConfig.couple.groom.formalMy} and ${weddingConfig.couple.bride.formalMy}
${weddingConfig.couple.display.en}`;

export type WeddingConfig = typeof weddingConfig;
