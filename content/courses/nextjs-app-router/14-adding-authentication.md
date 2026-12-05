---
title: Authentication ထည့်သွင်းခြင်း (Adding Authentication)
summary: NextAuth.js ဖြင့် authentication စတင်သတ်မှတ်ခြင်း၊ Middleware/Proxy ဖြင့် route များကို ကာကွယ်ခြင်း၊ bcrypt ဖြင့် password hashing နှင့် useActionState ဖြင့် sign-in/sign-out လုပ်ဆောင်ခြင်း။
minutes: 25
objectives:
  - Authentication နှင့် Authorization တို့၏ ကွာခြားချက်ကို နားလည်ခြင်း
  - NextAuth.js (Auth.js) ဖြင့် Credentials provider ကို ပြင်ဆင်သတ်မှတ်ခြင်း
  - Next.js Proxy/Middleware ဖြင့် dashboard route များကို ကာကွယ်ခြင်း
  - bcrypt ဖြင့် password hashing စစ်ဆေးခြင်းနှင့် React useActionState ဖြင့် login form ချိတ်ဆက်ခြင်း
---

[မူရင်း Next.js Learn အခန်း 14](https://nextjs.org/learn/dashboard-app/adding-authentication)

ပြီးခဲ့တဲ့ အခန်းမှာတော့ form validation ထည့်သွင်းတာနဲ့ အသုံးပြုရလွယ်ကူမှု (accessibility) ကို မြှင့်တင်တာတွေ လုပ်ပြီး ငွေတောင်းခံလွှာ (invoice) route တွေ တည်ဆောက်တာကို အပြီးသတ်ခဲ့ပါပြီ။ ဒီအခန်းမှာတော့ dashboard ထဲကို authentication ထည့်သွင်းသွားမှာ ဖြစ်ပါတယ်။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

authentication ဆိုတာ ဘာလဲ။

![](https://nextjs.org/_next/static/immutable/media/logo-next-dark.1oybuvpermeie.svg)

NextAuth.js ကို သုံးပြီး ကိုယ့် app ထဲ authentication ထည့်သွင်းနည်း။

Proxy ကို သုံးပြီး user တွေကို redirect လုပ်ကာ ကိုယ့် route တွေကို ကာကွယ်နည်း။

![](https://nextjs.org/_next/static/immutable/media/logo-react-dark.1kumm5o_446uk.svg)

pending state တွေနဲ့ form errors တွေကို ကိုင်တွယ်ဖို့ React ရဲ့ `useActionState` ကို အသုံးပြုနည်း။

## Authentication ဆိုတာ ဘာလဲ? (What is authentication?)

Authentication ဟာ ယနေ့ခေတ် web application အများစုရဲ့ အရေးကြီးတဲ့ အစိတ်အပိုင်းတစ်ခု ဖြစ်ပါတယ်။ ဒါက user တစ်ယောက်ဟာ သူပြောတဲ့သူ ဟုတ်မဟုတ် စနစ်ကနေ စစ်ဆေးတဲ့ နည်းလမ်း ဖြစ်ပါတယ်။

လုံခြုံမှုရှိတဲ့ website တစ်ခုဟာ user ရဲ့ ကိုယ်ပိုင်အထောက်အထား (identity) ကို စစ်ဆေးဖို့ နည်းလမ်းပေါင်းစုံကို သုံးလေ့ရှိပါတယ်။ ဥပမာအားဖြင့် username နဲ့ password ထည့်ပြီးတဲ့အခါ website က device ဆီကို verification code တစ်ခု ပို့ပေးတာမျိုး ဒါမှမဟုတ် Google Authenticator လို ပြင်ပ app တစ်ခုခုကို သုံးတာမျိုး လုပ်နိုင်ပါတယ်။ ဒီ 2-factor authentication (2FA) က လုံခြုံရေး (security) ကို ပိုမိုမြှင့်တင်ပေးပါတယ်။ တစ်စုံတစ်ယောက်က password ကို သိသွားရင်တောင် သီးသန့် token မပါဘဲ အကောင့်ထဲ ဝင်ရောက်နိုင်မှာ မဟုတ်ပါဘူး။

> [!teaching] 📘 Authentication ဆိုတာ ဘာလဲ?
> **အဓိကအချက်:** Authentication ဆိုတာ web application တစ်ခုထဲကို ဝင်ရောက်လာတဲ့ user ဟာ သူပြောတဲ့သူ အမှန်တကယ် ဟုတ်မဟုတ် စနစ်ကနေ စစ်ဆေးအတည်ပြုတဲ့ လုပ်ငန်းစဉ် ဖြစ်ပါတယ်။ ယနေ့ခေတ် လုံခြုံမှုရှိတဲ့ website တွေဟာ password တစ်ခုတည်းကိုပဲ အားမကိုးဘဲ Google Authenticator လို ပြင်ပ app ဒါမှမဟုတ် device ဆီ ပို့ပေးတဲ့ verification code တစ်ခုကိုပါ ထပ်ဆောင်းစစ်ဆေးတဲ့ 2-factor authentication (2FA) နည်းလမ်းတွေကို အသုံးပြုကြပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Application တစ်ခုထဲမှာ user တစ်ဦးချင်းစီရဲ့ အကောင့်တွေနဲ့ အချက်အလက်တွေ ပါဝင်လာတဲ့အခါ မသက်ဆိုင်သူတွေ ခိုးဝင်အသုံးပြုလို့ မရအောင် ကာကွယ်ဖို့ မဖြစ်မနေ လိုအပ်ပါတယ်။ Password တစ်ခုတည်းသာ ထားမယ်ဆိုရင် တစ်စုံတစ်ယောက်က အဲဒီ password ကို သိသွားတာနဲ့ အကောင့်ကို ချက်ချင်း ဝင်ရောက်နိုင်သွားမှာ ဖြစ်ပါတယ်။ 2FA လို နည်းလမ်းမျိုးနဲ့ ထပ်ဆင့်စစ်ဆေးပေးခြင်းအားဖြင့် password ပေါက်ကြားသွားရင်တောင် သီးသန့် token မရှိဘဲ ဝင်ရောက်ခွင့် မရနိုင်အောင် လုံခြုံရေးကို သိသိသာသာ မြှင့်တင်ပေးနိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** 2-factor authentication (2FA) ပါဝင်တဲ့ စစ်ဆေးမှုပုံစံဟာ အောက်ပါအဆင့်တွေအတိုင်း အလုပ်လုပ်ပါတယ်-
> 1. ပထမဆုံးအနေနဲ့ user က ကိုယ်သိထားတဲ့ username နဲ့ password ကို website ထဲ ရိုက်ထည့်ရပါတယ်။
> 2. ဒုတိယအဆင့်အနေနဲ့ website က user ရဲ့ device ဆီကို verification code တစ်ခု ပေးပို့တာ ဒါမှမဟုတ် Google Authenticator လို ပြင်ပ app ကနေ ရရှိတဲ့ token ကို စစ်ဆေးတာမျိုး လုပ်ဆောင်ပါတယ်။
> 3. အချက်အလက်တွေ မှန်ကန်ပြည့်စုံမှသာ စနစ်က user ကို အကောင့်ထဲ ဝင်ရောက်ခွင့် ပေးပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဘဏ်ကနေ ငွေထုတ်တဲ့ ATM စက်နဲ့ တူပါတယ်။ ATM စက်ကနေ ငွေထုတ်ဖို့အတွက် ကိုယ့်လက်ထဲမှာ ရှိနေတဲ့ ATM ကတ် (သီးသန့် token) လိုအပ်သလို ကိုယ်သိထားတဲ့ PIN နံပါတ် (password) ကိုလည်း မှန်အောင် ရိုက်ထည့်ပေးရပါတယ်။ တစ်စုံတစ်ယောက်က PIN နံပါတ်ကို ခိုးသိသွားရင်တောင် ကတ်မပါဘဲ ငွေထုတ်လို့ မရနိုင်ပါဘူး။
>
> **သတိပြုရန်:** Password တစ်ခုတည်းနဲ့ စစ်ဆေးတာဟာ password ပေါက်ကြားသွားတဲ့အခါ အကောင့်လုံခြုံရေးအတွက် အားနည်းချက် ဖြစ်စေနိုင်တာမို့ 2FA လို ထပ်ဆောင်းအတည်ပြုချက်တွေက လုံခြုံရေးကို ပိုမိုခိုင်မာစေပါတယ်။
>
> > [!question]- 2-factor authentication (2FA) မှာ တစ်စုံတစ်ယောက်က ကိုယ့် password ကို သိသွားရင်တောင် အကောင့်ထဲ ဘာကြောင့် မဝင်နိုင်တာလဲ?
> > **အဖြေ:** Password အပြင် user ရဲ့ device ဆီ ပို့ပေးတဲ့ verification code ဒါမှမဟုတ် Google Authenticator လို app ကနေ ရရှိတဲ့ သီးသန့် token မရှိဘဲနဲ့ အကောင့်ထဲ ဝင်ရောက်နိုင်မှာ မဟုတ်လို့ ဖြစ်ပါတယ်။

### Authentication နဲ့ Authorization နှိုင်းယှဉ်ချက် (Authentication vs. Authorization)

Web development မှာ authentication နဲ့ authorization တို့ဟာ မတူညီတဲ့ အခန်းကဏ္ဍတွေကနေ လုပ်ဆောင်ကြပါတယ်-

- **Authentication** ဆိုတာ user ဟာ သူပြောတဲ့သူ အမှန်တကယ် ဟုတ်မဟုတ် သေချာအောင် စစ်ဆေးတာ ဖြစ်ပါတယ်။ username နဲ့ password လို ကိုယ့်မှာရှိတဲ့ အရာတစ်ခုခုနဲ့ ကိုယ်ပိုင်အထောက်အထားကို သက်သေပြရတာ ဖြစ်ပါတယ်။
- **Authorization** ကတော့ နောက်တစ်ဆင့် ဖြစ်ပါတယ်။ user ရဲ့ ကိုယ်ပိုင်အထောက်အထားကို အတည်ပြုပြီးတာနဲ့ application ရဲ့ ဘယ်အပိုင်းတွေကို သုံးစွဲခွင့်ရှိတယ်ဆိုတာကို authorization က ဆုံးဖြတ်ပေးပါတယ်။

ဒါကြောင့် authentication က ဘယ်သူလဲဆိုတာကို စစ်ဆေးပေးပြီး authorization ကတော့ application ထဲမှာ ဘာတွေလုပ်နိုင်တယ်၊ ဘာတွေကို ဝင်ရောက်ကြည့်ရှုခွင့်ရှိတယ်ဆိုတာကို ဆုံးဖြတ်ပေးတာ ဖြစ်ပါတယ်။

> [!teaching] 📘 Authentication နဲ့ Authorization နှိုင်းယှဉ်ချက်
> **အဓိကအချက်:** Web development မှာ authentication နဲ့ authorization ဟာ စကားလုံးဆင်တူပေမယ့် လုပ်ဆောင်ရတဲ့ အခန်းကဏ္ဍချင်း လုံးဝမတူညီတဲ့ အဆင့်နှစ်ခု ဖြစ်ပါတယ်။ Authentication က user ဟာ ဘယ်သူလဲဆိုတဲ့ ကိုယ်ပိုင်အထောက်အထားကို စစ်ဆေးအတည်ပြုတာဖြစ်ပြီး Authorization ကတော့ အဲဒီလို အတည်ပြုပြီးတဲ့နောက် application ရဲ့ ဘယ်အပိုင်းတွေကို သုံးစွဲခွင့်ရှိသလဲဆိုတာ ဆုံးဖြတ်ပေးတာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Application တစ်ခုထဲမှာ ဝင်ရောက်လာတဲ့ user ဘယ်သူလဲဆိုတာ သိရုံနဲ့ မလုံလောက်ပါဘူး။ User တစ်ယောက် ဝင်ရောက်လာပြီးတဲ့နောက် application ထဲမှာ ဘယ်စာမျက်နှာတွေ၊ ဘယ်လုပ်ဆောင်ချက်တွေကို ဝင်ရောက်သုံးစွဲခွင့် ရှိသလဲဆိုတာကိုပါ ဆက်လက်ထိန်းချုပ်ဖို့ လိုအပ်ပါတယ်။ ဒါကြောင့် ပထမဆုံး ဘယ်သူလဲဆိုတာ စစ်ဆေးပြီးမှ ဘာတွေလုပ်ခွင့်ရှိသလဲဆိုတာ ဆုံးဖြတ်နိုင်ဖို့ ဒီနှစ်ဆင့်လုံးကို ရှင်းရှင်းလင်းလင်း ခွဲခြားနားလည်ထားရမှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** User တစ်ယောက် application ကို ဝင်ရောက်တဲ့အခါ အောက်ပါအစဉ်အတိုင်း အဆင့် `၂` ဆင့် ဖြတ်သန်းရပါတယ်-
> 1. **Authentication (ဘယ်သူလဲ စစ်ဆေးခြင်း):** User က username နဲ့ password လို ကိုယ့်မှာရှိတဲ့ အချက်အလက်တွေနဲ့ ကိုယ်ပိုင်အထောက်အထားကို သက်သေပြရပါတယ်။
> 2. **Authorization (ဘာသုံးခွင့်ရှိလဲ ဆုံးဖြတ်ခြင်း):** User ရဲ့ ကိုယ်ပိုင်အထောက်အထားကို အတည်ပြုပြီးတာနဲ့ application ရဲ့ ဘယ်အပိုင်းတွေကို အသုံးပြုခွင့်ရှိတယ်၊ ဘာတွေလုပ်နိုင်တယ်ဆိုတာကို စနစ်က ဆုံးဖြတ်ပေးပါတယ်။
>
> ```mermaid
> flowchart LR
>     A["User ဝင်ရောက်ခြင်း"] --> B["Authentication: ဘယ်သူလဲ စစ်ဆေး"]
>     B --> C["Authorization: ဘာသုံးခွင့်ရှိလဲ ဆုံးဖြတ်"]
>     C --> D["ခွင့်ပြုထားတဲ့ အပိုင်းကို သုံးစွဲခြင်း"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** လေဆိပ်ခရီးစဉ်တစ်ခုနဲ့ နှိုင်းယှဉ်ကြည့်နိုင်ပါတယ်။ လေဆိပ်မှာ မှတ်ပုံတင် ဒါမှမဟုတ် နိုင်ငံကူးလက်မှတ် ပြပြီး သင်ဟာ တကယ့်ခရီးသည်ဖြစ်ကြောင်း စစ်ဆေးအတည်ပြုတာက **Authentication** ဖြစ်ပါတယ်။ အဲဒီနောက် သင့်လေယာဉ်လက်မှတ်အမျိုးအစားပေါ် မူတည်ပြီး Economy ထိုင်ခုံမှာပဲ ထိုင်ရမလား၊ Business Class Lounge ထဲ ဝင်ခွင့်ရှိမလားဆိုတာ ဆုံးဖြတ်ပေးတာက **Authorization** ဖြစ်ပါတယ်။
>
> > [!question]- User ရဲ့ ကိုယ်ပိုင်အထောက်အထားကို အတည်ပြုပြီးတဲ့နောက် application ရဲ့ ဘယ်အပိုင်းတွေကို သုံးခွင့်ရှိလဲ ဆုံးဖြတ်ပေးတာက ဘယ်အဆင့် ဖြစ်သလဲ?
> > **အဖြေ:** Authorization ဖြစ်ပါတယ်။ Authentication က ဘယ်သူလဲဆိုတာကိုသာ အရင်စစ်ဆေးပြီး Authorization ကတော့ အတည်ပြုပြီးသား user အတွက် application ရဲ့ ဘယ်အပိုင်းတွေကို သုံးစွဲခွင့်ရှိတယ်ဆိုတာကို ဆုံးဖြတ်ပေးပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

အောက်ပါတို့ထဲက ဘယ်အချက်က authentication နဲ့ authorization တို့ရဲ့ ကွာခြားချက်ကို အကောင်းဆုံး ဖော်ပြထားသလဲ?

A

Authentication က ဘာတွေကို ဝင်ရောက်ခွင့်ရှိတယ်ဆိုတာ ဆုံးဖြတ်ပေးပြီး Authorization က ကိုယ်ပိုင်အထောက်အထားကို စစ်ဆေးအတည်ပြုပေးတယ်။

B

Authentication နဲ့ authorization နှစ်ခုလုံးက application ရဲ့ ဘယ်အပိုင်းတွေကို user ဝင်ရောက်ခွင့်ရှိတယ်ဆိုတာ ဆုံးဖြတ်ပေးတယ်။

C

Authentication က ကိုယ်ပိုင်အထောက်အထားကို စစ်ဆေးအတည်ပြုပေးပြီး Authorization က ဘာတွေကို ဝင်ရောက်ခွင့်ရှိတယ်ဆိုတာ ဆုံးဖြတ်ပေးတယ်။

D

ကွာခြားချက် မရှိပါဘူး။ စကားလုံးနှစ်ခုလုံးက အတူတူပါပဲ။

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** C — Chapter စာသားအရ Authentication ဟာ username နဲ့ password လို အချက်အလက်တွေနဲ့ user ရဲ့ ကိုယ်ပိုင်အထောက်အထားကို စစ်ဆေးအတည်ပြုပေးပြီး Authorization ကတော့ အဲဒီလို အတည်ပြုပြီးတဲ့နောက် application ထဲမှာ ဘာတွေကို ဝင်ရောက်ကြည့်ရှုသုံးစွဲခွင့်ရှိတယ်ဆိုတာကို ဆုံးဖြတ်ပေးပါတယ်။

## Login route ဖန်တီးခြင်း (Creating the login route)

Application ထဲမှာ `/login` လို့ခေါ်တဲ့ route အသစ်တစ်ခု ဖန်တီးပြီး အောက်ပါ code ကို ကူးထည့်ပြီး စတင်လိုက်ပါ-

/app/login/page.tsx

```tsx
import AcmeLogo from '@/app/ui/acme-logo';
import LoginForm from '@/app/ui/login-form';
import { Suspense } from 'react';
 
export default function LoginPage() {
  return (
    <main className="flex items-center justify-center md:h-screen">
      <div className="relative mx-auto flex w-full max-w-[400px] flex-col space-y-2.5 p-4 md:-mt-32">
        <div className="flex h-20 w-full items-end rounded-lg bg-blue-500 p-3 md:h-36">
          <div className="w-32 text-white md:w-36">
            <AcmeLogo />
          </div>
        </div>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
```

ဒီ page က `<LoginForm />` ကို import လုပ်ထားတာ တွေ့ရမှာဖြစ်ပြီး အဲဒီ component ကို ဒီအခန်းရဲ့ နောက်ပိုင်းမှာ update လုပ်သွားမှာ ဖြစ်ပါတယ်။ ဒီ component ဟာ ဝင်ရောက်လာတဲ့ request (URL search params) ထဲက အချက်အလက်တွေကို ရယူသုံးစွဲမှာ ဖြစ်တဲ့အတွက် React `<Suspense>` နဲ့ အုပ်ပေးထားတာ ဖြစ်ပါတယ်။

> [!teaching] 📘 Login route ဖန်တီးခြင်း
> **အဓိကအချက်:** Dashboard ကို authentication နဲ့ ကာကွယ်တဲ့အခါ user တွေ အကောင့်ဝင်နိုင်မယ့် သီးသန့် `/login` route ကို `/app/login/page.tsx` ဖိုင်နဲ့ အရင်ဆုံး ဖန်တီးရပါတယ်။ ဒီ page ထဲမှာ `<LoginForm />` component ကို import လုပ်ထားပြီး ဝင်ရောက်လာတဲ့ request ရဲ့ `URL search params` ကို ရယူသုံးစွဲမှာ ဖြစ်တဲ့အတွက် React `<Suspense>` နဲ့ အုပ်ပေးထားပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** User တွေ login ဝင်ဖို့အတွက် သီးသန့်စာမျက်နှာတစ်ခု ရှိနေမှသာ login မဝင်ရသေးသူတွေကို ညွှန်ပို့ပေးနိုင်မှာ ဖြစ်ပါတယ်။ ဒါ့အပြင် `<LoginForm />` ဟာ ဝင်ရောက်လာတဲ့ request ထဲက `URL search params` အချက်အလက်တွေကို ဖတ်ယူသုံးစွဲမှာ ဖြစ်တဲ့အတွက် React `<Suspense>` နဲ့ အုပ်ပေးထားမှသာ rendering ပိုင်းမှာ ပြဿနာမရှိဘဲ စနစ်တကျ အလုပ်လုပ်နိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. App Router ရဲ့ file-system routing စနစ်အတိုင်း `/app/login/page.tsx` ဖိုင်ကို ဖန်တီးလိုက်တာနဲ့ `/login` route အလိုအလျောက် ဖြစ်ပေါ်လာပါတယ်။
> 2. အဲဒီ page ထဲမှာ `<LoginForm />` component ကို import လုပ်ပြီး ထည့်သွင်းပြသပါတယ်။
> 3. `<LoginForm />` ကို React `<Suspense>` နဲ့ အုပ်ပေးထားခြင်းအားဖြင့် component က ဝင်ရောက်လာတဲ့ request ရဲ့ `URL search params` ကို ရယူအသုံးပြုချိန်မှာ ဘေးကင်းချောမွေ့စွာ render လုပ်နိုင်စေပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ရုံးအဆောက်အအုံကြီးတစ်ခုရဲ့ အဝင်ဝမှာ ရှိတဲ့ ဧည့်ကြိုကောင်တာ (Reception) နဲ့ တူပါတယ်။ အတွင်းခန်း (Dashboard) ထဲကို ဝင်ခွင့်မရသေးတဲ့သူတိုင်း ဝင်ခွင့်ကတ်ထုတ်ဖို့ အရင်ဆုံး သွားရမယ့် သီးသန့်နေရာတစ်ခု ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** `<LoginForm />` component ကို React `<Suspense>` နဲ့ အုပ်ပေးထားဖို့ မမေ့ပါနဲ့။ `URL search params` လို ဝင်ရောက်လာတဲ့ request အချက်အလက်ကို သုံးစွဲတဲ့ component တွေကို `<Suspense>` နဲ့ မအုပ်ထားရင် Next.js မှာ rendering ပြဿနာ တက်တတ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:**
> 4. ကိုယ့် project ထဲမှာ `/app/login/page.tsx` ဖိုင်ကို ဖန်တီးပြီး chapter ထဲက code ကို ကူးထည့်ပါ။
> 5. Code ထဲမှာ `<LoginForm />` ကို import လုပ်ထားပုံနဲ့ `<Suspense>` နဲ့ အုပ်ထားပုံကို စစ်ဆေးကြည့်ပါ။ (`<LoginForm />` ကိုတော့ ဒီအခန်းရဲ့ နောက်ပိုင်းမှာ update လုပ်သွားမှာ ဖြစ်ပါတယ်။)
>
> > [!question]- /app/login/page.tsx ထဲက <LoginForm /> ကို ဘာကြောင့် React <Suspense> နဲ့ အုပ်ပေးထားရတာလဲ?
> > **အဖြေ:** <LoginForm /> component ဟာ ဝင်ရောက်လာတဲ့ request ထဲက အချက်အလက် (URL search params) ကို ရယူသုံးစွဲမှာ ဖြစ်တဲ့အတွက် React <Suspense> နဲ့ အုပ်ပေးထားတာ ဖြစ်ပါတယ်။

## NextAuth.js (NextAuth.js)

Application ထဲကို authentication ထည့်သွင်းဖို့ [NextAuth.js](https://nextjs.authjs.dev/) ကို အသုံးပြုသွားမှာ ဖြစ်ပါတယ်။ NextAuth.js က session တွေ စီမံခန့်ခွဲတာ၊ sign-in နဲ့ sign-out လုပ်တာတွေအပြင် တခြား authentication ဆိုင်ရာ ရှုပ်ထွေးမှု အများစုကို အလိုအလျောက် ကိုင်တွယ်ဖြေရှင်းပေးပါတယ်။ ဒီ feature တွေကို ကိုယ်တိုင် အစအဆုံး ရေးသားဖန်တီးနိုင်ပေမယ့် အချိန်ကုန်ပြီး အမှားအယွင်း ဖြစ်နိုင်ခြေ များပါတယ်။ NextAuth.js ကတော့ ဒီလုပ်ငန်းစဉ်ကို ရိုးရှင်းလွယ်ကူစေပြီး Next.js application တွေအတွက် auth ဆိုင်ရာ တစ်စုတစ်စည်းတည်းသော ဖြေရှင်းချက်တစ်ခုကို ပေးစွမ်းပါတယ်။

> [!teaching] 📘 NextAuth.js
> **အဓိကအချက်:** ဒီ application ထဲမှာ authentication ထည့်သွင်းဖို့အတွက် NextAuth.js ကို အသုံးပြုသွားမှာ ဖြစ်ပါတယ်။ NextAuth.js ဟာ session တွေ စီမံခန့်ခွဲမှု၊ sign-in/sign-out လုပ်ဆောင်ချက်တွေနဲ့ တခြား authentication ဆိုင်ရာ ရှုပ်ထွေးမှု အများစုကို အလိုအလျောက် ကိုင်တွယ်ဖြေရှင်းပေးပြီး Next.js application တွေအတွက် တစ်စုတစ်စည်းတည်းသော ဖြေရှင်းချက်ကို ပေးစွမ်းပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Authentication feature တွေကို ကိုယ်တိုင် အစအဆုံး (manual) ရေးသားတည်ဆောက်မယ်ဆိုရင် အချိန်အများကြီး ကုန်နိုင်သလို လုံခြုံရေးနဲ့ လုပ်ဆောင်ချက်ဆိုင်ရာ အမှားအယွင်းတွေလည်း အလွယ်တကူ ဖြစ်နိုင်ပါတယ်။ NextAuth.js ကို သုံးလိုက်ခြင်းအားဖြင့် ရှုပ်ထွေးတဲ့ နောက်ကွယ်က လုပ်ငန်းစဉ်တွေကို ဖုံးအုပ်ပေးထားပြီး စိတ်ချရတဲ့ auth စနစ်တစ်ခုကို ရိုးရှင်းလွယ်ကူစွာ တည်ဆောက်နိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** NextAuth.js က developer တွေကိုယ်တိုင် session စီမံခန့်ခွဲမှုနဲ့ sign-in/sign-out လုပ်ငန်းစဉ်တွေရဲ့ ရှုပ်ထွေးတဲ့ အပိုင်းတွေကို အသေးစိတ် လိုက်ရေးနေစရာ မလိုအောင် abstract လုပ်ပေးထားပါတယ်။ Developer ဘက်ကတော့ ကိုယ့် application နဲ့ ကိုက်ညီမယ့် configuration နဲ့ login provider တွေကို သတ်မှတ်ပေးလိုက်ရုံနဲ့ auth စနစ်တစ်ခုလုံးကို စနစ်တကျ ချိတ်ဆက်အသုံးပြုနိုင်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** အိမ်ဆောက်တဲ့အခါ လုံခြုံရေးတံခါးသော့စနစ်တစ်ခုကို သော့တံကအစ ကိုယ်တိုင် သံပန်းပဲတိုက်မှာ အစအဆုံး ထုလုပ်တပ်ဆင်မယ့်အစား စံချိန်မီ အသင့်သုံး Smart Lock စနစ်တစ်ခုကို ဝယ်ယူတပ်ဆင်လိုက်တာနဲ့ တူပါတယ်။ အချိန်ကုန်သက်သာသလို အမှားအယွင်းလည်း နည်းစေပါတယ်။
>
> > [!question]- Authentication feature တွေကို ကိုယ်တိုင် manual ရေးမယ့်အစား NextAuth.js ကို ဘာကြောင့် အသုံးပြုသင့်တာလဲ?
> > **အဖြေ:** ကိုယ်တိုင် manual ရေးသားတာဟာ အချိန်ကုန်ပြီး အမှားအယွင်း ဖြစ်နိုင်ခြေ များတဲ့အတွက် session စီမံခန့်ခွဲတာ၊ sign-in/sign-out လုပ်တာတွေကို ရိုးရှင်းစေပြီး Next.js app တွေအတွက် တစ်စုတစ်စည်းတည်း ဖြေရှင်းချက်ပေးနိုင်တဲ့ NextAuth.js ကို သုံးသင့်တာ ဖြစ်ပါတယ်။

## NextAuth.js ကို ပြင်ဆင်သတ်မှတ်ခြင်း (Setting up NextAuth.js)

Terminal ထဲမှာ အောက်ပါ command ကို run ပြီး NextAuth.js ကို install လုပ်ပါ-

Terminal

```bash
pnpm i next-auth@beta
```

ဒီနေရာမှာ Next.js 14+ နဲ့ တွဲဖက်အသုံးပြုနိုင်တဲ့ NextAuth.js ရဲ့ `beta` version ကို install လုပ်နေတာ ဖြစ်ပါတယ်။

နောက်တစ်ဆင့်အနေနဲ့ application အတွက် secret key တစ်ခု ထုတ်ယူပါ။ ဒီ key ကို cookie တွေကို encrypt လုပ်ဖို့ အသုံးပြုပြီး user session တွေရဲ့ လုံခြုံရေးကို သေချာစေပါတယ်။ Terminal ထဲမှာ အောက်ပါ command ကို run ပြီး ထုတ်ယူနိုင်ပါတယ်-

Terminal

```bash
# macOS
openssl rand -base64 32
# Windows can use https://generate-secret.vercel.app/32
```

ပြီးရင် `.env` ဖိုင် (file) ထဲမှာ ထုတ်ယူထားတဲ့ key ကို `AUTH_SECRET` variable ထဲ ထည့်ပေးပါ-

.env

```env
AUTH_SECRET=your-secret-key
```

Production မှာ auth အလုပ်လုပ်ဖို့အတွက် Vercel project ထဲက environment variables တွေကိုလည်း update လုပ်ပေးဖို့ လိုပါတယ်။ Vercel ပေါ်မှာ environment variables တွေ ဘယ်လိုထည့်ရမလဲဆိုတာကို ဒီ [လမ်းညွှန်](https://vercel.com/docs/environment-variables) မှာ ကြည့်ရှုနိုင်ပါတယ်။

> [!teaching] 📘 NextAuth.js ကို ပြင်ဆင်သတ်မှတ်ခြင်း
> **အဓိကအချက်:** NextAuth.js ကို project ထဲမှာ စတင်အသုံးပြုနိုင်ဖို့ Next.js 14+ နဲ့ တွဲဖက်သုံးနိုင်တဲ့ `beta` version ကို install လုပ်ရပြီး user session တွေရဲ့ လုံခြုံရေးအတွက် cookie တွေကို encrypt လုပ်ပေးမယ့် secret key ကို ထုတ်ယူသတ်မှတ်ပေးရပါတယ်။ ထုတ်ယူထားတဲ့ secret key ကိုတော့ `.env` ဖိုင်ထဲက `AUTH_SECRET` variable ထဲမှာ ထည့်သွင်းသိမ်းဆည်းရပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** User တစ်ယောက် login ဝင်ပြီးတဲ့အခါ user session အချက်အလက်တွေကို cookie တွေထဲမှာ ထိန်းသိမ်းထားရပါတယ်။ အဲဒီ cookie တွေကို secret key နဲ့ encrypt လုပ်မထားဘူးဆိုရင် session လုံခြုံရေး ထိခိုက်နိုင်တာမို့ ခိုင်မာတဲ့ `AUTH_SECRET` key တစ်ခု ထုတ်ယူသတ်မှတ်ပေးဖို့ မဖြစ်မနေ လိုအပ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. Terminal ထဲမှာ package install command ကို run ပြီး Next.js 14+ နဲ့ ကိုက်ညီတဲ့ NextAuth.js `beta` version ကို install လုပ်ပါတယ်။
> 2. နောက်ထပ် terminal command တစ်ခုကို run ပြီး application အတွက် secret key တစ်ခု ထုတ်ယူပါတယ်။
> 3. ထွက်လာတဲ့ key ကို `.env` ဖိုင်ထဲက `AUTH_SECRET` variable မှာ ထည့်ပေးလိုက်ခြင်းအားဖြင့် cookie တွေကို encrypt လုပ်ရာမှာ NextAuth.js က အသုံးပြုနိုင်မှာ ဖြစ်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** အရေးကြီးစာတစ်စောင် ပို့တဲ့အခါ ဘယ်သူမှ ခိုးဖတ်လို့ မရအောင် သော့ခတ်ထားတဲ့ စာအိတ်နဲ့ ပို့ပြီး အဲဒီသော့တံ (`AUTH_SECRET`) ကို ကိုယ့်ဆီမှာပဲ လုံလုံခြုံခြုံ သိမ်းထားတာနဲ့ တူပါတယ်။
>
> **သတိပြုရန်:** `.env` ဖိုင်ဟာ local စက်ထဲမှာပဲ အလုပ်လုပ်တာ ဖြစ်ပါတယ်။ Production မှာ authentication အလုပ်လုပ်ဖို့အတွက် Vercel project ထဲက environment variables တွေကိုလည်း update လုပ်ပေးဖို့ မမေ့ပါနဲ့။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:**
> 4. Terminal မှာ NextAuth.js `beta` ကို install လုပ်တဲ့ command ကို run ပါ။
> 5. Secret key ထုတ်ယူတဲ့ command ကို run ပြီး ရလာတဲ့ key ကို `.env` ဖိုင်ထဲက `AUTH_SECRET` ထဲ ထည့်ပေးပါ။
>
> > [!question]- .env ဖိုင်ထဲမှာ ထည့်သွင်းထားတဲ့ AUTH_SECRET key ကို ဘာအတွက် အသုံးပြုတာလဲ?
> > **အဖြေ:** User session တွေရဲ့ လုံခြုံရေးကို သေချာစေဖို့အတွက် cookie တွေကို encrypt လုပ်ရာမှာ အသုံးပြုတာ ဖြစ်ပါတယ်။

### pages option ထည့်သွင်းခြင်း (Adding the pages option)

Project ရဲ့ root နေရာမှာ `authConfig` object ကို export ပေးတဲ့ `auth.config.ts` ဖိုင်တစ်ခု ဖန်တီးပါ။ ဒီ object ထဲမှာ NextAuth.js အတွက် configuration option တွေ ပါဝင်မှာ ဖြစ်ပါတယ်။ လောလောဆယ်မှာတော့ `pages` option တစ်ခုတည်းပဲ ပါဝင်ဦးမှာပါ-

/auth.config.ts

```ts
import type { NextAuthConfig } from 'next-auth';
 
export const authConfig = {
  pages: {
    signIn: '/login',
  },
} satisfies NextAuthConfig;
```

Custom sign-in၊ sign-out နဲ့ error page တွေအတွက် route ကို သတ်မှတ်ပေးဖို့ `pages` option ကို သုံးနိုင်ပါတယ်။ ဒါက မဖြစ်မနေ ထည့်ရမှာတော့ မဟုတ်ပေမယ့် `pages` option ထဲမှာ `signIn: '/login'` လို့ ထည့်လိုက်ခြင်းအားဖြင့် user ကို NextAuth.js ရဲ့ မူရင်း page အစား ကိုယ်တိုင်ဖန်တီးထားတဲ့ login page ဆီကို redirect လုပ်ပေးသွားမှာ ဖြစ်ပါတယ်။

> [!teaching] 📘 pages option ထည့်သွင်းခြင်း
> **အဓိကအချက်:** Project ရဲ့ root နေရာမှာ `auth.config.ts` ဖိုင်ကို ဖန်တီးပြီး NextAuth.js အတွက် configuration option တွေ ပါဝင်မယ့် `authConfig` object ကို export ပေးရပါတယ်။ အဲဒီထဲက `pages` option မှာ `signIn: '/login'` လို့ ထည့်သွင်းပေးခြင်းအားဖြင့် user ကို NextAuth.js ရဲ့ မူရင်း page အစား ကိုယ်တိုင်ဖန်တီးထားတဲ့ `/login` page ဆီကို redirect လုပ်ပေးနိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** NextAuth.js မှာ မူရင်းအတိုင်း ပါဝင်တဲ့ sign-in page တစ်ခု ရှိပြီးသားဖြစ်ပေမယ့် ကိုယ့် dashboard app ရဲ့ ဒီဇိုင်းနဲ့ အသွင်အပြင်အတိုင်း ဖန်တီးထားတဲ့ custom login page ကို သုံးစေချင်တဲ့အခါ `pages` option နဲ့ လမ်းကြောင်းသတ်မှတ်ပေးဖို့ လိုအပ်ပါတယ်။ ဒါမှသာ user တွေ login ဝင်ဖို့ လိုအပ်တိုင်း `/login` route ဆီကိုပဲ ရောက်ရှိသွားမှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. Project ရဲ့ root မှာ `auth.config.ts` ဖိုင်ကို ဖန်တီးပြီး `authConfig` object ကို export ပေးပါတယ်။
> 2. `pages` option ဟာ custom sign-in၊ sign-out နဲ့ error page တွေအတွက် route တွေကို သတ်မှတ်ပေးနိုင်တဲ့ configuration ဖြစ်ပါတယ်။
> 3. `pages` option ထဲမှာ `signIn: '/login'` လို့ ထည့်လိုက်တဲ့အခါ user ကို NextAuth.js မူရင်း page အစား ကိုယ်တိုင်ဖန်တီးထားတဲ့ login page ဆီ redirect လုပ်ပေးသွားပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဆိုင်ဖွင့်တဲ့အခါ စက်ရုံက ထည့်ပေးလိုက်တဲ့ သာမန်ဆိုင်းဘုတ်အစား ကိုယ့်ဆိုင်တံဆိပ်၊ ကိုယ့်ဒီဇိုင်းနဲ့ ပြင်ဆင်ထားတဲ့ ကိုယ်ပိုင်ဧည့်ကြိုကောင်တာဆီ ညွှန်ပြတဲ့ လမ်းညွှန်ဆိုင်းဘုတ် တပ်ဆင်လိုက်တာနဲ့ တူပါတယ်။
>
> **သတိပြုရန်:** `pages` option ကို ထည့်သွင်းဖို့ မဖြစ်မနေ လိုအပ်တာတော့ မဟုတ်ပေမယ့် ကိုယ်တိုင်ဖန်တီးထားတဲ့ `/login` route ကို အသုံးပြုစေချင်ရင်တော့ `signIn: '/login'` ကို မှန်ကန်အောင် ထည့်သွင်းပေးဖို့ လိုပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:**
> 4. Project ရဲ့ root နေရာမှာ `auth.config.ts` ဖိုင်ကို ဖန်တီးပါ။
> 5. `pages` option ထဲမှာ `signIn: '/login'` ပါဝင်တဲ့ `authConfig` object ကို export ပေးပါ။
>
> > [!question]- authConfig ထဲက pages option မှာ signIn: '/login' လို့ ထည့်သွင်းလိုက်ရင် ဘာအကျိုးသက်ရောက်မှု ရှိသလဲ?
> > **အဖြေ:** User ကို NextAuth.js ရဲ့ မူရင်း page အစား ကိုယ်တိုင်ဖန်တီးထားတဲ့ custom login page (`/login`) ဆီကို redirect လုပ်ပေးသွားမှာ ဖြစ်ပါတယ်။

## Next.js Proxy နဲ့ route တွေကို ကာကွယ်ခြင်း (Protecting your routes with Next.js Proxy)

နောက်တစ်ဆင့်အနေနဲ့ route တွေကို ကာကွယ်ပေးမယ့် logic ကို ထည့်သွင်းပါ။ ဒါက user တွေ login ဝင်မထားဘဲ dashboard page တွေကို ဝင်ရောက်ကြည့်ရှုလို့ မရအောင် တားဆီးပေးပါလိမ့်မယ်။

/auth.config.ts

```ts
import type { NextAuthConfig } from 'next-auth';
 
export const authConfig = {
  pages: {
    signIn: '/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith('/dashboard');
      if (isOnDashboard) {
        if (isLoggedIn) return true;
        return false; // Redirect unauthenticated users to login page
      } else if (isLoggedIn) {
        return Response.redirect(new URL('/dashboard', nextUrl));
      }
      return true;
    },
  },
  providers: [], // Add providers with an empty array for now
} satisfies NextAuthConfig;
```

`authorized` callback ကို [Next.js Proxy](https://nextjs.org/docs/app/api-reference/file-conventions/proxy) နဲ့ page တစ်ခုဆီ ဝင်ရောက်ဖို့ request မှာ ခွင့်ပြုချက် (authorized) ရှိမရှိ စစ်ဆေးအတည်ပြုရာမှာ အသုံးပြုပါတယ်။ ဒါကို request တစ်ခု မပြီးဆုံးခင်မှာ ခေါ်ယူအသုံးပြုပြီး `auth` နဲ့ `request` property တွေပါတဲ့ object တစ်ခုကို လက်ခံရရှိပါတယ်။ `auth` property ထဲမှာ user ရဲ့ session ပါဝင်ပြီး `request` property ထဲမှာတော့ ဝင်ရောက်လာတဲ့ request ပါဝင်ပါတယ်။

`providers` option ဆိုတာကတော့ မတူညီတဲ့ login နည်းလမ်းတွေကို စာရင်းသွင်းထားတဲ့ array တစ်ခု ဖြစ်ပါတယ်။ လောလောဆယ်မှာတော့ NextAuth config ပြည့်စုံစေဖို့ အလွတ် array တစ်ခုအနေနဲ့ ထားထားတာပါ။ ဒီအကြောင်းကို [Credentials provider ထည့်သွင်းခြင်း](https://nextjs.org/learn/dashboard-app/adding-authentication#adding-the-credentials-provider) အပိုင်းမှာ ပိုပြီး လေ့လာရပါလိမ့်မယ်။

နောက်တစ်ဆင့်အနေနဲ့ `authConfig` object ကို Proxy ဖိုင်တစ်ခုထဲ import လုပ်ဖို့ လိုအပ်ပါတယ်။ Project ရဲ့ root နေရာမှာ `proxy.ts` လို့ခေါ်တဲ့ ဖိုင်တစ်ခု ဖန်တီးပြီး အောက်ပါ code ကို ကူးထည့်ပါ-

/proxy.ts

```ts
import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
 
export default NextAuth(authConfig).auth;
 
export const config = {
  // https://nextjs.org/docs/app/api-reference/file-conventions/proxy#matcher
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};
```

ဒီနေရာမှာ NextAuth.js ကို `authConfig` object နဲ့ စတင်သတ်မှတ် (initialize လုပ်) ပြီး `auth` property ကို export ပေးထားပါတယ်။ ဒါ့အပြင် သတ်မှတ်ထားတဲ့ path တွေပေါ်မှာပဲ run စေဖို့ Proxy ထဲက `matcher` option ကိုလည်း သုံးထားပါတယ်။

ဒီအလုပ်အတွက် Proxy ကို အသုံးပြုခြင်းရဲ့ အားသာချက်ကတော့ Proxy က authentication ကို စစ်ဆေးအတည်ပြုပြီးတဲ့အထိ ကာကွယ်ထားတဲ့ route တွေကို render စတင်လုပ်မှာတောင် မဟုတ်တဲ့အတွက် application ရဲ့ လုံခြုံရေးနဲ့ စွမ်းဆောင်ရည် (performance) နှစ်ခုလုံးကို ပိုမိုကောင်းမွန်စေတာပဲ ဖြစ်ပါတယ်။

> [!teaching] 📘 Next.js Proxy နဲ့ route တွေကို ကာကွယ်ခြင်း
> **အဓိကအချက်:** User တွေ login ဝင်မထားဘဲ dashboard page တွေကို ဝင်ရောက်ကြည့်ရှုလို့ မရအောင် ကာကွယ်ဖို့ `auth.config.ts` ထဲမှာ `authorized` callback ကို ထည့်သွင်းပြီး project root မှာ `proxy.ts` ဖိုင်ကို ဖန်တီးရပါတယ်။ Next.js Proxy က route တွေ render မစတင်ခင်ကတည်းက authentication ကို စစ်ဆေးအတည်ပြုပေးတာကြောင့် application ရဲ့ လုံခြုံရေးနဲ့ စွမ်းဆောင်ရည် နှစ်ခုလုံးကို ပိုမိုကောင်းမွန်စေပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** ကာကွယ်ထားတဲ့ page တွေကို render စတင်လုပ်ပြီးမှ login ရှိမရှိ စစ်ဆေးမယ်ဆိုရင် မလိုအပ်တဲ့ အလုပ်တွေ လုပ်မိနိုင်သလို လုံခြုံရေးအရလည်း အားနည်းနိုင်ပါတယ်။ Next.js Proxy ကို အသုံးပြုခြင်းအားဖြင့် Proxy က authentication ကို အတည်ပြုပြီးတဲ့အထိ ကာကွယ်ထားတဲ့ route တွေကို render စတင်လုပ်မှာတောင် မဟုတ်တဲ့အတွက် လုံခြုံရေးရော စွမ်းဆောင်ရည်ပါ တစ်ပြိုင်နက် ကောင်းမွန်စေပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `auth.config.ts` ထဲမှာ `authorized` callback ကို ထည့်သွင်းပါတယ်။ ဒီ callback ကို request တစ်ခု မပြီးဆုံးခင်မှာ ခေါ်ယူပြီး user session ပါတဲ့ `auth` နဲ့ ဝင်လာတဲ့ `request` property တွေပါတဲ့ object တစ်ခုကို လက်ခံရရှိပါတယ်။
> 2. NextAuth config ပြည့်စုံစေဖို့ `providers` option ကို လောလောဆယ် အလွတ် array တစ်ခုအနေနဲ့ ထည့်ထားပါတယ်။
> 3. Project ရဲ့ root မှာ `proxy.ts` ဖိုင်ကို ဖန်တီးပြီး `authConfig` နဲ့ NextAuth.js ကို စတင်သတ်မှတ် (initialize လုပ်) ကာ `auth` property ကို export ပေးပါတယ်။
> 4. `proxy.ts` ထဲက `matcher` option ကို သုံးပြီး သတ်မှတ်ထားတဲ့ path တွေပေါ်မှာပဲ Proxy run စေဖို့ သတ်မှတ်ပေးပါတယ်။
>
> ```mermaid
> flowchart LR
>     A["Request ဝင်လာခြင်း"] --> B["proxy.ts (matcher path စစ်ဆေး)"]
>     B --> C["authorized callback: auth session စစ်ဆေး"]
>     C -->|"ခွင့်ပြုချက်ရှိ"| D["Route ကို Render လုပ်"]
>     C -->|"ခွင့်ပြုချက်မရှိ"| E["/login ဆီ Redirect လုပ်"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** အဆောက်အအုံကြီးတစ်ခုရဲ့ အဝင်ဂိတ်ဝမှာ စောင့်နေတဲ့ လုံခြုံရေးဂိတ်နဲ့ တူပါတယ်။ ဧည့်သည်တစ်ယောက် အတွင်းက ရုံးခန်း (Protected route) တွေဆီ ဓာတ်လှေကားစီးပြီး တက်မသွားခင် အဝင်ဝမှာတင် ဝင်ခွင့်ကတ် (Session) ပါမပါ စစ်ဆေးပေးလိုက်တာ ဖြစ်ပါတယ်။ ဝင်ခွင့်မရှိရင် အတွင်းကို လုံးဝပေးမဝင်ဘဲ ဧည့်ကြိုကောင်တာ (`/login`) ဘက်ကို တန်းညွှန်လိုက်တာပါ။
>
> **သတိပြုရန်:** `proxy.ts` ဖိုင်ကို project ရဲ့ root နေရာမှာ ဖန်တီးဖို့နဲ့ `matcher` option ကို မှန်ကန်အောင် သတ်မှတ်ပေးဖို့ လိုအပ်ပါတယ်။ ဒါ့အပြင် NextAuth config ပြည့်စုံစေဖို့ `auth.config.ts` ထဲမှာ `providers` အလွတ် array ထည့်ထားတာကို မဖြုတ်ပစ်မိစေဖို့ သတိပြုပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:**
> 1. `auth.config.ts` ထဲမှာ `authorized` callback နဲ့ `providers` အလွတ် array ကို ထည့်သွင်း update လုပ်ပါ။
> 2. Project ရဲ့ root နေရာမှာ `proxy.ts` ဖိုင်ကို ဖန်တီးပြီး `authConfig` နဲ့ `matcher` option တွေကို ထည့်သွင်းပါ။
>
> > [!question]- Route တွေကို ကာကွယ်ဖို့ Next.js Proxy ကို အသုံးပြုခြင်းရဲ့ အဓိက အားသာချက်က ဘာလဲ?
> > **အဖြေ:** Proxy က authentication ကို စစ်ဆေးအတည်ပြုပြီးတဲ့အထိ ကာကွယ်ထားတဲ့ route တွေကို render စတင်လုပ်မှာတောင် မဟုတ်တဲ့အတွက် application ရဲ့ လုံခြုံရေးနဲ့ စွမ်းဆောင်ရည် နှစ်ခုလုံးကို ပိုမိုကောင်းမွန်စေတာ ဖြစ်ပါတယ်။

### Password ကို hash လုပ်ခြင်း (Password hashing)

Password တွေကို database ထဲ မသိမ်းဆည်းခင် **hash** လုပ်ထားတာဟာ ကောင်းမွန်တဲ့ အလေ့အကျင့်တစ်ခု ဖြစ်ပါတယ်။ Hashing ဆိုတာ password တစ်ခုကို ကျပန်းပုံစံပေါ်နေတဲ့ သတ်မှတ်အရှည်ရှိ စာလုံးတန်းတစ်ခုအဖြစ် ပြောင်းလဲပေးတာဖြစ်ပြီး user ရဲ့ data တွေ ပေါက်ကြားသွားရင်တောင် လုံခြုံရေးအလွှာတစ်ခုအနေနဲ့ ကာကွယ်ပေးနိုင်ပါတယ်။

Database ကို seed လုပ်ခဲ့တုန်းက user ရဲ့ password ကို database ထဲ မသိမ်းခင် hash လုပ်ဖို့ `bcrypt` လို့ခေါ်တဲ့ package ကို သုံးခဲ့ပါတယ်။ user ရိုက်ထည့်လိုက်တဲ့ password နဲ့ database ထဲက password တူညီမှု ရှိမရှိ တိုက်ဆိုင်စစ်ဆေးဖို့ ဒီအခန်းရဲ့ နောက်ပိုင်းမှာ အဲဒါကို _ထပ်မံ_ အသုံးပြုရပါဦးမယ်။ ဒါပေမယ့် `bcrypt` package အတွက် သီးခြားဖိုင်တစ်ခု ဖန်တီးပေးဖို့ လိုအပ်ပါတယ်။ ဘာကြောင့်လဲဆိုတော့ `bcrypt` ဟာ Next.js Proxy မှာ မရနိုင်တဲ့ Node.js API တွေအပေါ် မှီခိုနေလို့ ဖြစ်ပါတယ်။

`authConfig` object ကို ဖြန့်ထည့် (spread လုပ်) ထားတဲ့ `auth.ts` လို့ခေါ်တဲ့ ဖိုင်အသစ်တစ်ခု ဖန်တီးပါ-

/auth.ts

```ts
import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
 
export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
});
```

> [!teaching] 📘 Password ကို hash လုပ်ခြင်း
> **အဓိကအချက်:** Password တွေကို database ထဲ မသိမ်းဆည်းခင် **hash** လုပ်ပြီး ကျပန်းပုံစံပေါ်နေတဲ့ သတ်မှတ်အရှည်ရှိ စာလုံးတန်းတစ်ခုအဖြစ် ပြောင်းလဲသိမ်းဆည်းထားသင့်ပါတယ်။ Database seed လုပ်တုန်းက သုံးခဲ့တဲ့ `bcrypt` package ကို password စစ်ဆေးဖို့ ထပ်သုံးရမှာ ဖြစ်ပေမယ့် `bcrypt` ဟာ Next.js Proxy မှာ မရနိုင်တဲ့ Node.js API တွေအပေါ် မှီခိုနေတာကြောင့် `auth.ts` ဆိုတဲ့ သီးခြားဖိုင်တစ်ခု ဖန်တီးပေးရပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** တကယ်လို့ user ရဲ့ data တွေ ပေါက်ကြားသွားခဲ့ရင်တောင် password တွေကို hash လုပ်ထားခြင်းအားဖြင့် မူရင်း password ကို တိုက်ရိုက်မမြင်နိုင်အောင် လုံခြုံရေးအလွှာတစ်ခုအနေနဲ့ ကာကွယ်ပေးနိုင်ပါတယ်။ ဒါ့အပြင် `bcrypt` ဟာ Node.js API တွေ လိုအပ်ပြီး Next.js Proxy ထဲမှာ အဲဒီ API တွေ မရနိုင်တဲ့အတွက် `authConfig` ကို ခွဲထုတ်ပြီး `auth.ts` ဖိုင်သီးသန့် တည်ဆောက်ပေးဖို့ လိုအပ်တာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. Hashing က password တစ်ခုကို ကျပန်းပုံစံပေါ်နေတဲ့ သတ်မှတ်အရှည်ရှိ စာလုံးတန်းတစ်ခုအဖြစ် ပြောင်းလဲပေးပါတယ်။
> 2. Database ကို seed လုပ်စဉ်က user password ကို hash လုပ်သိမ်းခဲ့တဲ့ `bcrypt` package ကို user ရိုက်ထည့်လိုက်တဲ့ password နဲ့ တိုက်ဆိုင်စစ်ဆေးဖို့ ထပ်မံအသုံးပြုရပါတယ်။
> 3. Next.js Proxy နဲ့ ခွဲထားနိုင်ဖို့ `authConfig` object ကို ဖြန့်ထည့် (spread လုပ်) ထားတဲ့ `auth.ts` ဖိုင်အသစ်ကို သီးခြားဖန်တီးပေးပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** လျှို့ဝှက်နံပါတ်တစ်ခုကို စာရွက်ပေါ် ဒီအတိုင်း ရေးသိမ်းမယ့်အစား ဘယ်သူမှ မူလဂဏန်း ပြန်ဖော်မရတဲ့ စက်ထဲဖြတ်ပြီး ထွက်လာတဲ့ သတ်မှတ်အမှတ်အသားတစ်ခုကိုပဲ သိမ်းထားတာနဲ့ တူပါတယ်။ နောက်တစ်ကြိမ် လာစစ်တဲ့အခါ အဲဒီအမှတ်အသားချင်း ကိုက်ညီမှု ရှိမရှိ တိုက်ဆိုင်စစ်ဆေးလို့ ရပါတယ်။
>
> **သတိပြုရန်:** `bcrypt` package ကို Next.js Proxy ဖိုင်ထဲမှာ ဒါမှမဟုတ် Proxy ထဲ import လုပ်သုံးထားတဲ့ `auth.config.ts` ထဲမှာ ထည့်မသုံးမိစေဖို့ သတိပြုပါ။ `bcrypt` ဟာ Node.js API တွေအပေါ် မှီခိုနေလို့ သီးခြား `auth.ts` ဖိုင်ထဲမှာပဲ အသုံးပြုရမှာ ဖြစ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:**
> 4. `authConfig` object ကို spread လုပ်ထည့်ထားတဲ့ `auth.ts` ဖိုင်အသစ်တစ်ခုကို ဖန်တီးပါ။
>
> > [!question]- bcrypt package ကို auth.config.ts ထဲ တိုက်ရိုက်မထည့်ဘဲ ဘာကြောင့် auth.ts ဖိုင်သီးသန့် ဖန်တီးပေးရတာလဲ?
> > **အဖြေ:** bcrypt ဟာ Next.js Proxy မှာ မရနိုင်တဲ့ Node.js API တွေအပေါ် မှီခိုနေလို့ သီးခြားဖိုင်ဖြစ်တဲ့ auth.ts ကို ဖန်တီးပေးရတာ ဖြစ်ပါတယ်။

### Credentials provider ထည့်သွင်းခြင်း (Adding the Credentials provider)

နောက်တစ်ဆင့်အနေနဲ့ NextAuth.js အတွက် `providers` option ကို ထည့်သွင်းပေးဖို့ လိုပါတယ်။ `providers` ဆိုတာ Google ဒါမှမဟုတ် GitHub လိုမျိုး မတူညီတဲ့ login နည်းလမ်းတွေကို စာရင်းသွင်းထားတဲ့ array တစ်ခု ဖြစ်ပါတယ်။ ဒီသင်ခန်းစာအတွက်တော့ [Credentials provider](https://authjs.dev/getting-started/providers/credentials-tutorial) တစ်ခုတည်းကိုပဲ အဓိကထား အသုံးပြုသွားမှာ ဖြစ်ပါတယ်။

Credentials provider က user တွေကို username နဲ့ password သုံးပြီး login ဝင်နိုင်အောင် ခွင့်ပြုပေးပါတယ်။

/auth.ts

```ts
import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import Credentials from 'next-auth/providers/credentials';
 
export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [Credentials({})],
});
```

> **သိထားသင့်တာ:**
> 
> [OAuth](https://authjs.dev/getting-started/providers/oauth-tutorial) ဒါမှမဟုတ် [email](https://authjs.dev/getting-started/providers/email-tutorial) လိုမျိုး တခြားရွေးချယ်စရာ provider တွေလည်း ရှိပါသေးတယ်။ ရွေးချယ်နိုင်တဲ့ စာရင်းအပြည့်အစုံကို [NextAuth.js docs](https://authjs.dev/getting-started/providers) မှာ ကြည့်ရှုနိုင်ပါတယ်။

> [!teaching] 📘 Credentials provider ထည့်သွင်းခြင်း
> **အဓိကအချက်:** `auth.ts` ဖိုင်ထဲမှာ NextAuth.js အတွက် `providers` option ကို ထည့်သွင်းပြီး application ရဲ့ login နည်းလမ်းတွေကို သတ်မှတ်ပေးရပါတယ်။ ဒီသင်ခန်းစာမှာတော့ Google ဒါမှမဟုတ် GitHub လို တခြား provider တွေအစား user တွေကို username နဲ့ password သုံးပြီး login ဝင်နိုင်စေတဲ့ **Credentials provider** တစ်ခုတည်းကိုပဲ အဓိကထား ထည့်သွင်းအသုံးပြုသွားမှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** `auth.config.ts` မှာ `providers` ကို အလွတ် array အနေနဲ့ ယာယီထားခဲ့တာ ဖြစ်လို့ user တွေ တကယ် login ဝင်နိုင်ဖို့ `auth.ts` ထဲမှာ သက်ဆိုင်ရာ provider တစ်ခုကို သတ်မှတ်ပေးဖို့ လိုအပ်ပါတယ်။ ကိုယ့် database ထဲက username/password အချက်အလက်တွေနဲ့ ဝင်ခွင့်ပြုဖို့အတွက် Credentials provider ကို ရွေးချယ်အသုံးပြုရတာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `auth.ts` ထဲက `providers` array ဟာ မတူညီတဲ့ login နည်းလမ်းတွေကို စာရင်းသွင်းထားတဲ့ array တစ်ခု ဖြစ်ပါတယ်။
> 2. အဲဒီ `providers` array ထဲမှာ Credentials provider ကို ထည့်သွင်းလိုက်ခြင်းအားဖြင့် user တွေကို username နဲ့ password အသုံးပြုပြီး login ဝင်ခွင့်ပေးနိုင်ပါတယ်။
> 3. တခြားလိုအပ်တဲ့ အခြေအနေတွေမှာတော့ OAuth (Google, GitHub စသည်) ဒါမှမဟုတ် email လို တခြား provider တွေကိုလည်း ရွေးချယ်အသုံးပြုနိုင်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** အသင်းအဖွဲ့တစ်ခုထဲ ဝင်တဲ့အခါ အသင်းဝင်နာမည်နဲ့ စကားဝှက်ပြောပြီး ဝင်တာက **Credentials provider** နဲ့ တူပြီး Google/GitHub လို တခြားအဖွဲ့အစည်းက ထုတ်ပေးထားတဲ့ အကောင့်နဲ့ ဝင်ခွင့်တောင်းတာကတော့ OAuth provider တွေနဲ့ တူပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:**
> 4. `auth.ts` ဖိုင်ထဲမှာ `providers` option ကို ထည့်သွင်းပြီး Credentials provider ကို စာရင်းသွင်းပါ။
>
> > [!question]- Credentials provider က user တွေကို ဘယ်လိုနည်းလမ်းနဲ့ login ဝင်ခွင့်ပေးသလဲ?
> > **အဖြေ:** Credentials provider ဟာ user တွေကို username နဲ့ password အသုံးပြုပြီး login ဝင်နိုင်အောင် ခွင့်ပြုပေးပါတယ်။

### Sign-in လုပ်ဆောင်ချက် ထည့်သွင်းခြင်း (Adding the sign in functionality)

Authentication logic ကို ကိုင်တွယ်ဖို့ `authorize` function ကို အသုံးပြုနိုင်ပါတယ်။ Server Actions တွေလိုပဲ database ထဲမှာ user ရှိမရှိ မစစ်ဆေးခင် email နဲ့ password ကို validate လုပ်ဖို့ `zod` ကို သုံးနိုင်ပါတယ်-

/auth.ts

```ts
import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
 
export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({ email: z.string().email(), password: z.string().min(6) })
          .safeParse(credentials);
      },
    }),
  ],
});
```

Credentials တွေကို validate လုပ်ပြီးတဲ့နောက် database ထဲကနေ user ကို query လုပ်ရှာဖွေပေးမယ့် `getUser` function အသစ်တစ်ခု ဖန်တီးပါ။

/auth.ts

```ts
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { authConfig } from './auth.config';
import { z } from 'zod';
import type { User } from '@/app/lib/definitions';
import bcrypt from 'bcrypt';
import postgres from 'postgres';
 
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });
 
async function getUser(email: string): Promise<User | undefined> {
  try {
    const user = await sql<User[]>`SELECT * FROM users WHERE email=${email}`;
    return user[0];
  } catch (error) {
    console.error('Failed to fetch user:', error);
    throw new Error('Failed to fetch user.');
  }
}
 
export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({ email: z.string().email(), password: z.string().min(6) })
          .safeParse(credentials);
 
        if (parsedCredentials.success) {
          const { email, password } = parsedCredentials.data;
          const user = await getUser(email);
          if (!user) return null;
        }
 
        return null;
      },
    }),
  ],
});
```

ပြီးရင် password တွေ တူညီမှု ရှိမရှိ စစ်ဆေးဖို့ `bcrypt.compare` ကို ခေါ်ယူပါ-

/auth.ts

```ts
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { authConfig } from './auth.config';
import { z } from 'zod';
import type { User } from '@/app/lib/definitions';
import bcrypt from 'bcrypt';
import postgres from 'postgres';
 
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });
 
// ...
 
export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        // ...
 
        if (parsedCredentials.success) {
          const { email, password } = parsedCredentials.data;
          const user = await getUser(email);
          if (!user) return null;
          const passwordsMatch = await bcrypt.compare(password, user.password);
 
          if (passwordsMatch) return user;
        }
 
        console.log('Invalid credentials');
        return null;
      },
    }),
  ],
});
```

နောက်ဆုံးအနေနဲ့ password တွေ တူညီတယ်ဆိုရင် user ကို return ပြန်ပေးပြီး မတူညီဘူးဆိုရင်တော့ user login ဝင်လို့မရအောင် `null` ကို return ပြန်ပေးရပါမယ်။

> [!teaching] 📘 Sign-in လုပ်ဆောင်ချက် ထည့်သွင်းခြင်း
> **အဓိကအချက်:** Authentication logic ကို ကိုင်တွယ်ဖို့ `authorize` function ကို အသုံးပြုပြီး Server Actions တွေမှာလိုပဲ `zod` နဲ့ email နဲ့ password ကို အရင် validate လုပ်ရပါတယ်။ ပြီးတဲ့နောက် `getUser` function နဲ့ database ထဲကနေ user ကို ရှာဖွေပြီး `bcrypt.compare` နဲ့ password တွေ တူညီမှု ရှိမရှိ စစ်ဆေးကာ ကိုက်ညီမှသာ user ကို return ပြန်ပေးရပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** User ရိုက်ထည့်လိုက်တဲ့ email နဲ့ password တွေဟာ database ကို မမေးမြန်းခင်ကတည်းက ပုံစံမှန်ကန်မှု ရှိမရှိ စစ်ဆေးဖို့ လိုသလို database ထဲမှာ user တကယ်ရှိမရှိနဲ့ ရိုက်ထည့်လိုက်တဲ့ password ဟာ database ထဲက hash လုပ်ထားတဲ့ password နဲ့ တူညီမှု ရှိမရှိ တိုက်ဆိုင်စစ်ဆေးမှသာ မှန်ကန်တဲ့ user ကိုပဲ ဝင်ခွင့်ပြုနိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** `authorize` function ထဲမှာ အောက်ပါအဆင့် `၄` ဆင့်အတိုင်း အလုပ်လုပ်ပါတယ်-
> 1. **Validate လုပ်ခြင်း (`zod`):** Database ထဲမှာ user ရှိမရှိ မစစ်ဆေးခင် `zod` ကို သုံးပြီး email နဲ့ password ကို validate လုပ်ပါတယ်။
> 2. **User ရှာဖွေခြင်း (`getUser`):** Credentials တွေကို validate လုပ်ပြီးတဲ့နောက် `getUser` function နဲ့ database ထဲကနေ user ကို query လုပ် ရှာဖွေပါတယ်။
> 3. **Password စစ်ဆေးခြင်း (`bcrypt.compare`):** `bcrypt.compare` ကို ခေါ်ယူပြီး ရိုက်ထည့်လိုက်တဲ့ password နဲ့ database ထဲက password တို့ တူညီမှု ရှိမရှိ စစ်ဆေးပါတယ်။
> 4. **Return ပြန်ခြင်း:** Password တွေ တူညီတယ်ဆိုရင် user ကို return ပြန်ပေးပြီး မတူညီဘူးဆိုရင်တော့ user login ဝင်လို့ မရအောင် `null` ကို return ပြန်ပေးပါတယ်။
>
> ```mermaid
> flowchart TD
>     A["Credentials (email, password)"] --> B["zod နဲ့ validate လုပ်"]
>     B --> C["getUser: database မှ user ရှာ"]
>     C --> D["bcrypt.compare: password တိုက်စစ်"]
>     D -->|"ကိုက်ညီ"| E["user object return ပြန်"]
>     D -->|"မကိုက်ညီ"| F["null return ပြန် (ဝင်ခွင့်မပြု)"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာမေးပွဲဖြေခန်းထဲ ဝင်ခွင့်စစ်ဆေးတဲ့ စာစစ်သူနဲ့ တူပါတယ်။ ပထမဆုံး ဖြေဆိုခွင့်ဖောင် စနစ်တကျ ဖြည့်ထားလား ကြည့်တယ် (`zod`)၊ ပြီးရင် စာရင်းစာအုပ်ထဲမှာ နာမည်ရှာတယ် (`getUser`)၊ နောက်ဆုံး အထောက်အထားနဲ့ လူကိုယ်တိုင် ကိုက်ညီမှု ရှိမရှိ တိုက်စစ်တယ် (`bcrypt.compare`)။ ကိုက်ညီမှ ဝင်ခွင့်ပေးပြီး မကိုက်ညီရင် ဝင်ခွင့်မပြုပါဘူး။
>
> **သတိပြုရန်:** Password တွေ မတူညီတဲ့အခါ user login ဝင်လို့ မရအောင် `null` ကို return ပြန်ပေးဖို့ သတိပြုပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:**
> 1. `auth.ts` ထဲမှာ `zod` သုံးပြီး email နဲ့ password ကို validate လုပ်တဲ့ `authorize` function ကို ထည့်သွင်းပါ။
> 2. Database ထဲက user ကို query လုပ်မယ့် `getUser` function ကို ဖန်တီးပါ။
> 3. `bcrypt.compare` နဲ့ password စစ်ဆေးပြီး ကိုက်ညီရင် user ကို return ပြန်ကာ မကိုက်ညီရင် `null` return ပြန်တဲ့ code ကို ဖြည့်စွက်ပါ။
>
> > [!question]- authorize function ထဲမှာ bcrypt.compare နဲ့ စစ်ဆေးပြီး password တွေ မတူညီဘူးဆိုရင် ဘာတန်ဖိုးကို return ပြန်ပေးရမလဲ?
> > **အဖြေ:** User ကို login ဝင်လို့ မရအောင် တားဆီးဖို့ null ကို return ပြန်ပေးရပါမယ်။

### Login form ကို update လုပ်ခြင်း (Updating the login form)

အခု auth logic ကို login form နဲ့ ချိတ်ဆက်ပေးဖို့ လိုအပ်ပါတယ်။ `actions.ts` ဖိုင်ထဲမှာ `authenticate` လို့ခေါ်တဲ့ action အသစ်တစ်ခု ဖန်တီးပါ။ ဒီ action က `auth.ts` ထဲကနေ `signIn` function ကို import လုပ်ရမှာ ဖြစ်ပါတယ်-

/app/lib/actions.ts

```ts
'use server';
 
import { signIn } from '@/auth';
import { AuthError } from 'next-auth';
 
// ...
 
export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid credentials.';
        default:
          return 'Something went wrong.';
      }
    }
    throw error;
  }
}
```

တကယ်လို့ `'CredentialsSignin'` error ဖြစ်ပေါ်ခဲ့ရင် သင့်လျော်တဲ့ error message တစ်ခု ပြသပေးရပါမယ်။ NextAuth.js error တွေအကြောင်းကို [documentation](https://errors.authjs.dev/) မှာ လေ့လာနိုင်ပါတယ်။

နောက်ဆုံးအနေနဲ့ `login-form.tsx` component ထဲမှာ server action ကို ခေါ်သုံးဖို့၊ form errors တွေကို ကိုင်တွယ်ဖို့နဲ့ form ရဲ့ pending state ကို ပြသဖို့ React ရဲ့ `useActionState` ကို အသုံးပြုနိုင်ပါတယ်-

app/ui/login-form.tsx

```tsx
'use client';
 
import { lusitana } from '@/app/ui/fonts';
import {
  AtSymbolIcon,
  KeyIcon,
  ExclamationCircleIcon,
} from '@heroicons/react/24/outline';
import { ArrowRightIcon } from '@heroicons/react/20/solid';
import { Button } from '@/app/ui/button';
import { useActionState } from 'react';
import { authenticate } from '@/app/lib/actions';
import { useSearchParams } from 'next/navigation';
 
export default function LoginForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard';
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined,
  );
 
  return (
    <form action={formAction} className="space-y-3">
      <div className="flex-1 rounded-lg bg-gray-50 px-6 pb-4 pt-8">
        <h1 className={`${lusitana.className} mb-3 text-2xl`}>
          Please log in to continue.
        </h1>
        <div className="w-full">
          <div>
            <label
              className="mb-3 mt-5 block text-xs font-medium text-gray-900"
              htmlFor="email"
            >
              Email
            </label>
            <div className="relative">
              <input
                className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                required
              />
              <AtSymbolIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
            </div>
          </div>
          <div className="mt-4">
            <label
              className="mb-3 mt-5 block text-xs font-medium text-gray-900"
              htmlFor="password"
            >
              Password
            </label>
            <div className="relative">
              <input
                className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
                id="password"
                type="password"
                name="password"
                placeholder="Enter password"
                required
                minLength={6}
              />
              <KeyIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
            </div>
          </div>
        </div>
        <input type="hidden" name="redirectTo" value={callbackUrl} />
        <Button className="mt-4 w-full" aria-disabled={isPending}>
          Log in <ArrowRightIcon className="ml-auto h-5 w-5 text-gray-50" />
        </Button>
        <div
          className="flex h-8 items-end space-x-1"
          aria-live="polite"
          aria-atomic="true"
        >
          {errorMessage && (
            <>
              <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
              <p className="text-sm text-red-500">{errorMessage}</p>
            </>
          )}
        </div>
      </div>
    </form>
  );
}
```

> [!teaching] 📘 Login form ကို update လုပ်ခြင်း
> **အဓိကအချက်:** Auth logic ကို login form နဲ့ ချိတ်ဆက်ဖို့ `/app/lib/actions.ts` မှာ `auth.ts` က `signIn` ကို import လုပ်သုံးတဲ့ `authenticate` action ကို ဖန်တီးရပါတယ်။ ပြီးရင် `app/ui/login-form.tsx` component ထဲမှာ React ရဲ့ `useActionState` ကို အသုံးပြုပြီး server action ခေါ်ယူတာ၊ `'CredentialsSignin'` လို form errors တွေကို ကိုင်တွယ်တာနဲ့ form ရဲ့ pending state ကို ပြသတာတွေ လုပ်ဆောင်ရပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** `auth.ts` မှာ authentication စစ်ဆေးမှု logic တွေ ရေးသားပြီးပေမယ့် UI ပေါ်က `<LoginForm />` နဲ့ ချိတ်ဆက်ပေးမှသာ user တွေ တကယ်တမ်း submit လုပ်ပြီး login ဝင်နိုင်မှာ ဖြစ်ပါတယ်။ ဒါ့အပြင် `'CredentialsSignin'` error ဖြစ်တဲ့အခါ သင့်လျော်တဲ့ error message ပြသပေးတာနဲ့ form ရဲ့ pending state ကို ပြသပေးတာက အသုံးပြုသူအတွေ့အကြုံ (user experience) ကို ပိုမိုကောင်းမွန်စေပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/app/lib/actions.ts` ဖိုင်ထဲမှာ `auth.ts` ထဲက `signIn` function ကို import လုပ်ပြီး `authenticate` လို့ခေါ်တဲ့ action အသစ်တစ်ခု ဖန်တီးပါတယ်။
> 2. `'CredentialsSignin'` error ဖြစ်ပေါ်လာခဲ့ရင် သင့်လျော်တဲ့ error message တစ်ခု ပြသပေးနိုင်အောင် စီစဉ်ထားပါတယ်။
> 3. `app/ui/login-form.tsx` component ထဲမှာ React ရဲ့ `useActionState` ကို သုံးပြီး server action ကို ခေါ်သုံးကာ form errors တွေကို ကိုင်တွယ်ပြသပြီး form ရဲ့ pending state ကိုလည်း ပြသပေးပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင်မှာ မှာစာစာရွက်ဖြည့်ပြီး စားပွဲထိုး (Server Action: `authenticate`) ဆီ ပေးလိုက်တာနဲ့ တူပါတယ်။ မီးဖိုချောင် (`auth.ts`) မှာ စစ်ဆေးပြီး အဆင်မပြေတာရှိရင် စားပွဲထိုးက အကြောင်းကြားစာ (`error message`) ပြန်ယူလာပေးသလို စစ်ဆေးနေတုန်း ခဏစောင့်နေရတဲ့ အခြေအနေကိုလည်း သိအောင် (`pending state`) ပြသပေးပါတယ်။
>
> **သတိပြုရန်:** `'CredentialsSignin'` error ဖြစ်ပေါ်တဲ့အခါ သင့်လျော်တဲ့ error message တစ်ခု ပြသပေးဖို့ လိုအပ်ပါတယ်။ NextAuth.js error တွေအကြောင်း ပိုသိချင်ရင် NextAuth.js documentation မှာ ကြည့်ရှုနိုင်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:**
> 4. `/app/lib/actions.ts` ဖိုင်ထဲမှာ `signIn` ကို import လုပ်ပြီး `authenticate` action ကို ထည့်သွင်းပါ။
> 5. `app/ui/login-form.tsx` ဖိုင်ထဲမှာ `useActionState` ကို သုံးပြီး server action ခေါ်တာ၊ form errors ကိုင်တွယ်တာနဲ့ pending state ပြသတာတွေကို update လုပ်ပါ။
>
> > [!question]- login-form.tsx component ထဲမှာ React ရဲ့ useActionState ကို ဘယ်လုပ်ဆောင်ချက်တွေအတွက် အသုံးပြုတာလဲ?
> > **အဖြေ:** Server action ကို ခေါ်သုံးဖို့၊ form errors တွေကို ကိုင်တွယ်ဖို့နဲ့ form ရဲ့ pending state ကို ပြသဖို့အတွက် အသုံးပြုတာ ဖြစ်ပါတယ်။

## Logout လုပ်ဆောင်ချက် ထည့်သွင်းခြင်း (Adding the logout functionality)

`<SideNav />` ထဲကို logout လုပ်ဆောင်ချက် ထည့်သွင်းဖို့ `<form>` element ထဲမှာ `auth.ts` က `signOut` function ကို ခေါ်ယူအသုံးပြုပါ-

/ui/dashboard/sidenav.tsx

```tsx
import Link from 'next/link';
import NavLinks from '@/app/ui/dashboard/nav-links';
import AcmeLogo from '@/app/ui/acme-logo';
import { PowerIcon } from '@heroicons/react/24/outline';
import { signOut } from '@/auth';
 
export default function SideNav() {
  return (
    <div className="flex h-full flex-col px-3 py-4 md:px-2">
      // ...
      <div className="flex grow flex-row justify-between space-x-2 md:flex-col md:space-x-0 md:space-y-2">
        <NavLinks />
        <div className="hidden h-auto w-full grow rounded-md bg-gray-50 md:block"></div>
        <form
          action={async () => {
            'use server';
            await signOut({ redirectTo: '/' });
          }}
        >
          <button className="flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3">
            <PowerIcon className="w-6" />
            <div className="hidden md:block">Sign Out</div>
          </button>
        </form>
      </div>
    </div>
  );
}
```

> [!teaching] 📘 Logout လုပ်ဆောင်ချက် ထည့်သွင်းခြင်း
> **အဓိကအချက်:** `<SideNav />` component (`/ui/dashboard/sidenav.tsx`) ထဲကို logout လုပ်ဆောင်ချက် ထည့်သွင်းဖို့အတွက် `<form>` element ထဲကနေ `auth.ts` မှာ ရှိတဲ့ `signOut` function ကို ခေါ်ယူအသုံးပြုရပါတယ်။ ဒီနည်းလမ်းနဲ့ user တွေဟာ dashboard ထဲကနေ အကောင့်ပြန်ထွက်နိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Authentication စနစ်တစ်ခု ပြည့်စုံဖို့အတွက် user တွေ login ဝင်နိုင်ရုံသာမက အသုံးပြုပြီးတဲ့အခါ ဒါမှမဟုတ် အကောင့်ပြောင်းသုံးချင်တဲ့အခါ အကောင့်ထဲကနေ လုံလုံခြုံခြုံ ပြန်ထွက် (logout) နိုင်ဖို့လည်း မဖြစ်မနေ လိုအပ်ပါတယ်။ `<SideNav />` ထဲမှာ ထည့်သွင်းပေးခြင်းအားဖြင့် dashboard ရဲ့ ဘယ် page မှာပဲ ရှိနေပါစေ user အနေနဲ့ အလွယ်တကူ log out ထွက်နိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/ui/dashboard/sidenav.tsx` ထဲက `<SideNav />` component မှာ `<form>` element ကို အသုံးပြုပါတယ်။
> 2. User က အဲဒီ `<form>` ကို submit လုပ်လိုက်တဲ့အခါ `auth.ts` က `signOut` function ကို ခေါ်ယူလုပ်ဆောင်ပြီး user ကို application ထဲကနေ log out ထွက်စေပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဟိုတယ်တစ်ခုမှာ တည်းခိုပြီးတဲ့အခါ ဧည့်ကြိုကောင်တာမှာ အခန်းသော့ကို ပြန်အပ်ပြီး Check-out လုပ်ထွက်ခွာတာနဲ့ တူပါတယ်။ Check-out လုပ်ပြီးသွားတဲ့အခါ အခန်းထဲ ပြန်ဝင်ချင်ရင် အသစ်ပြန် Check-in (`signIn`) လုပ်မှ ဝင်ခွင့်ရမှာ ဖြစ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:**
> 1. `/ui/dashboard/sidenav.tsx` ဖိုင်ထဲက `<form>` element မှာ `auth.ts` က `signOut` function ကို ခေါ်ယူအသုံးပြုတဲ့ code ကို ထည့်သွင်းပါ။
> 2. ပြီးရင် နောက်အပိုင်းမှာ ပေးထားတဲ့ email နဲ့ password ကို သုံးပြီး dashboard ထဲ login ဝင်တာနဲ့ log out ထွက်တာတွေကို စမ်းသပ်ကြည့်ပါ။
>
> > [!question]- <SideNav /> component ထဲမှာ logout လုပ်ဆောင်ချက် ထည့်သွင်းဖို့ ဘယ် element ထဲကနေ ဘယ် function ကို ခေါ်ယူအသုံးပြုရသလဲ?
> > **အဖြေ:** `<form> `element ထဲကနေ auth.ts မှာ ရှိတဲ့ signOut function ကို ခေါ်ယူအသုံးပြုရပါတယ်။

## စမ်းသပ်အသုံးပြုကြည့်ခြင်း (Try it out)

အခု စမ်းသပ်ကြည့်လိုက်ပါ။ အောက်ပါ credentials တွေကို အသုံးပြုပြီး application ထဲကို login ဝင်တာနဲ့ log out ထွက်တာတွေ လုပ်နိုင်ပြီ ဖြစ်ပါတယ်-

- Email: `user@nextmail.com`
- Password: `123456`
