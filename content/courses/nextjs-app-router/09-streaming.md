---
title: Streaming
summary: Streaming ဆိုတာ ဘာလဲ၊ loading.tsx ဖြင့် page တစ်ခုလုံး stream လုပ်ခြင်း၊ Route Groups နှင့် React Suspense ဖြင့် component-level streaming ပြုလုပ်ခြင်း။
minutes: 20
objectives:
  - Streaming ၏ သဘောတရားနှင့် အသုံးဝင်ပုံကို နားလည်ခြင်း
  - loading.tsx နှင့် Loading Skeleton များဖြင့် page-level streaming ပြုလုပ်ခြင်း
  - Route Groups များသုံး၍ loading skeleton scope ကို ထိန်းချုပ်ခြင်း
  - React Suspense ဖြင့် component တစ်ခုချင်းနှင့် wrapper group များကို stream လုပ်ခြင်း
---

[မူရင်း Next.js Learn အခန်း 09](https://nextjs.org/learn/dashboard-app/streaming)

အရင်အခန်းမှာ Next.js ရဲ့ မတူညီတဲ့ rendering နည်းလမ်းတွေအကြောင်း လေ့လာခဲ့ကြပါတယ်။ နှေးကွေးတဲ့ data fetch လုပ်မှုတွေက application ရဲ့ စွမ်းဆောင်ရည် (performance) အပေါ် ဘယ်လိုသက်ရောက်မှု ရှိနိုင်သလဲဆိုတာကိုလည်း ဆွေးနွေးခဲ့ပါတယ်။ နှေးကွေးတဲ့ data request တွေ ရှိနေတဲ့အခါ အသုံးပြုသူအတွေ့အကြုံ (user experience) ကို ဘယ်လိုတိုးတက်အောင် လုပ်နိုင်မလဲဆိုတာ ကြည့်လိုက်ကြရအောင်ပါ။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

Streaming ဆိုတာ ဘာလဲနဲ့ ဘယ်အချိန်မှာ သုံးနိုင်သလဲ။

`loading.tsx` နဲ့ Suspense ကိုသုံးပြီး streaming ကို ဘယ်လိုလက်တွေ့ထည့်သွင်းမလဲ။

Loading skeleton တွေဆိုတာ ဘာလဲ။

Next.js Route Groups ဆိုတာ ဘာလဲနဲ့ ဘယ်အချိန်မှာ သုံးနိုင်သလဲ။

Application ထဲမှာ React Suspense boundary တွေကို ဘယ်နေရာမှာ ထားသင့်သလဲ။

## Streaming ဆိုတာ ဘာလဲ။ (What is streaming?)

Streaming ဆိုတာ route တစ်ခုကို ပိုသေးငယ်တဲ့ "chunks" အပိုင်းလေးတွေအဖြစ် ခွဲထုတ်ပြီး အဆင်သင့်ဖြစ်လာတာနဲ့အမျှ server ကနေ client ဆီကို တစ်စတစ်စ stream လုပ်ပေးပို့နိုင်တဲ့ data ပေးပို့မှုနည်းပညာတစ်ခု ဖြစ်ပါတယ်။

![sequential data fetching နဲ့ parallel data fetching တို့ရဲ့ ကြာချိန်ကို ပြသထားတဲ့ diagram](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fserver-rendering-with-streaming.png&w=3840&q=75)

Streaming လုပ်ခြင်းအားဖြင့် နှေးကွေးတဲ့ data request တွေက page တစ်ခုလုံးကို ပိတ်ဆို့ထားတာမျိုး မဖြစ်အောင် တားဆီးနိုင်ပါတယ်။ ဒါက user ကို UI တစ်ခုခု ပြသနိုင်ဖို့ data အားလုံး load ပြီးတဲ့အထိ စောင့်နေစရာမလိုဘဲ page ရဲ့ အစိတ်အပိုင်းတချို့ကို မြင်တွေ့ပြီး အသုံးပြုနိုင်စေပါတယ်။

![sequential data fetching နဲ့ parallel data fetching တို့ရဲ့ ကြာချိန်ကို ပြသထားတဲ့ diagram](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fserver-rendering-with-streaming-chart.png&w=3840&q=75)

Component တစ်ခုချင်းစီကို _chunk_ တစ်ခုအဖြစ် သတ်မှတ်နိုင်တာကြောင့် Streaming က React ရဲ့ component ပုံစံနဲ့ ကောင်းကောင်း တွဲဖက်အလုပ်လုပ်ပါတယ်။

Next.js မှာ streaming ကို အကောင်အထည်ဖော်နိုင်တဲ့ နည်းလမ်း နှစ်ခု ရှိပါတယ်:

1. Page အဆင့်မှာ `loading.tsx` ဖိုင် (file) နဲ့ လုပ်ဆောင်ခြင်း (ဒါက သင့်အတွက် `<Suspense>` ကို ဖန်တီးပေးပါတယ်)။
2. ပိုမိုအသေးစိတ် ထိန်းချုပ်နိုင်ဖို့ component အဆင့်မှာ `<Suspense>` နဲ့ လုပ်ဆောင်ခြင်း။

ဒါက ဘယ်လိုအလုပ်လုပ်သလဲဆိုတာ ကြည့်ကြရအောင်။

> [!teaching] 📘 Streaming ဆိုတာ ဘာလဲ။
> **အဓိကအချက်:** Streaming ဆိုတာ page (သို့မဟုတ် route) တစ်ခုလုံးကို server ကနေ client ဆီ တစ်ခါတည်း ပေးပို့မယ့်အစား သေးငယ်တဲ့ "chunks" အပိုင်းလေးတွေအဖြစ် ခွဲထုတ်ပြီး အဆင်သင့်ဖြစ်လာတဲ့ အပိုင်းတွေကို တစ်စတစ်စ ပေးပို့ပြသပေးတဲ့ data ပေးပို့မှုနည်းပညာ ဖြစ်ပါတယ်။ React ရဲ့ component ပုံစံအရ component တစ်ခုချင်းစီကို chunk တစ်ခုအဖြစ် သတ်မှတ်နိုင်တာကြောင့် Next.js မှာ page တစ်ခုလုံးအဆင့် (`loading.tsx`) နဲ့ component တစ်ခုချင်းစီအဆင့် (`<Suspense>`) ဆိုပြီး နည်းလမ်း နှစ်မျိုးနဲ့ streaming ကို အကောင်အထည်ဖော်နိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Data request တစ်ခုခု နှေးကွေးနေတဲ့အခါ streaming မသုံးထားရင် အဲဒီ data အားလုံး load ပြီးတဲ့အထိ page တစ်ခုလုံး ပိတ်ဆို့နေပြီး user ဘက်မှာ UI ဘာမှ မမြင်ရဘဲ စောင့်နေရပါတယ်။ Streaming ကို သုံးလိုက်တဲ့အခါ နှေးကွေးတဲ့ data request က page တစ်ခုလုံးကို မတားဆီးနိုင်တော့ဘဲ data အားလုံး မပြီးသေးခင်မှာပဲ page ရဲ့ အစိတ်အပိုင်းတချို့ကို user က မြင်တွေ့အသုံးပြုနိုင်တာကြောင့် စွမ်းဆောင်ရည်နဲ့ အသုံးပြုသူအတွေ့အကြုံကို သိသိသာသာ ကောင်းမွန်စေပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Server ကနေ route တစ်ခုကို render လုပ်ပြီး ပေးပို့တဲ့အခါ အပိုင်းအားလုံး ပြီးစီးတဲ့အထိ မစောင့်ဘဲ အောက်ပါအတိုင်း အဆင့်ဆင့် လုပ်ဆောင်ပါတယ်:
>
> 1. Route တစ်ခုကို React component တွေအတိုင်း သေးငယ်တဲ့ chunk အပိုင်းလေးတွေအဖြစ် ခွဲထုတ်ပါတယ်။
> 2. အဆင်သင့်ဖြစ်ပြီးသား chunk တွေကို server ကနေ client ဆီ အရင်ဆုံး stream လုပ်ပို့ပေးပြီး user မြင်ရ၊ သုံးရအောင် ပြသပါတယ်။
> 3. နှေးကွေးတဲ့ data request ပါဝင်တဲ့ chunk တွေကတော့ အဆင်သင့်ဖြစ်လာတဲ့အခါမှ ဆက်လက် stream လုပ်ပို့ပေးပြီး page ထဲမှာ ဖြည့်သွင်းပြသသွားပါတယ်။
>
> ```mermaid
> flowchart LR
>     R["Server Route"] -->|"Chunk 1 (အရင်ပြီး)"| C1["Client: UI အပိုင်း 1 ပြ"]
>     R -->|"Chunk 2 (ဆက်ပြီး)"| C2["Client: UI အပိုင်း 2 ပြ"]
>     R -->|"Slow Chunk (နောက်မှပြီး)"| C3["Client: ကျန် UI ဖြည့်ပြ"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင်တစ်ခုမှာ ဟင်းမျိုးစုံ မှာလိုက်သလိုပါပဲ။ ဟင်းအားလုံး ကျက်မှ စားပွဲပေါ် တစ်ခါတည်း လာချပေးရင် ချက်ရကြာတဲ့ ဟင်းတစ်ခွက်ကြောင့် ဘာမှမစားရသေးဘဲ စောင့်နေရပါလိမ့်မယ်။ Streaming ကတော့ အသင့်ဖြစ်ပြီးသား အအေးနဲ့ အသုပ်ကို အရင်လာချပေးပြီး စားနေတုန်း ကျန်တဲ့ဟင်းပူတွေ ကျက်လာတာနဲ့ ဆက်လာချပေးတဲ့ ပုံစံနဲ့ တူပါတယ်။
>
> **သတိပြုရန်:** Streaming လုပ်ဖို့ နည်းလမ်း နှစ်ခုရှိရာမှာ `loading.tsx` ဖိုင်ကို သုံးတာက page အဆင့်အတွက် Next.js က နောက်ကွယ်မှာ `<Suspense>` ကို အလိုအလျောက် ဖန်တီးပေးတာ ဖြစ်ပါတယ်။ Component အဆင့်မှာ ပိုမိုအသေးစိတ် ထိန်းချုပ်ချင်ရင်တော့ `<Suspense>` ကို တိုက်ရိုက်သုံးပေးရပါမယ်။
>
> > [!question]- Streaming သုံးလိုက်ရင် နှေးကွေးတဲ့ data request တစ်ခု ရှိနေချိန်မှာ page တစ်ခုလုံး ဘာကြောင့် ရပ်တန့်မနေတာလဲ။
> > **အဖြေ:** Route ကို component chunk အပိုင်းငယ်တွေအဖြစ် ခွဲထုတ်ပြီး အဆင်သင့်ဖြစ်တဲ့ အပိုင်းတွေကို client ဆီ အရင် stream လုပ်ပို့ပေးနိုင်တာကြောင့် နှေးကွေးတဲ့ data request တစ်ခုတည်းက ကျန်တဲ့ page UI ပြသမှုကို ပိတ်ဆို့မထားနိုင်တော့လို့ ဖြစ်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Streaming ရဲ့ အားသာချက်တစ်ခုက ဘာလဲ။

A

Chunk encryption ကြောင့် data request တွေ ပိုပြီးလုံခြုံလာတယ်

B

Chunk တွေအားလုံးကို အပြည့်အစုံ လက်ခံရရှိပြီးမှသာ render လုပ်တယ်

C

Chunk တွေကို ပြိုင်တူ (parallel) render လုပ်တာကြောင့် စုစုပေါင်း load ကြာချိန်ကို လျှော့ချပေးတယ်

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** C — Streaming က route ကို chunk တွေအဖြစ် ခွဲပြီး အဆင်သင့်ဖြစ်လာတဲ့ chunk တွေကို ပြိုင်တူနီးပါး render လုပ်ပို့ပေးနိုင်တာကြောင့် data အားလုံး ပြီးတဲ့အထိ မစောင့်ရဘဲ စုစုပေါင်း load ကြာချိန်ကို လျှော့ချပေးပါတယ်။ (A မှာပါတဲ့ chunk encryption နဲ့ B မှာပါတဲ့ အားလုံးအပြည့်ရမှ render လုပ်တယ်ဆိုတာတွေက chapter ထဲက streaming သဘောတရားနဲ့ မကိုက်ညီပါဘူး။)

## `loading.tsx` နဲ့ page တစ်ခုလုံးကို streaming လုပ်ခြင်း (Streaming a whole page with `loading.tsx`)

`/app/dashboard` folder ထဲမှာ `loading.tsx` လို့ခေါ်တဲ့ ဖိုင်အသစ်တစ်ခု ဖန်တီးပါ:

/app/dashboard/loading.tsx

```tsx
export default function Loading() {
  return <div>Loading...</div>;
}
```

[http://localhost:3000/dashboard](http://localhost:3000/dashboard) ကို refresh လုပ်လိုက်ပါ၊ အခုလို မြင်ရပါလိမ့်မယ်:

!['Loading...' စာသားပါတဲ့ Dashboard page](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Floading-page.png&w=1920&q=75)

ဒီနေရာမှာ အချက်အနည်းငယ် ဖြစ်ပျက်နေပါတယ်:

1. `loading.tsx` ဆိုတာ React Suspense အပေါ်မှာ တည်ဆောက်ထားတဲ့ အထူး Next.js ဖိုင်တစ်ခု ဖြစ်ပါတယ်။ Page အကြောင်းအရာတွေ load နေချိန်မှာ အစားထိုးပြသဖို့ fallback UI ကို ဖန်တီးနိုင်စေပါတယ်။
2. `<SideNav>` က static ဖြစ်တာကြောင့် ချက်ချင်းပြသပေးပါတယ်။ Dynamic အကြောင်းအရာတွေ load နေချိန်မှာပဲ user က `<SideNav>` ကို အသုံးပြုနိုင်ပါတယ်။
3. User အနေနဲ့ တခြားစာမျက်နှာကို မကူးပြောင်းခင် page တစ်ခုလုံး load ပြီးတဲ့အထိ စောင့်စရာ မလိုပါဘူး (ဒါကို interruptable navigation လို့ ခေါ်ပါတယ်)။

ဂုဏ်ယူပါတယ်! Streaming ကို လက်တွေ့ထည့်သွင်းပြီးပါပြီ။ ဒါပေမယ့် အသုံးပြုသူအတွေ့အကြုံကို ပိုကောင်းအောင် ထပ်လုပ်နိုင်ပါသေးတယ်။ `Loading…` စာသားအစား loading skeleton တစ်ခု ပြသကြည့်ရအောင်ပါ။

> [!teaching] 📘 `loading.tsx` နဲ့ page တစ်ခုလုံးကို streaming လုပ်ခြင်း
> **အဓိကအချက်:** `/app/dashboard` folder ထဲမှာ `loading.tsx` လို့ခေါ်တဲ့ အထူး Next.js ဖိုင်တစ်ခု ဖန်တီးလိုက်ရုံနဲ့ page တစ်ခုလုံးအတွက် streaming ကို အလွယ်တကူ ထည့်သွင်းနိုင်ပါတယ်။ `loading.tsx` ဟာ React Suspense အပေါ်မှာ တည်ဆောက်ထားတာဖြစ်ပြီး page ရဲ့ dynamic အကြောင်းအရာတွေ load နေချိန်မှာ user ကို ချက်ချင်းပြသထားမယ့် fallback UI ကို ဖန်တီးပေးနိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** User က စာမျက်နှာတစ်ခုကို ဖွင့်လိုက်ချိန်မှာ dynamic data တွေ load နေတုန်း မျက်နှာပြင်ကြီး ဗလာဖြစ်နေတာမျိုး မဖြစ်စေဖို့ လိုအပ်ပါတယ်။ `loading.tsx` ရှိနေရင် static ဖြစ်တဲ့ `<SideNav>` နဲ့ fallback UI ကို ချက်ချင်းမြင်ရမယ့်အပြင်၊ page တစ်ခုလုံး load မပြီးခင်မှာပဲ user က တခြားစာမျက်နှာဆီ ကူးပြောင်းသွားနိုင်တဲ့ interruptable navigation ကိုပါ ရရှိစေပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** `/app/dashboard/loading.tsx` ဖိုင်ကို ဖန်တီးပြီး page ကို refresh လုပ်လိုက်တဲ့အခါ အောက်ပါအတိုင်း အလုပ်လုပ်ပါတယ်:
>
> 1. `loading.tsx` ဖိုင်ဟာ React Suspense အပေါ် အခြေခံပြီး page အကြောင်းအရာတွေ load နေချိန်မှာ အစားထိုးပြသဖို့ fallback UI (`Loading...`) ကို ဖန်တီးပေးပါတယ်။
> 2. `<SideNav>` ဟာ static ဖြစ်တာကြောင့် ချက်ချင်းပေါ်လာပြီး dynamic အကြောင်းအရာတွေ load နေတုန်းမှာပဲ user က နှိပ်သုံးနိုင်ပါတယ်။
> 3. User အနေနဲ့ page load ပြီးတဲ့အထိ စောင့်စရာမလိုဘဲ တခြား route ကို ကြားဖြတ်ကူးပြောင်းနိုင်ပြီး dynamic data ရလာမှ fallback UI နေရာမှာ တကယ့် page ကို ပြောင်းလဲပြသပေးပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဆိုင်ခန်းတစ်ခန်း အတွင်းပိုင်း ပြင်ဆင်နေတုန်း အပြင်ဘက်က ဆိုင်ဆိုင်းဘုတ်နဲ့ စင်္ကြံလမ်း (`<SideNav>`) ကို အရင်ဖွင့်ထားပြီး အတွင်းတံခါးဝမှာ "ပြင်ဆင်နေပါတယ်" ဆိုတဲ့ ယာယီဆိုင်းဘုတ် (`loading.tsx`) ချိတ်ထားသလိုပါပဲ။ ဝယ်သူက အတွင်းခန်း ပြီးတဲ့အထိ မစောင့်ချင်ရင်လည်း စင်္ကြံလမ်းကနေ တခြားဆိုင်ခန်းဆီ ချက်ချင်း လှည့်ထွက်သွားလို့ ရပါတယ်။
>
> **သတိပြုရန်:** `loading.tsx` ဆိုတဲ့ ဖိုင်နာမည်ဟာ Next.js က သတ်မှတ်ထားတဲ့ အထူးဖိုင်နာမည် ဖြစ်တာကြောင့် နာမည်မှန်ကန်ဖို့နဲ့ သက်ဆိုင်ရာ `/app/dashboard` folder ထဲမှာ ရှိဖို့ လိုအပ်ပါတယ်။ ဒါ့အပြင် `Loading…` စာသားသက်သက်အစား loading skeleton ကို သုံးတာက အသုံးပြုသူအတွေ့အကြုံကို ပိုကောင်းစေပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/dashboard/loading.tsx` ဖိုင်ကို ဖန်တီးပြီး `http://localhost:3000/dashboard` ကို refresh လုပ်ကြည့်ပါ။ Dynamic အကြောင်းအရာတွေ မပေါ်ခင် `<SideNav>` နဲ့ `'Loading...'` စာသား အရင်ပေါ်လာတာကို စစ်ဆေးပါ။
>
> > [!question]- `loading.tsx` သုံးထားတဲ့အခါ interruptable navigation ဆိုတာ ဘာကို ဆိုလိုတာလဲ။
> > **အဖြေ:** Page ရဲ့ dynamic အကြောင်းအရာတွေ load မပြီးသေးခင်မှာပဲ user က စောင့်နေစရာမလိုဘဲ `<SideNav>` စတာတွေကနေ တခြားစာမျက်နှာဆီ ကြားဖြတ်ကူးပြောင်းသွားနိုင်တာကို ဆိုလိုပါတယ်။

### Loading skeleton တွေ ထည့်သွင်းခြင်း (Adding loading skeletons)

Loading skeleton ဆိုတာ UI ရဲ့ ရိုးရှင်းအောင် ဖန်တီးထားတဲ့ ပုံစံတစ်ခု ဖြစ်ပါတယ်။ Website အများစုက အကြောင်းအရာတွေ load နေကြောင်း user တွေကို အသိပေးဖို့အတွက် ယာယီအစားထိုး (placeholder) (သို့မဟုတ် fallback) အနေနဲ့ သုံးကြပါတယ်။ `loading.tsx` ထဲမှာ ထည့်လိုက်တဲ့ ဘယ် UI မဆို static ဖိုင်ရဲ့ တစ်စိတ်တစ်ပိုင်းအဖြစ် ထည့်သွင်းခံရပြီး အရင်ဆုံး ပေးပို့ပါလိမ့်မယ်။ အဲဒီနောက်မှ ကျန်တဲ့ dynamic အကြောင်းအရာတွေကို server ကနေ client ဆီကို stream လုပ်ပေးပို့မှာ ဖြစ်ပါတယ်။

`loading.tsx` ဖိုင်ထဲမှာ `<DashboardSkeleton>` လို့ခေါ်တဲ့ component အသစ်တစ်ခုကို import လုပ်ပါ:

/app/dashboard/loading.tsx

```tsx
import DashboardSkeleton from '@/app/ui/skeletons';
 
export default function Loading() {
  return <DashboardSkeleton />;
}
```

ပြီးရင် [http://localhost:3000/dashboard](http://localhost:3000/dashboard) ကို refresh လုပ်လိုက်ပါ၊ အခုလို မြင်ရပါလိမ့်မယ်:

![loading skeleton တွေပါတဲ့ Dashboard page](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Floading-page-with-skeleton.png&w=1920&q=75)

> [!teaching] 📘 Loading skeleton တွေ ထည့်သွင်းခြင်း
> **အဓိကအချက်:** `Loading…` စာသားသက်သက် ပြသမယ့်အစား တကယ့် UI ရဲ့ ပုံသဏ္ဌာန်ကို ရိုးရှင်းအောင် ဖန်တီးထားတဲ့ loading skeleton (`<DashboardSkeleton>`) ကို `loading.tsx` ထဲမှာ ထည့်သွင်းပြသခြင်း ဖြစ်ပါတယ်။ `loading.tsx` ထဲမှာ ထည့်ထားတဲ့ ဘယ် UI မဆို static ဖိုင်ရဲ့ တစ်စိတ်တစ်ပိုင်းအဖြစ် ထည့်သွင်းခံရပြီး server ကနေ client ဆီ အရင်ဆုံး ပေးပို့ပြသပေးပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** စာသားအလွတ် `Loading…` တစ်ခုတည်း မြင်ရတာထက် တကယ်ပေါ်လာမယ့် UI နေရာလွတ် ပုံကြမ်းကို ကြိုမြင်ရတဲ့အခါ စာမျက်နှာအကြောင်းအရာတွေ load နေကြောင်း user တွေ ပိုနားလည်လွယ်စေပြီး စောင့်ဆိုင်းရတဲ့ အတွေ့အကြုံကို ပိုမိုချောမွေ့စေပါတယ်။ Website အများစုကလည်း ဒါကို ယာယီအစားထိုး (placeholder) သို့မဟုတ် fallback အနေနဲ့ သုံးကြပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** `<DashboardSkeleton>` ကို `loading.tsx` မှာ ထည့်သုံးလိုက်တဲ့အခါ အောက်ပါအစီအစဉ်အတိုင်း ပေးပို့ပြသပါတယ်:
>
> 1. `loading.tsx` ဖိုင်ထဲမှာ `<DashboardSkeleton>` component ကို import လုပ်ပြီး return ပြန်ပေးလိုက်ပါတယ်။
> 2. User က `/dashboard` ကို ဝင်လိုက်တာနဲ့ `<DashboardSkeleton>` UI ဟာ static ဖိုင်ထဲမှာ တစ်ပါတည်း ပါဝင်ပြီး client ဆီ အရင်ဆုံး ရောက်ရှိသွားတာကြောင့် skeleton ပုံကြမ်းကို ချက်ချင်းမြင်ရပါတယ်။
> 3. အဲဒီနောက် ကျန်တဲ့ dynamic အကြောင်းအရာတွေကို server ကနေ client ဆီ stream လုပ်ပို့ပေးပြီး အဆင်သင့်ဖြစ်တာနဲ့ skeleton နေရာမှာ အစားထိုးပြသသွားပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** အိမ်တစ်လုံး ဆောက်နေတုန်း မြေကွက်အလွတ်မှာ "အိမ်ဆောက်နေပါတယ်" ဆိုတဲ့ ဆိုင်းဘုတ်ပဲ ထောင်ထားတာထက် ဘယ်နေရာက အိမ်ရှေ့ခန်း၊ ဘယ်နေရာက အခန်းဖွဲ့ ဖြစ်မယ်ဆိုတဲ့ ငြမ်းဆင်ထားတဲ့ ပုံကြမ်းကို မြင်နေရသလိုပါပဲ။ မကြာခင် ဘယ်လိုပုံစံ ထွက်လာမလဲဆိုတာကို အကြမ်းဖျင်း ကြိုတင်မြင်ယောင်မိစေပါတယ်။
>
> **သတိပြုရန်:** `loading.tsx` ထဲက UI ဟာ static ဖိုင်ထဲမှာ ထည့်ပို့ခံရတာ ဖြစ်လို့ data fetch တွေ မပါဝင်ဘဲ ရိုးရှင်းပေါ့ပါးတဲ့ skeleton UI ဖြစ်ဖို့ လိုအပ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/dashboard/loading.tsx` ဖိုင်ထဲမှာ `<DashboardSkeleton>` ကို import လုပ်ပြီး return ပြန်ကြည့်ပါ။ ပြီးရင် `http://localhost:3000/dashboard` ကို refresh လုပ်ပြီး skeleton UI ပေါ်လာတာကို စစ်ဆေးပါ။
>
> > [!question]- `loading.tsx` ထဲမှာ ထည့်ထားတဲ့ `<DashboardSkeleton>` ဟာ ဘာကြောင့် dynamic content တွေထက် အရင်ပေါ်နိုင်တာလဲ။
> > **အဖြေ:** `loading.tsx` ထဲက UI ဟာ static ဖိုင်ရဲ့ တစ်စိတ်တစ်ပိုင်းအဖြစ် ထည့်သွင်းခံရပြီး client ဆီ အရင်ဆုံး ပေးပို့လိုက်တာကြောင့် server ကနေ dynamic အကြောင်းအရာတွေ stream မလုပ်လာခင်မှာတင် ချက်ချင်းပြသနိုင်တာ ဖြစ်ပါတယ်။

### Route group တွေနဲ့ loading skeleton bug ကို ဖြေရှင်းခြင်း (Fixing the loading skeleton bug with route groups)

လောလောဆယ်မှာ loading skeleton က ငွေတောင်းခံလွှာ (invoices) တွေမှာပါ သက်ရောက်နေပါလိမ့်မယ်။

`loading.tsx` က file system ထဲမှာ `/invoices/page.tsx` နဲ့ `/customers/page.tsx` တို့ထက် တစ်ဆင့်ပိုမြင့်တဲ့ နေရာမှာ ရှိနေတာကြောင့် အဲဒီ page တွေအပေါ်မှာပါ သက်ရောက်နေတာ ဖြစ်ပါတယ်။

ဒါကို [Route Groups](https://nextjs.org/docs/app/building-your-application/routing/route-groups) နဲ့ ပြောင်းလဲနိုင်ပါတယ်။ Dashboard folder ထဲမှာ `/(overview)` လို့ခေါ်တဲ့ folder အသစ်တစ်ခု ဖန်တီးပါ။ ပြီးရင် `loading.tsx` နဲ့ `page.tsx` ဖိုင်တွေကို အဲဒီ folder ထဲ ရွှေ့ထည့်လိုက်ပါ:

![ကွင်းစကွင်းပိတ်သုံးပြီး route group ဖန်တီးပုံကို ပြသထားတဲ့ Folder structure](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Froute-group.png&w=3840&q=75)

အခုဆိုရင် `loading.tsx` ဖိုင်က dashboard overview page အပေါ်မှာပဲ သက်ရောက်တော့မှာ ဖြစ်ပါတယ်။

Route groups တွေက URL path ဖွဲ့စည်းပုံကို မထိခိုက်စေဘဲ ဖိုင်တွေကို ယုတ္တိကျတဲ့ အုပ်စုတွေအဖြစ် စီစဉ်ခွဲခြားထားနိုင်စေပါတယ်။ ကွင်းစကွင်းပိတ် `()` ကိုသုံးပြီး folder အသစ်ဖန်တီးတဲ့အခါ အဲဒီနာမည်က URL path ထဲမှာ ပါဝင်မှာ မဟုတ်ပါဘူး။ ဒါကြောင့် `/dashboard/(overview)/page.tsx` က `/dashboard` ဖြစ်သွားပါတယ်။

ဒီနေရာမှာ `loading.tsx` ကို dashboard overview page တစ်ခုတည်းမှာပဲ သက်ရောက်စေဖို့ route group ကို သုံးထားတာ ဖြစ်ပါတယ်။ ဒါပေမယ့် ပိုကြီးမားတဲ့ application တွေအတွက် application ကို အပိုင်းတွေခွဲခြားဖို့ (ဥပမာ `(marketing)` routes တွေနဲ့ `(shop)` routes တွေ) ဒါမှမဟုတ် team အလိုက် ခွဲခြားဖို့အတွက်လည်း route groups တွေကို သုံးနိုင်ပါတယ်။

> [!teaching] 📘 Route group တွေနဲ့ loading skeleton bug ကို ဖြေရှင်းခြင်း
> **အဓိကအချက်:** `/app/dashboard/loading.tsx` ဟာ file system ထဲမှာ `/invoices/page.tsx` နဲ့ `/customers/page.tsx` တို့ထက် တစ်ဆင့်ပိုမြင့်တဲ့ နေရာမှာ ရှိနေတာကြောင့် dashboard skeleton က အဲဒီ page တွေမှာပါ သက်ရောက်နေတဲ့ bug ဖြစ်နေပါတယ်။ ဒါကို ဖြေရှင်းဖို့ `/(overview)` လိုမျိုး ကွင်းစကွင်းပိတ် `()` နဲ့ Route Group folder ဖန်တီးပြီး `loading.tsx` နဲ့ `page.tsx` ကို အဲဒီထဲ ရွှေ့ထည့်ပေးရပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Route Groups တွေက URL path ဖွဲ့စည်းပုံကို လုံးဝ မထိခိုက်စေဘဲ ဖိုင်တွေကို ယုတ္တိကျတဲ့ အုပ်စုတွေအဖြစ် စီစဉ်ခွဲခြားနိုင်စေပါတယ်။ ဒီနည်းနဲ့ `loading.tsx` ကို dashboard overview page တစ်ခုတည်းမှာပဲ သီးသန့်သက်ရောက်အောင် ထိန်းချုပ်နိုင်သလို၊ ပိုကြီးတဲ့ application တွေမှာ `(marketing)` နဲ့ `(shop)` လို အပိုင်းတွေ သို့မဟုတ် team အလိုက် ခွဲခြားဖို့လည်း အသုံးဝင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Route group ဖန်တီးပြီး `loading.tsx` ကို ကန့်သတ်ပုံက အောက်ပါအတိုင်း ဖြစ်ပါတယ်:
>
> 1. Dashboard folder ထဲမှာ `/(overview)` လို့ခေါ်တဲ့ folder အသစ်တစ်ခု ဖန်တီးပါ။
> 2. `loading.tsx` နဲ့ `page.tsx` ဖိုင်နှစ်ခုကို `/(overview)` folder ထဲ ရွှေ့ထည့်ပါ။
> 3. Folder နာမည်ကို ကွင်းစကွင်းပိတ် `()` နဲ့ ပေးထားတဲ့အခါ Next.js က အဲဒီနာမည်ကို URL path ထဲမှာ မထည့်သွင်းပါဘူး။ ဒါကြောင့် `/dashboard/(overview)/page.tsx` ဟာ `/dashboard` URL အဖြစ်ပဲ ရှိနေပြီး `loading.tsx` ကလည်း dashboard overview page တစ်ခုတည်းမှာပဲ သက်ရောက်တော့မှာ ဖြစ်ပါတယ်။
>
> ```mermaid
> flowchart LR
>     F1["/dashboard/(overview)/loading.tsx"] --> R1["/dashboard မှာပဲ သက်ရောက်"]
>     F2["/dashboard/(overview)/page.tsx"] --> U1["URL: /dashboard"]
>     F3["/invoices/page.tsx"] --> R2["loading.tsx မသက်ရောက်"]
>     F4["/customers/page.tsx"] --> R2
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာကြည့်တိုက်တစ်ခုထဲမှာ စာအုပ်ရှာသူတွေ သွားရတဲ့ စင်နံပါတ်လိပ်စာအတိုင်း ထားပေမယ့် ဝန်ထမ်းတွေ အလုပ်လုပ်ရလွယ်အောင် စင်တစ်ခုချင်းစီကို အတွင်းပိုင်း အုပ်စုတံဆိပ် `(အထူးကဏ္ဍ)` လေးတွေ ကပ်ပြီး သီးသန့်ခွဲထားသလိုပါပဲ။ စာဖတ်သူမြင်ရတဲ့ လိပ်စာလမ်းကြောင်း မပြောင်းလဲပေမယ့် စီမံခန့်ခွဲမှုစည်းမျဉ်းတွေကို အုပ်စုအလိုက် သီးသန့်ခွဲထိန်းချုပ်လို့ ရသွားပါတယ်။
>
> **သတိပြုရန်:** ကွင်းစကွင်းပိတ် `()` နဲ့ ဖန်တီးထားတဲ့ folder နာမည်ဟာ URL path ထဲမှာ မပါဝင်တာကြောင့် `/dashboard/(overview)/page.tsx` ရဲ့ လမ်းကြောင်းဟာ `/dashboard/overview` မဟုတ်ဘဲ `/dashboard` ဖြစ်တယ်ဆိုတာ သတိပြုပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** Dashboard folder ထဲမှာ `/(overview)` folder ဖန်တီးပြီး `loading.tsx` နဲ့ `page.tsx` ကို ရွှေ့ထည့်ပါ။ ပြီးရင် `/dashboard` နဲ့ `/invoices` (သို့မဟုတ် `/customers`) တွေကို ဖွင့်ကြည့်ပြီး loading skeleton က dashboard overview page မှာပဲ ပေါ်တော့တာကို စစ်ဆေးပါ။
>
> > [!question]- `/dashboard/(overview)/page.tsx` လို့ ဖိုင်နေရာရွှေ့လိုက်တဲ့အခါ URL path က ဘာဖြစ်သွားသလဲ။
> > **အဖြေ:** ကွင်းစကွင်းပိတ် `()` ကိုသုံးပြီး ဖန်တီးထားတဲ့ folder နာမည်ကို URL path ထဲမှာ ထည့်မတွက်တာကြောင့် URL path က `/dashboard` ပဲ ဖြစ်သွားပါတယ်။

### Component တစ်ခုကို streaming လုပ်ခြင်း (Streaming a component)

အခုအချိန်ထိ page တစ်ခုလုံးကို streaming လုပ်ခဲ့ပါတယ်။ ဒါပေမယ့် React Suspense ကိုသုံးပြီး ပိုအသေးစိတ်ကျကျ သတ်မှတ်ထားတဲ့ component တွေကိုပဲ streaming လုပ်နိုင်ပါသေးတယ်။

Suspense က အခြေအနေတစ်ခု ပြည့်စုံတဲ့အထိ (ဥပမာ data load ပြီးတဲ့အထိ) application ရဲ့ အစိတ်အပိုင်းတွေကို render လုပ်တာ ဆိုင်းငံ့ထားနိုင်စေပါတယ်။ Dynamic component တွေကို Suspense နဲ့ ခြုံပတ်ထားနိုင်ပါတယ်။ ပြီးရင် dynamic component load နေချိန်မှာ ပြသဖို့ fallback component တစ်ခု ထည့်ပေးနိုင်ပါတယ်။

နှေးကွေးတဲ့ data request ဖြစ်တဲ့ `fetchRevenue()` ကို မှတ်မိမယ်ဆိုရင်၊ ဒါက page တစ်ခုလုံးကို နှေးကွေးသွားစေတဲ့ request ဖြစ်ပါတယ်။ Page တစ်ခုလုံးကို ပိတ်ဆို့ထားမယ့်အစား Suspense ကိုသုံးပြီး ဒီ component တစ်ခုတည်းကိုပဲ stream လုပ်ကာ ကျန်တဲ့ page UI ကို ချက်ချင်းပြသထားနိုင်ပါတယ်။

အဲဒီလိုလုပ်ဖို့ data fetch လုပ်တာကို component ထဲကို ရွှေ့ပေးရပါမယ်၊ ဘယ်လိုပုံစံရှိမလဲဆိုတာ ကြည့်ဖို့ code ကို update လုပ်ကြည့်ကြရအောင်:

`/dashboard/(overview)/page.tsx` ထဲက `fetchRevenue()` နဲ့ သူ့ရဲ့ data သုံးထားတာတွေအားလုံးကို ဖျက်လိုက်ပါ:

/app/dashboard/(overview)/page.tsx

```tsx
import { Card } from '@/app/ui/dashboard/cards';
import RevenueChart from '@/app/ui/dashboard/revenue-chart';
import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
import { lusitana } from '@/app/ui/fonts';
import { fetchLatestInvoices, fetchCardData } from '@/app/lib/data'; // remove fetchRevenue
 
export default async function Page() {
  const revenue = await fetchRevenue() // delete this line
  const latestInvoices = await fetchLatestInvoices();
  const {
    numberOfInvoices,
    numberOfCustomers,
    totalPaidInvoices,
    totalPendingInvoices,
  } = await fetchCardData();
 
  return (
    // ...
  );
}
```

ပြီးရင် React ကနေ `<Suspense>` ကို import လုပ်ပြီး `<RevenueChart />` ရဲ့ အပြင်ကနေ ခြုံပတ်ပေးပါ။ `<RevenueChartSkeleton>` လို့ခေါ်တဲ့ fallback component ကို ထည့်ပေးနိုင်ပါတယ်။

/app/dashboard/(overview)/page.tsx

```tsx
import { Card } from '@/app/ui/dashboard/cards';
import RevenueChart from '@/app/ui/dashboard/revenue-chart';
import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
import { lusitana } from '@/app/ui/fonts';
import { fetchLatestInvoices, fetchCardData } from '@/app/lib/data';
import { Suspense } from 'react';
import { RevenueChartSkeleton } from '@/app/ui/skeletons';
 
export default async function Page() {
  const latestInvoices = await fetchLatestInvoices();
  const {
    numberOfInvoices,
    numberOfCustomers,
    totalPaidInvoices,
    totalPendingInvoices,
  } = await fetchCardData();
 
  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Dashboard
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card title="Collected" value={totalPaidInvoices} type="collected" />
        <Card title="Pending" value={totalPendingInvoices} type="pending" />
        <Card title="Total Invoices" value={numberOfInvoices} type="invoices" />
        <Card
          title="Total Customers"
          value={numberOfCustomers}
          type="customers"
        />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        <Suspense fallback={<RevenueChartSkeleton />}>
          <RevenueChart />
        </Suspense>
        <LatestInvoices latestInvoices={latestInvoices} />
      </div>
    </main>
  );
}
```

နောက်ဆုံးအနေနဲ့ `<RevenueChart>` component ကို ကိုယ်ပိုင် data ကိုယ်တိုင် fetch လုပ်နိုင်အောင် update လုပ်ပြီး သူ့ဆီ ပို့ထားတဲ့ prop ကို ဖယ်ရှားလိုက်ပါ:

/app/ui/dashboard/revenue-chart.tsx

```tsx
import { generateYAxis } from '@/app/lib/utils';
import { CalendarIcon } from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';
import { fetchRevenue } from '@/app/lib/data';
 
// ...
 
export default async function RevenueChart() { // Make component async, remove the props
  const revenue = await fetchRevenue(); // Fetch data inside the component
 
  const chartHeight = 350;
  const { yAxisLabels, topLabel } = generateYAxis(revenue);
 
  if (!revenue || revenue.length === 0) {
    return <p className="mt-4 text-gray-400">No data available.</p>;
  }
 
  return (
    // ...
  );
}
 
```

အခု page ကို refresh လုပ်ကြည့်ပါ၊ `<RevenueChart>` အတွက် fallback skeleton ကို ပြသနေချိန်မှာပဲ dashboard အချက်အလက်တွေကို ချက်ချင်းနီးပါး မြင်တွေ့ရပါလိမ့်မယ်:

![revenue chart skeleton နဲ့ load ပြီးသား Card နဲ့ Latest Invoices component တွေပါတဲ့ Dashboard page](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Floading-revenue-chart.png&w=1920&q=75)

> [!teaching] 📘 Component တစ်ခုကို streaming လုပ်ခြင်း
> **အဓိကအချက်:** Page တစ်ခုလုံးကို stream လုပ်မယ့်အစား React `<Suspense>` ကိုသုံးပြီး သတ်မှတ်ထားတဲ့ component တစ်ခုချင်းစီကိုပဲ ပိုအသေးစိတ်ကျကျ streaming လုပ်နိုင်ပါတယ်။ နှေးကွေးတဲ့ `fetchRevenue()` data request ကို `page.tsx` ကနေ `<RevenueChart>` component ထဲ ရွှေ့ပြီး `<RevenueChart />` ကို `<Suspense fallback={<RevenueChartSkeleton />}>` နဲ့ ခြုံပတ်ပေးခြင်းအားဖြင့် ကျန်တဲ့ page UI ကို ချက်ချင်းပြသထားနိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** `fetchRevenue()` လို နှေးကွေးတဲ့ data request တစ်ခုတည်းကြောင့် page တစ်ခုလုံး ပိတ်ဆို့နှေးကွေးနေမယ့်အစား အဲဒီ component တစ်ခုတည်းကိုပဲ Suspense နဲ့ သီးသန့် stream လုပ်လိုက်ရင် ကျန်တဲ့ dashboard အချက်အလက်တွေကို user က ချက်ချင်းနီးပါး မြင်တွေ့နိုင်ပြီး chart နေရာမှာသာ skeleton ပြပေးထားနိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** `<RevenueChart>` ကို component အဆင့် streaming လုပ်ဖို့ အောက်ပါအတိုင်း ပြင်ဆင်ရပါတယ်:
>
> 1. `/dashboard/(overview)/page.tsx` ထဲက `fetchRevenue()` နဲ့ သူ့ရဲ့ data သုံးထားတာတွေအားလုံးကို ဖျက်လိုက်ပါ။
> 2. `page.tsx` ထဲမှာ React ကနေ `<Suspense>` ကို import လုပ်ပြီး `<RevenueChart />` ကို `<Suspense fallback={<RevenueChartSkeleton />}>` နဲ့ ခြုံပတ်ပေးပါ။
> 3. `/app/ui/dashboard/revenue-chart.tsx` ဖိုင်ထဲက `<RevenueChart>` component ကို ကိုယ်ပိုင် `fetchRevenue()` ကိုယ်တိုင် fetch လုပ်နိုင်အောင် update လုပ်ပြီး အရင်က ပို့ထားတဲ့ prop ကို ဖယ်ရှားလိုက်ပါ။ ဒါဆိုရင် data load နေချိန်မှာ fallback skeleton ပြနေပြီး ကျန်တဲ့ page တွေက ချက်ချင်းပေါ်လာပါလိမ့်မယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** သတင်းစာတစ်စောင် ထုတ်ဝေရာမှာ မျက်နှာဖုံးနဲ့ ကျန်တဲ့သတင်းတွေ အားလုံးပြီးနေပေမယ့် ဇယားကွက်တစ်ခုတည်း နောက်ကျနေတာကြောင့် သတင်းစာတစ်စောင်လုံး မထုတ်ဘဲ ဆိုင်းထားမယ့်အစား အဲဒီဇယားကွက်နေရာလေးမှာပဲ ယာယီဘောင်ခတ်ထားပြီး ကျန်တဲ့စာမျက်နှာတွေကို အရင်ဖတ်လို့ရအောင် ဖြန့်ဝေပေးလိုက်သလိုပါပဲ။
>
> **သတိပြုရန်:** Data fetch လုပ်တဲ့ `fetchRevenue()` ကို `page.tsx` ထဲမှာ ချန်မထားဘဲ `<RevenueChart>` component ထဲကို မဖြစ်မနေ ရွှေ့ပေးရပါမယ်။ ပြီးတော့ `<RevenueChart>` ဆီ ပို့နေတဲ့ prop ကိုပါ ဖယ်ရှားဖို့ လိုအပ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `page.tsx` က `fetchRevenue()` ကို ဖျက်ပြီး `<RevenueChart />` ကို `<Suspense>` နဲ့ ခြုံပတ်ပါ။ ပြီးရင် `revenue-chart.tsx` ထဲမှာ data ကိုယ်တိုင် fetch လုပ်အောင် ပြင်ပြီး page ကို refresh လုပ်ကြည့်ပါ။
>
> > [!question]- `<RevenueChart />` ကို `<Suspense>` နဲ့ ခြုံပတ်ရုံသာမက `fetchRevenue()` ကိုပါ `<RevenueChart>` ထဲ ဘာကြောင့် ရွှေ့ရတာလဲ။
> > **အဖြေ:** `fetchRevenue()` ကို `page.tsx` ထဲမှာပဲ ဆက်ခေါ်ထားရင် နှေးကွေးတဲ့ request ကြောင့် page တစ်ခုလုံး render ဖြစ်တာကို ဆက်လက်ပိတ်ဆို့နေမှာ ဖြစ်လို့၊ component ထဲရွှေ့လိုက်မှသာ Suspense က အဲဒီ component ရဲ့ render ကိုပဲ သီးသန့်ဆိုင်းငံ့ထားနိုင်မှာ ဖြစ်ပါတယ်။

### လေ့ကျင့်ခန်း: `<LatestInvoices>` ကို streaming လုပ်ခြင်း (Practice: Streaming `<LatestInvoices>`)

အခု သင့်အလှည့်ပါ! `<LatestInvoices>` component ကို streaming လုပ်ပြီး အခုလေးတင် လေ့လာခဲ့တာတွေကို လက်တွေ့လေ့ကျင့်ကြည့်ပါ။

`fetchLatestInvoices()` ကို page ကနေ `<LatestInvoices>` component ထဲကို အောက်ဆင်းရွှေ့ပါ။ Component ကို `<LatestInvoicesSkeleton>` လို့ခေါ်တဲ့ fallback ပါတဲ့ `<Suspense>` boundary တစ်ခုနဲ့ ခြုံပတ်ပါ။

အဆင်သင့်ဖြစ်ရင် solution code ကို ကြည့်ဖို့ toggle ကို ဖွင့်ကြည့်ပါ:
> [!tip]- အဖြေကြည့်ရန် (Solution)
> Dashboard Page:
>
> /app/dashboard/(overview)/page.tsx
>
> ```tsx
> import { Card } from '@/app/ui/dashboard/cards';
> import RevenueChart from '@/app/ui/dashboard/revenue-chart';
> import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
> import { lusitana } from '@/app/ui/fonts';
> import { fetchCardData } from '@/app/lib/data'; // Remove fetchLatestInvoices
> import { Suspense } from 'react';
> import {
>   RevenueChartSkeleton,
>   LatestInvoicesSkeleton,
> } from '@/app/ui/skeletons';
>  
> export default async function Page() {
>   // Remove `const latestInvoices = await fetchLatestInvoices()`
>   const {
>     numberOfInvoices,
>     numberOfCustomers,
>     totalPaidInvoices,
>     totalPendingInvoices,
>   } = await fetchCardData();
>  
>   return (
>     <main>
>       <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
>         Dashboard
>       </h1>
>       <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
>         <Card title="Collected" value={totalPaidInvoices} type="collected" />
>         <Card title="Pending" value={totalPendingInvoices} type="pending" />
>         <Card title="Total Invoices" value={numberOfInvoices} type="invoices" />
>         <Card
>           title="Total Customers"
>           value={numberOfCustomers}
>           type="customers"
>         />
>       </div>
>       <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
>         <Suspense fallback={<RevenueChartSkeleton />}>
>           <RevenueChart />
>         </Suspense>
>         <Suspense fallback={<LatestInvoicesSkeleton />}>
>           <LatestInvoices />
>         </Suspense>
>       </div>
>     </main>
>   );
> }
> ```
>
> `<LatestInvoices>` component။ Component ထဲက props တွေကို ဖယ်ရှားဖို့ မမေ့ပါနဲ့:
>
> /app/ui/dashboard/latest-invoices.tsx
>
> ```
> import { ArrowPathIcon } from '@heroicons/react/24/outline';
> import clsx from 'clsx';
> import Image from 'next/image';
> import { lusitana } from '@/app/ui/fonts';
> import { fetchLatestInvoices } from '@/app/lib/data';
>  
> export default async function LatestInvoices() { // Remove props
>   const latestInvoices = await fetchLatestInvoices();
>  
>   return (
>     // ...
>   );
> }
> ```

> [!teaching] 📘 လေ့ကျင့်ခန်း: `<LatestInvoices>` ကို streaming လုပ်ခြင်း
> **အဓိကအချက်:** `<RevenueChart>` မှာ လေ့လာခဲ့တဲ့ streaming ပုံစံအတိုင်း `<LatestInvoices>` component ကိုလည်း ကိုယ်တိုင် data fetch လုပ်ပြီး `<Suspense>` boundary နဲ့ သီးသန့် stream လုပ်နိုင်အောင် လက်တွေ့ပြောင်းလဲကြည့်တဲ့ လေ့ကျင့်ခန်း ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Data fetch လုပ်တာကို page ကနေ သက်ဆိုင်ရာ component ထဲ အောက်ဆင်းရွှေ့ပေးခြင်းအားဖြင့် component တစ်ခုချင်းစီက သူ့ data နဲ့သူ လွတ်လပ်စွာ stream ဖြစ်နိုင်အောင် ကိုယ်တိုင်လက်တွေ့ ကျင့်သုံးတတ်စေဖို့ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Solution code ကို မဖွင့်ကြည့်ခင် အောက်ပါ ချဉ်းကပ်နည်းအဆင့် `၃` ဆင့်အတိုင်း စမ်းလုပ်ကြည့်ပါ:
>
> 1. **Page ဖိုင်ကို ပြင်ဆင်ပါ:** `/app/dashboard/(overview)/page.tsx` ထဲက `fetchLatestInvoices()` ခေါ်ထားတာနဲ့ `latestInvoices` prop ပို့ထားတာတွေကို ဖယ်ရှားပါ။
> 2. **Suspense နဲ့ ခြုံပတ်ပါ:** `page.tsx` ထဲမှာ `<LatestInvoicesSkeleton>` ကို import လုပ်ပြီး `<LatestInvoices />` ကို `fallback={<LatestInvoicesSkeleton />}` ပါတဲ့ `<Suspense>` boundary နဲ့ ခြုံပတ်ပေးပါ။
> 3. **Component ထဲ Data Fetch ရွှေ့ပါ:** `/app/ui/dashboard/latest-invoices.tsx` ထဲမှာ prop လက်ခံတာကို ဖြုတ်ပြီး `fetchLatestInvoices()` ကို component အတွင်းထဲမှာ တိုက်ရိုက် import လုပ်ကာ ခေါ်သုံးပေးပါ။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** မီးဖိုချောင်မှာ စားဖိုမှူးချုပ်က ဟင်းပွဲအားလုံးအတွက် ပစ္စည်းတွေ လိုက်ဝယ်ပေးနေမယ့်အစား အချိုပွဲဌာနက သူ့အချိုပွဲအတွက် လိုတဲ့ပစ္စည်းကို ကိုယ်တိုင်တာဝန်ယူပြင်ဆင်စေလိုက်သလိုပါပဲ။ ဒါဆိုရင် အချိုပွဲဌာန ပြင်ဆင်နေချိန်မှာ ကျန်တဲ့ဌာနတွေက ရပ်စောင့်နေစရာ မလိုတော့ပါဘူး။
>
> **သတိပြုရန်:** `/app/ui/dashboard/latest-invoices.tsx` ကို ပြင်တဲ့အခါ အရင်က `page.tsx` ကနေ ပို့ပေးနေတဲ့ props တွေကို component ကနေ မမေ့မလျော့ ဖယ်ရှားဖို့ လိုအပ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** အထက်ပါ အဆင့် `၃` ဆင့်အတိုင်း `page.tsx` နဲ့ `latest-invoices.tsx` ဖိုင်နှစ်ခုကို ကိုယ်တိုင်ပြင်ဆင်ပြီး browser မှာ စမ်းသပ်ကြည့်ပါ။ ပြီးမှ toggle ထဲက solution code နဲ့ တိုက်ဆိုင်စစ်ဆေးပါ။
>
> > [!question]- `<LatestInvoices>` ကို streaming လုပ်ဖို့ ဘယ်ဖိုင်နှစ်ဖိုင်ကို အဓိက ပြင်ဆင်ပေးရသလဲ။
> > **အဖြေ:** `/app/dashboard/(overview)/page.tsx` (data fetch ဖယ်ရှားပြီး `<Suspense>` နဲ့ ခြုံပတ်ရန်) နဲ့ `/app/ui/dashboard/latest-invoices.tsx` (props ဖယ်ရှားပြီး `fetchLatestInvoices()` ကို အတွင်းထဲမှာ ခေါ်သုံးရန်) တို့ ဖြစ်ပါတယ်။

## Component တွေကို အုပ်စုဖွဲ့ခြင်း (Grouping components)

ကောင်းပါတယ်! ပြီးခါနီးပါပြီ၊ အခု `<Card>` component တွေကို Suspense နဲ့ ခြုံပတ်ဖို့ လိုပါတယ်။ Card တစ်ခုချင်းစီအတွက် data ကို သီးခြား fetch လုပ်လို့ ရပေမယ့် card တွေ load ဖြစ်လာတဲ့အခါ တစ်ခုချင်း _ဖျတ်ခနဲ ပေါ်လာတဲ့ (popping)_ ပုံစံ ဖြစ်သွားနိုင်ပြီး ဒါက user အတွက် အမြင်ပိုင်းမှာ အဆင်မပြေ ဖြစ်စေနိုင်ပါတယ်။

ဒီတော့ ဒီပြဿနာကို ဘယ်လိုဖြေရှင်းမလဲ။

_အဆင့်လိုက် ပေါ်လာတဲ့ (staggered)_ ပုံစံမျိုး ပိုဖြစ်စေဖို့ wrapper component တစ်ခုသုံးပြီး card တွေကို အုပ်စုဖွဲ့နိုင်ပါတယ်။ ဆိုလိုတာက static ဖြစ်တဲ့ `<SideNav/>` ကို အရင်ဆုံး ပြသပြီး၊ အဲဒီနောက်မှ card တွေ စသည်ဖြင့် ပေါ်လာမှာ ဖြစ်ပါတယ်။

`page.tsx` ဖိုင်ထဲမှာ:

1. `<Card>` component တွေကို ဖျက်ပါ။
2. `fetchCardData()` function ကို ဖျက်ပါ။
3. `<CardWrapper />` လို့ခေါ်တဲ့ **wrapper** component အသစ်တစ်ခုကို import လုပ်ပါ။
4. `<CardsSkeleton />` လို့ခေါ်တဲ့ **skeleton** component အသစ်တစ်ခုကို import လုပ်ပါ။
5. `<CardWrapper />` ကို Suspense နဲ့ ခြုံပတ်ပါ။

/app/dashboard/(overview)/page.tsx

```tsx
import CardWrapper from '@/app/ui/dashboard/cards';
// ...
import {
  RevenueChartSkeleton,
  LatestInvoicesSkeleton,
  CardsSkeleton,
} from '@/app/ui/skeletons';
 
export default async function Page() {
  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Dashboard
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Suspense fallback={<CardsSkeleton />}>
          <CardWrapper />
        </Suspense>
      </div>
      // ...
    </main>
  );
}
```

ပြီးရင် `/app/ui/dashboard/cards.tsx` ဖိုင်ထဲကို သွားပြီး `fetchCardData()` function ကို import လုပ်ကာ `<CardWrapper/>` component ထဲမှာ ခေါ်သုံး (invoke) လိုက်ပါ။ ဒီ component ထဲမှာ လိုအပ်တဲ့ code တွေကို uncomment လုပ်ဖို့ သေချာစစ်ဆေးပါ။

/app/ui/dashboard/cards.tsx

```tsx
// ...
import { fetchCardData } from '@/app/lib/data';
 
// ...
 
export default async function CardWrapper() {
  const {
    numberOfInvoices,
    numberOfCustomers,
    totalPaidInvoices,
    totalPendingInvoices,
  } = await fetchCardData();
 
  return (
    <>
      <Card title="Collected" value={totalPaidInvoices} type="collected" />
      <Card title="Pending" value={totalPendingInvoices} type="pending" />
      <Card title="Total Invoices" value={numberOfInvoices} type="invoices" />
      <Card
        title="Total Customers"
        value={numberOfCustomers}
        type="customers"
      />
    </>
  );
}
```

Page ကို refresh လုပ်လိုက်ရင် card တွေအားလုံး တစ်ပြိုင်နက်တည်း load ဖြစ်လာတာကို မြင်ရပါလိမ့်မယ်။ Component အများကြီးကို တစ်ချိန်တည်းမှာ load ဖြစ်စေချင်တဲ့အခါ ဒီပုံစံကို အသုံးပြုနိုင်ပါတယ်။

> [!teaching] 📘 Component တွေကို အုပ်စုဖွဲ့ခြင်း
> **အဓိကအချက်:** `<Card>` component တွေကို တစ်ခုချင်းစီ data fetch လုပ်ပြီး stream လုပ်မယ်ဆိုရင် card တွေက တစ်ခုပြီးတစ်ခု _ဖျတ်ခနဲ ပေါ်လာတဲ့ (popping)_ ပုံစံဖြစ်ပြီး user အတွက် အမြင်ပိုင်း အဆင်မပြေ ဖြစ်စေနိုင်ပါတယ်။ အဲဒီအစား `<CardWrapper />` လို့ခေါ်တဲ့ wrapper component တစ်ခုနဲ့ card တွေကို အုပ်စုဖွဲ့ပြီး `<Suspense fallback={<CardsSkeleton />}>` ထဲ ထည့်လိုက်ခြင်းအားဖြင့် card တွေအားလုံး တစ်ပြိုင်နက်တည်း load ဖြစ်လာစေနိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Card တစ်ခုချင်းစီ မတူညီတဲ့အချိန်မှာ ဖျတ်ခနဲ ခုန်ပေါ်လာတာက user အတွက် မျက်စိရှုပ်စရာ ဖြစ်စေပါတယ်။ Wrapper component သုံးပြီး အုပ်စုဖွဲ့လိုက်တဲ့အခါ static `<SideNav/>` အရင်ပေါ်ပြီး နောက်မှ card အုပ်စုတစ်ခုလုံး တစ်ပြိုင်နက်တည်း ညီညီညာညာ ပေါ်လာတဲ့ _အဆင့်လိုက် ပေါ်လာတဲ့ (staggered)_ ပုံစံမျိုးကို ရရှိစေပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Card တွေကို အုပ်စုဖွဲ့ stream လုပ်ဖို့ `page.tsx` နဲ့ `cards.tsx` မှာ အောက်ပါအတိုင်း ပြင်ဆင်ရပါတယ်:
>
> 1. `page.tsx` ထဲက `<Card>` component တွေနဲ့ `fetchCardData()` function ကို ဖျက်လိုက်ပါ။
> 2. `page.tsx` ထဲမှာ `<CardWrapper />` နဲ့ `<CardsSkeleton />` ကို import လုပ်ပြီး `<CardWrapper />` ကို `<Suspense fallback={<CardsSkeleton />}>` နဲ့ ခြုံပတ်လိုက်ပါ။
> 3. `/app/ui/dashboard/cards.tsx` ဖိုင်ထဲမှာ `fetchCardData()` ကို import လုပ်ပြီး `<CardWrapper/>` component ထဲမှာ ခေါ်သုံးကာ လိုအပ်တဲ့ code တွေကို uncomment လုပ်ပေးလိုက်ပါ။ ဒါဆိုရင် card တွေအားလုံး တစ်ချိန်တည်းမှာ load ဖြစ်လာပါလိမ့်မယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စင်မြင့်ပေါ်မှာ အကအဖွဲ့တစ်ဖွဲ့ ဖျော်ဖြေတဲ့အခါ အဖွဲ့ဝင်တစ်ယောက်ချင်းစီ စင်ပေါ်ကို မညီမညာ ထွက်လာတာထက် ကန့်လန့်ကာ (`<CardsSkeleton />`) နောက်ကွယ်မှာ အဖွဲ့သားအားလုံး စုစည်းပြီးမှ ကန့်လန့်ကာ ဖွင့်ချလိုက်သလိုပါပဲ။ အားလုံး တစ်ပြိုင်တည်း သပ်သပ်ရပ်ရပ် ထွက်ပေါ်လာတာကို မြင်ရပါတယ်။
>
> **သတိပြုရန်:** `/app/ui/dashboard/cards.tsx` ဖိုင်ထဲမှာ `<CardWrapper/>` အလုပ်လုပ်ဖို့အတွက် comment ပိတ်ထားတဲ့ လိုအပ်တဲ့ code တွေကို uncomment လုပ်ဖို့ သေချာစစ်ဆေးပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `page.tsx` မှာ `<CardWrapper />` ကို `<Suspense>` နဲ့ ခြုံပတ်ပြီး `/app/ui/dashboard/cards.tsx` ထဲမှာ `fetchCardData()` ကို ခေါ်သုံးကာ uncomment လုပ်ကြည့်ပါ။ Page ကို refresh လုပ်တဲ့အခါ card တွေအားလုံး တစ်ပြိုင်နက်တည်း load ဖြစ်လာတာကို စစ်ဆေးပါ။
>
> > [!question]- Card တွေကို တစ်ခုချင်းစီ သီးခြား Suspense မထားဘဲ `<CardWrapper />` နဲ့ ဘာကြောင့် အုပ်စုဖွဲ့ရတာလဲ။
> > **အဖြေ:** Card တစ်ခုချင်းစီ load ဖြစ်ရင် _ဖျတ်ခနဲ ပေါ်လာတဲ့ (popping)_ ပုံစံ ဖြစ်ပြီး user အတွက် အမြင်ပိုင်း အဆင်မပြေ ဖြစ်စေနိုင်တာကြောင့် card တွေအားလုံး တစ်ပြိုင်နက်တည်း load ဖြစ်လာစေဖို့ `<CardWrapper />` နဲ့ အုပ်စုဖွဲ့ရတာ ဖြစ်ပါတယ်။

## Suspense boundary တွေကို ဘယ်နေရာမှာ ထားမလဲဆိုတာ ဆုံးဖြတ်ခြင်း (Deciding where to place your Suspense boundaries)

Suspense boundary တွေကို ဘယ်နေရာမှာ ထားမလဲဆိုတာက အချက်အနည်းငယ်ပေါ်မှာ မူတည်ပါတယ်:

1. Page က stream ဖြစ်နေချိန်မှာ user ကို ဘယ်လိုအတွေ့အကြုံမျိုး ရစေချင်သလဲ။
2. ဘယ်အကြောင်းအရာကို ဦးစားပေး ပြသချင်သလဲ။
3. Component တွေက data fetching အပေါ် မှီခိုနေသလား။

Dashboard page ကို ပြန်ကြည့်လိုက်ပါ၊ မတူညီအောင် လုပ်ခဲ့ချင်တာမျိုး ရှိသလား။

စိတ်မပူပါနဲ့။ တစ်ခုတည်းသော အဖြေမှန်ရယ်လို့ မရှိပါဘူး။

- `loading.tsx` နဲ့ လုပ်ခဲ့သလို **page တစ်ခုလုံး**ကို stream လုပ်နိုင်ပါတယ်... ဒါပေမယ့် component တွေထဲက တစ်ခုမှာ နှေးကွေးတဲ့ data fetch ရှိနေရင် load ကြာချိန် ပိုရှည်သွားစေနိုင်ပါတယ်။
- **Component တိုင်း**ကို တစ်ခုချင်းစီ သီးခြား stream လုပ်နိုင်ပါတယ်... ဒါပေမယ့် အဆင်သင့်ဖြစ်လာတာနဲ့အမျှ UI တွေက screen ပေါ်ကို _ဖျတ်ခနဲ ပေါ်လာတာ (popping)_ မျိုး ဖြစ်စေနိုင်ပါတယ်။
- **Page section တွေ**ကို streaming လုပ်ခြင်းအားဖြင့် _အဆင့်လိုက် ပေါ်လာတဲ့ (staggered)_ ပုံစံမျိုးလည်း ဖန်တီးနိုင်ပါတယ်။ ဒါပေမယ့် wrapper component တွေ ဖန်တီးပေးဖို့တော့ လိုပါလိမ့်မယ်။

Suspense boundary တွေကို ဘယ်နေရာမှာ ထားမလဲဆိုတာက application အပေါ် မူတည်ပြီး ကွဲပြားပါလိမ့်မယ်။ ယေဘုယျအားဖြင့် data fetch လုပ်တာတွေကို တကယ်လိုအပ်တဲ့ component တွေဆီ အောက်ဆင်းရွှေ့ထားပြီး အဲဒီ component တွေကို Suspense နဲ့ ခြုံပတ်ထားတာက အလေ့အကျင့်ကောင်းတစ်ခု ဖြစ်ပါတယ်။ ဒါပေမယ့် application ရဲ့ လိုအပ်ချက်အရ section တွေ ဒါမှမဟုတ် page တစ်ခုလုံးကို streaming လုပ်တာကလည်း မှားယွင်းတာမျိုး မရှိပါဘူး။

Suspense နဲ့ စမ်းသပ်ကြည့်ပြီး ဘယ်ဟာက အကောင်းဆုံး အလုပ်ဖြစ်သလဲဆိုတာ ရှာဖွေဖို့ မကြောက်ပါနဲ့၊ ဒါဟာ ပိုမိုနှစ်လိုဖွယ်ကောင်းတဲ့ အသုံးပြုသူအတွေ့အကြုံတွေ ဖန်တီးပေးနိုင်တဲ့ အစွမ်းထက် API တစ်ခု ဖြစ်ပါတယ်။

> [!teaching] 📘 Suspense boundary တွေကို ဘယ်နေရာမှာ ထားမလဲဆိုတာ ဆုံးဖြတ်ခြင်း
> **အဓိကအချက်:** Suspense boundary တွေကို ဘယ်နေရာမှာ ထားမလဲဆိုတာအတွက် တစ်ခုတည်းသော အဖြေမှန်ရယ်လို့ မရှိပါဘူး။ Page stream ဖြစ်နေချိန်မှာ user ကို ဘယ်လိုအတွေ့အကြုံ ရစေချင်သလဲ၊ ဘယ်အကြောင်းအရာကို ဦးစားပေးချင်သလဲ၊ component တွေက data fetching အပေါ် မှီခိုနေသလားဆိုတဲ့ အချက် 3 ချက်ပေါ် မူတည်ပြီး page တစ်ခုလုံး (`loading.tsx`)၊ component တစ်ခုချင်းစီ၊ ဒါမှမဟုတ် page section အလိုက် (wrapper component) ဆိုပြီး ရွေးချယ်သုံးစွဲနိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Streaming နည်းလမ်းတိုင်းမှာ သူ့အားသာချက်နဲ့ အားနည်းချက် ရှိတာကြောင့် ကိုယ့် application ရဲ့ လိုအပ်ချက်နဲ့ ကိုက်ညီတဲ့ နေရာချထားမှုကို ရွေးချယ်တတ်ဖို့ အရေးကြီးပါတယ်။ ယေဘုယျအားဖြင့် data fetch လုပ်တာတွေကို တကယ်လိုအပ်တဲ့ component တွေဆီ အောက်ဆင်းရွှေ့ပြီး Suspense နဲ့ ခြုံပတ်ထားတာက အလေ့အကျင့်ကောင်း ဖြစ်ပေမယ့် application လိုအပ်ချက်အရ section အလိုက် သို့မဟုတ် page တစ်ခုလုံးကို stream လုပ်တာလည်း မှားယွင်းတာမျိုး မရှိပါဘူး။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Suspense boundary နေရာချထားမှု ပုံစံ 3 မျိုးကို အောက်ပါအတိုင်း နှိုင်းယှဉ်စဉ်းစားနိုင်ပါတယ်:
>
> 1. **Page တစ်ခုလုံး (`loading.tsx`):** Page တစ်ခုလုံးကို stream လုပ်နိုင်ပေမယ့် component တွေထဲက တစ်ခုမှာ နှေးကွေးတဲ့ data fetch ရှိနေရင် load ကြာချိန် ပိုရှည်သွားစေနိုင်ပါတယ်။
> 2. **Component တိုင်း တစ်ခုချင်းစီ:** Component တစ်ခုချင်း အဆင်သင့်ဖြစ်တာနဲ့ ပြပေးနိုင်ပေမယ့် UI တွေက screen ပေါ်ကို _ဖျတ်ခနဲ ပေါ်လာတာ (popping)_ မျိုး ဖြစ်စေနိုင်ပါတယ်။
> 3. **Page section တွေအလိုက်:** Wrapper component တွေ ဖန်တီးပေးဖို့ လိုအပ်ပေမယ့် _အဆင့်လိုက် ပေါ်လာတဲ့ (staggered)_ သပ်ရပ်တဲ့ ပုံစံမျိုး ဖန်တီးနိုင်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ပွဲတစ်ခုမှာ ဓာတ်ပုံရိုက်ဖို့ လူစုသလိုပါပဲ။ တစ်ခန်းလုံးက လူအားလုံး စုံမှ ရိုက်မလား (page တစ်ခုလုံး)၊ တစ်ယောက်ချင်း ရောက်လာတိုင်း ရိုက်မလား (component တိုင်း)၊ ဒါမှမဟုတ် မိသားစုအုပ်စုလိုက် စုပြီး အလှည့်ကျ ရိုက်မလား (page section တွေ) ဆိုတာ ပွဲရဲ့ လိုအပ်ချက်နဲ့ ဦးစားပေးမှုပေါ် မူတည်ပြီး ဆုံးဖြတ်ရတာ ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** Suspense ဟာ ပိုမိုနှစ်လိုဖွယ်ကောင်းတဲ့ အသုံးပြုသူအတွေ့အကြုံတွေ ဖန်တီးပေးနိုင်တဲ့ အစွမ်းထက် API တစ်ခု ဖြစ်တာကြောင့် ကိုယ့် application အတွက် ဘယ်ပုံစံက အကောင်းဆုံး အလုပ်ဖြစ်သလဲဆိုတာ စမ်းသပ်ကြည့်ဖို့ မကြောက်ပါနဲ့။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** Dashboard page ကို ပြန်ကြည့်ပြီး page တစ်ခုလုံး၊ section အလိုက်၊ ဒါမှမဟုတ် component အလိုက် ခွဲထားတဲ့ နေရာတွေထဲမှာ မတူညီအောင် ပြောင်းလဲစမ်းသပ်ကြည့်ချင်တာမျိုး ရှိသလားဆိုတာ ပြန်လည်သုံးသပ်ကြည့်ပါ။
>
> > [!question]- Suspense boundary တွေကို ဘယ်နေရာမှာ ထားမလဲဆိုတာ ဆုံးဖြတ်တဲ့အခါ ဘယ်အချက် 3 ချက်ကို ထည့်သွင်းစဉ်းစားသင့်သလဲ။
> > **အဖြေ:** (1) Page stream ဖြစ်နေချိန်မှာ user ကို ဘယ်လိုအတွေ့အကြုံမျိုး ရစေချင်သလဲ၊ (2) ဘယ်အကြောင်းအရာကို ဦးစားပေး ပြသချင်သလဲ၊ (3) Component တွေက data fetching အပေါ် မှီခိုနေသလား ဆိုတဲ့ အချက် 3 ချက် ဖြစ်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

ယေဘုယျအားဖြင့် Suspense နဲ့ data fetching ကို တွဲဖက်အသုံးပြုတဲ့အခါ ဘယ်အရာကို အလေ့အကျင့်ကောင်းအဖြစ် သတ်မှတ်သလဲ။

A

Data fetch လုပ်တာတွေကို parent component ဆီ အပေါ်တင်ရွှေ့ခြင်း

B

Data fetching အတွက် Suspense သုံးတာကို ရှောင်ကြဉ်ခြင်း

C

Data fetch လုပ်တာတွေကို တကယ်လိုအပ်တဲ့ component တွေဆီ အောက်ဆင်းရွှေ့ခြင်း

D

Error boundary တွေအတွက်သာ Suspense ကို အသုံးပြုခြင်း

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** C — Chapter ထဲမှာ ဖော်ပြထားတဲ့အတိုင်း ယေဘုယျအားဖြင့် data fetch လုပ်တာတွေကို တကယ်လိုအပ်တဲ့ component တွေဆီ အောက်ဆင်းရွှေ့ထားပြီး အဲဒီ component တွေကို Suspense နဲ့ ခြုံပတ်ထားတာက အလေ့အကျင့်ကောင်း ဖြစ်ပါတယ်။ (A လို parent component ဆီ အပေါ်တင်ရွှေ့ရင် page တစ်ခုလုံးကို နှေးကွေးပိတ်ဆို့စေနိုင်ပြီး၊ B နဲ့ D တို့ကလည်း Suspense ရဲ့ data fetching နဲ့ streaming အသုံးဝင်ပုံနဲ့ မကိုက်ညီပါဘူး။)

## ရှေ့ဆက်လေ့လာမယ့် အကြောင်းအရာ (Looking ahead)

Streaming နဲ့ Server Components တွေက data fetching နဲ့ loading state တွေကို ကိုင်တွယ်ဖြေရှင်းဖို့ နည်းလမ်းသစ်တွေ ပေးစွမ်းပြီး အဆုံးစွန်မှာတော့ တကယ်သုံးစွဲမယ့် အသုံးပြုသူအတွေ့အကြုံကို ပိုမိုကောင်းမွန်စေဖို့ ရည်ရွယ်ပါတယ်။

နောက်အခန်းမှာ Next.js API တွေကို သုံးပြီး dashboard application ထဲမှာ search နဲ့ စာမျက်နှာခွဲပြသမှု (pagination) ကို ဘယ်လိုထည့်သွင်းမလဲဆိုတာ လေ့လာရပါမယ်။
