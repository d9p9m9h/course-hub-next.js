---
title: Static နဲ့ Dynamic Rendering (Static and Dynamic Rendering)
summary: Static rendering နှင့် Dynamic rendering ကွာခြားချက်၊ အသုံးပြုသင့်သည့် အခြေအနေများနှင့် နှေးကွေးသော data fetch ကို simulate လုပ်ကြည့်ခြင်း။
minutes: 15
objectives:
  - Static rendering ဆိုတာ ဘာလဲနှင့် application ၏ စွမ်းဆောင်ရည်ကို တိုးတက်စေပုံကို နားလည်ခြင်း
  - Dynamic rendering ဆိုတာ ဘာလဲနှင့် ဘယ်အချိန်မှာ သုံးသင့်သည်ကို သိရှိခြင်း
  - Dashboard ကို dynamic ဖြစ်အောင် ပြုလုပ်သည့် နည်းလမ်းများကို နားလည်ခြင်း
  - နှေးကွေးသော data fetch တစ်ခုကို simulate လုပ်ပြီး UI အပေါ် သက်ရောက်မှုကို လေ့လာခြင်း
---

[မူရင်း Next.js Learn အခန်း 08](https://nextjs.org/learn/dashboard-app/static-and-dynamic-rendering)

အရင်အခန်းမှာ Dashboard Overview page အတွက် data တွေကို fetch လုပ်ခဲ့ပါတယ်။ ဒါပေမယ့် လက်ရှိ setup ရဲ့ ကန့်သတ်ချက် နှစ်ခုကို အကျဉ်းချုပ် ဆွေးနွေးခဲ့ကြပါတယ်:

1. Data request တွေက မရည်ရွယ်ဘဲ waterfall တစ်ခုကို ဖန်တီးနေပါတယ်။
2. Dashboard က static ဖြစ်နေတာကြောင့် ဘယ် data update မှ application ပေါ်မှာ ပေါ်လာမှာ မဟုတ်ပါဘူး။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

Static rendering ဆိုတာ ဘာလဲနဲ့ application ရဲ့ စွမ်းဆောင်ရည် (performance) ကို ဘယ်လို တိုးတက်စေနိုင်သလဲ။

Dynamic rendering ဆိုတာ ဘာလဲနဲ့ ဘယ်အချိန်မှာ သုံးသင့်သလဲ။

Dashboard ကို dynamic ဖြစ်အောင် ပြုလုပ်တဲ့ နည်းလမ်းအမျိုးမျိုး။

နှေးကွေးတဲ့ data fetch တစ်ခုကို simulate လုပ်ပြီး ဘာဖြစ်မလဲ ကြည့်ကြည့်ပါ။

### Static Rendering ဆိုတာ ဘာလဲ? (What is Static Rendering?)

Static rendering မှာဆိုရင် data fetching နဲ့ rendering တွေက build time (deploy လုပ်တဲ့အချိန်) ဒါမှမဟုတ် [data ကို revalidate လုပ်တဲ့အချိန်](https://nextjs.org/docs/app/building-your-application/data-fetching/fetching-caching-and-revalidating#revalidating-data) မှာ server ပေါ်မှာ လုပ်ဆောင်ပါတယ်။

User တစ်ယောက်က application ဆီ ဝင်ရောက်ကြည့်ရှုတိုင်း cache လုပ်ထားတဲ့ ရလဒ်ကို ထုတ်ပေးပါတယ်။ Static rendering မှာ အကျိုးကျေးဇူးအချို့ ရှိပါတယ်:

- **ပိုမြန်တဲ့ Website များ** - ကြိုတင် prerender လုပ်ထားတဲ့ content ကို [Vercel](https://vercel.com/) လို platform တွေပေါ်မှာ deploy လုပ်တဲ့အခါ cache လုပ်ပြီး ကမ္ဘာအနှံ့ ဖြန့်ဝေထားနိုင်ပါတယ်။ ဒါကြောင့် ကမ္ဘာတစ်ဝှမ်းက user တွေအနေနဲ့ website ရဲ့ content ကို ပိုမြန်မြန်ဆန်ဆန်နဲ့ စိတ်ချယုံကြည်စွာ ဝင်ရောက်ကြည့်ရှုနိုင်စေပါတယ်။
- **Server ဝန်အား လျော့နည်းခြင်း** - Content ကို cache လုပ်ထားပြီးသားဖြစ်တာကြောင့် server အနေနဲ့ user request တစ်ခုချင်းစီအတွက် content ကို dynamic အနေနဲ့ ထုတ်ပေးနေစရာ မလိုပါဘူး။ ဒါက compute ကုန်ကျစရိတ်တွေကို လျှော့ချပေးနိုင်ပါတယ်။
- **SEO** - Page စတင် load လုပ်တဲ့အချိန်မှာကတည်းက content က အသင့်ရှိနေပြီးသားဖြစ်တာကြောင့် search engine crawler တွေအနေနဲ့ prerender လုပ်ထားတဲ့ content ကို index လုပ်ဖို့ ပိုလွယ်ကူပါတယ်။ ဒါက search engine ranking တွေ ပိုတက်လာစေနိုင်ပါတယ်။

Static rendering က static blog post ဒါမှမဟုတ် product page လိုမျိုး **data မပါတဲ့** UI ဒါမှမဟုတ် **user တွေအားလုံး မျှဝေသုံးစွဲတဲ့ data ပါတဲ့** UI တွေအတွက် အသုံးဝင်ပါတယ်။ ပုံမှန် update လုပ်နေတဲ့ တစ်ဦးချင်းစီအတွက် သီးသန့်ဖြစ်တဲ့ (personalized) data တွေပါတဲ့ dashboard တစ်ခုအတွက်တော့ အဆင်ပြေတဲ့ ရွေးချယ်မှု ဖြစ်ချင်မှ ဖြစ်ပါလိမ့်မယ်။

Static rendering ရဲ့ ဆန့်ကျင်ဘက်ကတော့ dynamic rendering ဖြစ်ပါတယ်။

> [!teaching] 📘 Static Rendering ဆိုတာ ဘာလဲ?
> **အဓိကအချက်:** Static rendering ဆိုတာ user တွေ website ကို ဝင်ကြည့်တဲ့အချိန်ကျမှ စာမျက်နှာကို ချက်ချင်း တည်ဆောက်ပေးတာမျိုး မဟုတ်ဘဲ build time (deploy လုပ်တဲ့အချိန်) ဒါမှမဟုတ် data ကို revalidate လုပ်တဲ့အချိန်မှာကတည်းက server ပေါ်မှာ data fetching နဲ့ rendering တွေကို ကြိုတင်လုပ်ဆောင်ထားတဲ့ နည်းလမ်း ဖြစ်ပါတယ်။ အဲဒီလို ကြိုတင် prerender လုပ်ပြီးသား ရလဒ်ကို cache ထဲမှာ သိမ်းထားပြီး user ဝင်ကြည့်တိုင်း အသင့်ထုတ်ပေးတာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Data မပါတဲ့ UI တွေ ဒါမှမဟုတ် user အားလုံး မြင်ရတဲ့ data ချင်း တူညီနေတဲ့ စာမျက်နှာတွေ (ဥပမာ- static blog post နဲ့ product page တွေ) အတွက် user တစ်ယောက် ဝင်လာတိုင်း server က အစအဆုံး အသစ်ပြန်တွက်ချက် render လုပ်နေစရာ မလိုပါဘူး။ Static rendering ကို သုံးလိုက်တဲ့အခါ cache လုပ်ထားတဲ့ content ကို ကမ္ဘာအနှံ့ ဖြန့်ဝေထားနိုင်လို့ website ပိုမြန်လာသလို server ဝန်အားနဲ့ compute ကုန်ကျစရိတ်တွေကိုပါ သိသိသာသာ လျှော့ချပေးနိုင်ပါတယ်။ ဒါ့အပြင် page load လုပ်ချိန်မှာကတည်းက content အသင့်ရှိနေတာကြောင့် search engine crawler တွေက index လုပ်ရတာ ပိုလွယ်ကူပြီး SEO အဆင့်သတ်မှတ်ချက်တွေကိုလည်း ပိုကောင်းလာစေနိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Static rendering ရဲ့ အလုပ်လုပ်ပုံ အဆင့်ဆင့်ကို အောက်ပါအတိုင်း မြင်ကြည့်နိုင်ပါတယ်-
> 1. Application ကို deploy လုပ်တဲ့ build time (သို့မဟုတ် data ကို revalidate လုပ်ချိန်) မှာ server က လိုအပ်တဲ့ data fetching နဲ့ rendering တွေကို ကြိုတင်လုပ်ဆောင်ပါတယ်။
> 2. ရရှိလာတဲ့ prerender လုပ်ထားတဲ့ content ကို cache လုပ်ပြီး Vercel လို platform တွေပေါ်မှာ deploy လုပ်တဲ့အခါ ကမ္ဘာအနှံ့ ဖြန့်ဝေသိမ်းဆည်းထားပါတယ်။
> 3. User တစ်ယောက်က application ဆီ ဝင်ရောက်ကြည့်ရှုတိုင်း server က အသစ်ပြန် render မလုပ်တော့ဘဲ cache ထဲမှာ အသင့်ရှိနေတဲ့ ရလဒ်ကိုပဲ တိုက်ရိုက်ထုတ်ပေးပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင်တစ်ဆိုင် မဖွင့်ခင် မနက်ပိုင်းမှာတင် ဟင်းစာရင်း (menu) စာအုပ်တွေကို တစ်ခါတည်း ပုံနှိပ်ထုတ်ထားပြီး စားပွဲတိုင်းမှာ ကြိုတင်ချထားပေးသလိုပါပဲ။ ဆိုင်ထဲကို ဧည့်သည်တစ်ယောက် ဝင်လာတိုင်း မီနူးစာရွက် အသစ်တစ်ရွက် ထပ်ပုံနှိပ်ပေးနေစရာ မလိုဘဲ စားပွဲပေါ်က အသင့်ရှိပြီးသား မီနူးကို ချက်ချင်း ကြည့်နိုင်တာမို့ ပိုမြန်သလို ဆိုင်ဝန်ထမ်းတွေအတွက်လည်း အလုပ်ဝန်ပေါ့ပါတယ်။
>
> **သတိပြုရန်:** Static rendering က ပုံမှန် update လုပ်နေရတဲ့ တစ်ဦးချင်းစီအတွက် သီးသန့်ဖြစ်တဲ့ (personalized) data တွေပါတဲ့ dashboard လို application မျိုးတွေအတွက်တော့ အဆင်ပြေတဲ့ ရွေးချယ်မှု ဖြစ်ချင်မှ ဖြစ်ပါလိမ့်မယ်။ Cache လုပ်ထားတဲ့ ရလဒ်ကိုပဲ ပြန်ထုတ်ပေးနေမှာ ဖြစ်တာကြောင့် နောက်ဆုံး data အပြောင်းအလဲတွေ ချက်ချင်း ပေါ်လာမှာ မဟုတ်ပါဘူး။
>
> > [!question]- ဘယ်လို UI မျိုးတွေမှာ Static rendering ကို အသုံးပြုတာ အသုံးဝင်ပြီး ဘယ်လိုအခြေအနေမှာ မသင့်တော်နိုင်တာလဲ?
> > **အဖြေ:** Data လုံးဝမပါတဲ့ UI တွေနဲ့ user တွေအားလုံး မျှဝေသုံးစွဲတဲ့ data ပါတဲ့ UI တွေ (ဥပမာ- static blog post နဲ့ product page တွေ) အတွက် အသုံးဝင်ပါတယ်။ ပုံမှန် update လုပ်နေတဲ့ တစ်ဦးချင်းစီအတွက် သီးသန့်ဖြစ်တဲ့ (personalized) data တွေပါတဲ့ dashboard လို UI မျိုးတွေမှာတော့ နောက်ဆုံး data အပြောင်းအလဲတွေ ပေါ်လာမှာ မဟုတ်လို့ မသင့်တော်နိုင်ပါဘူး။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Dashboard app တစ်ခုအတွက် static rendering က ဘာကြောင့် သင့်တော်မှု မရှိနိုင်တာလဲ?

A

Website ကို ပိုနှေးစေလို့

B

Server load ပိုများလာမှာမို့

C

Application မှာ နောက်ဆုံး data အပြောင်းအလဲတွေ ပေါ်လာမှာ မဟုတ်လို့

D

Content Delivery Network တစ်ခု လိုအပ်လို့

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** C — Chapter အစပိုင်းနဲ့ Static Rendering ခေါင်းစဉ်အောက်မှာ ရှင်းပြထားတဲ့အတိုင်း static rendering မှာ build time က cache လုပ်ထားတဲ့ ရလဒ်ကိုပဲ ထုတ်ပေးတာကြောင့် dashboard လို ပုံမှန် update ဖြစ်နေတဲ့ data အပြောင်းအလဲတွေကို application မှာ ပြန်မြင်ရမှာ မဟုတ်ပါဘူး။ (A နဲ့ B ကတော့ static rendering ရဲ့ အားသာချက်တွေဖြစ်တဲ့ website ပိုမြန်ခြင်းနဲ့ server load လျော့နည်းခြင်းတို့နဲ့ ဆန့်ကျင်ဘက် ဖြစ်နေပါတယ်)။

## Dynamic Rendering ဆိုတာ ဘာလဲ? (What is Dynamic Rendering?)

Dynamic rendering မှာဆိုရင် user တစ်ဦးချင်းစီအတွက် content ကို **request time** (user က page ကို ဝင်ကြည့်တဲ့အချိန်) မှာ server ပေါ်မှာ render လုပ်ပေးပါတယ်။ Dynamic rendering မှာ အကျိုးကျေးဇူးအချို့ ရှိပါတယ်:

- **Real-Time Data** - Dynamic rendering က application မှာ real-time data ဒါမှမဟုတ် မကြာခဏ update ဖြစ်နေတဲ့ data တွေကို ပြသနိုင်စေပါတယ်။ Data မကြာခဏ ပြောင်းလဲတတ်တဲ့ application တွေအတွက် အသင့်တော်ဆုံးပါပဲ။
- **User တစ်ဦးချင်းစီအလိုက် Content** - Dashboard တွေ ဒါမှမဟုတ် user profile တွေလိုမျိုး တစ်ဦးချင်းစီနဲ့ သက်ဆိုင်တဲ့ personalized content တွေကို ထုတ်ပေးဖို့နဲ့ user interaction ပေါ်မူတည်ပြီး data ကို update လုပ်ဖို့ ပိုလွယ်ကူပါတယ်။
- **Request Time ဆိုင်ရာ အချက်အလက်များ** - Dynamic rendering က cookie တွေ ဒါမှမဟုတ် URL search parameters တွေလိုမျိုး request time ရောက်မှသာ သိနိုင်တဲ့ အချက်အလက်တွေကို ရယူအသုံးပြုနိုင်စေပါတယ်။

> [!teaching] 📘 Dynamic Rendering ဆိုတာ ဘာလဲ?
> **အဓိကအချက်:** Dynamic rendering ဆိုတာ build time မှာ ကြိုတင် render လုပ်မထားဘဲ user တစ်ယောက်က page ကို ဝင်ရောက်ကြည့်ရှုတဲ့ **request time** ရောက်မှသာ အဲဒီ user တစ်ဦးချင်းစီအတွက် server ပေါ်မှာ content ကို render လုပ်ပေးတဲ့ နည်းလမ်း ဖြစ်ပါတယ်။ Static rendering ရဲ့ ဆန့်ကျင်ဘက်ဖြစ်ပြီး user တိုင်းဆီကို နောက်ဆုံး data နဲ့ ကိုက်ညီတဲ့ content ကို ထုတ်ပေးနိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Dashboard တွေ၊ user profile တွေလိုမျိုး တစ်ဦးချင်းစီနဲ့ သက်ဆိုင်တဲ့ personalized content တွေကို ပြသဖို့နဲ့ real-time data ဒါမှမဟုတ် မကြာခဏ update ဖြစ်နေတဲ့ data တွေကို ဖော်ပြဖို့အတွက် build time မှာ တစ်ခါတည်း ပုံသေသိမ်းထားလို့ မရပါဘူး။ ဒါ့အပြင် cookie တွေနဲ့ URL search parameters တွေလို user က page ကို တကယ်ဝင်ကြည့်တဲ့ request time ရောက်မှသာ သိနိုင်တဲ့ အချက်အလက်တွေကို ရယူအသုံးပြုနိုင်ဖို့အတွက်လည်း dynamic rendering ကို လိုအပ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Dynamic rendering မှာ page တစ်ခု ပြသဖို့ အောက်ပါအတိုင်း အလုပ်လုပ်ပါတယ်-
> 1. User တစ်ယောက်က application ရဲ့ page တစ်ခုကို ဝင်ရောက်ကြည့်ရှုတဲ့အခါ (request time မှာ) server ဆီ request ရောက်ရှိလာပါတယ်။
> 2. Server က လိုအပ်ရင် cookie တွေ၊ URL search parameters တွေလို request time ဆိုင်ရာ အချက်အလက်တွေကို ဖတ်ယူပြီး လက်ရှိနောက်ဆုံး data တွေကို fetch လုပ်ပါတယ်။
> 3. အဲဒီ user ရဲ့ interaction ဒါမှမဟုတ် ကိုယ်ပိုင် data တွေနဲ့ ကိုက်ညီတဲ့ content ကို server ပေါ်မှာ render လုပ်ပြီး user ဆီ ပြန်လည်ထုတ်ပေး ပြသပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင်မှာ ကြိုတင်ပြင်ဆင်ထားပြီးသား စားစရာကို ယူစားတာမျိုး မဟုတ်ဘဲ စားသုံးသူ ဝင်လာတဲ့အချိန် (request time) ရောက်မှ မှာကြားချက်အတိုင်း မီးဖိုချောင်မှာ လတ်လတ်ဆတ်ဆတ် ချက်ပြုတ်ပေးသလိုပါပဲ။ စားသုံးသူ တစ်ယောက်ချင်းစီရဲ့ အကြိုက်ပေါ်မူတည်ပြီး ပြင်ဆင်ပေးနိုင်သလို အဲဒီအချိန်မှာ ရှိနေတဲ့ စားပွဲနံပါတ် (request time info) ကိုပါ တစ်ခါတည်း ကြည့်ပြီး လာချပေးနိုင်ပါတယ်။
>
> > [!question]- Dynamic rendering က static rendering နဲ့ render လုပ်တဲ့ အချိန်ချင်း ဘယ်လို ကွာခြားသလဲ?
> > **အဖြေ:** Static rendering က build time (သို့မဟုတ် data ကို revalidate လုပ်ချိန်) မှာ ကြိုတင် render လုပ်ပြီး cache ထဲက ရလဒ်ကို ထုတ်ပေးပေမယ့် dynamic rendering ကတော့ user တစ်ဦးချင်းစီ page ကို ဝင်ကြည့်တဲ့ request time ရောက်မှသာ server ပေါ်မှာ render လုပ်ပေးတာ ဖြစ်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

ဘယ်လို အချက်အလက်မျိုးကို ပုံမှန်အားဖြင့် request time ရောက်မှသာ သိနိုင်တာလဲ?

A

Database schema

B

URL Path

C

Cookie တွေနဲ့ URL search params

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** C — Dynamic Rendering ခေါင်းစဉ်ရဲ့ Request Time ဆိုင်ရာ အချက်အလက်များ (Request Time Information) အပိုင်းမှာ ဖော်ပြထားတဲ့အတိုင်း cookie တွေနဲ့ URL search parameters တွေဟာ user တစ်ယောက်က page ကို တကယ်ဝင်ရောက်ကြည့်ရှုတဲ့ request time ရောက်မှသာ သိနိုင်တဲ့ အချက်အလက်တွေ ဖြစ်ပါတယ်။

## နှေးကွေးတဲ့ Data Fetch ကို Simulate လုပ်ကြည့်ခြင်း (Simulating a Slow Data Fetch)

ကျွန်တော်တို့ တည်ဆောက်နေတဲ့ dashboard application က dynamic ဖြစ်ပါတယ်။

ဒါပေမယ့် အရင်အခန်းမှာ ပြောခဲ့တဲ့ ပြဿနာတစ်ခုတော့ ကျန်နေပါသေးတယ်။ Data request တစ်ခုက တခြား request တွေအားလုံးထက် ပိုနှေးနေရင် ဘာဖြစ်မလဲ?

နှေးကွေးတဲ့ data fetch တစ်ခုကို simulate လုပ်ကြည့်ကြရအောင်။ `app/lib/data.ts` ထဲက `fetchRevenue()` အထဲမှာ ရှိတဲ့ `console.log` နဲ့ `setTimeout` ကို uncomment လုပ်ပေးပါ:

/app/lib/data.ts

```ts
export async function fetchRevenue() {
  try {
    // We artificially delay a response for demo purposes.
    // Don't do this in production :)
    console.log('Fetching revenue data...');
    await new Promise((resolve) => setTimeout(resolve, 3000));
 
    const data = await sql<Revenue[]>`SELECT * FROM revenue`;
 
    console.log('Data fetch completed after 3 seconds.');
 
    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch revenue data.');
  }
}
```

အခု tab အသစ်တစ်ခုမှာ [http://localhost:3000/dashboard/](http://localhost:3000/dashboard/) ကို ဖွင့်ကြည့်ပြီး page load လုပ်ချိန် ဘယ်လောက် ပိုကြာသွားသလဲ သတိထားကြည့်ပါ။ Terminal ထဲမှာလည်း အောက်ပါ message တွေကို မြင်ရပါလိမ့်မယ်:

```ts
Fetching revenue data...
Data fetch completed after 3 seconds.
```

ဒီနေရာမှာ နှေးကွေးတဲ့ data fetch တစ်ခုကို simulate လုပ်ဖို့အတွက် 3 စက္ကန့် ကြာနှောင့်နှေးမှုတစ်ခုကို တမင်ဖန်တီးထည့်သွင်းလိုက်တာ ဖြစ်ပါတယ်။ ရလဒ်အနေနဲ့ data ကို fetch လုပ်နေတဲ့အချိန်အတွင်း ဝင်ရောက်ကြည့်ရှုသူဆီ UI ကို မပြသနိုင်ဘဲ page တစ်ခုလုံး ပိတ်ဆို့ခံထားရပါတယ်။ ဒါက developer တွေ ဖြေရှင်းရလေ့ရှိတဲ့ စိန်ခေါ်မှုတစ်ခုဆီ ရောက်လာစေပါတယ်:

Dynamic rendering မှာဆိုရင် **ကိုယ့် application က အနှေးဆုံး data fetch လောက်ပဲ မြန်နိုင်ပါတယ်။**

> [!teaching] 📘 နှေးကွေးတဲ့ Data Fetch ကို Simulate လုပ်ကြည့်ခြင်း
> **အဓိကအချက်:** ကျွန်တော်တို့ တည်ဆောက်နေတဲ့ dashboard application က dynamic ဖြစ်ပေမယ့် data request တွေထဲက တစ်ခုက တခြား request တွေအားလုံးထက် ပိုနှေးနေခဲ့ရင် ဘာဖြစ်မလဲဆိုတာကို လက်တွေ့ simulate လုပ်ကြည့်ရမှာ ဖြစ်ပါတယ်။ `fetchRevenue()` ထဲမှာ 3 စက္ကန့် ကြာနှောင့်နှေးမှုတစ်ခု ထည့်စမ်းလိုက်တဲ့အခါ data ကို fetch လုပ်နေတဲ့အချိန်အတွင်း page တစ်ခုလုံး UI မပြသနိုင်ဘဲ ပိတ်ဆို့ခံထားရတာကို တွေ့ရမှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Dynamic rendering မှာ request တစ်ခု နှေးသွားတာက user မြင်တွေ့ရမှုအပေါ် ဘယ်လောက်အထိ သက်ရောက်မှု ရှိသလဲဆိုတာကို ကိုယ်တိုင်မြင်တွေ့ နားလည်ဖို့ လိုအပ်ပါတယ်။ ဒီလို တမင်နှေးအောင် simulate လုပ်ကြည့်ခြင်းအားဖြင့် နှေးတဲ့ data fetch တစ်ခုတည်းကြောင့် page တစ်ခုလုံး ကြာမြင့်သွားရတဲ့ စိန်ခေါ်မှုကို ရှင်းရှင်းလင်းလင်း သဘောပေါက်နိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** ဒီစမ်းသပ်မှုမှာ `fetchRevenue()` ထဲက comment ပိတ်ထားတဲ့ `console.log` နဲ့ `setTimeout` ကို uncomment လုပ်လိုက်တဲ့အခါ အောက်ပါအတိုင်း ဖြစ်ပေါ်လာပါတယ်-
> 1. Browser ကနေ `http://localhost:3000/dashboard/` ကို ဖွင့်လိုက်တာနဲ့ dynamic rendering ဖြစ်တာကြောင့် server က လိုအပ်တဲ့ data တွေကို စတင် fetch လုပ်ပါတယ်။
> 2. `fetchRevenue()` ထဲမှာ 3 စက္ကန့်ကြာ စောင့်ဆိုင်းရတဲ့ နှောင့်နှေးမှု ပါဝင်နေတာကြောင့် အဲဒီ data fetch မပြီးမချင်း ကျန်တဲ့ page UI ကိုပါ ဝင်ရောက်ကြည့်ရှုသူဆီ မပြသနိုင်ဘဲ ရပ်စောင့်နေရပါတယ်။
> 3. 3 စက္ကန့်ပြည့်ပြီး fetch ပြီးဆုံးသွားမှသာ terminal မှာ message တွေ ပေါ်လာပြီး browser ထဲမှာ page တစ်ခုလုံး load ဖြစ်သွားပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** သူငယ်ချင်းတွေနဲ့ ထမင်းဆိုင်သွားစားတဲ့အခါ အချိုရည်နဲ့ အရွက်သုပ်တွေက ချက်ချင်း အသင့်ဖြစ်ပေမယ့် ဟင်းအားလုံး စုံမှ စားပွဲပေါ် တစ်ပြိုင်တည်း လာချပေးတဲ့ စနစ်မျိုးဆိုရင် အချိန်အကြာဆုံး ချက်ရမယ့် ဟင်းတစ်ခွက် မကျက်မချင်း စားပွဲပေါ်မှာ ဘာမှ မစားရဘဲ အားလုံး ထိုင်စောင့်နေရသလိုပါပဲ။ အနှေးဆုံး ဟင်းတစ်ခွက်ရဲ့ အချိန်က တစ်ဝိုင်းလုံး စားရမယ့် အချိန်ကို သတ်မှတ်သွားတာ ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** Dynamic rendering မှာဆိုရင် **ကိုယ့် application က အနှေးဆုံး data fetch လောက်ပဲ မြန်နိုင်ပါတယ်**။ Data fetch တစ်ခုတည်း နှေးနေရင်တောင် အဲဒီ data ကို fetch လုပ်နေတဲ့အချိန်တစ်လျှောက်လုံး ဝင်ရောက်ကြည့်ရှုသူဆီ ဘာ UI မှ မပြနိုင်ဘဲ page တစ်ခုလုံး ပိတ်ဆို့ခံထားရတတ်တယ်ဆိုတာကို သတိထားရပါမယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `app/lib/data.ts` ဖိုင်ကို ဖွင့်ပြီး `fetchRevenue()` function ထဲမှာ comment ပိတ်ထားတဲ့ `console.log` နဲ့ `setTimeout` အပိုင်းကို ရှာကြည့်ပါ။ အဲဒီ comment တွေကို ဖြုတ်ပြီး (uncomment လုပ်ပြီး) ဖိုင်ကို save လုပ်ပါ။ ပြီးရင် browser tab အသစ်တစ်ခုမှာ `http://localhost:3000/dashboard/` ကို ဖွင့်ကြည့်ပြီး page load ဖြစ်ဖို့ ပိုကြာသွားတာနဲ့ terminal ထဲမှာ message တွေ ပေါ်လာတာကို ကိုယ်တိုင်စစ်ဆေးကြည့်ပါ။
>
> > [!question]- Dynamic rendering မှာ data fetch တစ်ခုတည်း နှေးနေရင် page တစ်ခုလုံးအပေါ် ဘယ်လို သက်ရောက်မှု ရှိသလဲ?
> > **အဖြေ:** အဲဒီ အနှေးဆုံး data fetch ပြီးဆုံးတဲ့အထိ page တစ်ခုလုံး UI ကို မပြသနိုင်ဘဲ ပိတ်ဆို့ခံထားရမှာ ဖြစ်ပါတယ်။ ဒါကြောင့် ကိုယ့် application တစ်ခုလုံးရဲ့ မြန်နှုန်းက အနှေးဆုံး data fetch လောက်ပဲ မြန်နိုင်ပါတော့တယ်။
