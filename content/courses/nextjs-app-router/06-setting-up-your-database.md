---
title: Database ကို ပြင်ဆင်သတ်မှတ်ခြင်း (Setting Up Your Database)
summary: GitHub repository ဖန်တီးခြင်း၊ Vercel တွင် deploy လုပ်ခြင်း၊ Postgres database ချိတ်ဆက်ခြင်းနှင့် ကနဦး data များ seed လုပ်၍ query စစ်ဆေးခြင်း။
minutes: 20
objectives:
  - Project ကို GitHub repository ပေါ် push လုပ်ခြင်း
  - Vercel အကောင့်ပြင်ဆင်ပြီး instant preview နှင့် deployment များအတွက် GitHub repo ကို ချိတ်ဆက်ခြင်း
  - Postgres database တစ်ခု ဖန်တီးပြီး project နှင့် ချိတ်ဆက်ခြင်း
  - Database ကို ကနဦး data များဖြင့် seed လုပ်၍ SQL query ဖြင့် စစ်ဆေးခြင်း
---

[မူရင်း Next.js Learn အခန်း 06](https://nextjs.org/learn/dashboard-app/setting-up-your-database)

Dashboard ပေါ်မှာ ဆက်လက်မလုပ်ဆောင်နိုင်ခင် data အချို့ လိုအပ်ပါလိမ့်မယ်။ ဒီအခန်းမှာ [Vercel ရဲ့ marketplace integration တွေ](https://vercel.com/marketplace?category=storage) ထဲက တစ်ခုကနေ PostgreSQL database တစ်ခုကို ပြင်ဆင်သတ်မှတ်သွားမှာ ဖြစ်ပါတယ်။ PostgreSQL နဲ့ ရင်းနှီးပြီးသားဖြစ်ပြီး ကိုယ်ပိုင် database provider ကိုပဲ သုံးချင်တယ်ဆိုရင်တော့ ဒီအခန်းကို ကျော်ပြီး ကိုယ့်ဘာသာ ပြင်ဆင်သတ်မှတ်နိုင်ပါတယ်။ မဟုတ်ဘူးဆိုရင်တော့ ဆက်သွားကြရအောင်!

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

![](https://nextjs.org/_next/static/immutable/media/logo-github-dark.1k-70sin_m3qn.svg)

Project ကို GitHub ပေါ် push လုပ်ပါ။

![](https://nextjs.org/_next/static/immutable/media/logo-vercel-dark.3bae9lxmoeqty.svg)

Vercel အကောင့်တစ်ခု ပြင်ဆင်ပြီး instant preview တွေနဲ့ deployment တွေအတွက် GitHub repo ကို ချိတ်ဆက်ပါ။

Postgres database တစ်ခု ဖန်တီးပြီး project နဲ့ ချိတ်ဆက်ပါ။

Database ကို ကနဦး data တွေနဲ့ seed လုပ်ပါ။

> [!teaching] 📘 Database ကို ပြင်ဆင်သတ်မှတ်ခြင်း
> **အဓိကအချက်:** ဒီအခန်းက dashboard project ထဲမှာ တကယ့် data တွေ စတင်အသုံးပြုနိုင်ဖို့အတွက် PostgreSQL database တစ်ခု တည်ဆောက်ချိတ်ဆက်တဲ့ လုပ်ငန်းစဉ်တစ်ခုလုံးကို မိတ်ဆက်ပေးထားတာပါ။ Vercel ရဲ့ marketplace integration တွေကနေ Postgres database တစ်ခု ဖန်တီးပြီး ကနဦး data တွေ ထည့်သွင်း (seed လုပ်) သွားမှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Dashboard စာမျက်နှာတွေပေါ်မှာ အချက်အလက်အစစ်အမှန်တွေကို ပြသနိုင်ဖို့အတွက် data သိမ်းဆည်းထားတဲ့ database တစ်ခု မဖြစ်မနေ လိုအပ်ပါတယ်။ [ဖိုင်ပြင်ပ] ကိုယ့် project ကို cloud ပေါ်တင်ပြီး တကယ့် database နဲ့ ချိတ်ဆက်ထားမှသာ နောက်အခန်းတွေမှာ database ထဲက data တွေကို တိုက်ရိုက်ဆွဲထုတ်ပြသတာမျိုး ဆက်လုပ်နိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** ဒီအခန်းမှာ လုပ်ဆောင်ရမယ့် လမ်းကြောင်းက အဆင့် 4 ဆင့် ရှိပါတယ်။ ပထမဆုံး ကိုယ့် project ကို GitHub ပေါ် push လုပ်ရမှာဖြစ်ပြီး ဒုတိယအနေနဲ့ Vercel အကောင့်တစ်ခု ပြင်ဆင်ကာ GitHub repo နဲ့ ချိတ်ဆက် deploy လုပ်ရပါမယ်။ တတိယအနေနဲ့ Postgres database တစ်ခု ဖန်တီးပြီး project နဲ့ ချိတ်ဆက်ကာ နောက်ဆုံးအဆင့်မှာတော့ database ထဲကို ကနဦး data တွေနဲ့ seed လုပ်သွားမှာပါ။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဆိုင်အသစ်တစ်ဆိုင် ဖွင့်လှစ်ဖို့ ပြင်ဆင်တာနဲ့ တူပါတယ်။ ဆိုင်အပြင်အဆင်နဲ့ စင်တွေ တပ်ဆင်ပြီးသွားပေမယ့် ကုန်ပစ္စည်းတွေ သိုလှောင်မယ့် ဂိုဒေါင် (database) နဲ့ ကနဦး ကုန်ပစ္စည်းစာရင်းတွေ (initial data) မဖြည့်ရသေးဘဲ တကယ်ရောင်းဝယ်လို့ မရသေးသလိုမျိုး ဒီအခန်းက dashboard အတွက် data ဂိုဒေါင်ကို အရင်တည်ဆောက်ပေးတာ ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** PostgreSQL နဲ့ ရင်းနှီးပြီးသားဖြစ်ပြီး Vercel marketplace integration အစား ကိုယ်ပိုင် database provider ကိုပဲ သုံးချင်တယ်ဆိုရင်တော့ ဒီအခန်းကို ကျော်ပြီး ကိုယ့်ဘာသာ ပြင်ဆင်သတ်မှတ်လို့ ရပါတယ်။
>
> > [!question]- ဒီအခန်းမှာ Vercel marketplace integration ကို မသုံးဘဲ ကိုယ်ပိုင် database provider ကို သုံးလို့ရပါသလား။
> > **အဖြေ:** ရပါတယ်။ PostgreSQL နဲ့ ရင်းနှီးပြီးသားဖြစ်ပြီး ကိုယ်ပိုင် database provider ကိုပဲ သုံးချင်တယ်ဆိုရင် ဒီအခန်းကို ကျော်ပြီး ကိုယ့်ဘာသာ ပြင်ဆင်သတ်မှတ်နိုင်ပါတယ်။

## GitHub repository တစ်ခု ဖန်တီးခြင်း (Create a GitHub repository)

စတင်ဖို့အတွက် repository ကို GitHub ပေါ် push မလုပ်ရသေးရင် push လုပ်လိုက်ကြရအောင်။ ဒါက database ပြင်ဆင်သတ်မှတ်ဖို့နဲ့ deploy လုပ်ဖို့ကို ပိုပြီးလွယ်ကူစေပါလိမ့်မယ်။

Repository ပြင်ဆင်သတ်မှတ်ရာမှာ အကူအညီလိုအပ်တယ်ဆိုရင် [GitHub ပေါ်က ဒီလမ်းညွှန်](https://help.github.com/en/github/getting-started-with-github/create-a-repo) ကို ကြည့်ရှုနိုင်ပါတယ်။

> **သိထားသင့်တာ:**
>
> - GitLab ဒါမှမဟုတ် Bitbucket လိုမျိုး တခြား git provider တွေကိုလည်း သုံးနိုင်ပါတယ်။
> - GitHub ကို အခုမှ စသုံးသူဖြစ်တယ်ဆိုရင် ပိုမိုရိုးရှင်းလွယ်ကူတဲ့ development လုပ်ငန်းစဉ် (development workflow) အတွက် [GitHub Desktop App](https://desktop.github.com/) ကို သုံးဖို့ အကြံပြုပါတယ်။

> [!teaching] 📘 GitHub repository တစ်ခု ဖန်တီးခြင်း
> **အဓိကအချက်:** Database မတည်ဆောက်ခင်နဲ့ application ကို deploy မလုပ်ခင်မှာ လက်ရှိ project repository ကို GitHub ပေါ် အရင်ဆုံး push လုပ်တင်ထားဖို့ လိုအပ်ပါတယ်။ GitHub ကို အခုမှ စသုံးသူဆိုရင် GitHub Desktop App ကို သုံးလို့ရသလို GitLab ဒါမှမဟုတ် Bitbucket လို တခြား git provider တွေကိုလည်း သုံးနိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Repository ကို GitHub ပေါ် အရင် push လုပ်ထားခြင်းက နောက်ပိုင်းမှာ database ပြင်ဆင်သတ်မှတ်ဖို့နဲ့ deploy လုပ်ဖို့ကို ပိုပြီးလွယ်ကူစေပါတယ်။ [ဖိုင်ပြင်ပ] ကိုယ့်စက်ထဲမှာပဲ ရှိနေတဲ့ code တွေကို online repository တစ်ခုပေါ် တင်ထားမှသာ Vercel လို cloud platform တွေက အဲဒီ code တွေကို ဝင်ရောက်ရယူပြီး deploy လုပ်ပေးနိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** ကိုယ့်စက်ထဲက project folder ကို GitHub ပေါ်က repository တစ်ခုနဲ့ ချိတ်ဆက်ပြီး code တွေကို push လုပ်ပေးရတာ ဖြစ်ပါတယ်။
> 1. GitHub ပေါ်မှာ repository တစ်ခု ဖန်တီးပါ (အကူအညီလိုရင် GitHub ရဲ့ guide ကို ကြည့်ရှုနိုင်ပါတယ်)။
> 2. Terminal ကနေဖြစ်စေ၊ GitHub Desktop App ကို သုံးပြီးဖြစ်စေ project code တွေကို အဲဒီ GitHub repository ဆီ push လုပ်ပါ။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ကိုယ့်အိမ်က ကွန်ပျူတာထဲမှာပဲ ရေးထားတဲ့ စာမူတစ်ခုကို ဗဟိုစာကြည့်တိုက် (GitHub) ဆီ မိတ္တူတင်သိမ်းလိုက်တာနဲ့ တူပါတယ်။ ဗဟိုမှာ သိမ်းထားလိုက်မှသာ နောက်တစ်ဆင့်ဖြစ်တဲ့ ပုံနှိပ်တိုက် (Vercel) က အဲဒီစာမူကို တိုက်ရိုက်ယူပြီး ထုတ်ဝေပေးနိုင်မှာပါ။
>
> **သတိပြုရန်:** GitHub ကို အခုမှ စသုံးသူဆိုရင် ပိုမိုရိုးရှင်းလွယ်ကူတဲ့ development လုပ်ငန်းစဉ် (development workflow) အတွက် GitHub Desktop App ကို သုံးဖို့ အကြံပြုထားသလို GitLab သို့မဟုတ် Bitbucket လို တခြား git provider တွေကိုလည်း အသုံးပြုနိုင်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** ကိုယ့် local project ကို GitHub ပေါ် push မလုပ်ရသေးရင် GitHub repository တစ်ခု ဖန်တီးပြီး project code တွေကို အရင် push လုပ်ထားပါ။
>
> > [!question]- GitHub အပြင် တခြား ဘယ် git provider တွေကို အသုံးပြုနိုင်ပါသလဲ။
> > **အဖြေ:** GitLab ဒါမှမဟုတ် Bitbucket လိုမျိုး တခြား git provider တွေကိုလည်း အသုံးပြုနိုင်ပါတယ်။

## Vercel အကောင့်တစ်ခု ဖန်တီးခြင်း (Create a Vercel account)

အကောင့်တစ်ခု ဖန်တီးဖို့ [vercel.com/signup](https://vercel.com/signup) ကို သွားပါ။ အခမဲ့ဖြစ်တဲ့ "hobby" plan ကို ရွေးချယ်ပါ။ GitHub နဲ့ Vercel အကောင့်တွေကို ချိတ်ဆက်ဖို့ **Continue with GitHub** ကို ရွေးချယ်ပါ။

> [!teaching] 📘 Vercel အကောင့်တစ်ခု ဖန်တီးခြင်း
> **အဓိကအချက်:** Project ကို deploy လုပ်ပြီး database နဲ့ ချိတ်ဆက်နိုင်ဖို့ Vercel ပေါ်မှာ အခမဲ့ "hobby" plan နဲ့ အကောင့်တစ်ခု ဖန်တီးရမှာ ဖြစ်ပါတယ်။ အကောင့်ဖွင့်တဲ့အခါ **Continue with GitHub** ကို ရွေးချယ်ပြီး GitHub အကောင့်နဲ့ Vercel အကောင့်ကို တိုက်ရိုက်ချိတ်ဆက်ပေးရပါမယ်။
>
> **ဘာကြောင့်လိုသလဲ:** **Continue with GitHub** ကို သုံးပြီး ချိတ်ဆက်လိုက်ခြင်းအားဖြင့် နောက်တစ်ဆင့်မှာ ကိုယ်ဖန်တီးထားတဲ့ GitHub repository ကို Vercel ထဲသို့ အလွယ်တကူ ခေါ်ယူ (import လုပ်) နိုင်မှာ ဖြစ်ပါတယ်။ [ဖိုင်ပြင်ပ] Vercel က cloud hosting နဲ့ deployment platform တစ်ခုဖြစ်ပြီး သူ့ရဲ့ အခမဲ့ "hobby" plan က လေ့လာရေးနဲ့ ကိုယ်ပိုင် project တွေအတွက် အခကြေးငွေ မပေးရဘဲ စတင်အသုံးပြုနိုင်အောင် ပေးထားတာပါ။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** အကောင့်ဖွင့်တဲ့ လုပ်ငန်းစဉ်မှာ အဆင့် 3 ဆင့် ရှိပါတယ်။
> 1. Browser ကနေ `vercel.com/signup` စာမျက်နှာကို ဝင်ရောက်ပါ။
> 2. Plan ရွေးချယ်ရာမှာ အခမဲ့ဖြစ်တဲ့ "hobby" plan ကို ရွေးချယ်ပါ။
> 3. **Continue with GitHub** ကို နှိပ်ပြီး GitHub နဲ့ Vercel အကောင့်နှစ်ခုကို ချိတ်ဆက်ပေးပါ။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဝန်ဆောင်မှုအသစ်တစ်ခုမှာ ကိုယ်ရေးအချက်အလက်တွေ အသစ်ထပ်ဖြည့်ပြီး အကောင့်သစ်တစ်ခု သီးသန့်ဖွင့်နေမယ့်အစား ကိုယ့်မှာ ရှိပြီးသား အဖွဲ့ဝင်ကတ် (GitHub အကောင့်) ကို ပြပြီး တစ်ခါတည်း ချိတ်ဆက်စာရင်းသွင်းလိုက်တာနဲ့ တူပါတယ်။
>
> **သတိပြုရန်:** အကောင့်ဖွင့်ချိန်မှာ အခမဲ့ "hobby" plan ကို ရွေးချယ်ဖို့နဲ့ စောစောက project push လုပ်ထားတဲ့ GitHub အကောင့်နဲ့ပဲ **Continue with GitHub** နှိပ်ဖို့ ဂရုစိုက်ပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `vercel.com/signup` ကို သွားပြီး အခမဲ့ "hobby" plan ကို ရွေးချယ်ကာ **Continue with GitHub** ဖြင့် Vercel အကောင့် ဖန်တီးချိတ်ဆက်ပါ။
>
> > [!question]- Vercel အကောင့်ဖွင့်တဲ့အခါ ဘယ် plan နဲ့ ဘယ်နည်းလမ်းကို ရွေးချယ်ရပါမလဲ။
> > **အဖြေ:** အခမဲ့ဖြစ်တဲ့ "hobby" plan ကို ရွေးချယ်ပြီး GitHub နဲ့ Vercel အကောင့်တွေကို ချိတ်ဆက်ဖို့ **Continue with GitHub** ကို ရွေးချယ်ရပါမယ်။

## Project ကို ချိတ်ဆက်ပြီး deploy လုပ်ခြင်း (Connect and deploy your project)

နောက်တစ်ဆင့်အနေနဲ့ ခုနက ဖန်တီးထားတဲ့ GitHub repository ကို ရွေးချယ်ပြီး **import** လုပ်နိုင်တဲ့ ဒီမျက်နှာပြင်ဆီ ရောက်ရှိသွားပါလိမ့်မယ်:

![User ရဲ့ GitHub Repository စာရင်းနဲ့ import project မျက်နှာပြင်ကို ပြသနေတဲ့ Vercel Dashboard screenshot](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fimport-git-repo.png&w=1920&q=75)

Project ကို နာမည်ပေးပြီး **Deploy** ကို နှိပ်ပါ။

![Project name field နဲ့ deploy button ကို ပြသနေတဲ့ Deployment မျက်နှာပြင်](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fconfigure-project.png&w=1920&q=75)

ဟေး! 🎉 သင့် project ကို အခု deploy လုပ်ပြီးသွားပါပြီ။

![Project name၊ domain နဲ့ deployment အခြေအနေကို ပြသနေတဲ့ Project overview မျက်နှာပြင်](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fdeployed-project.png&w=1920&q=75)

GitHub repository ကို ချိတ်ဆက်ထားခြင်းအားဖြင့် **main** branch ဆီ ပြောင်းလဲမှုတွေ push လုပ်လိုက်တိုင်း Vercel က ဘာ configuration မှ မလိုဘဲ application ကို အလိုအလျောက် redeploy လုပ်ပေးသွားမှာ ဖြစ်ပါတယ်။ Pull request တွေ ဖွင့်တဲ့အခါမှာလည်း [instant preview URL တွေ](https://vercel.com/docs/deployments/environments#preview-environment-pre-production#preview-urls) ကို ရရှိမှာဖြစ်ပြီး ဒါတွေက deployment error တွေကို စောစီးစွာ ရှာဖွေတွေ့ရှိစေနိုင်သလို အကြံပြုချက်ရယူဖို့အတွက် team member တွေဆီ project ရဲ့ preview ကို မျှဝေပေးနိုင်စေပါတယ်။

> [!teaching] 📘 Project ကို ချိတ်ဆက်ပြီး deploy လုပ်ခြင်း
> **အဓိကအချက်:** Vercel နဲ့ GitHub အကောင့်ချိတ်ပြီးတာနဲ့ ကိုယ့်ရဲ့ GitHub repository ကို ရွေးချယ် **import** လုပ်ပြီး deploy တင်နိုင်ပါပြီ။ တစ်ခါချိတ်ဆက်ထားပြီးရင် `main` branch ပေါ် code အသစ် push လုပ်တိုင်း Vercel က အလိုအလျောက် redeploy လုပ်ပေးသလို pull request တွေအတွက်လည်း instant preview URL တွေ ထုတ်ပေးပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** GitHub repository ကို ချိတ်ဆက်ထားတာကြောင့် code ပြင်ဆင်ပြီးတိုင်း configuration အပိုတွေ ထပ်လုပ်စရာမလိုဘဲ application က အလိုအလျောက် update ဖြစ်နေစေပါတယ်။ ဒါ့အပြင် pull request ဖွင့်ချိန်မှာ ရရှိတဲ့ instant preview URL တွေက deployment error တွေကို စောစီးစွာ ရှာတွေ့စေနိုင်ပြီး အကြံဉာဏ်ရယူဖို့ team member တွေဆီ project preview ကို မျှဝေပေးနိုင်စေပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Import မျက်နှာပြင်မှာ ကိုယ့် repository ကို ရွေးပြီး project နာမည်ပေးကာ **Deploy** နှိပ်လိုက်တာနဲ့ deploy ဖြစ်သွားပြီး overview မျက်နှာပြင်မှာ project name၊ domain နဲ့ deployment status ကို တွေ့ရပါမယ်။ နောက်ပိုင်း workflow က အောက်ပါအတိုင်း အလုပ်လုပ်ပါတယ်:
> 1. `main` branch ဆီ ပြောင်းလဲမှုတွေ push လုပ်လိုက်တိုင်း Vercel က application ကို အလိုအလျောက် redeploy လုပ်ပေးပါတယ်။
> 2. Pull request တွေ ဖွင့်လိုက်တိုင်း စမ်းသပ်ကြည့်ရှုနိုင်မယ့် instant preview URL တစ်ခုကို ထုတ်ပေးပါတယ်။
>
> ```mermaid
> flowchart LR
>   A["GitHub Repo Import"] --> B["Vercel Deploy"]
>   C["main branch push"] --> D["Auto Redeploy"]
>   E["Pull Request"] --> F["Instant Preview URL"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာမူတိုက် (GitHub `main` branch) ထဲကို စာမူအသစ် ပို့လိုက်တိုင်း ဘာစက်မှ ထပ်ချိန်ညှိစရာမလိုဘဲ အလိုအလျောက် စာအုပ်ရိုက်ထုတ်ပေးတဲ့ ပုံနှိပ်စက်ရုံ (Vercel) နဲ့ တူပါတယ်။ Pull request ဖွင့်ပြီး preview URL ထုတ်ကြည့်တာကတော့ စာအုပ်အစစ် အများကြီး မရိုက်ခင် နမူနာတစ်အုပ် အရင်ထုတ်ကြည့်ပြီး အမှားစစ်၊ လုပ်ဖော်ကိုင်ဖက်တွေကို ပြကြည့်တာနဲ့ တူပါတယ်။
>
> **သတိပြုရန်:** `main` branch ဆီ push လုပ်လိုက်တိုင်း အလိုအလျောက် redeploy ဖြစ်မှာဖြစ်လို့ [ဖိုင်ပြင်ပ] အပြောင်းအလဲတွေကို `main` ထဲ တိုက်ရိုက်မထည့်ခင် pull request နဲ့ preview URL ကနေ error ရှိမရှိ အရင်စစ်ဆေးတာ ပိုစိတ်ချရပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** Vercel dashboard ရဲ့ import မျက်နှာပြင်ကနေ ကိုယ့် GitHub repository ကို ရွေးချယ်ပြီး project နာမည်ပေးကာ **Deploy** ကို နှိပ်ပါ။ ပြီးရင် overview မျက်နှာပြင်မှာ domain နဲ့ deployment status ကို ကြည့်ရှုစစ်ဆေးပါ။
>
> > [!question]- GitHub repository ကို Vercel နဲ့ ချိတ်ဆက်ပြီးနောက် pull request တွေ ဖွင့်တဲ့အခါ ဘယ်လိုအကျိုးကျေးဇူး ရရှိနိုင်ပါသလဲ။
> > **အဖြေ:** Instant preview URL တွေ ရရှိနိုင်ပြီး အဲဒီ URL တွေကနေ deployment error တွေကို စောစီးစွာ ရှာဖွေတွေ့ရှိနိုင်သလို အကြံဉာဏ်ရယူဖို့အတွက် team member တွေဆီ project preview ကို မျှဝေပေးနိုင်ပါတယ်။

## Postgres database တစ်ခု ဖန်တီးခြင်း (Create a Postgres database)

နောက်တစ်ဆင့်အနေနဲ့ database တစ်ခု ပြင်ဆင်သတ်မှတ်ဖို့ **Continue to Dashboard** ကို နှိပ်ပြီး project dashboard ထဲက **Storage** tab ကို ရွေးချယ်ပါ။ **Create Database** ကို ရွေးချယ်ပါ။ သင့် Vercel အကောင့် ဖန်တီးခဲ့တဲ့ အချိန်ပေါ် မူတည်ပြီး Neon ဒါမှမဟုတ် Supabase လိုမျိုး ရွေးချယ်စရာတွေကို တွေ့ရနိုင်ပါတယ်။ နှစ်သက်ရာ provider ကို ရွေးချယ်ပြီး **Continue** ကို နှိပ်ပါ။

![KV၊ Blob နဲ့ Edge Config တို့နဲ့အတူ Postgres ရွေးချယ်စရာကို ပြသနေတဲ့ Connect Store မျက်နှာပြင်](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fcreate-database.png&w=1920&q=75)

လိုအပ်ရင် region နဲ့ storage plan ကို ရွေးချယ်ပါ။ Vercel project တွေအားလုံးအတွက် [default region](https://vercel.com/docs/functions/configuring-functions/region) က **Washington D.C (iad1)** ဖြစ်ပြီး data request တွေအတွက် [နှောင့်နှေးကြန့်ကြာမှု (latency)](https://developer.mozilla.org/en-US/docs/Web/Performance/Understanding_latency) ကို လျှော့ချဖို့ ရွေးချယ်လို့ရနိုင်ရင် ဒါကို ရွေးချယ်ဖို့ အကြံပြုပါတယ်။

![Database နာမည်နဲ့ region ကို ပြသနေတဲ့ Database ဖန်တီးမှု modal](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fdatabase-region.png&w=1920&q=75)

ချိတ်ဆက်ပြီးသွားရင် `.env.local` tab ဆီ သွားပြီး **Show secret** နဲ့ **Copy Snippet** ကို နှိပ်ပါ။ Copy မကူးခင် လျှို့ဝှက်အချက်အလက်တွေကို ဖော်ပြဖို့ သေချာအောင် လုပ်ပါ။

![ဝှက်ထားတဲ့ database လျှို့ဝှက်အချက်အလက် (database secrets) တွေကို ပြသနေတဲ့ .env.local tab](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fdatabase-dashboard.png&w=1920&q=75)

သင့် code editor ဆီ သွားပြီး `.env.example` ဖိုင် (file) ကို **`.env`** လို့ နာမည်ပြောင်းပါ။ Vercel ကနေ copy ကူးလာတဲ့ အကြောင်းအရာတွေကို paste ထည့်လိုက်ပါ။

> **အရေးကြီး:** GitHub ပေါ် push လုပ်တဲ့အခါ database လျှို့ဝှက်အချက်အလက်တွေ ပေါက်ကြားမသွားစေဖို့ `.gitignore` ဖိုင်ထဲ သွားပြီး ignore လုပ်ထားတဲ့ ဖိုင်တွေထဲမှာ `.env` ပါဝင်နေကြောင်း သေချာအောင် စစ်ဆေးပါ။

> [!teaching] 📘 Postgres database တစ်ခု ဖန်တီးခြင်း
> **အဓိကအချက်:** Project deploy ပြီးနောက် Vercel Dashboard ရဲ့ **Storage** tab ကနေ Postgres database တစ်ခု ဖန်တီးပြီး ကိုယ့် project နဲ့ ချိတ်ဆက်ရပါမယ်။ Database ဖန်တီးပြီးတဲ့အခါ `.env.local` tab ထဲက database လျှို့ဝှက်အချက်အလက် (database secrets) တွေကို ဖော်ကြည့် copy ကူးပြီး ကိုယ့်စက်ထဲက `.env` ဖိုင်ထဲမှာ ထည့်သွင်းသိမ်းဆည်းပေးရပါမယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Local development server ကနေ cloud ပေါ်က Postgres database ဆီ ချိတ်ဆက်နိုင်ဖို့ `.env` ဖိုင်ထဲမှာ database လျှို့ဝှက်အချက်အလက်တွေ ရှိနေဖို့ လိုအပ်ပါတယ်။ ဒါ့အပြင် region ရွေးချယ်ရာမှာ Vercel project တွေရဲ့ default region ဖြစ်တဲ့ **Washington D.C (iad1)** ကို ရွေးဖို့ အကြံပြုရတဲ့ အကြောင်းရင်းကတော့ data request တွေ ပေးပို့တဲ့အခါ နှောင့်နှေးကြန့်ကြာမှု (latency) ကို လျှော့ချနိုင်ဖို့ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Vercel dashboard ကနေ database ဖန်တီးပြီး local project နဲ့ ချိတ်ဆက်ဖို့ အဆင့် 4 ဆင့် လုပ်ဆောင်ရပါတယ်:
> 1. **Continue to Dashboard** ကို နှိပ်ပြီး **Storage** tab -> **Create Database** ကို ရွေးချယ်ကာ Neon သို့မဟုတ် Supabase လို နှစ်သက်ရာ provider ကို ရွေးပြီး **Continue** နှိပ်ပါ။
> 2. လိုအပ်ရင် storage plan နဲ့ region ကို ရွေးချယ်ပါ (**Washington D.C (iad1)** ရွေးလို့ရနိုင်ရင် ရွေးချယ်ပါ)။
> 3. ချိတ်ဆက်ပြီးရင် `.env.local` tab ဆီ သွားပြီး **Show secret** ကို အရင်နှိပ်ကာ secrets တွေ ပေါ်လာမှ **Copy Snippet** ကို နှိပ်ပါ။
> 4. ကိုယ့် code editor ထဲမှာ `.env.example` ဖိုင်ကို `.env` လို့ နာမည်ပြောင်းပြီး Vercel က copy ကူးလာတဲ့ အကြောင်းအရာတွေကို paste ထည့်လိုက်ပါ။
>
> ```mermaid
> flowchart LR
>   A["Storage Tab -> Create Database"] --> B["Region (iad1) ရွေးချယ်"]
>   B --> C["Show secret -> Copy Snippet"]
>   C --> D["local .env ဖိုင်ထဲ ထည့်သွင်း"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ကိုယ့်ဆိုင်အတွက် ဗဟိုကုန်လှောင်ရုံတစ်ခု ငှားရမ်းလိုက်ပြီး အဲဒီဂိုဒေါင်ကို ဝင်ခွင့်ပေးမယ့် လျှို့ဝှက်သော့နံပါတ် (`.env` secrets) တွေကို ကိုယ့်စာရင်းစာအုပ် (code editor) ထဲ သိမ်းထားတာနဲ့ တူပါတယ်။ ဂိုဒေါင်ကို ဆိုင်နဲ့အနီးဆုံးမြို့ (region) မှာ ငှားထားရင် ပစ္စည်းသယ်ယူရာမှာ နှောင့်နှေးကြန့်ကြာမှု နည်းသလို ဂိုဒေါင်သော့နံပါတ်ကိုလည်း အပြင်လူတွေ မမြင်အောင် (`.gitignore` ထဲ ထည့်ပြီး) သေချာဖုံးအုပ်သိမ်းထားရပါတယ်။
>
> **သတိပြုရန်:** အချက် 2 ချက်ကို အထူးသတိထားပါ။ ပထမတစ်ချက်က **Copy Snippet** မနှိပ်ခင် **Show secret** ကို အရင်နှိပ်ပြီး လျှို့ဝှက်အချက်အလက်တွေကို ဖော်ထားဖို့ သေချာအောင် လုပ်ပါ။ ဒုတိယတစ်ချက်က GitHub ပေါ် push လုပ်တဲ့အခါ database လျှို့ဝှက်အချက်အလက်တွေ ပေါက်ကြားမသွားစေဖို့ `.gitignore` ဖိုင်ထဲမှာ `.env` ပါဝင်နေကြောင်း သေချာစစ်ဆေးပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** Vercel dashboard ကနေ database ဖန်တီးပြီးနောက် ကိုယ့် code editor ထဲက `.env.example` ဖိုင်ကို `.env` လို့ နာမည်ပြောင်းကာ `.env.local` tab က copy ကူးလာတဲ့ secrets တွေကို ထည့်သွင်းပါ။ ပြီးရင် `.gitignore` ဖိုင်ကို ဖွင့်ပြီး `.env` ပါဝင်နေကြောင်း ကိုယ်တိုင်စစ်ဆေးပါ။
>
> > [!question]- Copy Snippet မနှိပ်ခင် ဘာလုပ်ဖို့ လိုအပ်ပြီး ဖိုင်တွေကို ဘယ်လိုကာကွယ်ထားရပါမလဲ။
> > **အဖြေ:** Copy မကူးခင် **Show secret** ကို နှိပ်ပြီး လျှို့ဝှက်အချက်အလက်တွေကို အရင်ဖော်ကြည့်ဖို့ လိုအပ်ပါတယ်။ ပြီးတဲ့အခါ GitHub ပေါ် push လုပ်ချိန် database လျှို့ဝှက်အချက်အလက်တွေ မပေါက်ကြားစေဖို့ `.gitignore` ဖိုင်ထဲမှာ `.env` ပါဝင်နေကြောင်း စစ်ဆေးထားရပါမယ်။

## Database ကို seed လုပ်ခြင်း (Seed your database)

အခုဆိုရင် database ကို ဖန်တီးပြီးပြီဖြစ်လို့ ကနဦး data အချို့နဲ့ seed လုပ်လိုက်ကြရအောင်။

Browser ထဲကနေ ဝင်ရောက်အသုံးပြုနိုင်တဲ့ API တစ်ခုကို ထည့်သွင်းပေးထားပြီး အဲဒီ API က database ထဲကို ကနဦး data အစုအဝေးတစ်ခု ထည့်သွင်းပေးမယ့် seed script တစ်ခုကို run ပေးမှာ ဖြစ်ပါတယ်။

အဲဒီ script က table တွေ ဖန်တီးဖို့အတွက် **SQL** ကို သုံးထားပြီး table တွေ ဖန်တီးပြီးတဲ့နောက်မှာ `placeholder-data.ts` ဖိုင်ထဲက data တွေနဲ့ ဖြည့်သွင်းပေးမှာ ဖြစ်ပါတယ်။

သင့် local development server က `pnpm run dev` နဲ့ run နေကြောင်း သေချာစစ်ဆေးပြီး browser ထဲမှာ [`localhost:3000/seed`](http://localhost:3000/seed) ဆီ ဝင်ရောက်ကြည့်ပါ။ ပြီးဆုံးသွားတဲ့အခါ browser ထဲမှာ "Database seeded successfully" ဆိုတဲ့ စာသားကို တွေ့ရပါလိမ့်မယ်။ အားလုံးပြီးစီးသွားပြီဆိုရင်တော့ ဒီဖိုင်ကို ဖျက်ပစ်နိုင်ပါတယ်။

> [!teaching] 📘 Database ကို seed လုပ်ခြင်း
> **အဓိကအချက်:** Database အသစ် ဖန်တီးပြီးသွားပြီဖြစ်လို့ project ထဲမှာ ထည့်သွင်းပေးထားတဲ့ API route (`/seed`) ကို browser ကနေ ခေါ်သုံးပြီး database ထဲကို ကနဦး table တွေနဲ့ data အစုအဝေး ထည့်သွင်း (seed လုပ်) ပေးရပါမယ်။ Seed လုပ်ငန်းစဉ် ပြီးဆုံးသွားရင်တော့ အဲဒီ seed ဖိုင်ကို ဖျက်ပစ်နိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Database အသစ်တစ်ခု စတင်ဖန်တီးချိန်မှာ အထဲမှာ ဘာ table နဲ့ data မှ မရှိသေးတဲ့ အလွတ်ကြီး ဖြစ်နေပါတယ်။ Seed script ကို run ပေးလိုက်မှသာ dashboard application စတင်တည်ဆောက်စမ်းသပ်ဖို့ လိုအပ်တဲ့ table ဖွဲ့စည်းပုံတွေနဲ့ ကနဦး data အစုအဝေးတွေ database ထဲကို အဆင်သင့် ရောက်ရှိသွားမှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Project ထဲမှာ ပါဝင်တဲ့ seed script က **SQL** ကို သုံးပြီး table တွေကို အရင်ဖန်တီးပေးကာ table တွေ ဖန်တီးပြီးတာနဲ့ `placeholder-data.ts` ဖိုင်ထဲက data တွေနဲ့ ဖြည့်သွင်းပေးပါတယ်။ လက်တွေ့လုပ်ဆောင်ဖို့အတွက်:
> 1. `pnpm run dev` နဲ့ local development server ကို run ထားကြောင်း သေချာစစ်ဆေးပါ။
> 2. Browser ထဲမှာ `localhost:3000/seed` ကို ဝင်ရောက်လိုက်တဲ့အခါ API က seed script ကို run ပေးပြီး ပြီးဆုံးရင် `"Database seeded successfully"` ဆိုတဲ့ စာသား ပေါ်လာပါမယ်။
> 3. အားလုံး ပြီးစီးသွားပြီဆိုရင် အဲဒီ seed ဖိုင်ကို ဖျက်ပစ်နိုင်ပါတယ်။
>
> ```mermaid
> flowchart LR
>   A["localhost:3000/seed ဝင်ရောက်"] --> B["Seed Script Run"]
>   B --> C["SQL ဖြင့် Table များ ဖန်တီး"]
>   C --> D["placeholder-data.ts ဖြည့်သွင်း"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာကြည့်တိုက်အသစ်တစ်ခုမှာ စာအုပ်စင်အလွတ်တွေ ဆောက်ပြီးတဲ့နောက် ကနဦး စာအုပ်အစုအဝေး (`placeholder-data.ts`) ကို စင်တွေပေါ် စီထည့်ဖြည့်တင်းပေးတာနဲ့ တူပါတယ်။ စာအုပ်စီပေးတဲ့ ယာယီဝန်ထမ်း (`/seed` ဖိုင်) ကို စင်ပေါ် စာအုပ်အားလုံး စီပြီးသွားတာနဲ့ ပြန်သိမ်းလိုက်ရပါတယ်။
>
> **သတိပြုရန်:** `localhost:3000/seed` ကို မဝင်ခင် local development server (`pnpm run dev`) run နေဖို့နဲ့ `.env` ဖိုင်ထဲမှာ database လျှို့ဝှက်အချက်အလက်တွေ ထည့်ထားပြီးဖြစ်ဖို့ လိုအပ်ပါတယ်။ [ဖိုင်ပြင်ပ] Seed လုပ်ပြီးသွားတဲ့အခါ seed ဖိုင်ကို ဖျက်ပစ်ဖို့ အကြံပြုထားတာက နောက်ပိုင်းမှာ မတော်တဆ ပြန် run မိတာမျိုး မဖြစ်စေဖို့ပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** Terminal မှာ `pnpm run dev` run ထားပြီး browser မှာ `localhost:3000/seed` ကို ဖွင့်ကြည့်ပါ။ `"Database seeded successfully"` စာသား မြင်ရပြီဆိုရင် seed ဖိုင်ကို ဖျက်ပစ်လိုက်ပါ။
>
> > [!question]- /seed API script က table တွေကို ဘယ်လိုဖန်တီးပြီး ဘယ်က data တွေနဲ့ ဖြည့်သွင်းပေးပါသလဲ။
> > **အဖြေ:** **SQL** ကို သုံးပြီး table တွေကို ဖန်တီးပေးပြီး table တွေ ဖန်တီးပြီးတဲ့နောက်မှာ `placeholder-data.ts` ဖိုင်ထဲက data တွေနဲ့ ဖြည့်သွင်းပေးပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Database တွေနဲ့ ပတ်သက်တဲ့အခါ 'seeding' ဆိုတာ ဘာလဲ။

A

Database ထဲက data အားလုံးကို ဖျက်ပစ်ခြင်း

B

Database ရဲ့ schema ကို import လုပ်ခြင်း

C

Database ထဲကို ကနဦး data အစုအဝေးတစ်ခု ထည့်သွင်းခြင်း

D

Database တစ်ခုထဲက table တွေကြားမှာ relationship တွေ ဖန်တီးခြင်း

> **ပြဿနာ ဖြေရှင်းခြင်း (Troubleshooting)**:
>
> - .env ဖိုင်ထဲကို copy မကူးထည့်ခင် database လျှို့ဝှက်အချက်အလက်တွေကို ဖော်ကြည့်ဖို့ သေချာအောင် လုပ်ပါ။
> - အဲဒီ script က user ရဲ့ password ကို hash လုပ်ဖို့ `bcrypt` ကို သုံးထားတာဖြစ်ပြီး `bcrypt` က သင့် environment နဲ့ အဆင်မပြေဘူးဆိုရင် အဲဒီအစား [`bcryptjs`](https://www.npmjs.com/package/bcryptjs) ကို သုံးဖို့ script ကို ပြင်ဆင်နိုင်ပါတယ်။
> - Database ကို seed လုပ်နေစဉ် ပြဿနာတစ်စုံတစ်ရာ ကြုံတွေ့ရပြီး script ကို ပြန် run ချင်တယ်ဆိုရင် database query interface ထဲမှာ `DROP TABLE tablename` ကို run ပြီး ရှိပြီးသား table တွေကို ဖျက်ပစ် (drop လုပ်) နိုင်ပါတယ်။ အသေးစိတ်ကို အောက်က [query များ လုပ်ဆောင်ခြင်း အပိုင်း](https://nextjs.org/learn/dashboard-app/setting-up-your-database#executing-queries) မှာ ကြည့်ရှုပါ။ ဒါပေမဲ့ သတိထားရမှာက ဒီ command က table တွေနဲ့ အဲဒီထဲက data အားလုံးကို ဖျက်ပစ်မှာ ဖြစ်ပါတယ်။ အခုသုံးနေတဲ့ နမူာ app မှာတော့ ယာယီအစားထိုး data (placeholder data) တွေနဲ့ လုပ်ဆောင်နေတာမို့ ဒီလိုလုပ်လို့ ရပေမယ့် production app မှာတော့ ဒီ command ကို မ run သင့်ပါဘူး။

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** C — `Database ကို seed လုပ်ခြင်း` အပိုင်းမှာ ရှင်းပြထားတဲ့အတိုင်း seed script က database ထဲကို ကနဦး data အစုအဝေးတစ်ခု ထည့်သွင်းဖြည့်ပေးတာ ဖြစ်ပါတယ်။ A က data ဖျက်ပစ်တာ၊ B က schema import လုပ်တာ၊ D က relationship ဖန်တီးတာဖြစ်လို့ 'seeding' ရဲ့ အဓိပ္ပာယ်အမှန်က C ဖြစ်ပါတယ်။

## Query များ လုပ်ဆောင်ခြင်း (Executing queries)

အရာအားလုံး မျှော်လင့်ထားတဲ့အတိုင်း အလုပ်လုပ်နေကြောင်း သေချာစေဖို့ query တစ်ခု လုပ်ဆောင်ကြည့်ရအောင်။ Database ကို query လုပ်ဖို့အတွက် နောက်ထပ် Route Handler တစ်ခုဖြစ်တဲ့ `app/query/route.ts` ကို သုံးပါမယ်။ ဒီဖိုင်ထဲမှာ အောက်ပါ SQL query ပါဝင်တဲ့ `listInvoices()` function တစ်ခုကို တွေ့ရပါလိမ့်မယ်။

```ts
SELECT invoices.amount, customers.name
FROM invoices
JOIN customers ON invoices.customer_id = customers.id
WHERE invoices.amount = 666;
```

ဖိုင်ကို uncomment လုပ်ပါ၊ `Response.json() block` ကို ဖယ်ရှားပါ၊ ပြီးရင် browser ထဲမှာ [`localhost:3000/query`](http://localhost:3000/query) ဆီ သွားပါ။ ငွေတောင်းခံလွှာ (invoice) ရဲ့ `amount` နဲ့ `name` ကို ပြန်ပေးတာ တွေ့ရပါလိမ့်မယ်။

> [!teaching] 📘 Query များ လုပ်ဆောင်ခြင်း
> **အဓိကအချက်:** Database ထဲ data တွေ အောင်မြင်စွာ ရောက်ရှိသွားကြောင်း သေချာအောင် စစ်ဆေးဖို့ `app/query/route.ts` ဆိုတဲ့ Route Handler ထဲက `listInvoices()` function ကို အသုံးပြုပြီး SQL query တစ်ခု လက်တွေ့ run စမ်းသပ်ကြည့်ရပါမယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Seed လုပ်ထားတဲ့ database ထဲမှာ table တွေနဲ့ data တွေ တကယ်ရှိနေပြီး ကိုယ့် Next.js application ကနေ database ကို ချိတ်ဆက်မေးမြန်း (query လုပ်) လို့ ရနေပြီဆိုတာကို လက်တွေ့အတည်ပြုနိုင်ဖို့ ဖြစ်ပါတယ်။ ဒီစမ်းသပ်မှု အောင်မြင်မှသာ နောက်အခန်းတွေမှာ database queries တွေ ဆက်ရေးတဲ့အခါ ချိတ်ဆက်မှု မှန်ကန်ကြောင်း စိတ်ချရမှာပါ။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** `app/query/route.ts` ဖိုင်ထဲမှာ SQL query ပါဝင်တဲ့ `listInvoices()` function တစ်ခုကို ကြိုတင်ထည့်ပေးထားပေမယ့် မူလအခြေအနေမှာ comment ပိတ်ထားပြီး `Response.json()` block တစ်ခုပဲ ပြန်ပေးထားတာ ဖြစ်ပါတယ်။ ဖိုင်ကို uncomment လုပ်ပြီး `Response.json() block` ကို ဖယ်ရှားပေးလိုက်တဲ့အခါ `localhost:3000/query` ဆီ ဝင်ရောက်ချိန်မှာ `listInvoices()` က database ဆီ SQL query ပို့ပြီး ငွေတောင်းခံလွှာ (invoice) တစ်ခုရဲ့ `amount` နဲ့ `name` ကို browser ထဲမှာ ပြန်ပေးပါလိမ့်မယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဂိုဒေါင်ထဲ ပစ္စည်းတွေ ဖြည့်သွင်းပြီးတဲ့နောက် စနစ်တကျ ထုတ်ယူလို့ ရမရ စမ်းသပ်ဖို့ စတိုခန်းစာရေး (`app/query/route.ts`) ဆီ စာရင်းစစ်စာရွက် (`SQL query`) တစ်စောင် ပေးပြီး ပစ္စည်းတစ်ခုရဲ့ နာမည်နဲ့ ပမာဏ (`name` နဲ့ `amount`) ကို ပြန်တောင်းကြည့်တာနဲ့ တူပါတယ်။
>
> **သတိပြုရန်:** ဖိုင်ကို uncomment လုပ်တဲ့အခါ မူလက ပါနေတဲ့ `Response.json() block` ကို ဖယ်ရှားပေးဖို့ မမေ့ပါနဲ့။ [ဖိုင်ပြင်ပ] မဖယ်ရှားမိရင် database query ရလဒ်အစား အဲဒီမူလ response ကိုပဲ ပြန်ရနေပါလိမ့်မယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** Code editor ထဲမှာ `app/query/route.ts` ဖိုင်ကို ဖွင့်ပြီး uncomment လုပ်ကာ `Response.json() block` ကို ဖယ်ရှားပါ။ ပြီးရင် browser ထဲမှာ `localhost:3000/query` ကို ဖွင့်ပြီး `amount` နဲ့ `name` ပြန်ပေါ်လာတာကို စစ်ဆေးကြည့်ပါ။
>
> > [!question]- app/query/route.ts ကို ပြင်ဆင်ပြီးနောက် localhost:3000/query ကို ဝင်ကြည့်ရင် ဘယ်အချက်အလက်တွေ ပြန်ပေါ်လာရမလဲ။
> > **အဖြေ:** `listInvoices()` function ထဲက SQL query အလုပ်လုပ်သွားပြီး ငွေတောင်းခံလွှာတစ်ခုရဲ့ `amount` နဲ့ `name` တန်ဖိုးတွေ ပြန်ပေါ်လာတာကို တွေ့ရပါမယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

ဒီငွေတောင်းခံလွှာက ဘယ်ဖောက်သည် (customer) နဲ့ သက်ဆိုင်သလဲ။

A

Lee Robinson

B

Evil Rabbit

C

Delba de Oliveira

D

Michael Novotny

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** B — `Query များ လုပ်ဆောင်ခြင်း` အပိုင်းမှာ `app/query/route.ts` ကို uncomment လုပ်ပြီး `localhost:3000/query` ကို ဖွင့်ကြည့်တဲ့အခါ `listInvoices()` function က seed လုပ်ထားတဲ့ `placeholder-data.ts` ထဲက ငွေတောင်းခံလွှာရဲ့ `amount` နဲ့ `name` ကို ပြန်ပေးပါတယ်။ [ဖိုင်ပြင်ပ] မူရင်း code block ထဲက SQL query က သတ်မှတ်ထားတဲ့ `amount` တန်ဖိုးနဲ့ ကိုက်ညီတဲ့ record ကို စစ်ထုတ်ယူတာဖြစ်ပြီး `placeholder-data.ts` ထဲက အဲဒီငွေပမာဏရှိတဲ့ invoice က **Evil Rabbit** နဲ့ သက်ဆိုင်တာကြောင့် browser မှာ Evil Rabbit ဆိုတဲ့ နာမည်ကို ပြန်မြင်ရမှာ ဖြစ်ပါတယ်။
