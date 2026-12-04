---
title: App Router (နိဒါန်း)
summary: Full-stack ငွေကြေးဆိုင်ရာ dashboard project မိတ်ဆက်၊ course ခြုံငုံသုံးသပ်ချက်နဲ့ ကြိုတင်လိုအပ်ချက်များ။
minutes: 10
objectives:
  - Course တစ်ခုလုံးမှာ တည်ဆောက်မယ့် financial dashboard project ကို နားလည်ခြင်း
  - Styling၊ Routing၊ Data Fetching၊ Server Actions နဲ့ Auth စတဲ့ အဓိကအခန်းများကို ခြုံငုံသိရှိခြင်း
  - လိုအပ်တဲ့ React အခြေခံနဲ့ Node.js 20.9+ system လိုအပ်ချက်များကို စစ်ဆေးခြင်း
---

[မူရင်း Next.js Learn အခန်း 00](https://nextjs.org/learn/dashboard-app)

Next.js Foundations course မှ ကြိုဆိုပါတယ်! ဒီအခမဲ့ interactive course ထဲမှာ full-stack web application တစ်ခု တည်ဆောက်ရင်း Next.js ရဲ့ အဓိက feature တွေကို လေ့လာရမှာ ဖြစ်ပါတယ်။

## တည်ဆောက်ကြမယ့်အရာ (What we'll be building)

![desktop နဲ့ mobile version တွေကို ပြသထားတဲ့ dashboard project ရဲ့ screenshot များ။](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fdashboard.png&w=3840&q=75)

ဒီ course အတွက် အောက်ပါတို့ ပါဝင်တဲ့ ငွေကြေးဆိုင်ရာ dashboard တစ်ခုကို တည်ဆောက်ကြပါမယ်:

- အများကြည့်ရှုနိုင်တဲ့ public home page တစ်ခု။
- login page တစ်ခု။
- authentication နဲ့ ကာကွယ်ထားတဲ့ dashboard page တွေ။
- user တွေအနေနဲ့ ငွေတောင်းခံလွှာ (invoice) တွေကို ထည့်သွင်းတာ၊ ပြင်ဆင်တာနဲ့ ဖျက်တာတွေ လုပ်နိုင်စွမ်းရှိပါတယ်။

dashboard မှာ တွဲဖက်သုံးမယ့် database တစ်ခုလည်း ပါဝင်မှာဖြစ်ပြီး အဲဒါကို [နောက်အခန်းတစ်ခု](https://nextjs.org/learn/dashboard-app/setting-up-your-database) မှာ set up လုပ်ရပါမယ်။

course ပြီးဆုံးတဲ့အခါ full-stack Next.js application တွေကို စတင်တည်ဆောက်ဖို့ မရှိမဖြစ် လိုအပ်တဲ့ ကျွမ်းကျင်မှုတွေကို ရရှိသွားမှာ ဖြစ်ပါတယ်။

> [!teaching] 📘 တည်ဆောက်ကြမယ့်အရာ
> **အဓိကအချက်:** ဒီ course တစ်ခုလုံးမှာ ကျွန်တော်တို့ဟာ အစအဆုံး အလုပ်လုပ်နိုင်တဲ့ full-stack ငွေကြေးဆိုင်ရာ dashboard application တစ်ခုကို လက်တွေ့တည်ဆောက်သွားမှာ ဖြစ်ပါတယ်။ ဒီ project ထဲမှာ လူတိုင်း ဝင်ကြည့်နိုင်တဲ့ public home page၊ login ဝင်ဖို့ login page၊ authentication နဲ့ ကာကွယ်ထားတဲ့ dashboard page တွေအပြင် user တွေအနေနဲ့ ငွေတောင်းခံလွှာ (invoice) တွေကို ထည့်သွင်းတာ၊ ပြင်ဆင်တာနဲ့ ဖျက်ပစ်တာတွေ လုပ်နိုင်တဲ့ လုပ်ဆောင်ချက်တွေ ပါဝင်ပါမယ်။ ဒါ့အပြင် ဒီ dashboard နဲ့ တွဲဖက်အလုပ်လုပ်မယ့် database တစ်ခုလည်း ပါဝင်မှာဖြစ်ပြီး desktop နဲ့ mobile version နှစ်မျိုးလုံးအတွက် တည်ဆောက်ထားတာကို screenshot တွေမှာ တွေ့နိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** သီးခြား အစိတ်အပိုင်းလေးတွေကိုပဲ တစ်ခုချင်း စမ်းသပ်လေ့လာနေမယ့်အစား တကယ့် ငွေကြေးဆိုင်ရာ dashboard တစ်ခုကို အစအဆုံး တည်ဆောက်ကြည့်ခြင်းအားဖြင့် feature တစ်ခုနဲ့တစ်ခု ဘယ်လို ချိတ်ဆက်အလုပ်လုပ်သလဲဆိုတာကို လက်တွေ့မြင်တွေ့နိုင်ပါတယ်။ အများကြည့်နိုင်တဲ့ page တွေနဲ့ authentication လိုအပ်တဲ့ dashboard page တွေကို ခွဲခြားထားတာ၊ user တွေက ငွေတောင်းခံလွှာ data တွေကို database နဲ့ ချိတ်ဆက်ပြီး ထည့်သွင်း၊ ပြင်ဆင်၊ ဖျက်ပစ်တာတွေကို အတူတူ တည်ဆောက်ရင်း full-stack Next.js application တွေကို စတင်တည်ဆောက်ဖို့ မရှိမဖြစ် လိုအပ်တဲ့ ကျွမ်းကျင်မှုတွေကို ရရှိလာမှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** ဒီ dashboard project ထဲက အစိတ်အပိုင်းတွေက အောက်ပါအတိုင်း အဆင့်ဆင့် ချိတ်ဆက်အလုပ်လုပ်ပါတယ်:
> 1. **Public Home Page:** application ကို စဝင်လာသူတိုင်း login ဝင်စရာမလိုဘဲ အများကြည့်ရှုနိုင်တဲ့ home page ကို အရင်မြင်ရပါတယ်။
> 2. **Login Page နဲ့ Authentication:** dashboard ထဲကို ဝင်ကြည့်ချင်တဲ့ user တွေက login page ကနေတစ်ဆင့် authentication စစ်ဆေးမှုကို ဖြတ်သန်းရပါတယ်။
> 3. **Protected Dashboard Pages:** authentication အောင်မြင်သွားတဲ့ user တွေသာ ကာကွယ်ထားတဲ့ dashboard page တွေဆီ ဝင်ရောက်နိုင်ပါတယ်။
> 4. **ငွေတောင်းခံလွှာ စီမံခန့်ခွဲမှုနဲ့ Database:** dashboard အထဲရောက်တဲ့အခါ user တွေက ငွေတောင်းခံလွှာတွေကို အသစ်ထည့်တာ၊ ပြင်ဆင်တာနဲ့ ဖျက်တာတွေ လုပ်ဆောင်နိုင်ပြီး အဲဒီ data တွေကို တွဲဖက်ထားတဲ့ database နဲ့ ချိတ်ဆက်သိမ်းဆည်းပါတယ်။
> 5. **Desktop နဲ့ Mobile မြင်ကွင်း:** application တစ်ခုလုံးကို desktop version ရော mobile version ပါ နှစ်မျိုးလုံးမှာ အဆင်ပြေပြေ အသုံးပြုနိုင်တဲ့ ပုံစံနဲ့ တည်ဆောက်ထားပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စီးပွားရေးလုပ်ငန်း ရုံးခန်းတစ်ခုနဲ့ နှိုင်းယှဉ်ကြည့်နိုင်ပါတယ်။ ရုံးခန်းရဲ့ အပြင်ဘက် ဧည့်ကြိုခန်းမကတော့ ဘယ်သူမဆို ဝင်ကြည့်လို့ရတဲ့ public home page နဲ့ တူပါတယ်။ ဒါပေမယ့် ငွေစာရင်းမှတ်တမ်းတွေရှိတဲ့ အတွင်းရုံးခန်း (dashboard page တွေ) ထဲကို ဝင်ချင်တယ်ဆိုရင်တော့ ဧည့်ကြိုစားပွဲ (login page) မှာ ဝန်ထမ်းကတ်ပြပြီး ဝင်ခွင့်စစ်ဆေးမှု (authentication) ကို အရင်ဖြတ်ရပါတယ်။ အထဲကို ဝင်ခွင့်ရသွားမှသာ ဖိုင်ဘီရို (database) ထဲက ငွေတောင်းခံလွှာစာရွက်တွေကို အသစ်ထည့်တာ၊ ပြင်ရေးတာ၊ ဖယ်ရှားတာတွေကို လုပ်ခွင့်ရတာ ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** ဒီ dashboard project မှာ တွဲဖက်အသုံးပြုမယ့် database ကို ချက်ချင်း set up လုပ်ရမှာ မဟုတ်ဘဲ နောက်ပိုင်းအခန်းတစ်ခုရောက်မှ တည်ဆောက်သွားရမှာ ဖြစ်ပါတယ်။ ဒါ့အပြင် dashboard page တွေဟာ public home page နဲ့ မတူဘဲ authentication နဲ့ ကာကွယ်ထားတဲ့ page တွေ ဖြစ်တယ်ဆိုတာကို သတိပြုထားဖို့ လိုပါတယ်။
>
> > [!question]- ဒီ course မှာ တည်ဆောက်မယ့် dashboard project ရဲ့ ဘယ် page တွေကို authentication နဲ့ ကာကွယ်ထားပြီး database ကိုတော့ ဘယ်အချိန်မှာ set up လုပ်ရမှာလဲ။
> > **အဖြေ:** dashboard page တွေကို authentication နဲ့ ကာကွယ်ထားမှာ ဖြစ်ပါတယ် (home page ကတော့ public ဖြစ်ပြီး login page ကတော့ authentication စစ်ဆေးဖို့ ဖြစ်ပါတယ်)။ dashboard နဲ့ တွဲဖက်သုံးမယ့် database ကိုတော့ နောက်အခန်းတစ်ခုမှာ set up လုပ်သွားရမှာ ဖြစ်ပါတယ်။

## ခြုံငုံသုံးသပ်ချက် (Overview)

ဒီ course မှာ လေ့လာရမယ့် feature တွေရဲ့ ခြုံငုံဖော်ပြချက်ကတော့:

- **Styling**: Next.js မှာ application ကို style ထည့်နိုင်တဲ့ နည်းလမ်းအမျိုးမျိုး။
- **Optimizations**: ပုံတွေ၊ link တွေနဲ့ font တွေကို ဘယ်လို optimize လုပ်မလဲ။
- **Routing**: file-system routing ကို သုံးပြီး nested layout တွေနဲ့ page တွေကို ဘယ်လို ဖန်တီးမလဲ။
- **Data Fetching**: Vercel ပေါ်မှာ Postgres database တစ်ခု ဘယ်လို set up လုပ်မလဲနဲ့ fetch လုပ်တာ၊ streaming လုပ်တာတွေအတွက် အကောင်းဆုံး နည်းလမ်း (best practices) တွေ။
- **Search and Pagination**: URL search params တွေကို သုံးပြီး ရှာဖွေမှု (search) နဲ့ စာမျက်နှာခွဲပြသမှု (pagination) ကို ဘယ်လို ထည့်သွင်းတည်ဆောက်မလဲ။
- **Mutating Data:** React Server Actions တွေကို သုံးပြီး data တွေကို ဘယ်လို ပြောင်းလဲပြင်ဆင် (mutate) မလဲ၊ ပြီးတော့ Next.js cache ကို ဘယ်လို revalidate လုပ်မလဲ။
- **Error Handling:** ယေဘုယျ error တွေနဲ့ `404` not found error တွေကို ဘယ်လို ကိုင်တွယ်ဖြေရှင်းမလဲ။
- **Form Validation and Accessibility:** server-side form validation ကို ဘယ်လို လုပ်မလဲနဲ့ အသုံးပြုရလွယ်ကူမှု (accessibility) ပိုကောင်းလာစေဖို့ အကြံပြုချက်တွေ။
- **Authentication**: [`NextAuth.js`](https://next-auth.js.org/) နဲ့ Proxy ကို သုံးပြီး application မှာ authentication ဘယ်လို ထည့်သွင်းမလဲ။
- **Metadata**: metadata ဘယ်လို ထည့်မလဲနဲ့ social sharing အတွက် application ကို ဘယ်လို ပြင်ဆင်မလဲ။

> [!teaching] 📘 ခြုံငုံသုံးသပ်ချက်
> **အဓိကအချက်:** ဒီအပိုင်းကတော့ Next.js App Router course တစ်ခုလုံးမှာ လေ့လာရမယ့် အဓိက feature တွေရဲ့ မြေပုံအကျဉ်းချုပ်ပဲ ဖြစ်ပါတယ်။ Application ရဲ့ ဒီဇိုင်းပိုင်း (Styling) နဲ့ စွမ်းဆောင်ရည်ပိုင်း (Optimizations - ပုံတွေ၊ link တွေ၊ font တွေ) ကနေစပြီး file-system routing နဲ့ nested layout တွေ တည်ဆောက်ပုံ၊ Vercel ပေါ်မှာ Postgres database ထားပြီး data fetch လုပ်တာနဲ့ streaming၊ URL search params နဲ့ ရှာဖွေမှု (search) နဲ့ စာမျက်နှာခွဲပြသမှု (pagination) တည်ဆောက်တာ၊ React Server Actions နဲ့ data တွေကို ပြောင်းလဲပြင်ဆင် (mutate) ပြီး Next.js cache ကို revalidate လုပ်တာတွေ ပါဝင်ပါတယ်။ ဒါ့အပြင် ယေဘုယျ error နဲ့ `404` error ကိုင်တွယ်ပုံ၊ server-side form validation နဲ့ အသုံးပြုရလွယ်ကူမှု (accessibility)၊ `NextAuth.js` နဲ့ Proxy သုံးပြီး authentication ထည့်သွင်းပုံ၊ နောက်ဆုံး social sharing အတွက် metadata ထည့်သွင်းပုံအထိ full-stack web application တစ်ခုအတွက် လိုအပ်သမျှကို ခြုံငုံမိတ်ဆက်ပေးထားပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** တကယ့်လက်တွေ့သုံး web application တစ်ခုကို တည်ဆောက်တဲ့အခါ UI လှပရုံ၊ စာမျက်နှာတစ်ခုကနေ တစ်ခုကို ကူးပြောင်းနိုင်ရုံနဲ့ မလုံလောက်ပါဘူး။ ပုံတွေ၊ link တွေနဲ့ font တွေကို optimize လုပ်ရသလို၊ database ထဲက data တွေကို စနစ်တကျ fetch လုပ်တာ၊ streaming လုပ်တာ၊ ရှာဖွေတာ၊ စာမျက်နှာခွဲပြတာတွေနဲ့ data အသစ်ပြောင်းလဲတိုင်း cache ကို revalidate လုပ်တာတွေပါ လိုအပ်ပါတယ်။ တစ်ချိန်တည်းမှာပဲ form တွေကို server ဘက်က စစ်ဆေးတာ၊ အသုံးပြုရလွယ်ကူမှုကို မြှင့်တင်တာ၊ error တက်တဲ့အခါ စနစ်တကျ ဖြေရှင်းတာနဲ့ ခွင့်ပြုချက်ရှိသူတွေပဲ ဝင်နိုင်အောင် authentication ထည့်တာတွေပါ ပေါင်းစပ်လိုက်မှသာ ပြည့်စုံတဲ့ application တစ်ခု ဖြစ်လာမှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** ဒီ feature တွေက application တစ်ခုထဲမှာ အပိုင်းလိုက် တွဲဖက်အလုပ်လုပ်ပုံကို အောက်ပါအတိုင်း နားလည်ထားနိုင်ပါတယ်:
> 1. **အသွင်အပြင်နဲ့ စွမ်းဆောင်ရည် (Styling & Optimizations):** application ကို နည်းလမ်းအမျိုးမျိုးနဲ့ style ထည့်ပြီး ပုံတွေ၊ link တွေနဲ့ font တွေကို အကောင်းဆုံးဖြစ်အောင် optimize လုပ်ပါတယ်။
> 2. **ဖွဲ့စည်းပုံနဲ့ လမ်းကြောင်း (Routing):** file-system routing ကို သုံးပြီး nested layout တွေနဲ့ page တွေကို ဖန်တီးပါတယ်။
> 3. **Data ရယူမှုနဲ့ ရှာဖွေမှု (Data Fetching, Search & Pagination):** Vercel ပေါ်မှာ Postgres database တည်ဆောက်ပြီး data fetch လုပ်တာနဲ့ streaming ကို သုံးပါတယ်။ URL search params တွေကို သုံးပြီး ရှာဖွေမှုနဲ့ စာမျက်နှာခွဲပြသမှုကို တည်ဆောက်ပါတယ်။
> 4. **Data ပြောင်းလဲမှုနဲ့ စစ်ဆေးမှု (Mutating Data, Form Validation & Error Handling):** React Server Actions တွေနဲ့ data တွေကို ပြောင်းလဲပြင်ဆင်ပြီး Next.js cache ကို revalidate လုပ်ပါတယ်။ server-side form validation နဲ့ အသုံးပြုရလွယ်ကူမှုကို ပိုကောင်းအောင် ပြင်ဆင်ပြီး ယေဘုယျ error တွေနဲ့ `404` not found error တွေကို ကိုင်တွယ်ဖြေရှင်းပါတယ်။
> 5. **လုံခြုံရေးနဲ့ မျှဝေမှု (Authentication & Metadata):** `NextAuth.js` နဲ့ Proxy ကို သုံးပြီး application မှာ authentication ထည့်သွင်းသလို၊ social sharing အတွက် metadata တွေကိုလည်း ထည့်သွင်းပြင်ဆင်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင်ကောင်းတစ်ဆိုင် ဖွင့်လှစ်လည်ပတ်ပုံနဲ့ တူပါတယ်။ ဆိုင်အပြင်အဆင် လှပအောင်လုပ်တာနဲ့ မီးဖိုချောင်ကနေ ဟင်းပွဲတွေ မြန်မြန်ချပေးနိုင်အောင် စီစဉ်တာက Styling နဲ့ Optimizations ပါ။ ဆိုင်ခန်းဖွဲ့စည်းပုံနဲ့ စားပွဲနေရာချထားပုံက Routing (nested layouts) နဲ့ တူပြီး၊ ဟင်းပွဲစာရင်းထဲက ရှာဖွေမှာယူတာနဲ့ စာမျက်နှာခွဲကြည့်တာက Search & Pagination ဖြစ်ပါတယ်။ အမှာစာအသစ်ထည့်တာ၊ ပြင်တာ (Mutating Data) လုပ်တဲ့အခါ မှာစာရွက်တွေကို မှန်မမှန် စစ်ဆေးတာ (Form Validation)၊ လာသမျှ ဧည့်သည်တိုင်း အဆင်ပြေအောင် လမ်းကြောင်းစီစဉ်ပေးတာ (အသုံးပြုရလွယ်ကူမှု) နဲ့ ဟင်းပွဲကုန်သွားရင် ယဉ်ကျေးစွာ အသိပေးတာ (Error Handling / `404`) တွေ လိုအပ်ပါတယ်။ နောက်ဆုံးမှာ ဝန်ထမ်းသီးသန့်နေရာတွေကို လုံခြုံရေးထားတာက Authentication ဖြစ်ပြီး၊ ဆိုင်ဆိုင်းဘုတ်နဲ့ လိပ်စာကတ်ကောင်းကောင်း လုပ်ထားတာကတော့ social sharing အတွက် Metadata ထည့်တာနဲ့ တူပါတယ်။
>
> **သတိပြုရန်:** ဒီစာရင်းထဲမှာ ပါတဲ့ streaming၊ URL search params၊ React Server Actions၊ cache revalidation၊ Proxy စတဲ့ ဝေါဟာရတွေကို အခုချက်ချင်း အသေးစိတ် နားမလည်သေးရင်လည်း စိတ်မပူပါနဲ့။ ဒီအပိုင်းက course တစ်ခုလုံးမှာ ဘာတွေ လေ့လာရမလဲဆိုတာကို ခြုံငုံမိတ်ဆက်ပေးရုံသာဖြစ်ပြီး ခေါင်းစဉ်တစ်ခုချင်းစီကို နောက်အခန်းတွေမှာ အဆင့်လိုက် သီးသန့်လေ့လာသွားရမှာ ဖြစ်ပါတယ်။
>
> > [!question]- ဒီ course ထဲမှာ data တွေကို ပြောင်းလဲပြင်ဆင်ဖို့၊ ရှာဖွေမှုနဲ့ စာမျက်နှာခွဲပြသမှု လုပ်ဖို့နဲ့ authentication ထည့်ဖို့အတွက် ဘယ်နည်းပညာတွေကို အသုံးပြုသွားမှာလဲ။
> > **အဖြေ:** data တွေကို ပြောင်းလဲပြင်ဆင်ဖို့အတွက် React Server Actions (နဲ့ Next.js cache revalidation) ကို သုံးမှာ ဖြစ်ပြီး၊ ရှာဖွေမှုနဲ့ စာမျက်နှာခွဲပြသမှုအတွက် URL search params တွေကို သုံးမှာ ဖြစ်ပါတယ်။ application ထဲမှာ authentication ထည့်သွင်းဖို့အတွက်တော့ `NextAuth.js` နဲ့ Proxy ကို အသုံးပြုသွားမှာ ဖြစ်ပါတယ်။

## ကြိုတင်လိုအပ်တဲ့ အသိပညာ (Prerequisite knowledge)

ဒီ course မှာ React နဲ့ JavaScript ကို အခြေခံ နားလည်ထားပြီးသား ဖြစ်မယ်လို့ ယူဆထားပါတယ်။ React ကို အခုမှ စလေ့လာသူ ဖြစ်မယ်ဆိုရင်တော့ components၊ props၊ state နဲ့ hooks တို့လို React ရဲ့ အခြေခံတွေအပြင် Server Components နဲ့ Suspense တို့လို feature အသစ်တွေကို လေ့လာဖို့အတွက် ကျွန်တော်တို့ရဲ့ [React Foundations](https://nextjs.org/learn/react-foundations) course ကို အရင်ဆုံး လေ့လာကြည့်ဖို့ အကြံပြုပါတယ်။

## System လိုအပ်ချက်များ (System requirements)

ဒီ course ကို မစတင်ခင် ကိုယ့် system က အောက်ပါ လိုအပ်ချက်တွေနဲ့ ကိုက်ညီမှုရှိမရှိ သေချာစစ်ဆေးပါ:

- Node.js 20.9 ဒါမှမဟုတ် အဲဒီအထက် version ကို install လုပ်ထားရပါမယ်။ [ဒီမှာ download လုပ်ပါ](https://nodejs.org/en)။
- Operating systems: macOS၊ Windows (WSL အပါအဝင်) ဒါမှမဟုတ် Linux။

ဒါ့အပြင် [GitHub Account](https://github.com/join/) တစ်ခုနဲ့ [Vercel Account](https://vercel.com/signup) တစ်ခုလည်း လိုအပ်ပါလိမ့်မယ်။
