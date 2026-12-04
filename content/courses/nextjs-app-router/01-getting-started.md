---
title: စတင်ခြင်း (Getting Started)
summary: pnpm နဲ့ create-next-app ကိုသုံးပြီး Next.js project အသစ် ဖန်တီးခြင်း၊ folder ဖွဲ့စည်းပုံ၊ placeholder data၊ TypeScript နဲ့ development server run ခြင်း။
minutes: 15
objectives:
  - pnpm နဲ့ create-next-app ကိုသုံးပြီး starter project အသစ်တစ်ခု ဖန်တီးခြင်း
  - /app၊ /app/lib၊ /app/ui နဲ့ /public စတဲ့ folder ဖွဲ့စည်းပုံကို နားလည်ခြင်း
  - Placeholder data နဲ့ TypeScript type definitions များကို လေ့လာခြင်း
  - Development server ကို port 3000 မှာ run ပြီး စစ်ဆေးခြင်း
---

[မူရင်း Next.js Learn အခန်း 01](https://nextjs.org/learn/dashboard-app/getting-started#creating-a-new-project)

## Project အသစ်တစ်ခု ဖန်တီးခြင်း (Creating a new project)

`npm` ဒါမှမဟုတ် `yarn` ထက် ပိုမြန်ပြီး ပိုထိရောက်တာကြောင့် package manager အနေနဲ့ [`pnpm`](https://pnpm.io/) ကို သုံးဖို့ အကြံပြုပါတယ်။ `pnpm` ကို install မလုပ်ရသေးဘူးဆိုရင် အောက်ပါအတိုင်း run ပြီး global အနေနဲ့ install လုပ်နိုင်ပါတယ်:

Terminal

```bash
npm install -g pnpm
```

Next.js app တစ်ခု ဖန်တီးဖို့အတွက် terminal ကို ဖွင့်ပြီး ကိုယ့်ရဲ့ project ကို သိမ်းထားချင်တဲ့ folder ထဲ [`cd`](https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing/Understanding_client-side_tools/Command_line#basic_built-in_terminal_commands) နဲ့ ဝင်ပါ၊ ပြီးရင် အောက်ပါ command ကို run ပါ:

Terminal

```bash
npx create-next-app@latest nextjs-dashboard --example "https://github.com/vercel/next-learn/tree/main/dashboard/starter-example" --use-pnpm
```

ဒီ command က Next.js application တစ်ခုကို ပြင်ဆင်တည်ဆောက်ပေးတဲ့ Command Line Interface (CLI) tool တစ်ခုဖြစ်တဲ့ [`create-next-app`](https://nextjs.org/docs/app/api-reference/create-next-app) ကို အသုံးပြုထားတာပါ။ အပေါ်က command ထဲမှာ ဒီသင်ခန်းစာအတွက် [စတင်ရန် နမူနာ (starter example)](https://github.com/vercel/next-learn/tree/main/dashboard/starter-example) ကို သုံးဖို့ `--example` flag ကိုလည်း တွဲသုံးထားပါတယ်။

> [!teaching] 📘 Project အသစ်တစ်ခု ဖန်တီးခြင်း
> **အဓိကအချက်:** ဒီအဆင့်မှာတော့ Next.js project အသစ်တစ်ခုကို စတင်တည်ဆောက်နိုင်ဖို့ package manager ဖြစ်တဲ့ `pnpm` ကို ပြင်ဆင်ပြီး `create-next-app` tool ကနေတစ်ဆင့် သင်ခန်းစာအတွက် အဆင်သင့်ပြုလုပ်ထားတဲ့ starter example project ကို ဆွဲယူဖန်တီးလိုက်တာ ဖြစ်ပါတယ်။ ဒီလိုလုပ်လိုက်တဲ့အတွက် လိုအပ်တဲ့ project ဖွဲ့စည်းပုံတွေကို ကိုယ်တိုင် အစကနေ တစ်ခုချင်း လိုက်တည်ဆောက်စရာ မလိုဘဲ တစ်ခါတည်း ရရှိသွားပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Next.js application တစ်ခုကို စတင်ဖန်တီးတဲ့အခါ package တွေကို စီမံခန့်ခွဲပေးမယ့် package manager တစ်ခု မရှိမဖြစ် လိုအပ်ပါတယ်။ `pnpm` က `npm` ဒါမှမဟုတ် `yarn` တို့ထက် ပိုမြန်ပြီး ပိုထိရောက်တာကြောင့် project ထဲက package တွေကို install လုပ်တဲ့အခါ အချိန်ကုန်သက်သာပြီး ထိထိရောက်ရောက် လုပ်ဆောင်နိုင်ပါတယ်။ ဒါ့အပြင် `--example` flag နဲ့ starter example ကို တွဲသုံးပေးတာက ဒီသင်ခန်းစာမှာ လိုအပ်တဲ့ အခြေခံ code တွေကို အဆင်သင့် ရယူပြီး Next.js သဘောတရားတွေကို ချက်ချင်း စတင်လေ့လာနိုင်ဖို့ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. ပထမဆုံး `pnpm` ကို စက်ထဲမှာ install မလုပ်ရသေးဘူးဆိုရင် terminal ထဲမှာ global အနေနဲ့ install လုပ်တဲ့ command ကို အရင် run ရပါတယ်။ `[ဖိုင်ပြင်ပ]` Global အနေနဲ့ install လုပ်ထားတဲ့အတွက် စက်ထဲက ဘယ် folder ထဲကနေမဆို `pnpm` ကို ခေါ်သုံးနိုင်သွားပါတယ်။
> 2. ဒုတိယအဆင့်အနေနဲ့ terminal ကို ဖွင့်ပြီး ကိုယ့် project ကို သိမ်းထားချင်တဲ့ folder ထဲကို `cd` command သုံးပြီး ဝင်ရပါတယ်။
> 3. နောက်ဆုံးမှာ `create-next-app` CLI tool ကို `--example` flag နဲ့ တွဲခေါ်တဲ့ command ကို run လိုက်တဲ့အခါ အဲဒီ tool က သင်ခန်းစာရဲ့ starter example ကနေ Next.js application ကို ကိုယ့်စက်ထဲ အလိုအလျောက် တည်ဆောက်ပေးသွားပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** အိမ်အသစ်တစ်လုံး ဆောက်တဲ့အခါ အုတ်၊ သဲ၊ ဘိလပ်မြေတွေကို တစ်ခုချင်း ကိုယ်တိုင် လိုက်ရှာစုဆောင်းပြီး အုတ်မြစ်ကနေ ပြန်စမယ့်အစား အခြေခံအဆောက်အအုံနဲ့ အခန်းဖွဲ့စည်းပုံ ကြိုတင်ပြီးစီးနေတဲ့ အိမ်တစ်လုံးကို မှာယူလိုက်တာနဲ့ တူပါတယ်။ `pnpm` ကတော့ ဆောက်လုပ်ရေးပစ္စည်းတွေကို တခြားအဖွဲ့တွေထက် ပိုမြန်မြန်နဲ့ ထိထိရောက်ရောက် ပို့ဆောင်ပေးတဲ့ ပစ္စည်းပို့ဝန်ဆောင်မှုလိုမျိုး အလုပ်လုပ်ပေးတာပါ။
>
> **သတိပြုရန်:** `create-next-app` command ကို မ run ခင် terminal ထဲမှာ ကိုယ်တကယ် project သိမ်းထားချင်တဲ့ folder ထဲကို `cd` နဲ့ အရင်ရောက်နေဖို့ သတိထားပါ။ မဟုတ်ရင် မထင်မှတ်ထားတဲ့ တခြား folder ထဲမှာ project folder အသစ် သွားရောက်ဖန်တီးမိတတ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** ကိုယ့်စက်ထဲမှာ `pnpm` မရှိသေးရင် အပေါ်က ပထမဆုံး terminal command ကို run ပြီး global အနေနဲ့ install လုပ်ပါ။ ပြီးရင် project ထားမယ့် folder ထဲကို `cd` နဲ့ ဝင်ပြီး ဒုတိယ command ကို run ကာ project အသစ်ကို ဖန်တီးကြည့်ပါ။
>
> > [!question]- ဒီသင်ခန်းစာမှာ `create-next-app` ကို run တဲ့အခါ `--example` flag ကို ဘာကြောင့် ထည့်သုံးရတာလဲ။
> > **အဖြေ:** ဒီသင်ခန်းစာအတွက် ကြိုတင်ပြင်ဆင်ထားတဲ့ starter example ကို အသုံးပြုပြီး Next.js application ကို တည်ဆောက်ပေးဖို့အတွက် `--example` flag ကို ထည့်သုံးရတာ ဖြစ်ပါတယ်။

## Project ကို လေ့လာကြည့်ခြင်း (Exploring the project)

Code တွေကို အစကနေ စပြီး ရေးခိုင်းတတ်တဲ့ tutorial တွေနဲ့ မတူဘဲ ဒီသင်ခန်းစာထဲက code အများစုကိုတော့ ကြိုတင်ရေးသားပေးထားပြီးသား ဖြစ်ပါတယ်။ ဒါက ရှိပြီးသား codebase တွေနဲ့ တွဲဖက်အလုပ်လုပ်ရလေ့ရှိတဲ့ လက်တွေ့လုပ်ငန်းခွင်က development ပုံစံကို ပိုပြီး ထင်ဟပ်စေပါတယ်။

ကျွန်တော်တို့ရဲ့ ရည်ရွယ်ချက်က application code တွေ *အားလုံး* ကို လိုက်ရေးနေစရာ မလိုဘဲ Next.js ရဲ့ အဓိက feature တွေကို လေ့လာတဲ့အပေါ်မှာပဲ အာရုံစိုက်နိုင်အောင် ကူညီပေးဖို့ပါ။

Install လုပ်ပြီးတဲ့နောက် project ကို code editor ထဲမှာ ဖွင့်ပြီး `nextjs-dashboard` ထဲကို သွားပါ။

Terminal

```bash
cd nextjs-dashboard
```

Project ကို လေ့လာကြည့်ဖို့ အချိန်နည်းနည်း ပေးလိုက်ကြရအောင်။

> [!teaching] 📘 Project ကို လေ့လာကြည့်ခြင်း
> **အဓိကအချက်:** ဒီသင်ခန်းစာဟာ code အားလုံးကို အစကနေ ရေးခိုင်းတဲ့ tutorial ပုံစံမျိုး မဟုတ်ဘဲ code အများစုကို ကြိုတင်ရေးသားပေးထားတဲ့ codebase တစ်ခုပေါ်ကနေ စတင်သင်ယူရမှာ ဖြစ်ပါတယ်။ ဒါကြောင့် installation ပြီးတဲ့အခါ code editor ထဲမှာ project ကို ဖွင့်ပြီး `nextjs-dashboard` folder ထဲကို ဝင်ရောက်ကာ ရှိပြီးသား ဖိုင်တွေနဲ့ ဖွဲ့စည်းပုံကို အရင်ဆုံး လေ့လာကြည့်ရှုဖို့ လိုအပ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** လက်တွေ့လုပ်ငန်းခွင်က development မှာ developer တွေဟာ အရာအားလုံးကို အစကနေ စရေးရတာထက် ရှိပြီးသား codebase တွေထဲမှာ ဝင်ရောက်အလုပ်လုပ်ရလေ့ ရှိပါတယ်။ ဒါ့အပြင် application code တစ်ခုလုံးကို အစအဆုံး ရေးနေရမယ်ဆိုရင် အချိန်အများကြီး ကုန်သွားနိုင်တာမို့ အခုလို အခြေခံ code တွေ ကြိုပေးထားခြင်းအားဖြင့် Next.js ရဲ့ အဓိက feature တွေကို သင်ယူတဲ့အပေါ်မှာပဲ အပြည့်အဝ အာရုံစိုက်နိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `create-next-app` နဲ့ installation လုပ်ပြီးတဲ့နောက် ကိုယ်သုံးနေကျ code editor ကို ဖွင့်ပြီး ဖန်တီးလိုက်တဲ့ project ကို ဖွင့်ပါ။
> 2. Terminal ထဲမှာလည်း `nextjs-dashboard` folder ထဲကို ဝင်ရောက်တဲ့ command ကို run ပြီး အဲဒီ project directory ထဲမှာ အလုပ်လုပ်ဖို့ အသင့်ပြင်ထားပါ။
> 3. ပြီးတဲ့အခါ အထဲမှာ ပါဝင်တဲ့ folder တွေနဲ့ ဖိုင်တွေကို တစ်ချက် ဝင်ကြည့်ပြီး ဘယ်နေရာမှာ ဘာတွေရှိလဲဆိုတာ အကြမ်းဖျင်း ရင်းနှီးအောင် လုပ်ထားပါ။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင်အသစ်တစ်ခုမှာ စားဖိုမှူးအဖြစ် စတင်အလုပ်ဝင်ရသလိုပါပဲ။ မီးဖိုချောင်တစ်ခုလုံးကို ကိုယ်တိုင် အစကနေ တည်ဆောက်စရာ မလိုဘဲ အသင့်ပြင်ဆင်ထားပြီးသား မီးဖိုချောင်ထဲကို ဝင်ပြီး ဘယ်အိုးခွက်က ဘယ်စင်မှာရှိလဲ၊ ဘယ်ဟင်းချက်ပစ္စည်းက ဘယ်ဗီရိုထဲမှာလဲဆိုတာ အရင်လိုက်ကြည့်မှတ်သားပြီးမှ ဟင်းအသစ်တွေ စချက်ရတာနဲ့ တူပါတယ်။
>
> **သတိပြုရန်:** Project ကို စဖွင့်ကြည့်ချိန်မှာ ဖိုင်တွေထဲက code တွေ ဘာလုပ်နေသလဲဆိုတာ အားလုံး ချက်ချင်း နားမလည်သေးရင် စိတ်ပူစရာ မလိုပါဘူး။ သင်ခန်းစာတစ်လျှောက် ဆက်လေ့လာရင်းနဲ့ တဖြည်းဖြည်း နားလည်လာမှာ ဖြစ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** Terminal မှာ `nextjs-dashboard` folder ထဲကို ဝင်တဲ့ command ကို run ပြီး ကိုယ့် code editor ထဲမှာ project ကို ဖွင့်ကြည့်ပါ။
>
> > [!question]- ဒီသင်ခန်းစာမှာ code တွေအားလုံးကို အစကနေ မရေးခိုင်းဘဲ ဘာကြောင့် ကြိုတင်ရေးပေးထားတာလဲ။
> > **အဖြေ:** လက်တွေ့လုပ်ငန်းခွင်မှာ ရှိပြီးသား codebase တွေနဲ့ အလုပ်လုပ်ရတဲ့ ပုံစံကို ထင်ဟပ်စေဖို့နဲ့ application code အားလုံးကို လိုက်ရေးနေစရာ မလိုဘဲ Next.js ရဲ့ အဓိက feature တွေကို လေ့လာတဲ့အပေါ်မှာပဲ အာရုံစိုက်နိုင်စေဖို့ ဖြစ်ပါတယ်။

### Folder ဖွဲ့စည်းပုံ (Folder structure)

Project ထဲမှာ အောက်ပါ folder ဖွဲ့စည်းပုံ ရှိနေတာကို တွေ့ရပါလိမ့်မယ်:

![အဓိက folder တွေနဲ့ ဖိုင် (file) တွေဖြစ်တဲ့ app၊ public နဲ့ config ဖိုင်တွေကို ပြသထားတဲ့ dashboard project ရဲ့ folder ဖွဲ့စည်းပုံ။](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Flearn-folder-structure.png&w=3840&q=75)

- **`/app`**: Application အတွက် route တွေ၊ component တွေနဲ့ logic တွေ အားလုံး ပါဝင်ပြီး အများဆုံး အလုပ်လုပ်ရမယ့် နေရာဖြစ်ပါတယ်။
- **`/app/lib`**: ပြန်လည်အသုံးပြုနိုင်တဲ့ utility function တွေနဲ့ data fetching function တွေလိုမျိုး application ထဲမှာ အသုံးပြုတဲ့ function တွေ ပါဝင်ပါတယ်။
- **`/app/ui`**: Card တွေ၊ table တွေနဲ့ form တွေလိုမျိုး application အတွက် UI component တွေ အားလုံး ပါဝင်ပါတယ်။ အချိန်ကုန်သက်သာအောင် ဒီ component တွေကို styling ကြိုတင်ထည့်သွင်းပေးထားပါတယ်။
- **`/public`**: ပုံတွေလိုမျိုး application အတွက် static asset တွေ အားလုံး ပါဝင်ပါတယ်။
- **Config ဖိုင်များ (Config Files)**: Application ရဲ့ root နေရာမှာ `next.config.ts` လို config ဖိုင်တွေကိုလည်း တွေ့ရပါလိမ့်မယ်။ ဒီဖိုင်အများစုက `create-next-app` ကို သုံးပြီး project အသစ်တစ်ခု စတင်တဲ့အခါ အလိုအလျောက် ဖန်တီးပြီး ကြိုတင် configure လုပ်ထားပေးတာ ဖြစ်ပါတယ်။ ဒီသင်ခန်းစာမှာ ဒါတွေကို ပြင်ဆင်ဖို့ လိုအပ်မှာ မဟုတ်ပါဘူး။

ဒီ folder တွေကို စိတ်ကြိုက် ဝင်ရောက်လေ့လာကြည့်နိုင်ပါတယ်၊ code တွေ ဘာလုပ်နေသလဲဆိုတာ အားလုံး နားမလည်သေးရင်လည်း စိတ်မပူပါနဲ့။

> [!teaching] 📘 Folder ဖွဲ့စည်းပုံ
> **အဓိကအချက်:** `nextjs-dashboard` project ထဲမှာ ဖိုင်တွေကို တာဝန်အလိုက် သီးခြား folder တွေ ခွဲခြားစုစည်းထားပါတယ်။ Application ရဲ့ အဓိက code တွေကို `/app` folder ထဲမှာ ထားရှိပြီး ပုံတွေလို static asset တွေကို `/public` ထဲမှာ ထားကာ project တစ်ခုလုံးဆိုင်ရာ config ဖိုင်တွေကိုတော့ application ရဲ့ root နေရာမှာ ထားရှိပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Project တစ်ခု ကြီးမားလာတာနဲ့အမျှ route တွေ၊ UI component တွေ၊ data fetching function တွေနဲ့ ပုံတွေအားလုံးကို တစ်နေရာတည်းမှာ ရောထွေးထားမယ်ဆိုရင် code ရှာဖွေပြင်ဆင်ရတာ ခက်ခဲသွားပါလိမ့်မယ်။ အခုလို တာဝန်အလိုက် folder ခွဲခြားထားခြင်းအားဖြင့် UI ပြင်ချင်ရင် `/app/ui`၊ function ရှာချင်ရင် `/app/lib` ဆိုပြီး လိုအပ်တဲ့ ဖိုင်ကို ချက်ချင်း ရှာတွေ့နိုင်သလို စနစ်တကျလည်း ရှိစေပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. **`/app`**: Application အတွက် route တွေ၊ component တွေနဲ့ logic တွေအားလုံး စုစည်းထားတဲ့ အဓိက folder ဖြစ်ပြီး ဒီသင်ခန်းစာတစ်လျှောက် အများဆုံး ဝင်ရောက်အလုပ်လုပ်ရမယ့် နေရာပါ။
> 2. **`/app/lib`**: Application တစ်ခုလုံးမှာ ပြန်လည်အသုံးပြုနိုင်တဲ့ utility function တွေနဲ့ data fetching function တွေကို သိမ်းဆည်းထားပါတယ်။
> 3. **`/app/ui`**: Card တွေ၊ table တွေနဲ့ form တွေလို UI component တွေအားလုံးကို ထည့်ထားတဲ့ နေရာဖြစ်ပြီး အချိန်ကုန်သက်သာအောင် styling ကို ကြိုတင်ထည့်သွင်းပေးထားပြီးသား ဖြစ်ပါတယ်။
> 4. **`/public`**: ပုံတွေလိုမျိုး application အတွက် static asset တွေကို သိမ်းဆည်းထားပါတယ်။
> 5. **Config ဖိုင်များ**: `next.config.ts` လို config ဖိုင်တွေဟာ application ရဲ့ root နေရာမှာ ရှိနေပြီး `create-next-app` နဲ့ project စတင်ကတည်းက အလိုအလျောက် ဖန်တီးပြင်ဆင်ပေးထားတာ ဖြစ်ပါတယ်။
>
> ```mermaid
> flowchart LR
>     A["nextjs-dashboard"] --> B["/app (Routes, Components, Logic)"]
>     B --> C["/app/lib (Utility & Data Fetching)"]
>     B --> D["/app/ui (UI Components)"]
>     A --> E["/public (Static Assets)"]
>     A --> F["Config Files (next.config.ts)"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ရုံးအခန်းတစ်ခုထဲက စာရွက်စာတမ်း ဗီရိုတွေ စီထားပုံနဲ့ တူပါတယ်။ အလုပ်လုပ်တဲ့ စာရွက်စာတမ်းတွေကို အဓိကဗီရို (`/app`) ထဲမှာ ထည့်ပြီး အဲဒီထဲမှာမှ လုပ်ငန်းသုံး တွက်ချက်မှုဖိုင်တွဲ (`/app/lib`) နဲ့ ပုံစံဒီဇိုင်းဖိုင်တွဲ (`/app/ui`) ဆိုပြီး အံဆွဲခွဲထားပါတယ်။ ကုမ္ပဏီတံဆိပ်နဲ့ ဓာတ်ပုံတွေကိုတော့ ပစ္စည်းသိုလှောင်ခန်း (`/public`) ထဲမှာ ထားပြီး ရုံးစည်းမျဉ်းစာအုပ်တွေ (`next.config.ts`) ကိုတော့ အဝင်ဝ စားပွဲပေါ်မှာ တင်ထားသလိုမျိုးပါပဲ။
>
> **သတိပြုရန်:** Root နေရာမှာ တွေ့ရတဲ့ `next.config.ts` လို config ဖိုင်တွေကို ဒီသင်ခန်းစာထဲမှာ ကိုယ်တိုင် ဝင်ရောက်ပြင်ဆင်ဖို့ မလိုအပ်ပါဘူး။ အစကတည်းက ကြိုတင် configure လုပ်ပေးထားပြီးသား ဖြစ်တာကြောင့် မလိုအပ်ဘဲ မပြင်မိအောင် သတိထားပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** Code editor ထဲက `/app/ui` နဲ့ `/app/lib` folder တွေကို ဖွင့်ပြီး အထဲမှာ ဘယ်လိုဖိုင်တွေ ကြိုတင်ထည့်ပေးထားလဲဆိုတာ တစ်ချက် လိုက်ကြည့်ပါ။
>
> > [!question]- Utility function တွေနဲ့ data fetching function တွေကို ဘယ် folder ထဲမှာ သိမ်းဆည်းထားသလဲ။
> > **အဖြေ:** Application ထဲမှာ ပြန်လည်အသုံးပြုနိုင်တဲ့ utility function တွေနဲ့ data fetching function တွေကို `/app/lib` folder ထဲမှာ သိမ်းဆည်းထားပါတယ်။

### ယာယီအစားထိုး Data (Placeholder data)

User interface တွေကို တည်ဆောက်တဲ့အခါ ယာယီအစားထိုး data (placeholder data) အချို့ ရှိနေတာက အထောက်အကူ ဖြစ်စေပါတယ်။ Database ဒါမှမဟုတ် API မရရှိနိုင်သေးဘူးဆိုရင် အောက်ပါအတိုင်း လုပ်ဆောင်နိုင်ပါတယ်:

- JSON format နဲ့ဖြစ်ဖြစ် JavaScript object တွေအနေနဲ့ဖြစ်ဖြစ် ယာယီအစားထိုး data ကို အသုံးပြုခြင်း။
- [mockAPI](https://mockapi.io/) လို 3rd party service တစ်ခုခုကို အသုံးပြုခြင်း။

ဒီ project အတွက် `app/lib/placeholder-data.ts` ထဲမှာ ယာယီအစားထိုး data အချို့ကို ထည့်သွင်းပေးထားပါတယ်။ ဖိုင်ထဲက JavaScript object တစ်ခုချင်းစီက database ထဲက table တစ်ခုစီကို ကိုယ်စားပြုပါတယ်။ ဥပမာအနေနဲ့ ငွေတောင်းခံလွှာ (invoice) table အတွက်:

/app/lib/placeholder-data.ts

```ts
const invoices = [
  {
    customer_id: customers[0].id,
    amount: 15795,
    status: 'pending',
    date: '2022-12-06',
  },
  {
    customer_id: customers[1].id,
    amount: 20348,
    status: 'pending',
    date: '2022-11-14',
  },
  // ...
];
```

[Database တည်ဆောက်ပြင်ဆင်ခြင်း](https://nextjs.org/learn/dashboard-app/setting-up-your-database) အခန်းမှာတော့ database ကို *seed* လုပ်ဖို့ (ကနဦး data အချို့ ထည့်သွင်းဖို့) ဒီ data တွေကို အသုံးပြုရပါမယ်။

> [!teaching] 📘 ယာယီအစားထိုး Data
> **အဓိကအချက်:** User interface တွေကို တည်ဆောက်တဲ့အခါ database ဒါမှမဟုတ် API မရရှိနိုင်သေးတဲ့ အချိန်မှာ JSON format၊ JavaScript object တွေ ဒါမှမဟုတ် mockAPI လို 3rd party service တွေကနေ ယာယီအစားထိုး data တွေကို သုံးနိုင်ပါတယ်။ ဒီ project မှာတော့ `app/lib/placeholder-data.ts` ဖိုင်ထဲမှာ JavaScript object တွေအဖြစ် ယာယီအစားထိုး data တွေကို ကြိုတင်ထည့်သွင်းပေးထားပြီး အဲဒီ object တစ်ခုစီက database ထဲက table တစ်ခုစီကို ကိုယ်စားပြုပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** တကယ့် database မချိတ်ဆက်နိုင်သေးခင်မှာ UI component တွေကို ဖန်တီးစမ်းသပ်နိုင်ဖို့ ယာယီအစားထိုး data တွေ ရှိနေတာက အများကြီး အထောက်အကူ ဖြစ်စေပါတယ်။ ဒါ့အပြင် နောက်အခန်းဖြစ်တဲ့ database တည်ဆောက်ပြင်ဆင်တဲ့ အပိုင်းကို ရောက်တဲ့အခါ database ထဲကို ကနဦး data တွေ ထည့်သွင်း (seed) ဖို့အတွက်လည်း ဒီ data တွေကိုပဲ ပြန်အသုံးပြုရမှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. Database ဒါမှမဟုတ် API အဆင်သင့် မဖြစ်သေးချိန်မှာ JSON format၊ JavaScript object ဒါမှမဟုတ် mockAPI လို 3rd party service တစ်ခုခုကနေ ယာယီအစားထိုး data ကို ရယူသုံးစွဲနိုင်ပါတယ်။
> 2. ဒီ project ထဲက `app/lib/placeholder-data.ts` ဖိုင်မှာတော့ database ထဲက table တစ်ခုချင်းစီကို ကိုယ်စားပြုတဲ့ JavaScript object တွေ (ဥပမာ ငွေတောင်းခံလွှာ table အတွက် data တွေ) ကို ကြိုတင်ထည့်ပေးထားပါတယ်။
> 3. နောက်ပိုင်း database ချိတ်ဆက်ပြင်ဆင်တဲ့ အခန်းကို ရောက်တဲ့အခါ ဒီဖိုင်ထဲက data တွေကို ယူပြီး database ကို seed လုပ် (ကနဦး data ဖြည့်သွင်း) သွားမှာ ဖြစ်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင် မဖွင့်ခင် မီနူးစာအုပ် ဒီဇိုင်းဆွဲတဲ့အခါ တကယ့်ဟင်းပွဲတွေ မချက်ရသေးပေမယ့် စာအုပ်ထဲမှာ နေရာချကြည့်နိုင်ဖို့ စက္ကူပေါ်မှာ နမူနာ ဟင်းပွဲနာမည်တွေနဲ့ ဈေးနှုန်းအတုတွေ ကြိုရေးထည့်ပြီး စမ်းကြည့်တာနဲ့ တူပါတယ်။ နောက်တကယ် ဆိုင်ဖွင့်ဖို့ မီးဖိုချောင် အသင့်ဖြစ်တဲ့အခါကျမှ အဲဒီနမူနာစာရင်းအတိုင်း တကယ့်ပစ္စည်းအစစ်တွေ ဖြည့်သွင်းလိုက်တာမျိုးပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** Code editor ထဲမှာ `/app/lib/placeholder-data.ts` ဖိုင်ကို ဖွင့်ပြီး ငွေတောင်းခံလွှာ table နဲ့ တခြား table တွေအတွက် JavaScript object တွေကို ဘယ်လို ဖွဲ့စည်းထားသလဲဆိုတာ ဝင်ရောက်ကြည့်ရှုပါ။
>
> > [!question]- `app/lib/placeholder-data.ts` ထဲက ယာယီအစားထိုး data တွေကို database တည်ဆောက်ပြင်ဆင်တဲ့ အခန်းမှာ ဘယ်နေရာမှာ ပြန်အသုံးပြုမှာလဲ။
> > **အဖြေ:** Database ထဲကို ကနဦး data အချို့ ထည့်သွင်းဖို့ (seed လုပ်ဖို့) အတွက် ပြန်လည်အသုံးပြုသွားမှာ ဖြစ်ပါတယ်။

### TypeScript (TypeScript)

ဖိုင်အများစုမှာ `.ts` ဒါမှမဟုတ် `.tsx` နောက်ဆက် (suffix) ပါတာကိုလည်း သတိထားမိမှာပါ။ ဒါက project ကို TypeScript နဲ့ ရေးသားထားလို့ ဖြစ်ပါတယ်။ ခေတ်သစ် web နယ်ပယ်အခြေအနေကို ထင်ဟပ်စေတဲ့ သင်ခန်းစာတစ်ခုကို ဖန်တီးချင်ခဲ့တာကြောင့်ပါ။

TypeScript ကို မသိသေးရင်လည်း ကိစ္စမရှိပါဘူး - လိုအပ်တဲ့အခါ TypeScript code snippet တွေကို ထည့်ပေးသွားမှာပါ။

လောလောဆယ် `/app/lib/definitions.ts` ဖိုင်ကို ကြည့်လိုက်ပါ။ ဒီနေရာမှာ database ကနေ ပြန်ပေးမယ့် type တွေကို ကိုယ်တိုင် သတ်မှတ်ထားပါတယ်။ ဥပမာအနေနဲ့ ငွေတောင်းခံလွှာ table မှာ အောက်ပါ type တွေ ရှိပါတယ်:

/app/lib/definitions.ts

```ts
export type Invoice = {
  id: string;
  customer_id: string;
  amount: number;
  date: string;
  // In TypeScript, this is called a string union type.
  // It means that the "status" property can only be one of the two strings: 'pending' or 'paid'.
  status: 'pending' | 'paid';
};
```

TypeScript ကို အသုံးပြုခြင်းအားဖြင့် ငွေတောင်းခံလွှာ `amount` ထဲကို `number` အစား `string` မှားထည့်မိတာမျိုးလို component တွေ ဒါမှမဟုတ် database ဆီ မှားယွင်းတဲ့ data format မပို့မိစေဖို့ သေချာအောင် ထိန်းသိမ်းနိုင်ပါတယ်။

> **TypeScript developer တစ်ယောက်ဖြစ်တယ်ဆိုရင်:**
>
> - ကျွန်တော်တို့က data type တွေကို ကိုယ်တိုင် ကြေညာသတ်မှတ်ထားပေမယ့် ပိုကောင်းတဲ့ type-safety ရဖို့အတွက် database schema အပေါ် မူတည်ပြီး type တွေကို အလိုအလျောက် ထုတ်ပေးတဲ့ [Prisma](https://www.prisma.io/) ဒါမှမဟုတ် [Drizzle](https://orm.drizzle.team/) ကို သုံးဖို့ အကြံပြုပါတယ်။
> - Next.js က project မှာ TypeScript သုံးထားမထား အလိုအလျောက် စစ်ဆေးသိရှိပြီး လိုအပ်တဲ့ package တွေနဲ့ configuration ကို အလိုအလျောက် install လုပ်ပေးပါတယ်။ ဒါ့အပြင် auto-completion နဲ့ type-safety အတွက် ကူညီပေးဖို့ code editor အတွက် [TypeScript plugin](https://nextjs.org/docs/app/building-your-application/configuring/typescript#typescript-plugin) တစ်ခုလည်း Next.js နဲ့အတူ ပါဝင်လာပါတယ်။

> [!teaching] 📘 TypeScript
> **အဓိကအချက်:** ဒီ project ထဲက ဖိုင်အများစုမှာ `.ts` ဒါမှမဟုတ် `.tsx` နောက်ဆက်တွေ ပါဝင်နေတာဟာ ခေတ်သစ် web နယ်ပယ်အခြေအနေနဲ့အညီ TypeScript ကို အသုံးပြုရေးသားထားလို့ ဖြစ်ပါတယ်။ `/app/lib/definitions.ts` ဖိုင်ထဲမှာ database ကနေ ပြန်လာမယ့် data တွေရဲ့ type တွေကို ကြိုတင်သတ်မှတ်ထားခြင်းအားဖြင့် မှားယွင်းတဲ့ data format တွေ မထည့်မိအောင် ကာကွယ်ပေးပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Type သတ်မှတ်ချက် မရှိဘူးဆိုရင် ဥပမာ ငွေတောင်းခံလွှာ `amount` နေရာမှာ `number` ထည့်ရမယ့်အစား `string` ကို မတော်တဆ မှားထည့်မိပြီး component တွေ ဒါမှမဟုတ် database မှာ ပြဿနာတက်နိုင်ပါတယ်။ TypeScript ကို သုံးခြင်းအားဖြင့် အဲဒီလို အမှားတွေကို ကြိုတင်ကာကွယ်နိုင်သလို code editor ထဲမှာ auto-completion နဲ့ type-safety အထောက်အပံ့တွေကိုပါ ရရှိနိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/app/lib/definitions.ts` ဖိုင်ထဲမှာ ငွေတောင်းခံလွှာ table လိုမျိုး database table တွေကနေ ပြန်ပေးမယ့် data ရဲ့ type တွေကို ကိုယ်တိုင် သတ်မှတ်ပေးထားပါတယ်။
> 2. Component တွေ ဒါမှမဟုတ် database ဆီကို data ပို့တဲ့အခါ သတ်မှတ်ထားတဲ့ type နဲ့ မကိုက်ညီတဲ့ format မှားမပို့မိအောင် TypeScript က စစ်ဆေးထိန်းသိမ်းပေးပါတယ်။
> 3. Next.js က project မှာ TypeScript သုံးထားတာကို အလိုအလျောက် သိရှိပြီး လိုအပ်တဲ့ package တွေ၊ configuration တွေနဲ့ code editor အတွက် TypeScript plugin တစ်ခုကိုပါ အဆင်သင့် install လုပ်ပေးပါတယ်။
> 4. ပိုကောင်းတဲ့ type-safety လိုချင်တဲ့ TypeScript developer တွေအတွက်ဆိုရင် database schema အပေါ် မူတည်ပြီး type တွေကို အလိုအလျောက် ထုတ်ပေးတဲ့ Prisma ဒါမှမဟုတ် Drizzle တို့ကို သုံးဖို့ အကြံပြုထားပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာတိုက်ကနေ ပါဆယ်ပို့တဲ့အခါ ပုံစံခွက်ထဲမှာ "ဖုန်းနံပါတ်" နေရာမှာ ဂဏန်းပဲ ရေးရမယ်၊ "အမည်" နေရာမှာ စာသားပဲ ရေးရမယ်လို့ စည်းကမ်းသတ်မှတ်ထားသလိုပါပဲ။ စာရေးသူက ဖုန်းနံပါတ်အကွက်ထဲ စာသားမှားရေးမိရင် ပို့ဆောင်ရေးကောင်တာက လက်မခံခင် ချက်ချင်း ထောက်ပြပေးတာကြောင့် ပစ္စည်းပို့တဲ့အခါ အမှားအယွင်း မဖြစ်တော့ပါဘူး။
>
> **သတိပြုရန်:** TypeScript ကို အရင်က မသိသေးရင်လည်း စိတ်ပူစရာ မလိုပါဘူး။ သင်ခန်းစာထဲမှာ လိုအပ်တဲ့အခါတိုင်း TypeScript code snippet တွေကို အသင့်ထည့်ပေးသွားမှာ ဖြစ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/lib/definitions.ts` ဖိုင်ကို ဖွင့်ကြည့်ပြီး ငွေတောင်းခံလွှာ table အတွက် type တွေကို ဘယ်လို သတ်မှတ်ရေးသားထားသလဲဆိုတာ လေ့လာကြည့်ပါ။
>
> > [!question]- Project ထဲမှာ TypeScript ကို သုံးထားခြင်းက ဘယ်လိုအမှားမျိုးကို ကာကွယ်ပေးနိုင်သလဲ။
> > **အဖြေ:** Component တွေ ဒါမှမဟုတ် database ဆီကို ငွေတောင်းခံလွှာ `amount` ထဲ `number` အစား `string` မှားထည့်မိတာမျိုးလို မှားယွင်းတဲ့ data format တွေ မတော်တဆ မပို့မိစေဖို့ ကာကွယ်ပေးနိုင်ပါတယ်။

## Development Server ကို Run ခြင်း (Running the development server)

Project ရဲ့ package တွေကို install လုပ်ဖို့ `pnpm i` ကို run ပါ။

Terminal

```bash
pnpm i
```

ပြီးရင် development server ကို စတင်ဖို့ `pnpm dev` ကို ဆက် run ပါ။

Terminal

```bash
pnpm dev
```

`pnpm dev` က Next.js development server ကို port `3000` ပေါ်မှာ စတင် run ပေးပါတယ်။ အလုပ်လုပ်မလုပ် စစ်ကြည့်ရအောင်။

Browser မှာ [http://localhost:3000](http://localhost:3000/) ကို ဖွင့်ကြည့်ပါ။ Home page က အခုလို တမင် styling မထည့်ရသေးတဲ့ ပုံစံမျိုး ပေါ်နေသင့်ပါတယ်:

!['Acme' ဆိုတဲ့ ခေါင်းစဉ်၊ ဖော်ပြချက်စာသားနဲ့ login link တို့ ပါဝင်တဲ့ styling မထည့်ရသေးတဲ့ page။](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Facme-unstyled.png&w=3840&q=75)

> [!teaching] 📘 Development Server ကို Run ခြင်း
> **အဓိကအချက်:** Project ကို ဖန်တီးပြီးနောက် browser ပေါ်မှာ တကယ် run ကြည့်နိုင်ဖို့ `pnpm i` နဲ့ project ရဲ့ package တွေကို အရင် install လုပ်ပြီး `pnpm dev` နဲ့ Next.js development server ကို port `3000` ပေါ်မှာ စတင်ဖွင့်လှစ်ရပါတယ်။ အဲဒီနောက် browser မှာ `http://localhost:3000` ကို ဖွင့်လိုက်ရင် `'Acme'` ခေါင်းစဉ်၊ ဖော်ပြချက်စာသားနဲ့ login link ပါတဲ့ page ကို မြင်တွေ့ရမှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** `create-next-app` နဲ့ project ကို စတင်ဖန်တီးလိုက်ပေမယ့် project အလုပ်လုပ်ဖို့ လိုအပ်တဲ့ package တွေကို စက်ထဲမှာ အရင် install လုပ်ပေးဖို့ လိုအပ်ပါတယ်။ အဲဒီနောက်မှ ကိုယ့်စက်ပေါ်မှာ စမ်းသပ်ကြည့်ရှုနိုင်မယ့် development server ကို ဖွင့်ထားမှ browser ကနေ application ရဲ့ လက်ရှိပုံစံကို ဝင်ကြည့်စစ်ဆေးနိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. Terminal ထဲမှာ (`nextjs-dashboard` folder အတွင်း ရှိနေချိန်) `pnpm i` ကို run လိုက်တဲ့အခါ project အတွက် လိုအပ်တဲ့ package တွေအားလုံးကို install လုပ်ပေးပါတယ်။
> 2. Package တွေ install လုပ်ပြီးတာနဲ့ `pnpm dev` ကို ဆက် run လိုက်တဲ့အခါ Next.js development server က ကိုယ့်စက်ရဲ့ port `3000` ပေါ်မှာ စတင်အလုပ်လုပ်ပါတယ်။
> 3. Browser ကို ဖွင့်ပြီး `http://localhost:3000` လိပ်စာကို ဝင်ကြည့်လိုက်ရင် styling မထည့်ရသေးတဲ့ home page ကို မြင်တွေ့ရပြီး development server အလုပ်လုပ်နေကြောင်း အတည်ပြုနိုင်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ကားအသစ်တစ်စီး ဝယ်လာပြီးနောက် စက်နှိုးမောင်းကြည့်ဖို့ ပြင်ဆင်တာနဲ့ တူပါတယ်။ ပထမဆုံး ကားထဲကို လိုအပ်တဲ့ လောင်စာဆီနဲ့ စက်ဆီတွေ (`pnpm i`) ဖြည့်ပေးရပြီး ပြီးမှ ကားသော့လှည့် စက်နှိုး (`pnpm dev`) လိုက်မှ ကားဒိုင်ခွက် (`http://localhost:3000`) ပေါ်မှာ မီးလင်းလာပြီး မောင်းလို့ရမရ စစ်ဆေးနိုင်တာ ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** `http://localhost:3000` ကို ဖွင့်ကြည့်တဲ့အခါ home page က ဘာ styling မှ မပါဘဲ ရိုးရိုးရှင်းရှင်း ပေါ်နေတာကို တွေ့ရပါလိမ့်မယ်။ ဒါဟာ error တက်နေတာ မဟုတ်ဘဲ တမင် styling မထည့်ရသေးတဲ့ ပုံစံအတိုင်း ထားရှိထားတာ ဖြစ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** Terminal ထဲမှာ `pnpm i` ကို အရင် run ပါ၊ ပြီးရင် `pnpm dev` ကို run ပြီး browser မှာ `http://localhost:3000` ကို ဖွင့်ကြည့်ကာ `'Acme'` ခေါင်းစဉ်နဲ့ login link ပေါ်မပေါ် စစ်ဆေးကြည့်ပါ။
>
> > [!question]- `http://localhost:3000` ကို ဖွင့်ကြည့်တဲ့အခါ home page မှာ ဘာကြောင့် styling မပါဘဲ ပေါ်နေတာလဲ။
> > **အဖြေ:** Error တက်နေတာ မဟုတ်ဘဲ တမင် styling မထည့်ရသေးတဲ့ ပုံစံအတိုင်း ထားရှိထားတာ ဖြစ်ပါတယ်။
