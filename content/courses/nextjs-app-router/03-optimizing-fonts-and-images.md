---
title: Font နှင့် ပုံတွေကို Optimize လုပ်ခြင်း (Optimizing Fonts and Images)
summary: next/font ဖြင့် layout shift မဖြစ်အောင် custom font များ ထည့်သွင်းခြင်းနှင့် next/image ဖြင့် desktop/mobile hero image များကို optimize လုပ်ခြင်း။
minutes: 20
objectives:
  - next/font ကိုသုံးပြီး layout shift ကင်းစွာ primary နှင့် secondary font များ ထည့်သွင်းခြင်း
  - font optimization နှင့် Cumulative Layout Shift (CLS) ဆက်စပ်ပုံကို နားလည်ခြင်း
  - next/image <Image> component ဖြင့် desktop နှင့် mobile hero image များကို responsive ပြသခြင်း
---

[မူရင်း Next.js Learn အခန်း 03](https://nextjs.org/learn/dashboard-app/optimizing-fonts-images)

ပြီးခဲ့တဲ့ အခန်းမှာ Next.js application ကို ဘယ်လို styling လုပ်ရမလဲဆိုတာ လေ့လာခဲ့ပြီးပါပြီ။ အခု custom font တစ်ခုနဲ့ hero image တစ်ပုံ ထပ်ထည့်ပြီး home page ကို ဆက်လက်ပြင်ဆင်ကြည့်ရအောင်။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

`next/font` နဲ့ custom font တွေ ဘယ်လို ထည့်မလဲ။

`next/image` နဲ့ ပုံတွေ ဘယ်လို ထည့်မလဲ။

Next.js မှာ font တွေနဲ့ ပုံတွေကို ဘယ်လို optimize လုပ်သလဲ။

## Font တွေကို ဘာကြောင့် optimize လုပ်ရသလဲ။ (Why optimize fonts?)

Website တစ်ခုရဲ့ ဒီဇိုင်းပိုင်းမှာ font တွေက အရေးပါတဲ့ အခန်းကဏ္ဍကနေ ပါဝင်ပါတယ်။ ဒါပေမယ့် ကိုယ့် project ထဲမှာ custom font တွေ သုံးတဲ့အခါ အဲဒီ font ဖိုင် (file) တွေကို fetch လုပ်ပြီး load တင်ပေးရတာမျိုး ရှိနေရင် စွမ်းဆောင်ရည် (performance) ကို ထိခိုက်နိုင်ပါတယ်။

[Cumulative Layout Shift](https://vercel.com/blog/how-core-web-vitals-affect-seo) ဆိုတာ website တစ်ခုရဲ့ စွမ်းဆောင်ရည်နဲ့ အသုံးပြုသူအတွေ့အကြုံ (user experience) ကို အကဲဖြတ်ဖို့ Google က သုံးတဲ့ တိုင်းတာချက် (metric) တစ်ခု ဖြစ်ပါတယ်။ Font တွေနဲ့ ပတ်သက်ရင် browser က စစချင်းမှာ စာသားတွေကို fallback font ဒါမှမဟုတ် system font နဲ့ အရင် render လုပ်ပြထားပြီး၊ custom font ကို load လုပ်ပြီးသွားမှ အစားထိုး ပြောင်းလဲလိုက်တဲ့အခါ layout shift ဖြစ်တတ်ပါတယ်။ အဲဒီလို ပြောင်းလဲလိုက်တာကြောင့် စာလုံးအရွယ်အစား၊ အကွာအဝေး ဒါမှမဟုတ် layout တွေ ပြောင်းသွားပြီး ဘေးပတ်လည်က element တွေ နေရာရွေ့သွားစေနိုင်ပါတယ်။

![စာမျက်နှာ စတင် load လုပ်ချိန်နဲ့ နောက်ပိုင်း custom font ကို load လုပ်ပြီးချိန်မှာ layout shift ဖြစ်သွားတာကို ပြထားတဲ့ နမူနာ UI ပုံ။](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Ffont-layout-shift.png&w=3840&q=75)

`next/font` module ကို သုံးတဲ့အခါ Next.js က application ထဲက font တွေကို အလိုအလျောက် optimize လုပ်ပေးပါတယ်။ Build time မှာပဲ font ဖိုင်တွေကို download ဆွဲထားပြီး တခြား static asset တွေနဲ့အတူ host လုပ်ထားပေးတာ ဖြစ်ပါတယ်။ ဆိုလိုတာက user တစ်ယောက် ကိုယ့် application ကို ဝင်ကြည့်တဲ့အခါ စွမ်းဆောင်ရည်ကို ထိခိုက်စေမယ့် font အတွက် အပို network request တွေ ထပ်ပို့စရာ မလိုတော့ပါဘူး။

> [!teaching] 📘 Font တွေကို ဘာကြောင့် optimize လုပ်ရသလဲ။
> **အဓိကအချက်:** Website တစ်ခုရဲ့ ဒီဇိုင်းမှာ font တွေက အရေးကြီးတဲ့ အခန်းကဏ္ဍကနေ ပါဝင်ပေမယ့် custom font တွေကို network ကနေ fetch လုပ်ပြီး load တင်ရတဲ့အခါ စွမ်းဆောင်ရည် (performance) နဲ့ မြင်ကွင်းတည်ငြိမ်မှုကို ထိခိုက်စေနိုင်ပါတယ်။ Next.js ရဲ့ `next/font` module က build time မှာပဲ font ဖိုင် (file) တွေကို ကြိုတင် download ဆွဲပြီး တခြား static asset တွေနဲ့အတူ host လုပ်ပေးတာကြောင့် user ဝင်ကြည့်ချိန်မှာ font အတွက် အပို network request တွေ ထပ်လုပ်စရာ မလိုတော့ပါဘူး။
>
> **ဘာကြောင့်လိုသလဲ:** Font တွေကို optimize မလုပ်ထားရင် browser က စာမျက်နှာကို စတင်ပြသချိန်မှာ fallback font ဒါမှမဟုတ် system font နဲ့ အရင် render လုပ်ထားရပြီး custom font ကို load လုပ်ပြီးသွားမှ ချက်ချင်း အစားထိုးပြောင်းလဲပစ်ရပါတယ်။ အဲဒီလို ပြောင်းလဲလိုက်တဲ့အခါ စာလုံးအရွယ်အစား၊ အကွာအဝေးနဲ့ layout တွေ ပြောင်းသွားပြီး ဘေးပတ်လည်က element တွေ နေရာရွေ့သွားတဲ့ layout shift ဖြစ်ပေါ်တတ်ပါတယ်။ ဒါဟာ Google က website ရဲ့ စွမ်းဆောင်ရည်နဲ့ အသုံးပြုသူအတွေ့အကြုံ (user experience) ကို အကဲဖြတ်ရာမှာ သုံးတဲ့ Cumulative Layout Shift တိုင်းတာချက် (metric) ကို ထိခိုက်စေနိုင်တာမို့ font optimization က မရှိမဖြစ် လိုအပ်တာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** ပုံမှန်အခြေအနေမှာ layout shift ဖြစ်ပုံနဲ့ `next/font` က ဖြေရှင်းပုံကို အောက်ပါအဆင့်တွေအတိုင်း နှိုင်းယှဉ်ကြည့်နိုင်ပါတယ်။
> 1. ပုံမှန် custom font fetch လုပ်ရတဲ့အခါ browser က fallback ဒါမှမဟုတ် system font နဲ့ စာသားကို အရင် render လုပ်ပြထားပြီး custom font ရောက်လာချိန်မှ အစားထိုးလိုက်တာကြောင့် စာလုံးအရွယ်အစားနဲ့ layout တွေ ပြောင်းသွားပါတယ်။
> 2. `next/font` module ကို သုံးလိုက်တဲ့အခါမှာတော့ Next.js က application ကို build လုပ်တဲ့အချိန် (build time) မှာကတည်းက font ဖိုင်တွေကို download ဆွဲယူထားလိုက်ပါတယ်။
> 3. အဲဒီနောက် application ရဲ့ တခြား static asset တွေနဲ့အတူ တစ်နေရာတည်းမှာ host လုပ်ထားပေးတာကြောင့် user ဝင်ကြည့်ချိန်မှာ font အတွက် အပို network request ထပ်ပို့ဖို့ မလိုဘဲ စွမ်းဆောင်ရည် ထိခိုက်မှုနဲ့ layout shift ကို ရှောင်ရှားနိုင်ပါတယ်။
>
> ```mermaid
> flowchart LR
>     A["စာမျက်နှာ စတင် render လုပ်"] --> B["Fallback သို့မဟုတ် System font ပြ"]
>     B --> C["Custom font ကို load လုပ်ပြီး"]
>     C --> D["Font အစားထိုး ပြောင်းလဲ"]
>     D --> E["စာလုံးနဲ့ Layout ပြောင်းပြီး နေရာရွေ့"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင်တစ်ခုမှာ မီနူးစာအုပ်ကို ကြိုတင်ပုံနှိပ်ပြင်ဆင်ထားတာနဲ့ တူပါတယ်။ ဧည့်သည်စားပွဲပေါ် ထိုင်ပြီးမှ မီနူးစာအုပ်အသစ်ကို အပြင်ဆိုင်ကနေ ပြေးဝယ်ပြီး လဲပေးနေရရင် စားပွဲပေါ်က ပန်းကန်တွေ နေရာရွှေ့ရ၊ စောင့်ရနဲ့ အဆင်မပြေ ဖြစ်တတ်ပါတယ်။ ဆိုင်မဖွင့်ခင်ကတည်းက မီနူးစာအုပ်ကို ဆိုင်ထဲမှာ အသင့်ပြင်သိမ်းထားလိုက်ရင်တော့ ဧည့်သည်ရောက်တာနဲ့ ချက်ချင်း ချပေးနိုင်သလိုမျိုးပါပဲ။
>
> **သတိပြုရန်:** Custom font တွေကို runtime မှာ network ကနေ သီးခြား fetch လုပ်နေရသရွေ့ စွမ်းဆောင်ရည်ကို ထိခိုက်စေနိုင်တာကို သတိထားရပါမယ်။ `next/font` module ကို သုံးမှသာ build time မှာ static asset အဖြစ် ထည့်သွင်းသိမ်းဆည်းပေးတာ ဖြစ်ပါတယ်။
>
> > [!question]- Browser က fallback font ကနေ custom font ကို ပြောင်းလိုက်တဲ့အခါ ဘာကြောင့် layout shift ဖြစ်ရတာလဲ။
> > **အဖြေ:** Fallback font နဲ့ custom font တို့ရဲ့ စာလုံးအရွယ်အစား၊ အကွာအဝေးတွေ မတူညီနိုင်တာကြောင့် browser က စာသားကို အစားထိုးပြောင်းလဲလိုက်တဲ့အခါ layout ပြောင်းသွားပြီး ဘေးပတ်လည်က element တွေ နေရာရွေ့သွားလို့ ဖြစ်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Next.js က font တွေကို ဘယ်လို optimize လုပ်သလဲ။

A

စွမ်းဆောင်ရည်ကို ပိုကောင်းစေတဲ့ အပို network request တွေ ဖြစ်ပေါ်စေပါတယ်။

B

Custom font တွေအားလုံးကို ပိတ်ပစ်လိုက်ပါတယ်။

C

Runtime မှာ font တွေအားလုံးကို preload လုပ်ပေးပါတယ်။

D

အပို network request တွေ မရှိစေဖို့ font ဖိုင်တွေကို တခြား static asset တွေနဲ့အတူ host လုပ်ထားပေးပါတယ်။

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** D — `next/font` module ကို သုံးတဲ့အခါ Next.js က build time မှာပဲ font ဖိုင်တွေကို download ဆွဲပြီး application ရဲ့ တခြား static asset တွေနဲ့အတူ host လုပ်ထားပေးပါတယ်။ ဒါကြောင့် user ဝင်ကြည့်ချိန်မှာ font အတွက် အပို network request တွေ ထပ်ပို့စရာ မလိုတော့ဘဲ စွမ်းဆောင်ရည် ထိခိုက်မှု မရှိအောင် ကာကွယ်ပေးနိုင်ပါတယ်။

## Primary font ထည့်သွင်းခြင်း (Adding a primary font)

ဒါ ဘယ်လို အလုပ်လုပ်သလဲဆိုတာ မြင်ရအောင် application ထဲကို custom Google font တစ်ခု ထည့်ကြည့်ရအောင်။

`/app/ui` folder ထဲမှာ `fonts.ts` ဆိုတဲ့ ဖိုင်အသစ်တစ်ခု ဖန်တီးပါ။ Application တစ်ခုလုံးမှာ သုံးမယ့် font တွေကို ဒီဖိုင်ထဲမှာ သိမ်းထားမှာ ဖြစ်ပါတယ်။

`next/font/google` module ကနေ `Inter` font ကို import လုပ်ပါ - ဒါက ကိုယ့်ရဲ့ primary font ဖြစ်ပါလိမ့်မယ်။ ပြီးရင် ဘယ် [subset](https://fonts.google.com/knowledge/glossary/subsetting) ကို load လုပ်ချင်သလဲဆိုတာ သတ်မှတ်ပေးပါ။ ဒီနေရာမှာတော့ `'latin'` ကို သုံးပါမယ်:

/app/ui/fonts.ts

```ts
import { Inter } from 'next/font/google';
 
export const inter = Inter({ subsets: ['latin'] });
```

နောက်ဆုံးအနေနဲ့ `/app/layout.tsx` ထဲက `<body>` element မှာ အဲဒီ font ကို ထည့်ပေးပါ:

/app/layout.tsx

```tsx
import '@/app/ui/global.css';
import { inter } from '@/app/ui/fonts';
 
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
```

`<body>` element မှာ `Inter` ကို ထည့်လိုက်ခြင်းအားဖြင့် application တစ်ခုလုံးမှာ အဲဒီ font သက်ရောက်သွားမှာ ဖြစ်ပါတယ်။ ဒီနေရာမှာ font ကို ပိုချောမွေ့စေတဲ့ Tailwind ရဲ့ [`antialiased`](https://tailwindcss.com/docs/font-smoothing) class ကိုပါ ထည့်ပေးထားပါတယ်။ ဒီ class ကို မဖြစ်မနေ သုံးဖို့ မလိုပေမယ့် သုံးလိုက်ရင် ပိုပြီး သပ်ရပ်လှပစေပါတယ်။

Browser ကို သွားပြီး dev tools ကို ဖွင့်ကာ `body` element ကို ရွေးကြည့်ပါ။ Styles အောက်မှာ `Inter` နဲ့ `Inter_Fallback` တို့ သက်ရောက်နေတာကို တွေ့ရပါလိမ့်မယ်။

> [!teaching] 📘 Primary font ထည့်သွင်းခြင်း
> **အဓိကအချက်:** Next.js application တစ်ခုလုံးမှာ အဓိကအသုံးပြုမယ့် primary font ကို ထည့်သွင်းဖို့အတွက် `/app/ui/fonts.ts` လို သီးသန့်ဖိုင်တစ်ခုထဲမှာ `next/font/google` ကနေ font ကို import လုပ်သတ်မှတ်ပြီး `/app/layout.tsx` ထဲက `<body>` element မှာ ချိတ်ဆက်ပေးရပါတယ်။ အဲဒီလို `<body>` မှာ ထည့်ပေးလိုက်ခြင်းအားဖြင့် application တစ်ခုလုံးအပေါ်မှာ အဲဒီ font အလိုအလျောက် သက်ရောက်သွားစေပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Application ထဲက စာမျက်နှာတိုင်း၊ component တိုင်းမှာ primary font ကို တစ်နေရာစီ လိုက်ထည့်နေမယ့်အစား `fonts.ts` ထဲမှာ စုစည်းသတ်မှတ်ထားပြီး `<body>` element တစ်ခုတည်းမှာ ထည့်ပေးလိုက်တာက code ကို သပ်ရပ်စေပြီး စီမံခန့်ခွဲရ ပိုလွယ်ကူစေပါတယ်။ ဒါ့အပြင် subset ကို `'latin'` လို တိတိကျကျ ရွေးချယ်သတ်မှတ်ပေးခြင်းအားဖြင့် လိုအပ်တဲ့ စာလုံးအစုအဝေးကိုပဲ load လုပ်နိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Primary font ထည့်သွင်းပုံ အဆင့်ဆင့်က အောက်ပါအတိုင်း ဖြစ်ပါတယ်။
> 1. `/app/ui` folder ထဲမှာ application တစ်ခုလုံးသုံးမယ့် font တွေကို စုစည်းသိမ်းဆည်းဖို့ `fonts.ts` ဖိုင်အသစ်ကို အရင်ဆုံး ဖန်တီးပါတယ်။
> 2. `next/font/google` module ကနေ `Inter` font ကို import လုပ်ပြီး ကိုယ် load လုပ်ချင်တဲ့ `'latin'` subset ကို သတ်မှတ်ပေးပါတယ်။
> 3. ပြီးရင် `/app/layout.tsx` ဖိုင်ထဲက `<body>` element မှာ `Inter` font နဲ့အတူ font ကို ပိုမိုချောမွေ့သပ်ရပ်စေတဲ့ Tailwind ရဲ့ `antialiased` class ကိုပါ ထည့်သွင်းအသုံးပြုပါတယ်။
> 4. နောက်ဆုံးမှာ browser dev tools ကို ဖွင့်ပြီး `body` element ကို ရွေးကြည့်လိုက်ရင် styles အောက်မှာ `Inter` နဲ့ `Inter_Fallback` တို့ သက်ရောက်နေတာကို တွေ့မြင်ရမှာ ဖြစ်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** အိမ်တစ်အိမ်လုံးမှာ တူညီတဲ့ မီးအလင်းရောင်ရဖို့ အခန်းတိုင်းကို ဓာတ်မီးတစ်လက်စီ လိုက်ထွန်းမနေဘဲ အိမ်မကြီးရဲ့ ပင်မမီးခလုတ်ခုံကနေ မီးလုံးအမျိုးအစား တစ်ခါတည်း တပ်ဆင်ဖွင့်လိုက်တာနဲ့ တူပါတယ်။ `<body>` element မှာ `Inter` ကို ထည့်လိုက်တာဟာ စာမျက်နှာအားလုံးဆီ အလိုအလျောက် ရောက်ရှိသွားစေတဲ့ ပင်မခလုတ်နဲ့ အတူတူပါပဲ။
>
> **သတိပြုရန်:** Tailwind ရဲ့ `antialiased` class ဟာ မဖြစ်မနေ ထည့်ရမယ့် class တစ်ခု မဟုတ်ပေမယ့် font ကို ပိုချောမွေ့သပ်ရပ်စေဖို့ ထည့်သုံးပေးထားတာ ဖြစ်ပါတယ်။ ဒါ့အပြင် dev tools ထဲမှာ `Inter` တင်မကဘဲ `Inter_Fallback` ပါ တွဲတွေ့ရမှာဖြစ်ပြီး အဲဒါက Next.js က fallback font ကို စနစ်တကျ တွဲဖက်ပြင်ဆင်ပေးထားတာကြောင့် ဖြစ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `Inter` font ကို `<body>` မှာ ထည့်ပြီးတဲ့အခါ browser ကို ဖွင့်ပြီး dev tools ထဲက `body` element ကို ရွေးကြည့်ပါ။ Styles အောက်မှာ `Inter` နဲ့ `Inter_Fallback` နှစ်ခုလုံး ဝင်နေပြီလားဆိုတာ ကိုယ်တိုင် စစ်ဆေးကြည့်ပါ။
>
> > [!question]- Inter font ကို /app/page.tsx အစား /app/layout.tsx ထဲက `<body>` element မှာ ဘာကြောင့် ထည့်ပေးရတာလဲ။
> > **အဖြေ:** `<body>` element မှာ ထည့်ပေးလိုက်ခြင်းအားဖြင့် စာမျက်နှာတစ်ခုတည်းမှာတင် မကဘဲ application တစ်ခုလုံးအပေါ်မှာ `Inter` font အလိုအလျောက် သက်ရောက်သွားစေဖို့ ဖြစ်ပါတယ်။

## လေ့ကျင့်ခန်း: Secondary font ထည့်သွင်းခြင်း (Practice: Adding a secondary font)

Application ထဲက သတ်မှတ်ထားတဲ့ element တွေမှာလည်း font တွေကို သီးသန့် ထည့်သွင်းနိုင်ပါတယ်။

အခု ကိုယ်တိုင် လုပ်ကြည့်ရမယ့် အလှည့်ပါ! `fonts.ts` ဖိုင်ထဲမှာ `Lusitana` ဆိုတဲ့ secondary font ကို import လုပ်ပြီး `/app/page.tsx` ဖိုင်ထဲက `<p>` element မှာ ထည့်ပေးပါ။ အရင်တုန်းကလို subset သတ်မှတ်ပေးရမယ့်အပြင် font **weight** အမျိုးမျိုးကိုပါ ထပ်ပြီး သတ်မှတ်ပေးရပါမယ်။ ဥပမာ `400` (normal) နဲ့ `700` (bold) တို့လိုပေါ့။

အဆင်သင့်ဖြစ်ရင် အဖြေကို ကြည့်ဖို့ အောက်က code snippet ကို ချဲ့ကြည့်ပါ။
> **အရိပ်အမြွက် (Hint) များ:**
> 
> - Font မှာ ဘယ် weight option တွေ ထည့်ပေးရမလဲ မသေချာရင် code editor ထဲက TypeScript error တွေကို စစ်ကြည့်ပါ။
> - ဘယ် option တွေ ရနိုင်သလဲဆိုတာ ကြည့်ဖို့ [Google Fonts](https://fonts.google.com/) website ကို သွားပြီး `Lusitana` ကို ရှာကြည့်ပါ။
> - [Font အများအပြား ထည့်သွင်းခြင်း](https://nextjs.org/docs/app/building-your-application/optimizing/fonts#using-multiple-fonts) နဲ့ [option စာရင်းအပြည့်အစုံ](https://nextjs.org/docs/app/api-reference/components/font#font-function-arguments) အတွက် documentation ကို ကြည့်ပါ။


> [!tip]- အဖြေကြည့်ရန် (Solution)
> /app/ui/fonts.ts
> ```
> import { Inter, Lusitana } from 'next/font/google';
>  
> export const inter = Inter({ subsets: ['latin'] });
>  
> export const lusitana = Lusitana({
>   weight: ['400', '700'],
>   subsets: ['latin'],
> });
> ```
> /app/page.tsx
> ```
> import AcmeLogo from '@/app/ui/acme-logo';
> import { ArrowRightIcon } from '@heroicons/react/24/outline';
> import Link from 'next/link';
> import { lusitana } from '@/app/ui/fonts';
>  
> export default function Page() {
>   return (
>     // ...
>     <p
>       className={`${lusitana.className} text-xl text-gray-800 md:text-3xl md:leading-normal`}
>     >
>       <strong>Welcome to Acme.</strong> This is the example for the{' '}
>       <a href="https://nextjs.org/learn/" className="text-blue-500">
>         Next.js Learn Course
>       </a>
>       , brought to you by Vercel.
>     </p>
>     // ...
>   );
> }
> ```

နောက်ဆုံးအနေနဲ့ `<AcmeLogo />` component မှာလည်း Lusitana ကို သုံးထားပါတယ်။ Error မတက်အောင် comment ပိတ်ထားခဲ့တာဖြစ်လို့ အခု ပြန်ဖွင့် (uncomment လုပ်) ပေးလို့ ရပါပြီ:

/app/page.tsx

```tsx
// ...
 
export default function Page() {
  return (
    <main className="flex min-h-screen flex-col p-6">
      <div className="flex h-20 shrink-0 items-end rounded-lg bg-blue-500 p-4 md:h-52">
        <AcmeLogo />
        {/* ... */}
      </div>
    </main>
  );
}
```

ကောင်းပါပြီ၊ ကိုယ့် application ထဲကို custom font နှစ်မျိုး ထည့်ပြီးသွားပါပြီ! နောက်တစ်ဆင့်အနေနဲ့ home page မှာ hero image တစ်ပုံ ထပ်ထည့်ကြည့်ရအောင်။

> [!teaching] 📘 လေ့ကျင့်ခန်း: Secondary font ထည့်သွင်းခြင်း
> **အဓိကအချက်:** Application တစ်ခုလုံးအတွက် primary font ထားရှိသလိုမျိုး သတ်မှတ်ထားတဲ့ element တွေအတွက်ပဲ secondary font တွေကို ထပ်မံထည့်သွင်းနိုင်ပါတယ်။ ဒီလေ့ကျင့်ခန်းမှာ `Lusitana` font ကို subset အပြင် font weight တွေနဲ့ပါ သတ်မှတ်ပြီး `/app/page.tsx` ထဲက `<p>` element မှာ သီးသန့်အသုံးပြုကြည့်ရမှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Design တစ်ခုမှာ စာကိုယ်အတွက် primary font ကို သုံးပြီး တချို့စာပိုဒ်တွေ ဒါမှမဟုတ် component တွေမှာတော့ ထူးခြားပေါ်လွင်တဲ့ secondary font ကို တွဲဖက်အသုံးပြုရလေ့ ရှိပါတယ်။ Font တိုင်းမှာ ပါဝင်တဲ့ font weight (စာလုံးအထူအပါး) တွေ မတူညီတာကြောင့် ကိုယ်သုံးမယ့် weight တွေကိုပါ တိတိကျကျ ရွေးချယ်သတ်မှတ်ပေးဖို့ လိုအပ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** ဒီလေ့ကျင့်ခန်းကို ဖြေရှင်းဖို့ အောက်ပါ ချဉ်းကပ်နည်းအဆင့်တွေအတိုင်း စဉ်းစားလုပ်ဆောင်ကြည့်ပါ။
> 1. ပထမဦးစွာ `/app/ui/fonts.ts` ဖိုင်ထဲမှာ `Inter` ကို import လုပ်ခဲ့တဲ့ ပုံစံအတိုင်း `Lusitana` font ကို ထပ်မံ import လုပ်ပြီး export ပေးဖို့ ပြင်ဆင်ပါ။
> 2. `Lusitana` ကို သတ်မှတ်တဲ့အခါ `'latin'` subset အပြင် font weight အမျိုးမျိုး (ဥပမာ normal အတွက် `400` နဲ့ bold အတွက် `700`) ကိုပါ ထည့်သွင်းပေးဖို့ မမေ့ပါနဲ့။
> 3. ဘယ် weight option တွေ ပေးရမလဲ မသေချာရင် code editor ထဲမှာ ပြနေတဲ့ TypeScript error ကို စစ်ကြည့်တာ ဒါမှမဟုတ် Google Fonts website မှာ `Lusitana` ကို ရှာပြီး ရနိုင်တဲ့ option တွေကို ကြည့်တာမျိုး လုပ်နိုင်ပါတယ်။
> 4. ပြီးရင် `/app/page.tsx` ထဲကို `Lusitana` ကို import လုပ်ပြီး `<p>` element မှာ ထည့်ပေးပါ။ နောက်ဆုံးအနေနဲ့ `Lusitana` ကို သုံးထားလို့ comment ပိတ်ထားခဲ့တဲ့ `<AcmeLogo />` component ကိုပါ uncomment ပြန်ဖွင့်ပေးဖို့ လိုပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာစီစာရိုက်လုပ်တဲ့အခါ စာပိုဒ်အားလုံးကို ရိုးရိုးခဲတံတစ်ချောင်းတည်းနဲ့ ရေးထားပြီး အရေးကြီးစာသားတချို့ကိုပဲ အထူအပါးရွေးလို့ရတဲ့ မင်တံအထူးတစ်ချောင်း ထပ်ဝယ်ပြီး ရေးခြယ်သလိုပါပဲ။ အဲဒီမင်တံမှာလည်း ခပ်ပါးပါး (`400`) နဲ့ ခပ်ထူထူ (`700`) ဆိုပြီး ကိုယ်သုံးမယ့် အရွယ်အစားကိုပဲ ရွေးယူသွားတဲ့ သဘော ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** Font တိုင်းမှာ ရနိုင်တဲ့ weight option တွေ မတူညီကြပါဘူး။ `Lusitana` လို font မျိုးမှာ weight option မထည့်ပေးမိရင် TypeScript error တက်နိုင်သလို `<AcmeLogo />` component ကို uncomment ပြန်မဖွင့်မိရင်လည်း logo ပေါ်မလာဘဲ ကျန်နေနိုင်တာကို သတိပြုပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** အဖြေ code ကို ချက်ချင်း ချဲ့မကြည့်သေးဘဲ `fonts.ts` ထဲမှာ `Lusitana` ကို `400` နဲ့ `700` weight တွေနဲ့ အရင်ထည့်ကြည့်ပါ။ Error တက်လာရင် editor ထဲက TypeScript error message ကို ဖတ်ပြီး ကိုယ်တိုင် ပြင်ဆင်ကြည့်ပြီးမှ `<p>` element နဲ့ `<AcmeLogo />` ကို စမ်းသပ်ပါ။
>
> > [!question]- Lusitana font ကို ထည့်သွင်းတဲ့အခါ subset အပြင် font weight တွေကိုပါ ဘာကြောင့် ထပ်ပြီး သတ်မှတ်ပေးရတာလဲ။
> > **အဖြေ:** ကိုယ်အသုံးပြုမယ့် `400` (normal) နဲ့ `700` (bold) လို စာလုံးအထူအပါးပုံစံတွေကို တိတိကျကျ load လုပ်နိုင်ဖို့နဲ့ TypeScript က လိုအပ်တဲ့ option တွေကို ပြည့်စုံအောင် သတ်မှတ်ပေးဖို့ ဖြစ်ပါတယ်။

## ပုံတွေကို ဘာကြောင့် optimize လုပ်ရသလဲ။ (Why optimize images?)

Next.js က ပုံတွေလိုမျိုး **static asset** တွေကို အပေါ်ဆုံးအဆင့် [`/public`](https://nextjs.org/docs/app/building-your-application/optimizing/static-assets) folder အောက်ကနေ ထုတ်ပေး (serve လုပ်) နိုင်ပါတယ်။ `/public` ထဲက ဖိုင်တွေကို application ထဲမှာ ညွှန်းဆို အသုံးပြုလို့ ရပါတယ်။

သာမန် HTML နဲ့ဆိုရင် ပုံတစ်ပုံကို အောက်ပါအတိုင်း ထည့်ရမှာ ဖြစ်ပါတယ်:

```html
<img
  src="/hero.png"
  alt="Screenshots of the dashboard project showing desktop version"
/>
```

ဒါပေမယ့် ဒီလိုလုပ်ခြင်းက အောက်ပါအချက်တွေကို ကိုယ်တိုင် (manual) လုပ်ဆောင်ရမယ်လို့ ဆိုလိုပါတယ်:

- မတူညီတဲ့ screen အရွယ်အစားတွေမှာ ပုံက responsive ဖြစ်အောင် သေချာစီမံရခြင်း။
- မတူညီတဲ့ device တွေအတွက် ပုံအရွယ်အစားတွေကို သတ်မှတ်ပေးရခြင်း။
- ပုံတွေ load လုပ်နေချိန်မှာ layout shift မဖြစ်အောင် ကာကွယ်ရခြင်း။
- User ရဲ့ viewport အပြင်ဘက်မှာ ရှိနေတဲ့ ပုံတွေကို lazy load လုပ်ပေးရခြင်း။

Image Optimization ဆိုတာ web development နယ်ပယ်မှာ သီးသန့် ကျွမ်းကျင်မှုတစ်ခုအဖြစ်တောင် သတ်မှတ်နိုင်လောက်အောင် ကျယ်ပြန့်တဲ့ ခေါင်းစဉ်တစ်ခုပါ။ ဒီ optimization တွေကို ကိုယ်တိုင် လိုက်လုပ်နေမယ့်အစား `next/image` component ကို သုံးပြီး ပုံတွေကို အလိုအလျောက် optimize လုပ်နိုင်ပါတယ်။

> [!teaching] 📘 ပုံတွေကို ဘာကြောင့် optimize လုပ်ရသလဲ။
> **အဓိကအချက်:** Next.js က အပေါ်ဆုံးအဆင့် `/public` folder အောက်မှာ ပုံတွေလို static asset တွေကို ထားရှိပြီး application ထဲကနေ ညွှန်းဆိုသုံးစွဲနိုင်အောင် ထုတ်ပေးနိုင်ပါတယ်။ ဒါပေမယ့် သာမန် HTML `<img>` tag ကိုပဲ သုံးမယ်ဆိုရင် ပုံတွေကို screen အမျိုးမျိုးနဲ့ ကိုက်ညီအောင် ညှိတာကနေ layout shift ကာကွယ်တာအထိ အကုန် ကိုယ်တိုင် manual လိုက်လုပ်နေရမှာဖြစ်လို့ `next/image` component ကို သုံးပြီး အလိုအလျောက် optimize လုပ်သင့်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Web development မှာ Image Optimization ဟာ သီးခြားကျွမ်းကျင်မှုတစ်ခုအဖြစ်တောင် သတ်မှတ်ရလောက်အောင် ကျယ်ပြန့်ပြီး အရေးကြီးတဲ့ အပိုင်းတစ်ခု ဖြစ်ပါတယ်။ ပုံတွေကို optimize မလုပ်ဘဲ HTML `<img>` နဲ့ ဒီအတိုင်း ထည့်လိုက်ရင် screen အရွယ်အစားအလိုက် ပုံအချိုးမညီတာ၊ mobile လို screen သေးတဲ့ device တွေဆီ ဖိုင်အရွယ်အစားကြီးတဲ့ ပုံတွေ ပို့မိတာ၊ ပုံ load တက်ချိန်မှာ layout shift ဖြစ်တာနဲ့ user မမြင်ရသေးတဲ့ viewport အပြင်ဘက်က ပုံတွေကိုပါ တစ်ပြိုင်တည်း load ဆွဲမိတာမျိုးတွေ ဖြစ်တတ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** ပုံတွေကို static asset အဖြစ် ထားရှိပုံနဲ့ optimize လုပ်ဖို့ လိုအပ်တဲ့ အချက်တွေကို အောက်ပါအတိုင်း နားလည်ထားနိုင်ပါတယ်။
> 1. Project ရဲ့ အပေါ်ဆုံးအဆင့် `/public` folder ထဲမှာ ပုံဖိုင်တွေကို ထည့်ထားလိုက်ရင် Next.js က application ထဲမှာ ညွှန်းဆိုသုံးနိုင်အောင် static asset တွေအဖြစ် ထုတ်ပေးပါတယ်။
> 2. သာမန် HTML `<img>` tag နဲ့ဆိုရင် screen အရွယ်အစားအမျိုးမျိုးမှာ responsive ဖြစ်အောင် စီမံတာ၊ device အလိုက် ပုံအရွယ်အစား သတ်မှတ်တာ၊ layout shift မဖြစ်အောင် ကာကွယ်တာနဲ့ user ရဲ့ viewport အပြင်ဘက်က ပုံတွေကို lazy load လုပ်တာတွေကို developer က ကိုယ်တိုင် manual လုပ်ဆောင်ရပါတယ်။
> 3. အဲဒီအစား `next/image` component ကို အသုံးပြုလိုက်ရင် အဲဒီ optimization လုပ်ငန်းစဉ်တွေကို ကိုယ်တိုင်ရေးနေစရာ မလိုဘဲ အလိုအလျောက် လုပ်ဆောင်ပေးသွားမှာ ဖြစ်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ကုန်ပစ္စည်းတွေကို ဖောက်သည်ဆီ ပို့ဆောင်ရာမှာ ကိုယ်တိုင် ထုပ်ပိုးခွဲခြမ်းပို့တာနဲ့ ပရော်ဖက်ရှင်နယ် ပို့ဆောင်ရေးဝန်ဆောင်မှုကို သုံးတာနဲ့ တူပါတယ်။ ကိုယ်တိုင်ပို့မယ်ဆိုရင် ဖောက်သည်အိမ်အကျယ်အဝန်းအလိုက် ဗူးအရွယ်ရွေးရ၊ လမ်းမှာ မကွဲအောင် ထုပ်ပိုးရ၊ လိုတဲ့အချိန်မှ ရောက်အောင် အချိန်ကိုက်ပို့ရနဲ့ အလုပ်များသလို `next/image` ကတော့ အဲဒီလုပ်ငန်းတွေအားလုံးကို အလိုအလျောက် တာဝန်ယူ စီမံပေးတဲ့ ပို့ဆောင်ရေးစနစ်လိုပါပဲ။
>
> **သတိပြုရန်:** `/public` folder ဟာ top-level မှာ ရှိရမှာဖြစ်ပြီး အဲဒီထဲက ဖိုင်တွေကို HTML `<img>` နဲ့ တိုက်ရိုက် ခေါ်သုံးလို့ ရနေပေမယ့် အဲဒီလိုသုံးရင် Next.js ရဲ့ အလိုအလျောက် image optimization အကျိုးကျေးဇူးတွေကို ရရှိမှာ မဟုတ်ပါဘူး။
>
> > [!question]- သာမန် HTML `<img>` tag ကို သုံးတဲ့အခါ developer ကိုယ်တိုင် manual လုပ်ပေးရတဲ့ image optimization အလုပ် `၄` ခုက ဘာတွေလဲ။
> > **အဖြေ:** `(၁)` Screen အရွယ်အစားအမျိုးမျိုးမှာ responsive ဖြစ်အောင် စီမံခြင်း၊ `(၂)` မတူညီတဲ့ device တွေအတွက် ပုံအရွယ်အစား သတ်မှတ်ပေးခြင်း၊ `(၃)` ပုံ load လုပ်ချိန် layout shift မဖြစ်အောင် ကာကွယ်ခြင်းနဲ့ `(၄)` Viewport အပြင်ဘက်က ပုံတွေကို lazy load လုပ်ပေးခြင်းတို့ ဖြစ်ပါတယ်။

## `<Image>` component (The `<Image>` component)

`<Image>` component က HTML `<img>` tag ကို ထပ်ဆင့်တိုးချဲ့ထားတာဖြစ်ပြီး အောက်ပါ အလိုအလျောက် image optimization လုပ်ဆောင်ချက်တွေ တစ်ပါတည်း ပါဝင်လာပါတယ်:

- ပုံတွေ load လုပ်နေချိန်မှာ layout shift မဖြစ်အောင် အလိုအလျောက် ကာကွယ်ပေးခြင်း။
- Viewport သေးတဲ့ device တွေဆီ အရွယ်အစားကြီးတဲ့ ပုံတွေ မပို့မိစေဖို့ ပုံအရွယ်အစားကို ပြန်ညှိပေးခြင်း။
- Default အနေနဲ့ ပုံတွေကို lazy load လုပ်ပေးခြင်း (viewport ထဲ ဝင်လာမှသာ ပုံကို load လုပ်ခြင်း)။
- Browser က support ပေးတဲ့အခါ [WebP](https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Image_types#webp) နဲ့ [AVIF](https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Image_types#avif_image) တို့လို ခေတ်မီ format တွေနဲ့ ပုံတွေကို ထုတ်ပေးခြင်း။

> [!teaching] 📘 `<Image>` component
> **အဓိကအချက်:** `<Image>` component ဟာ သာမန် HTML `<img>` tag ကို အခြေခံပြီး ထပ်ဆင့်တိုးချဲ့ထားတဲ့ component တစ်ခု ဖြစ်ပါတယ်။ သူ့ထဲမှာ layout shift ကာကွယ်ခြင်း၊ device အလိုက် အရွယ်အစား ချိန်ညှိပေးခြင်း၊ default lazy loading နဲ့ ခေတ်မီပုံ format တွေ ပြောင်းလဲထုတ်ပေးခြင်း စတဲ့ အလိုအလျောက် image optimization တွေ တစ်ပါတည်း ပါဝင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Website တစ်ခုမှာ စာသားတွေထက် ပုံတွေက ဖိုင်အရွယ်အစား ပိုကြီးလေ့ရှိတာကြောင့် ပုံတွေကို စနစ်တကျ မကိုင်တွယ်နိုင်ရင် viewport သေးတဲ့ device တွေမှာ ဝန်ပိတာ၊ page load ကြာတာနဲ့ မြင်ကွင်းနေရာရွေ့သွားတာတွေ ဖြစ်ပေါ်တတ်ပါတယ်။ `<Image>` component ကို သုံးခြင်းအားဖြင့် ခေတ်မီ browser တွေရဲ့ စွမ်းဆောင်ရည်အားသာချက်တွေကို အသုံးချပြီး device တိုင်းဆီ သင့်တော်တဲ့ ပုံအရွယ်အစားနဲ့ format ကိုပဲ ထိထိရောက်ရောက် ပို့ပေးနိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** `<Image>` component က အဓိက လုပ်ဆောင်ချက် `၄` မျိုးနဲ့ ပုံတွေကို အလိုအလျောက် optimize လုပ်ပေးပါတယ်။
> 1. ပုံတွေ load လုပ်နေချိန်မှာ layout shift မဖြစ်အောင် အလိုအလျောက် ကာကွယ်ပေးပါတယ်။
> 2. Viewport သေးငယ်တဲ့ device တွေဆီ အရွယ်အစားကြီးတဲ့ ပုံတွေ မပို့မိစေဖို့ ပုံအရွယ်အစားကို ပြန်ညှိပေးပါတယ်။
> 3. Default အနေနဲ့ lazy loading ပါဝင်ပြီး ပုံက viewport ထဲ ဝင်ရောက်လာတဲ့အချိန်မှသာ load လုပ်ပေးပါတယ်။
> 4. Browser က support ပေးတဲ့အခါ WebP နဲ့ AVIF တို့လို ခေတ်မီ format တွေနဲ့ ပုံတွေကို ထုတ်ပေးပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားပွဲပေါ် ဟင်းပွဲချပေးတဲ့ စမတ်ကျတဲ့ စားဖိုမှူးတစ်ယောက်နဲ့ တူပါတယ်။ ကလေးစားမယ့် ပန်းကန်ဆို အရွယ်သေးသေးပြင်ပေးပြီး လူကြီးပန်းကန်ဆို ပမာဏအလိုက် ထည့်ပေးသလို (resize)၊ ဧည့်သည် စားတော့မယ့် အချိန်ကျမှ ပူပူနွေးနွေး လာချပေးတာ (lazy loading) နဲ့ ဧည့်သည်ကြိုက်တဲ့ ခေတ်မီပန်းကန်လှလှနဲ့ တည်ခင်းပေးတာ (WebP/AVIF) တို့ကို အလိုအလျောက် လုပ်ပေးနေသလိုပါပဲ။
>
> **သတိပြုရန်:** `<Image>` component မှာ lazy loading က default အနေနဲ့ ပါဝင်ပြီးသားဖြစ်တာကြောင့် viewport အပြင်ဘက်က ပုံတွေအတွက် သီးခြား lazy load code တွေ ထပ်ရေးနေစရာ မလိုပါဘူး။ WebP နဲ့ AVIF ကိုလည်း browser က ထောက်ပံ့မှသာ အလိုအလျောက် ပြောင်းလဲထုတ်ပေးတာ ဖြစ်ပါတယ်။
>
> > [!question]- <Image> component မှာပါဝင်တဲ့ default lazy loading ဆိုတာ ဘယ်အချိန်မှာ ပုံကို load လုပ်ပေးတာလဲ။
> > **အဖြေ:** User ရဲ့ မျက်နှာပြင်မြင်ကွင်း (viewport) ထဲကို အဲဒီပုံ ဝင်ရောက်လာတဲ့အချိန်မှသာ load လုပ်ပေးတာ ဖြစ်ပါတယ်။

## Desktop hero image ထည့်သွင်းခြင်း (Adding the desktop hero image)

`<Image>` component ကို သုံးကြည့်ရအောင်။ `/public` folder ထဲကို ကြည့်လိုက်ရင် `hero-desktop.png` နဲ့ `hero-mobile.png` ဆိုပြီး ပုံနှစ်ပုံ ရှိနေတာကို တွေ့ရပါလိမ့်မယ်။ ဒီပုံနှစ်ပုံက လုံးဝမတူညီတဲ့ ပုံတွေဖြစ်ပြီး user ရဲ့ device က desktop လား mobile လားဆိုတာပေါ် မူတည်ပြီး ပြသပေးသွားမှာ ဖြစ်ပါတယ်။

`/app/page.tsx` ဖိုင်ထဲမှာ [`next/image`](https://nextjs.org/docs/api-reference/next/image) ကနေ component ကို import လုပ်ပါ။ ပြီးရင် comment အောက်မှာ ပုံကို ထည့်ပေးပါ:

/app/page.tsx

```tsx
import AcmeLogo from '@/app/ui/acme-logo';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { lusitana } from '@/app/ui/fonts';
import Image from 'next/image';
 
export default function Page() {
  return (
    // ...
    <div className="flex items-center justify-center p-6 md:w-3/5 md:px-28 md:py-12">
      {/* Add Hero Images Here */}
      <Image
        src="/hero-desktop.png"
        width={1000}
        height={760}
        className="hidden md:block"
        alt="Screenshots of the dashboard project showing desktop version"
      />
    </div>
    //...
  );
}
```

ဒီနေရာမှာ `width` ကို `1000` နဲ့ `height` ကို `760` pixels လို့ သတ်မှတ်ပေးထားပါတယ်။ Layout shift မဖြစ်အောင် ပုံတွေရဲ့ `width` နဲ့ `height` ကို သတ်မှတ်ပေးထားတာက ကောင်းတဲ့ အလေ့အကျင့်တစ်ခုဖြစ်ပြီး ဒီတန်ဖိုးတွေဟာ မူရင်းပုံရဲ့ aspect ratio နဲ့ **တစ်ထပ်တည်းတူညီ** နေသင့်ပါတယ်။ ဒီတန်ဖိုးတွေက ပုံကို render လုပ်ပြမယ့် အရွယ်အစား _မဟုတ်ဘဲ_ aspect ratio ကို သိရှိနိုင်ဖို့ အသုံးပြုတဲ့ တကယ့် ပုံဖိုင်အစစ်ရဲ့ အရွယ်အစားသာ ဖြစ်ပါတယ်။

Mobile screen တွေမှာ ပုံကို DOM ထဲကနေ ဖယ်ရှားဖို့ `hidden` class နဲ့ desktop screen တွေမှာ ပုံကို ပြသဖို့ `md:block` class တို့ကို သုံးထားတာကိုလည်း သတိထားမိပါလိမ့်မယ်။

အခုဆိုရင် home page က အောက်ပါပုံစံအတိုင်း မြင်ရမှာ ဖြစ်ပါတယ်:

![Custom font နဲ့ hero image ထည့်သွင်းပြီး style လုပ်ထားတဲ့ home page ပုံ။](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fhome-page-with-hero.png&w=1920&q=75)

> [!teaching] 📘 Desktop hero image ထည့်သွင်းခြင်း
> **အဓိကအချက်:** `/public` folder ထဲက `hero-desktop.png` ကို `/app/page.tsx` မှာ `next/image` ကနေ `<Image>` component import လုပ်ပြီး ထည့်သွင်းအသုံးပြုရပါတယ်။ ဒီလိုထည့်ရာမှာ layout shift မဖြစ်အောင် မူရင်းပုံဖိုင်အစစ်ရဲ့ aspect ratio နဲ့ တစ်ထပ်တည်းတူညီတဲ့ `width` နဲ့ `height` ကို သတ်မှတ်ပေးရပြီး Tailwind class တွေဖြစ်တဲ့ `hidden` နဲ့ `md:block` ကို သုံးပြီး desktop screen မှာပဲ ပြသအောင် ထိန်းချုပ်ထားပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Desktop နဲ့ mobile screen တွေဟာ အချိုးအစားနဲ့ မြင်ကွင်းအကျယ် မတူညီကြတာကြောင့် ပုံတစ်ပုံတည်းကို နေရာတိုင်းမှာ ညှိပြတာထက် `hero-desktop.png` နဲ့ `hero-mobile.png` ဆိုပြီး လုံးဝမတူညီတဲ့ ပုံနှစ်ပုံခွဲပြတာက အသုံးပြုသူအတွေ့အကြုံကို ပိုကောင်းစေပါတယ်။ တစ်ချိန်တည်းမှာ `width` နဲ့ `height` ကို ထည့်ပေးထားမှသာ ပုံမပေါ်သေးခင်ကတည်းက aspect ratio ကို ကြိုသိပြီး layout shift မဖြစ်အောင် ကာကွယ်နိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Desktop hero image ကို ထည့်သွင်းရာမှာ အောက်ပါအချက်တွေ ပေါင်းစပ်အလုပ်လုပ်ပါတယ်။
> 1. `/app/page.tsx` ထဲမှာ `next/image` ကနေ `<Image>` component ကို import လုပ်ပြီး သတ်မှတ်ထားတဲ့ comment အောက်မှာ `hero-desktop.png` ကို ထည့်သွင်းပေးပါတယ်။
> 2. `width` ကို `1000` နဲ့ `height` ကို `760` pixels လို့ သတ်မှတ်ပေးထားပြီး အဲဒီတန်ဖိုးတွေဟာ မူရင်းပုံဖိုင်အစစ်ရဲ့ aspect ratio နဲ့ တစ်ထပ်တည်း ကိုက်ညီနေစေဖို့ ဖြစ်ပါတယ်။
> 3. Mobile screen တွေမှာ ပုံကို DOM ထဲကနေ ဖယ်ရှားဖျောက်ထားဖို့ `hidden` class ကို သုံးထားပြီး desktop screen တွေမှာ ပြသဖို့ `md:block` class ကို တွဲဖက်အသုံးပြုထားပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** နံရံပေါ်မှာ ပန်းချီကားချိတ်ဖို့ ကြိုတင်နေရာချန်ထားသလိုပါပဲ။ ပန်းချီကားမရောက်ခင်ကတည်းက နံရံပေါ်မှာ `1000` နဲ့ `760` အချိုးအစားရှိတဲ့ ဘောင်နေရာကို ကြိုတိုင်းပြီး ချန်ထားလိုက်တာကြောင့် တကယ်ပန်းချီကား လာချိတ်တဲ့အခါ ဘေးက တခြားပစ္စည်းတွေ ရွှေ့ပေးစရာ မလိုတော့ပါဘူး။ ပြီးတော့ ဧည့်ခန်းကျယ် (desktop) ထဲမှာပဲ အဲဒီကားကြီးကို ချိတ်ပြီး အခန်းကျဉ်း (mobile) ထဲမှာတော့ ဖြုတ်သိမ်းထားလိုက်တဲ့ သဘောပါ။
>
> **သတိပြုရန်:** `<Image>` မှာ ပေးရတဲ့ `width` (`1000`) နဲ့ `height` (`760`) တန်ဖိုးတွေဟာ screen ပေါ်မှာ တကယ် render လုပ်ပြမယ့် အရွယ်အစား **မဟုတ်ပါဘူး**။ အဲဒါတွေက မူရင်းပုံဖိုင်အစစ်ရဲ့ aspect ratio ကို သိရှိနိုင်ဖို့ အသုံးပြုတဲ့ တန်ဖိုးတွေသာ ဖြစ်ပါတယ်။
>
> > [!question]- <Image> component မှာ width ကို 1000 နဲ့ height ကို 760 လို့ ပေးလိုက်ရင် screen ပေါ်မှာ ပုံက အမြဲတမ်း 1000x760 pixels အတိုင်းပဲ ပေါ်နေမှာလား။
> > **အဖြေ:** မဟုတ်ပါဘူး။ အဲဒီတန်ဖိုးတွေက render လုပ်ပြမယ့် အရွယ်အစား မဟုတ်ဘဲ layout shift မဖြစ်အောင် မူရင်းပုံဖိုင်အစစ်ရဲ့ aspect ratio ကို သိရှိနိုင်ဖို့ ထည့်ပေးရတဲ့ တန်ဖိုးတွေသာ ဖြစ်ပါတယ်။

## လေ့ကျင့်ခန်း: Mobile hero image ထည့်သွင်းခြင်း (Practice: Adding the mobile hero image)

အခု ကိုယ်တိုင် လုပ်ကြည့်ရမယ့် အလှည့်ပါ! ခုနက ထည့်လိုက်တဲ့ ပုံရဲ့ အောက်မှာ `hero-mobile.png` အတွက် နောက်ထပ် `<Image>` component တစ်ခု ထပ်ထည့်ပေးပါ။

- ပုံမှာ `width` ကို `560` နဲ့ `height` ကို `620` pixels ရှိရပါမယ်။
- Mobile screen တွေမှာ ပြသပြီး desktop မှာ ဖျောက်ထားရပါမယ် - desktop နဲ့ mobile ပုံတွေ မှန်မှန်ကန်ကန် ပြောင်းလဲပြသမှု ရှိမရှိ စစ်ဆေးဖို့ dev tools ကို သုံးကြည့်နိုင်ပါတယ်။

အဆင်သင့်ဖြစ်ရင် အဖြေကို ကြည့်ဖို့ အောက်က code snippet ကို ချဲ့ကြည့်ပါ။
> [!tip]- အဖြေကြည့်ရန် (Solution)
> ```tsx
> import AcmeLogo from '@/app/ui/acme-logo';
> import { ArrowRightIcon } from '@heroicons/react/24/outline';
> import Link from 'next/link';
> import { lusitana } from '@/app/ui/fonts';
> import Image from 'next/image';
>  
> export default function Page() {
>   return (
>     // ...
>     <div className="flex items-center justify-center p-6 md:w-3/5 md:px-28 md:py-12">
>       {/* Add Hero Images Here */}
>       <Image
>         src="/hero-desktop.png"
>         width={1000}
>         height={760}
>         className="hidden md:block"
>         alt="Screenshots of the dashboard project showing desktop version"
>       />
>       <Image
>         src="/hero-mobile.png"
>         width={560}
>         height={620}
>         className="block md:hidden"
>         alt="Screenshot of the dashboard project showing mobile version"
>       />
>     </div>
>     //...
>   );
> }
> ```

ကောင်းလိုက်တာ! အခုဆိုရင် home page မှာ custom font နဲ့ hero image တွေ စုံစုံလင်လင် ရှိနေပါပြီ။

> [!teaching] 📘 လေ့ကျင့်ခန်း: Mobile hero image ထည့်သွင်းခြင်း
> **အဓိကအချက်:** Desktop အတွက် hero image ထည့်ပြီးတဲ့နောက်မှာတော့ mobile screen တွေမှာ သီးသန့်ပြသမယ့် `hero-mobile.png` အတွက် နောက်ထပ် `<Image>` component တစ်ခုကို ကိုယ်တိုင် ထပ်ထည့်ပေးရမှာ ဖြစ်ပါတယ်။ ဒီပုံကို mobile မှာ မြင်ရပြီး desktop မှာ ပျောက်နေအောင် responsive class တွေနဲ့ တွဲဖက်ထိန်းချုပ်ရပါမယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Desktop image ကို `hidden` နဲ့ mobile screen တွေမှာ ဖျောက်ထားတဲ့အတွက် mobile နဲ့ ဝင်ကြည့်တဲ့ user တွေမှာ hero image လုံးဝမမြင်ရဘဲ ဖြစ်နေပါလိမ့်မယ်။ ဒါကြောင့် mobile မြင်ကွင်းနဲ့ ကိုက်ညီတဲ့ `hero-mobile.png` ကို ထပ်ဖြည့်ပေးမှသာ desktop ရော mobile မှာပါ ပြည့်စုံတဲ့ home page ဒီဇိုင်းကို ပြသနိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Mobile hero image ထည့်သွင်းဖို့ အောက်ပါ ချဉ်းကပ်နည်းအတိုင်း လုပ်ဆောင်ကြည့်ပါ။
> 1. ခုနက ထည့်လိုက်တဲ့ desktop hero image `<Image>` component ရဲ့ အောက်တည့်တည့်မှာ `hero-mobile.png` ကို ညွှန်းဆိုတဲ့ `<Image>` component အသစ်တစ်ခု ထပ်ထည့်ပါ။
> 2. ပေးထားတဲ့ အတိုင်းအတာအတိုင်း `width` ကို `560` နဲ့ `height` ကို `620` pixels လို့ သတ်မှတ်ပေးပြီး သင့်တော်တဲ့ `alt` text ကိုလည်း ထည့်ပေးပါ။
> 3. Visibility ပိုင်းအတွက်ကတော့ desktop image နဲ့ ပြောင်းပြန်ဖြစ်ရပါမယ် — mobile screen မှာ ပြသနေပြီး desktop ရောက်မှ ဖျောက်ထားနိုင်မယ့် Tailwind class တွေကို တွဲသုံးပေးပါ။
> 4. ထည့်ပြီးသွားရင် browser dev tools ကို သုံးပြီး mobile နဲ့ desktop screen အရွယ်အစား ပြောင်းကြည့်တဲ့အခါ ပုံနှစ်ခု မှန်မှန်ကန်ကန် ပြောင်းလဲပြသမှု ရှိမရှိ စစ်ဆေးကြည့်ပါ။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဆိုင်ရှေ့က ဆိုင်းဘုတ်ကို လမ်းလျှောက်ဝင်လာသူတွေ ကြည့်ဖို့ မျက်နှာစာအသေးတစ်ခုနဲ့ အဝေးက ကားမောင်းလာသူတွေ ကြည့်ဖို့ ဆိုင်းဘုတ်အကြီးတစ်ခု ခွဲချိတ်ထားသလိုပါပဲ။ လမ်းလျှောက်ဝင်လာတဲ့အခါ (mobile) အနီးကပ်မြင်ရတဲ့ ဆိုင်းဘုတ်အသေးပဲ ပေါ်နေပြီး ကားလမ်းမပေါ်ရောက်တဲ့အခါ (desktop) ဆိုင်းဘုတ်အကြီးကိုပဲ ပြသပေးနေတဲ့ သဘော ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** Desktop image မှာ `hidden md:block` သုံးခဲ့သလို mobile image မှာလည်း breakpoint အတူတူကိုပဲ ပြောင်းပြန်သဘောနဲ့ သုံးမှသာ screen နှစ်ခုစလုံးမှာ ပုံနှစ်ပုံ တစ်ပြိုင်တည်း ထပ်ပေါ်နေတာ ဒါမှမဟုတ် နှစ်ပုံလုံး ပျောက်နေတာမျိုး မဖြစ်မှာပါ။ `[ဖိုင်ပြင်ပ]` Tailwind မှာ `block md:hidden` ကို သုံးခြင်းအားဖြင့် mobile မှာ ပြပြီး `md` (desktop) အရွယ်အစားကစလို့ ဖျောက်ပေးနိုင်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** အဖြေ code ကို ချဲ့မကြည့်သေးဘဲ `hero-mobile.png` အတွက် `<Image>` tag ကို ကိုယ်တိုင် အရင်ရေးထည့်ကြည့်ပါ။ ပြီးရင် browser dev tools ကို ဖွင့်ပြီး screen width ကို ကျဉ်းလိုက် ချဲ့လိုက်လုပ်ကာ desktop ပုံနဲ့ mobile ပုံ မှန်မှန်ကန်ကန် ပြောင်းလဲသွားတာကို ကိုယ်တိုင် စမ်းသပ်စစ်ဆေးကြည့်ပါ။
>
> > [!question]- Desktop image မှာ hidden md:block သုံးထားရင် mobile image ကို mobile မှာပဲ ပြပြီး desktop မှာ ဖျောက်ဖို့ ဘယ်လို class မျိုး တွဲသုံးသင့်သလဲ။
> > **အဖြေ:** `[ဖိုင်ပြင်ပ]` Mobile screen မှာ ပြသပြီး medium (desktop) screen အရွယ်အစားကစလို့ ဖျောက်ထားပေးတဲ့ `block md:hidden` class ကို သုံးသင့်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

မှန် သို့မဟုတ် မှား: အတိုင်းအတာ (dimensions) သတ်မှတ်မထားတဲ့ ပုံတွေနဲ့ web font တွေဟာ layout shift ဖြစ်လေ့ရှိတဲ့ အကြောင်းရင်းတွေထဲမှာ ပါဝင်ပါတယ်။

A

မှန်

B

မှား

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** A (မှန်) — ဒီအခန်းထဲမှာ လေ့လာခဲ့တဲ့အတိုင်း အတိုင်းအတာ (`width` နဲ့ `height`) သတ်မှတ်မထားတဲ့ ပုံတွေ load လုပ်ချိန်နဲ့ web font တွေကို browser က fallback font ကနေ အစားထိုးပြောင်းလဲချိန်တွေဟာ layout shift ဖြစ်ပေါ်ရတဲ့ အဖြစ်များတဲ့ အကြောင်းရင်းတွေ ဖြစ်ပါတယ်။

## ထပ်ဆင့်ဖတ်ရန် (Recommended reading)

Remote image တွေကို optimize လုပ်တာနဲ့ local font ဖိုင်တွေကို အသုံးပြုတာအပါအဝင် ဒီခေါင်းစဉ်တွေနဲ့ ပတ်သက်ပြီး ထပ်လေ့လာစရာတွေ အများကြီး ရှိပါသေးတယ်။ Font တွေနဲ့ ပုံတွေအကြောင်း ပိုပြီး နက်နက်နဲနဲ လေ့လာချင်ရင် အောက်ပါ link တွေမှာ ကြည့်ရှုနိုင်ပါတယ်:

- [Image Optimization လမ်းညွှန် (Image Optimization Docs)](https://nextjs.org/docs/app/building-your-application/optimizing/images)
- [Font Optimization လမ်းညွှန် (Font Optimization Docs)](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)
- [ပုံများဖြင့် Web စွမ်းဆောင်ရည် မြှင့်တင်ခြင်း (MDN)](https://developer.mozilla.org/en-US/docs/Learn/Performance/Multimedia)
- [Web Fonts (MDN)](https://developer.mozilla.org/en-US/docs/Learn/CSS/Styling_text/Web_fonts)
- [Core Web Vitals က SEO အပေါ် ဘယ်လို သက်ရောက်မှု ရှိသလဲ (How Core Web Vitals Affect SEO)](https://vercel.com/blog/how-core-web-vitals-affect-seo)
- [Indexing လုပ်ငန်းစဉ်တစ်လျှောက် Google က JavaScript ကို ဘယ်လို ကိုင်တွယ်သလဲ (How Google handles JavaScript throughout the indexing process)](https://vercel.com/blog/how-google-handles-javascript-throughout-the-indexing-process)
