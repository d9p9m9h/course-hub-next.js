---
title: Data ပြောင်းလဲပြင်ဆင်ခြင်း (Mutating Data)
summary: React Server Actions၊ FormData၊ Zod type validation၊ revalidatePath နှင့် dynamic route segments များဖြင့် data ဖန်တီးခြင်း၊ ပြင်ဆင်ခြင်းနှင့် ဖျက်ပစ်ခြင်း။
minutes: 25
objectives:
  - React Server Actions များဖြင့် data ကို mutate လုပ်ပုံကို နားလည်ခြင်း
  - Form များနှင့် Server Components များကို တွဲဖက်အသုံးပြုခြင်း
  - FormData ထုတ်ယူခြင်းနှင့် Zod ဖြင့် type validation လုပ်ခြင်း
  - revalidatePath API ဖြင့် client cache ကို revalidate လုပ်ခြင်း
  - Dynamic route segments များဖြင့် invoice update နှင့် delete လုပ်ခြင်း
---

[မူရင်း Next.js Learn အခန်း 11](https://nextjs.org/learn/dashboard-app/mutating-data)

အရင်အခန်းမှာ URL Search Params နဲ့ Next.js API တွေကို သုံးပြီး ရှာဖွေမှု (search) နဲ့ စာမျက်နှာခွဲပြသမှု (pagination) တို့ကို ထည့်သွင်းတည်ဆောက်ခဲ့ပါတယ်။ Invoices page ပေါ်မှာ ငွေတောင်းခံလွှာ (invoice) တွေကို ဖန်တီးနိုင်၊ ပြင်ဆင်နိုင်၊ ဖျက်ပစ်နိုင်တဲ့ လုပ်ဆောင်ချက်ကို ထပ်ထည့်ပြီး ဆက်လက်လုပ်ဆောင်ကြရအောင်!

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

![](https://nextjs.org/_next/static/immutable/media/logo-react-dark.1kumm5o_446uk.svg)

React Server Actions ဆိုတာ ဘာလဲနဲ့ data ကို ပြောင်းလဲပြင်ဆင် (mutate) ရာမှာ အဲဒါတွေကို ဘယ်လို အသုံးပြုရမလဲ။

Form တွေနဲ့ Server Components တွေကို ဘယ်လို တွဲဖက်အသုံးပြုရမလဲ။

Type validation အပါအဝင် မူရင်း (native) `FormData` object နဲ့ အလုပ်လုပ်ခြင်းဆိုင်ရာ အကောင်းဆုံး နည်းလမ်းတွေ (best practices)။

`revalidatePath` API ကို သုံးပြီး client cache ကို ဘယ်လို revalidate လုပ်ရမလဲ။

သီးခြား ID တွေနဲ့ dynamic route segment တွေကို ဘယ်လို ဖန်တီးရမလဲ။

## Server Actions ဆိုတာ ဘာလဲ (What are Server Actions?)

React Server Actions တွေက server ပေါ်မှာ asynchronous code တွေကို တိုက်ရိုက် run နိုင်စေပါတယ်။ Data တွေကို ပြောင်းလဲပြင်ဆင်ဖို့အတွက် API endpoint တွေ သီးသန့် ဖန်တီးနေရတဲ့ လိုအပ်ချက်ကို ဖယ်ရှားပေးပါတယ်။ အဲဒီအစား server ပေါ်မှာ အလုပ်လုပ်ပြီး Client ဒါမှမဟုတ် Server Components တွေကနေ ခေါ်ယူအသုံးပြုနိုင်တဲ့ asynchronous function တွေကိုပဲ ရေးသားရတာ ဖြစ်ပါတယ်။

Web application တွေဟာ ခြိမ်းခြောက်မှုအမျိုးမျိုးရဲ့ တိုက်ခိုက်ခံရနိုင်ခြေ ရှိတာကြောင့် လုံခြုံရေး (security) ဟာ ထိပ်တန်း ဦးစားပေးအချက် ဖြစ်ပါတယ်။ ဒီနေရာမှာ Server Actions တွေက အရေးပါလာတာ ဖြစ်ပါတယ်။ အဲဒါတွေထဲမှာ encrypted closures၊ တင်းကျပ်တဲ့ input စစ်ဆေးမှုတွေ (strict input checks)၊ error message hashing၊ host ကန့်သတ်ချက်တွေ (host restrictions) နဲ့ အခြား feature များစွာ ပါဝင်ပြီး အဲဒါတွေအားလုံး ပူးပေါင်းအလုပ်လုပ်ကာ application ရဲ့ လုံခြုံရေးကို သိသိသာသာ မြှင့်တင်ပေးပါတယ်။

> [!teaching] 📘 Server Actions ဆိုတာ ဘာလဲ
> **အဓိကအချက်:** React Server Actions ဆိုတာ client side ကနေ ခေါ်ယူအသုံးပြုနိုင်ပေမယ့် server ပေါ်မှာ တိုက်ရိုက် run ပေးတဲ့ asynchronous function တွေ ဖြစ်ပါတယ်။ ဒါတွေကို အသုံးပြုခြင်းအားဖြင့် data တွေကို ပြောင်းလဲပြင်ဆင် (mutate) ဖို့အတွက် API endpoint တွေ သီးသန့် ဖန်တီးနေစရာ မလိုတော့ဘဲ Client နဲ့ Server Components နှစ်မျိုးလုံးကနေ ခေါ်သုံးနိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** ပုံမှန် web application တွေမှာ database ထဲက data ကို ပြင်ဆင်ပြောင်းလဲချင်တိုင်း API endpoint အသစ်တစ်ခု အရင်ရေးသားပြီးမှ client ကနေ လှမ်းချိတ်ဆက်ရလေ့ ရှိပါတယ်။ အဲဒီလို API endpoint တွေ အပိုဖန်တီးနေရတဲ့ အလုပ်ကို လျှော့ချပေးနိုင်ဖို့နဲ့ web application တွေ ကြုံတွေ့ရနိုင်တဲ့ လုံခြုံရေး ခြိမ်းခြောက်မှုတွေကို ကာကွယ်ပေးနိုင်ဖို့ Server Actions တွေ လိုအပ်လာတာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Server Actions တွေက server ပေါ်မှာ အလုပ်လုပ်မယ့် asynchronous function တွေကို ဖန်တီးပြီး component တွေကနေ တိုက်ရိုက် ခေါ်သုံးနိုင်အောင် ချိတ်ဆက်ပေးပါတယ်။
> 1. Server ပေါ်မှာ execute လုပ်မယ့် asynchronous function တစ်ခုအဖြစ် ရေးသားသတ်မှတ်ထားပါတယ်။
> 2. Client Component ဒါမှမဟုတ် Server Component တစ်ခုခုကနေ အဲဒီ function ကို လှမ်းခေါ် (invoke) နိုင်ပါတယ်။
> 3. ခေါ်ယူအသုံးပြုချိန်မှာ application ရဲ့ လုံခြုံရေးကို မြှင့်တင်ပေးဖို့ encrypted closures၊ တင်းကျပ်တဲ့ input စစ်ဆေးမှုတွေ (strict input checks)၊ error message hashing နဲ့ host ကန့်သတ်ချက်တွေ (host restrictions) စတဲ့ လုံခြုံရေး feature တွေက အတူတကွ ပူးပေါင်းအလုပ်လုပ်ပေးပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင်တစ်ဆိုင်မှာ စားပွဲထိုးကတစ်ဆင့် မှာစာစာရွက် ရေးပို့ခိုင်းနေရမယ့်အစား မီးဖိုချောင်နဲ့ တိုက်ရိုက်ချိတ်ဆက်ထားတဲ့ စကားပြောစက်ကနေ စားဖိုမှူးဆီ တိုက်ရိုက်လှမ်းမှာလိုက်သလိုပါပဲ။ စကားပြောစက်ထဲမှာလည်း ဆိုင်ပြင်ပက လူတွေ ဝင်မမှာနိုင်အောင် စစ်ဆေးကန့်သတ်တဲ့ စနစ် ပါဝင်နေတာကြောင့် လုံခြုံစိတ်ချရပါတယ်။
>
> **သတိပြုရန်:** Web application တွေဟာ ခြိမ်းခြောက်မှုအမျိုးမျိုးရဲ့ တိုက်ခိုက်ခံရနိုင်ခြေ ရှိတာကြောင့် Server Actions တွေမှာ လုံခြုံရေး feature များစွာ တစ်ပါတည်း ပါဝင်နေပေမယ့် လုံခြုံရေးကို အမြဲ ထိပ်တန်းဦးစားပေးအဖြစ် ဂရုစိုက်အသုံးပြုသင့်ပါတယ်။
>
> > [!question]- Server Actions တွေကို သုံးခြင်းအားဖြင့် ဘယ်လို လိုအပ်ချက်ကို ဖယ်ရှားပေးနိုင်သလဲ။
> > **အဖြေ:** Data တွေကို ပြောင်းလဲပြင်ဆင်ဖို့အတွက် API endpoint တွေ သီးသန့် ဖန်တီးနေရတဲ့ လိုအပ်ချက်ကို ဖယ်ရှားပေးနိုင်ပါတယ်။ Client ဒါမှမဟုတ် Server Components တွေကနေ server ပေါ်မှာ run တဲ့ asynchronous function တွေကို တိုက်ရိုက် ခေါ်ယူအသုံးပြုနိုင်လို့ ဖြစ်ပါတယ်။

## Server Actions တွေနဲ့ form တွေကို တွဲဖက်အသုံးပြုခြင်း (Using forms with Server Actions)

React မှာ action တွေကို ခေါ်ယူအသုံးပြုဖို့ `<form>` element ထဲက `action` attribute ကို သုံးနိုင်ပါတယ်။ အဲဒီ action က ဖမ်းယူရရှိထားတဲ့ data တွေ ပါဝင်တဲ့ မူရင်း [FormData](https://developer.mozilla.org/en-US/docs/Web/API/FormData) object ကို အလိုအလျောက် လက်ခံရရှိမှာ ဖြစ်ပါတယ်။

ဥပမာ:

```tsx
// Server Component
export default function Page() {
  // Action
  async function create(formData: FormData) {
    'use server';
 
    // Logic to mutate data...
  }
 
  // Invoke the action using the "action" attribute
  return <form action={create}>...</form>;
}
```

Server Components တွေကနေ Server Actions တွေကို ခေါ်ယူအသုံးပြုတဲ့ form တွေက progressive enhancement ကို ပံ့ပိုးပေးပါတယ်။ Network connection နှေးနေတဲ့အချိန်မျိုးမှာ client ဘက်မှာ JavaScript load မပြီးသေးခင်ကတည်းက အဲဒီ form တွေကို submit လုပ်နိုင်ပါတယ်။

> [!teaching] 📘 Server Actions တွေနဲ့ form တွေကို တွဲဖက်အသုံးပြုခြင်း
> **အဓိကအချက်:** React မှာ `<form>` element ရဲ့ `action` attribute ကို သုံးပြီး Server Action တွေကို ခေါ်ယူအသုံးပြုနိုင်ပါတယ်။ Form ကို submit လုပ်လိုက်တဲ့အခါ အဲဒီ action က form ထဲက ဖမ်းယူရရှိထားတဲ့ data တွေ ပါဝင်တဲ့ မူရင်း `FormData` object ကို အလိုအလျောက် လက်ခံရရှိမှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Form ထဲက data တွေကို server ဆီ ပေးပို့ဖို့အတွက် event handler တွေ သီးသန့်ရေးပြီး data တွေကို ကိုယ်တိုင်စုစည်းနေစရာ မလိုဘဲ `<form>` ရဲ့ `action` attribute နဲ့ တိုက်ရိုက် ချိတ်ဆက်နိုင်ပါတယ်။ ဒါ့အပြင် Server Components တွေကနေ Server Actions တွေကို ခေါ်သုံးတဲ့ form တွေက progressive enhancement ကို ပံ့ပိုးပေးတာကြောင့် network connection နှေးနေချိန်မျိုးမှာ JavaScript load မပြီးသေးခင်ကတည်းက form ကို submit လုပ်နိုင်စေပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** User က form ကို submit လုပ်လိုက်တဲ့အခါ `<form>` element နဲ့ Server Action တို့က အောက်ပါအတိုင်း တွဲဖက်အလုပ်လုပ်ပါတယ်။
> 1. `<form>` element ထဲက `action` attribute မှာ ခေါ်ယူအသုံးပြုမယ့် action ကို သတ်မှတ်ပေးထားပါတယ်။
> 2. User က form ကို submit လုပ်တဲ့အခါ form ထဲက data တွေကို browser ရဲ့ မူရင်း `FormData` object ထဲမှာ စုစည်းဖမ်းယူပေးပါတယ်။
> 3. Server Component ကနေ ခေါ်ယူထားတဲ့ form ဖြစ်တာကြောင့် client ဘက် JavaScript load မပြီးခင်မှာတောင် Server Action ဆီ `FormData` object ကို အလိုအလျောက် ပေးပို့အလုပ်လုပ်နိုင်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာတိုက်ပုံးထဲ စာထည့်လိုက်သလိုပါပဲ။ စာရွက်ကို စာအိတ် (`FormData`) ထဲ ထည့်ပြီး လိပ်စာ (`action`) တပ်ကာ စာတိုက်ပုံးထဲ ထည့်လိုက်တာနဲ့ ကိုယ့်ဆီမှာ အင်တာနက်လိုင်း ကောင်းကောင်း မကောင်းကောင်း စာတိုက်စနစ်က သတ်မှတ်ထားတဲ့ နေရာဆီ ရောက်အောင် ပို့ပေးသွားသလိုမျိုး ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** Client ဘက်မှာ JavaScript load မပြီးသေးခင်ကတည်းက form တွေကို submit လုပ်နိုင်တဲ့ progressive enhancement ကို Server Components တွေကနေ Server Actions တွေကို ခေါ်ယူအသုံးပြုတဲ့ form တွေက ပံ့ပိုးပေးတာ ဖြစ်ပါတယ်။
>
> > [!question]- `<form>` ရဲ့ `action` attribute ကနေ ခေါ်သုံးလိုက်တဲ့ action ဟာ form ထဲက data တွေကို ဘယ်လို object အဖြစ် အလိုအလျောက် လက်ခံရရှိသလဲ။
> > **အဖြေ:** ဖမ်းယူရရှိထားတဲ့ data တွေ ပါဝင်တဲ့ မူရင်း `FormData` object အဖြစ် အလိုအလျောက် လက်ခံရရှိပါတယ်။

## Next.js နဲ့ Server Actions (Next.js with Server Actions)

Server Actions တွေကို Next.js ရဲ့ [caching](https://nextjs.org/docs/app/building-your-application/caching) စနစ်နဲ့လည်း နက်နက်ရှိုင်းရှိုင်း ချိတ်ဆက်ပေါင်းစပ်ထားပါတယ်။ Server Action ကနေတစ်ဆင့် form တစ်ခုကို submit လုပ်လိုက်တဲ့အခါ အဲဒီ action ကို သုံးပြီး data ကို ပြောင်းလဲပြင်ဆင်နိုင်ရုံသာမက `revalidatePath` နဲ့ `revalidateTag` လို API တွေကို သုံးပြီး သက်ဆိုင်ရာ cache ကိုပါ revalidate လုပ်နိုင်ပါတယ်။

> [!teaching] 📘 Next.js နဲ့ Server Actions
> **အဓိကအချက်:** Next.js မှာ Server Actions တွေကို caching စနစ်နဲ့ နက်နက်ရှိုင်းရှိုင်း ချိတ်ဆက်ပေါင်းစပ်ထားပါတယ်။ Server Action ကနေတစ်ဆင့် form တစ်ခုကို submit လုပ်လိုက်တဲ့အခါ data တွေကို ပြောင်းလဲပြင်ဆင်နိုင်ရုံသာမက `revalidatePath` နဲ့ `revalidateTag` လို API တွေကို သုံးပြီး သက်ဆိုင်ရာ cache ကိုပါ revalidate လုပ်နိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Server Action သုံးပြီး database ထဲက data ကို ပြင်ဆင်ပြောင်းလဲလိုက်ပေမယ့် cache ထဲမှာ သိမ်းထားတဲ့ အချက်အလက်အဟောင်းတွေ ကျန်နေသေးရင် စာမျက်နှာပေါ်မှာ data အသစ်တွေ ချက်ချင်း မြင်ရမှာ မဟုတ်ပါဘူး။ ဒါကြောင့် data ပြောင်းလဲမှု လုပ်ဆောင်တာနဲ့ တစ်ဆက်တည်းမှာ cache ကိုပါ အသစ်ပြန်လည်စစ်ဆေးနိုင်ဖို့ caching စနစ်နဲ့ တွဲဖက်ပေါင်းစပ်ထားတာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Form တစ်ခုကို Server Action ကနေတစ်ဆင့် submit လုပ်လိုက်တဲ့အခါ action တစ်ခုတည်းအတွင်းမှာပဲ data ပြောင်းလဲခြင်းနဲ့ cache အသစ်လဲခြင်း နှစ်ခုစလုံးကို လုပ်ဆောင်နိုင်ပါတယ်။ Server Action ထဲမှာ data ကို ပြောင်းလဲပြင်ဆင်ပြီးတာနဲ့ `revalidatePath` ဒါမှမဟုတ် `revalidateTag` API တွေကို ခေါ်သုံးပေးခြင်းအားဖြင့် သက်ဆိုင်ရာ cache ကို revalidate လုပ်ပေးသွားမှာ ဖြစ်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စတိုးဆိုင်တစ်ဆိုင်ရဲ့ ဂိုဒေါင်ထဲမှာ ပစ္စည်းအသစ် ထပ်ဖြည့်လိုက်ပြီးတာနဲ့ အရောင်းကောင်တာပေါ်က "လက်ကျန်ပစ္စည်းစာရင်း" ဆိုင်းဘုတ်ကိုပါ တစ်ခါတည်း ပြင်ရေးလိုက်သလိုပါပဲ။ ဂိုဒေါင်ထဲ ပစ္စည်းတင်ရုံတင်မကဘဲ အပြင်မှာ ပြထားတဲ့ စာရင်းအဟောင်းကိုပါ ချက်ချင်း အသစ်လဲလိုက်တာကြောင့် ဝယ်သူတွေ စာရင်းမှား မမြင်ရတော့ပါဘူး။
>
> > [!question]- Form ကို Server Action နဲ့ submit လုပ်ပြီးတဲ့အခါ သက်ဆိုင်ရာ cache ကို revalidate လုပ်ဖို့ ဘယ် Next.js API တွေကို သုံးနိုင်သလဲ။
> > **အဖြေ:** `revalidatePath` နဲ့ `revalidateTag` လို API တွေကို အသုံးပြုပြီး သက်ဆိုင်ရာ cache ကို revalidate လုပ်နိုင်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Server Actions တွေကို အသုံးပြုခြင်းရဲ့ အကျိုးကျေးဇူးတစ်ခုက ဘာလဲ။

A

ပိုမိုကောင်းမွန်တဲ့ SEO။

B

Progressive Enhancement။

C

ပိုမိုမြန်ဆန်တဲ့ Website တွေ။

D

Data Encryption။

ဒါတွေအားလုံး ဘယ်လို အတူတကွ အလုပ်လုပ်ကြသလဲဆိုတာ ကြည့်လိုက်ကြရအောင်!

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** B — Chapter စာသားအရ Server Components တွေကနေ Server Actions တွေကို ခေါ်ယူအသုံးပြုတဲ့ form တွေဟာ Progressive Enhancement ကို ပံ့ပိုးပေးပြီး၊ network connection နှေးနေချိန်လိုမျိုးမှာ client ဘက်မှာ JavaScript load မပြီးသေးခင်ကတည်းက form တွေကို submit လုပ်နိုင်စေပါတယ်။

## ငွေတောင်းခံလွှာတစ်စောင် ဖန်တီးခြင်း (Creating an invoice)

ငွေတောင်းခံလွှာအသစ်တစ်စောင် ဖန်တီးဖို့အတွက် လုပ်ဆောင်ရမယ့် အဆင့်တွေကတော့ အောက်ပါအတိုင်း ဖြစ်ပါတယ်:

1. User ရဲ့ input တွေကို ဖမ်းယူဖို့ form တစ်ခု ဖန်တီးပါ။
2. Server Action တစ်ခု ဖန်တီးပြီး form ကနေ အဲဒါကို ခေါ်ယူအသုံးပြုပါ။
3. Server Action ထဲမှာ `formData` object ကနေ data တွေကို ထုတ်ယူပါ။
4. Database ထဲ ထည့်သွင်းမယ့် data တွေကို validate လုပ်ပြီး ပြင်ဆင်ပါ။
5. Data တွေကို ထည့်သွင်းပြီး ဖြစ်ပေါ်လာနိုင်တဲ့ error တွေကို ကိုင်တွယ်ဖြေရှင်းပါ။
6. Cache ကို revalidate လုပ်ပြီး user ကို invoices page ဆီ ပြန်လည် redirect လုပ်ပေးပါ။

### 1. Route အသစ်နဲ့ form တစ်ခု ဖန်တီးခြင်း (1. Create a new route and form)

စတင်ဖို့အတွက် `/invoices` folder ထဲမှာ `page.tsx` ဖိုင် (file) တစ်ခုနဲ့ `/create` လို့ခေါ်တဲ့ route segment အသစ်တစ်ခု ထပ်ထည့်ပါ:

![Invoices folder ထဲမှာ ထပ်ဆင့်ထည့်ထားတဲ့ create folder နဲ့ အဲဒီအထဲမှာ page.tsx ဖိုင် ရှိနေပုံ](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fcreate-invoice-route.png&w=3840&q=75)

ငွေတောင်းခံလွှာအသစ်တွေ ဖန်တီးဖို့ ဒီ route ကို အသုံးပြုရမှာ ဖြစ်ပါတယ်။ `page.tsx` ဖိုင်ထဲမှာ အောက်ပါ code ကို paste လုပ်ပြီး အချိန်အနည်းငယ်ပေးကာ လေ့လာကြည့်ပါ:

/dashboard/invoices/create/page.tsx

```tsx
import Form from '@/app/ui/invoices/create-form';
import Breadcrumbs from '@/app/ui/invoices/breadcrumbs';
import { fetchCustomers } from '@/app/lib/data';
 
export default async function Page() {
  const customers = await fetchCustomers();
 
  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Invoices', href: '/dashboard/invoices' },
          {
            label: 'Create Invoice',
            href: '/dashboard/invoices/create',
            active: true,
          },
        ]}
      />
      <Form customers={customers} />
    </main>
  );
}
```

ဒီ page က `customers` တွေကို fetch လုပ်ပြီး `<Form>` component ဆီ ပေးပို့တဲ့ Server Component တစ်ခု ဖြစ်ပါတယ်။ အချိန်ကုန်သက်သာအောင် `<Form>` component ကို ကြိုတင်ဖန်တီးပေးထားပြီးသား ဖြစ်ပါတယ်။

`<Form>` component ဆီ သွားကြည့်လိုက်ရင် အဲဒီ form မှာ:

- **customers** စာရင်းပါဝင်တဲ့ `<select>` (dropdown) element တစ်ခု ပါဝင်ပါတယ်။
- **amount** အတွက် `type="number"` ပါတဲ့ `<input>` element တစ်ခု ပါဝင်ပါတယ်။
- status အတွက် `type="radio"` ပါတဲ့ `<input>` element နှစ်ခု ပါဝင်ပါတယ်။
- `type="submit"` ပါတဲ့ button တစ်ခု ပါဝင်ပါတယ်။

[http://localhost:3000/dashboard/invoices/create](http://localhost:3000/dashboard/invoices/create) မှာ အောက်ပါ UI ကို မြင်တွေ့ရမှာ ဖြစ်ပါတယ်:

![breadcrumbs နဲ့ form ပါဝင်တဲ့ Create invoices page](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fcreate-invoice-page.png&w=1920&q=75)

> [!teaching] 📘 1. Route အသစ်နဲ့ form တစ်ခု ဖန်တီးခြင်း
> **အဓိကအချက်:** ငွေတောင်းခံလွှာအသစ် ဖန်တီးမယ့် route အတွက် `/invoices` folder ထဲမှာ `page.tsx` ဖိုင်ပါတဲ့ `/create` route segment အသစ်တစ်ခု ထည့်သွင်းရပါတယ်။ ဒီ `page.tsx` ဟာ `customers` data ကို fetch လုပ်ပြီး ကြိုတင်ဖန်တီးထားတဲ့ `<Form>` component ဆီ ပေးပို့ပြသပေးတဲ့ Server Component တစ်ခု ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** ငွေတောင်းခံလွှာအသစ်တစ်စောင် ဖန်တီးဖို့အတွက် user က customer၊ amount နဲ့ status တို့ကို ထည့်သွင်းနိုင်မယ့် သီးခြား URL route နဲ့ form UI တစ်ခု လိုအပ်ပါတယ်။ Form ထဲက dropdown မှာ customer စာရင်းကို ပြသနိုင်ဖို့ page component ကိုယ်တိုင်က Server Component အနေနဲ့ `customers` တွေကို ကြိုတင် fetch လုပ်ပြီး ပေးပို့ထားရတာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** `/dashboard/invoices/create` route ဆီ ဝင်ရောက်တဲ့အခါ အောက်ပါအဆင့်တွေအတိုင်း form UI ပေါ်လာပါတယ်။
> 1. `/invoices` folder ထဲက `/create/page.tsx` ဖိုင်က `/dashboard/invoices/create` route ကို တည်ဆောက်ပေးပါတယ်။
> 2. `page.tsx` Server Component က `customers` စာရင်းကို fetch လုပ်ပြီး `<Form>` component ဆီ ပေးပို့ပါတယ်။
> 3. `<Form>` component ထဲမှာ customer စာရင်းပါတဲ့ `<select>` dropdown တစ်ခု၊ `amount` အတွက် `type="number"` ပါတဲ့ `<input>` တစ်ခု၊ `status` အတွက် `type="radio"` ပါတဲ့ `<input>` နှစ်ခုနဲ့ `type="submit"` ပါတဲ့ button တစ်ခုတို့ကို ဖန်တီးပြသပေးပါတယ်။
>
> ```mermaid
> flowchart LR
>     A["/invoices/"] --> B["/create/"]
>     B --> C["page.tsx"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဘဏ်ခွဲတစ်ခုထဲမှာ ငွေလွှဲဖောင်အသစ်တင်ဖို့ သီးသန့်ကောင်တာ (`/create`) တစ်ခု ဖွင့်ထားပြီး၊ ကောင်တာစာရေး (Server Component) က လက်ရှိ ဖောက်သည်စာရင်းကို ကြိုထုတ်ကာ ဖောင်စာရွက် (`<Form>`) နဲ့ တွဲပေးထားတာနဲ့ တူပါတယ်။ ဖောက်သည်က အဲဒီဖောင်ထဲမှာ ဘယ်သူ့ဆီ လွှဲမလဲ၊ ပမာဏဘယ်လောက်လဲ၊ status ဘာလဲဆိုတာ ဖြည့်ရုံပါပဲ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/invoices` folder ထဲမှာ `/create` folder နဲ့ `page.tsx` ဖိုင်ကို ဖန်တီးပြီး chapter ထဲက code ကို ထည့်ကြည့်ပါ။ ပြီးရင် `<Form>` component ဖိုင်ထဲက form element တွေကို လေ့လာစစ်ဆေးပြီး browser ကနေ `/dashboard/invoices/create` ဆီ သွားကာ UI ပုံစံအတိုင်း ပေါ်မပေါ် ကြည့်ပါ။
>
> > [!question]- `/dashboard/invoices/create` က `<Page>` component ဟာ Server Component အနေနဲ့ `<Form>` component ဆီ ဘယ် data ကို fetch လုပ်ပြီး ပေးပို့သလဲ။
> > **အဖြေ:** `customers` data တွေကို fetch လုပ်ပြီး `<Form>` component ဆီ ပေးပို့ပေးပါတယ်။

### 2. Server Action တစ်ခု ဖန်တီးခြင်း (2. Create a Server Action)

ကောင်းပါပြီ၊ အခု form ကို submit လုပ်တဲ့အခါ ခေါ်ယူအသုံးပြုမယ့် Server Action တစ်ခုကို ဖန်တီးကြရအောင်။

`lib/` directory ထဲကို သွားပြီး `actions.ts` လို့ နာမည်ပေးထားတဲ့ ဖိုင်အသစ်တစ်ခု ဖန်တီးပါ။ ဒီဖိုင်ရဲ့ ထိပ်ဆုံးမှာ React ရဲ့ [`use server`](https://react.dev/reference/react/use-server) directive ကို ထည့်သွင်းပါ:

/app/lib/actions.ts

```ts
'use server';
```

`'use server'` ကို ထည့်လိုက်ခြင်းအားဖြင့် ဖိုင်ထဲက export လုပ်ထားတဲ့ function တွေအားလုံးကို Server Actions တွေအဖြစ် သတ်မှတ်ပေးလိုက်တာ ဖြစ်ပါတယ်။ အဲဒီနောက် ဒီ server function တွေကို Client နဲ့ Server component တွေထဲမှာ import လုပ်ပြီး အသုံးပြုနိုင်ပါတယ်။ ဒီဖိုင်ထဲမှာ ပါဝင်ပေမယ့် _အသုံးမပြုထားတဲ့_ function တွေကိုတော့ နောက်ဆုံး application bundle ထဲကနေ အလိုအလျောက် ဖယ်ရှားပေးသွားမှာ ဖြစ်ပါတယ်။

Action ထဲမှာ `"use server"` ကို ထည့်ပြီး Server Components တွေထဲမှာလည်း Server Actions တွေကို တိုက်ရိုက် ရေးသားနိုင်ပါတယ်။ ဒါပေမယ့် ဒီသင်ခန်းစာအတွက်တော့ အဲဒါတွေအားလုံးကို သီးခြားဖိုင်တစ်ခုထဲမှာ စနစ်တကျ စုစည်းထားပါမယ်။ Action တွေအတွက် သီးခြားဖိုင်တစ်ခု ထားရှိဖို့ အကြံပြုပါတယ်။

`actions.ts` ဖိုင်ထဲမှာ `formData` ကို လက်ခံတဲ့ async function အသစ်တစ်ခု ဖန်တီးပါ:

/app/lib/actions.ts

```ts
'use server';
 
export async function createInvoice(formData: FormData) {}
```

အဲဒီနောက် `<Form>` component ထဲမှာ `actions.ts` ဖိုင်ကနေ `createInvoice` ကို import လုပ်ပါ။ `<form>` element မှာ `action` attribute ကို ထည့်ပြီး `createInvoice` action ကို ခေါ်သုံးပါ။

/app/ui/invoices/create-form.tsx

```tsx
import { CustomerField } from '@/app/lib/definitions';
import Link from 'next/link';
import {
  CheckIcon,
  ClockIcon,
  CurrencyDollarIcon,
  UserCircleIcon,
} from '@heroicons/react/24/outline';
import { Button } from '@/app/ui/button';
import { createInvoice } from '@/app/lib/actions';
 
export default function Form({
  customers,
}: {
  customers: CustomerField[];
}) {
  return (
    <form action={createInvoice}>
      // ...
  )
}
```

> **သိထားသင့်တာ**: HTML မှာဆိုရင် `action` attribute ဆီကို URL လိပ်စာတစ်ခု ထည့်ပေးရပါတယ်။ အဲဒီ URL လိပ်စာဟာ form data တွေကို ပေးပို့ (submit) ရမယ့် ဦးတည်ရာနေရာ (ပုံမှန်အားဖြင့် API endpoint တစ်ခု) ဖြစ်ပါတယ်။
> 
> ဒါပေမယ့် React မှာတော့ `action` attribute ကို အထူး prop တစ်ခုအဖြစ် သတ်မှတ်ထားပါတယ် — ဆိုလိုတာက action တွေကို ခေါ်ယူအသုံးပြုနိုင်အောင် React က အဲဒီအပေါ်မှာ ထပ်ဆင့်တည်ဆောက်ပေးထားတာ ဖြစ်ပါတယ်။
> 
> နောက်ကွယ်မှာ Server Actions တွေက `POST` API endpoint တစ်ခုကို ဖန်တီးပေးပါတယ်။ ဒါကြောင့် Server Actions တွေကို သုံးတဲ့အခါ API endpoint တွေကို ကိုယ်တိုင် ဖန်တီးနေစရာ မလိုတော့တာ ဖြစ်ပါတယ်။

> [!teaching] 📘 2. Server Action တစ်ခု ဖန်တီးခြင်း
> **အဓိကအချက်:** `lib/` directory ထဲမှာ `actions.ts` ဖိုင်အသစ် ဖန်တီးပြီး ထိပ်ဆုံးမှာ `'use server'` directive ထည့်လိုက်ခြင်းအားဖြင့် အဲဒီဖိုင်ထဲက export လုပ်ထားတဲ့ function တွေအားလုံးကို Server Actions တွေအဖြစ် သတ်မှတ်နိုင်ပါတယ်။ ပြီးတဲ့အခါ `formData` ကို လက်ခံတဲ့ `createInvoice` async function ကို ရေးသားပြီး `<Form>` component ရဲ့ `<form>` element မှာ `action` attribute နဲ့ ချိတ်ဆက်ခေါ်သုံးရပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Server Actions တွေကို Server Components တွေထဲမှာ တိုက်ရိုက်ရေးလို့ ရပေမယ့် `actions.ts` လို သီးခြားဖိုင်တစ်ခုထဲမှာ စနစ်တကျ စုစည်းထားတာက code စီမံခန့်ခွဲရ ပိုလွယ်ကူစေပါတယ်။ ဒါ့အပြင် HTML မှာဆိုရင် `action` attribute ဆီ API endpoint URL တစ်ခု ပေးရပေမယ့် React မှာတော့ `action` ကို အထူး prop တစ်ခုအဖြစ် တည်ဆောက်ပေးထားပြီး နောက်ကွယ်ကနေ `POST` API endpoint တစ်ခုကို ဖန်တီးပေးတာကြောင့် API endpoint တွေ ကိုယ်တိုင် ဖန်တီးနေစရာ မလိုတော့ပါဘူး။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** `'use server'` ဖိုင်နဲ့ `<form>` element ချိတ်ဆက်မှုက အောက်ပါအတိုင်း အလုပ်လုပ်ပါတယ်။
> 1. `/app/lib/actions.ts` ရဲ့ ထိပ်ဆုံးမှာ `'use server'` directive ထည့်လိုက်တဲ့အခါ ဖိုင်ထဲက export လုပ်ထားတဲ့ function တွေအားလုံးကို Client နဲ့ Server component တွေထဲမှာ import လုပ်သုံးနိုင်တဲ့ Server Actions တွေ ဖြစ်သွားစေပါတယ်။
> 2. `actions.ts` ထဲမှာ `formData` ကို လက်ခံတဲ့ `createInvoice` async function ကို ဖန်တီးပြီး export လုပ်ပါတယ်။
> 3. `create-form.tsx` ထဲမှာ `createInvoice` ကို import လုပ်ကာ `<form>` element ရဲ့ `action` attribute မှာ ထည့်ပေးလိုက်ခြင်းအားဖြင့် form submit လုပ်တဲ့အခါ Server Action ကို ခေါ်ယူအသုံးပြုပေးပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ရုံးတစ်ရုံးမှာ ဌာနဆိုင်ရာ လုပ်ငန်းစဉ်တွေကို စာအုပ်တစ်အုပ်တည်း (`actions.ts`) ထဲ စုစည်းရေးထားပြီး ထိပ်ဆုံးမှာ "ရုံးတွင်းဝန်ထမ်းများသာ ကိုင်တွယ်ရန်" (`'use server'`) လို့ တံဆိပ်ကပ်ထားသလိုပါပဲ။ ဖောင်တင်ခလုတ် နှိပ်လိုက်တာနဲ့ စာပို့စနစ်က ရုံးတွင်းတာဝန်ရှိသူ စားပွဲဆီ အလိုအလျောက် ပို့ပေးလိုက်တာမျိုး ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** `'use server'` ပါတဲ့ ဖိုင်ထဲမှာ ပါဝင်ပေမယ့် _အသုံးမပြုထားတဲ့_ function တွေ ရှိနေရင်တော့ နောက်ဆုံး application bundle ထဲကနေ အလိုအလျောက် ဖယ်ရှားခံရမှာ ဖြစ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `lib/` directory ထဲမှာ `actions.ts` ဖိုင်ကို ဖန်တီးပြီး `'use server'` directive နဲ့ `createInvoice` async function ကို ထည့်သွင်းပါ။ ပြီးရင် `create-form.tsx` ထဲမှာ `createInvoice` ကို import လုပ်ပြီး `<form>` element ရဲ့ `action` attribute မှာ ချိတ်ဆက်ကြည့်ပါ။
>
> > [!question]- React ရဲ့ `<form>` element မှာ `action` attribute နဲ့ Server Action ကို ချိတ်ဆက်သုံးတဲ့အခါ နောက်ကွယ်မှာ ဘယ်လို API endpoint ကို ဖန်တီးပေးသလဲ။
> > **အဖြေ:** Server Actions တွေက နောက်ကွယ်မှာ `POST` API endpoint တစ်ခုကို ဖန်တီးပေးပါတယ်။ ဒါကြောင့် API endpoint တွေကို ကိုယ်တိုင် ဖန်တီးနေစရာ မလိုတော့တာ ဖြစ်ပါတယ်။

### 3. `formData` ထဲက data တွေကို ထုတ်ယူခြင်း (3. Extract the data from `formData`)

`actions.ts` ဖိုင်ထဲ ပြန်သွားပြီး `formData` ထဲက တန်ဖိုးတွေကို ထုတ်ယူရမှာဖြစ်ပြီး အသုံးပြုနိုင်တဲ့ [method အချို့](https://developer.mozilla.org/en-US/docs/Web/API/FormData) ရှိပါတယ်။ ဒီဥပမာအတွက်တော့ [`.get(name)`](https://developer.mozilla.org/en-US/docs/Web/API/FormData/get) method ကို သုံးကြရအောင်။

/app/lib/actions.ts

```ts
'use server';
 
export async function createInvoice(formData: FormData) {
  const rawFormData = {
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  };
  // Test it out:
  console.log(rawFormData);
}
```

> **အကြံပြုချက်:** Field တွေ အများကြီးပါတဲ့ form တွေနဲ့ အလုပ်လုပ်နေရတယ်ဆိုရင် JavaScript ရဲ့ [`Object.fromEntries()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries) နဲ့ [`entries()`](https://developer.mozilla.org/en-US/docs/Web/API/FormData/entries) method ကို တွဲသုံးဖို့ စဉ်းစားကြည့်နိုင်ပါတယ်။

အားလုံး မှန်မှန်ကန်ကန် ချိတ်ဆက်မိမမိ စစ်ဆေးဖို့ form ကို စမ်းသုံးကြည့်ပါ။ Submit လုပ်ပြီးတဲ့အခါ form ထဲမှာ ခုနက ရိုက်ထည့်လိုက်တဲ့ data တွေကို (browser ထဲမှာ မဟုတ်ဘဲ) **terminal** ထဲမှာ log ထုတ်ပြထားတာကို မြင်တွေ့ရမှာ ဖြစ်ပါတယ်။

အခု data တွေက object ပုံစံ ဖြစ်သွားပြီမို့ အလုပ်လုပ်ရတာ အများကြီး ပိုလွယ်ကူသွားပါပြီ။

> [!teaching] 📘 3. `formData` ထဲက data တွေကို ထုတ်ယူခြင်း
> **အဓိကအချက်:** `actions.ts` ဖိုင်ထဲမှာ `createInvoice` က လက်ခံရရှိတဲ့ `formData` object ထဲက တန်ဖိုးတွေကို `.get(name)` method သုံးပြီး ထုတ်ယူရပါတယ်။ ထုတ်ယူလိုက်တဲ့ တန်ဖိုးတွေကို object ပုံစံအဖြစ် စုစည်းလိုက်တဲ့အခါ ဆက်လက်ကိုင်တွယ်အသုံးပြုရတာ အများကြီး ပိုလွယ်ကူသွားပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** `FormData` object ဟာ form ကနေ ဖမ်းယူပို့ပေးလိုက်တဲ့ မူရင်း data ပုံစံ ဖြစ်တာကြောင့် validate မလုပ်ခင်နဲ့ database ထဲ မထည့်ခင်မှာ `customer_id`၊ `amount` နဲ့ `status` လို လိုအပ်တဲ့ တန်ဖိုးတွေကို JavaScript object တစ်ခုအဖြစ် ပြောင်းလဲထုတ်ယူထားဖို့ လိုအပ်ပါတယ်။ Field တွေ အများကြီး ပါဝင်တဲ့ form တွေနဲ့ အလုပ်လုပ်ရတဲ့အခါမှာလည်း `.get()` ကို တစ်ခုချင်း မခေါ်ဘဲ `entries()` method နဲ့ `Object.fromEntries()` ကို တွဲသုံးနိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Form ကို submit လုပ်လိုက်တဲ့အခါ `formData` ထဲက တန်ဖိုးတွေကို အောက်ပါအတိုင်း ထုတ်ယူစစ်ဆေးနိုင်ပါတယ်။
> 1. `actions.ts` ထဲမှာ `.get(name)` method ကို သုံးပြီး `formData` ထဲက တန်ဖိုးတစ်ခုချင်းစီကို ထုတ်ယူကာ object တစ်ခုအဖြစ် စုစည်းပါတယ်။
> 2. အားလုံး မှန်မှန်ကန်ကန် ချိတ်ဆက်မိမမိ စစ်ဆေးဖို့ form ကို စမ်းသပ် submit လုပ်ကြည့်နိုင်ပါတယ်။
> 3. Submit လုပ်ပြီးတဲ့အခါ form ထဲ ရိုက်ထည့်လိုက်တဲ့ data တွေကို browser ထဲမှာ မဟုတ်ဘဲ terminal ထဲမှာ log ထုတ်ပြထားတာကို တွေ့ရမှာ ဖြစ်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာအိတ်တစ်အိတ် (`FormData`) ထဲကနေ အချက်အလက်တွေကို တစ်ခုချင်း ထုတ်ယူပြီး ဖိုင်တွဲစာရင်း (`object`) ထဲ စီထည့်လိုက်သလိုပါပဲ။ စစ်ဆေးကြည့်တဲ့အခါမှာလည်း ဝယ်သူရှေ့က ကောင်တာစခရင် (`browser`) မှာ မကြည့်ဘဲ ရုံးခန်းအတွင်းက မှတ်တမ်းစက် (`terminal`) ထဲမှာ ကြည့်ရတာမျိုး ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** Server Action တွေက server ပေါ်မှာ run တာဖြစ်လို့ form submit လုပ်ပြီးနောက် log ထုတ်ထားတဲ့ data တွေကို browser ထဲမှာ မမြင်ရဘဲ **terminal** ထဲမှာသာ မြင်ရမှာ ဖြစ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `actions.ts` ထဲမှာ `.get(name)` method သုံးပြီး `formData` ကနေ တန်ဖိုးတွေ ထုတ်ယူကြည့်ပါ။ ပြီးရင် browser ကနေ form ကို ဖြည့်ပြီး submit လုပ်ကြည့်ကာ **terminal** ထဲမှာ ကိုယ်ထည့်လိုက်တဲ့ data တွေ log တက်လာမလာ စစ်ဆေးပါ။
>
> > [!question]- Field တွေ အများကြီးပါတဲ့ form တွေနဲ့ အလုပ်လုပ်တဲ့အခါ `.get()` အစား ဘယ် method တွေကို တွဲသုံးဖို့ အကြံပြုထားသလဲ။
> > **အဖြေ:** JavaScript ရဲ့ `Object.fromEntries()` နဲ့ `FormData` ရဲ့ `entries()` method တို့ကို တွဲဖက်အသုံးပြုဖို့ စဉ်းစားနိုင်ပါတယ်။

### 4. Data တွေကို validate လုပ်ပြီး ပြင်ဆင်ခြင်း (4. Validate and prepare the data)

Form data တွေကို database ဆီ မပို့ခင် မှန်ကန်တဲ့ format နဲ့ မှန်ကန်တဲ့ type တွေ ဖြစ်နေဖို့ သေချာစေချင်မှာ ဖြစ်ပါတယ်။ သင်ခန်းစာရဲ့ အစောပိုင်းအခန်းတွေကနေ မှတ်မိမယ်ဆိုရင် invoices table က data တွေကို အောက်ပါ format အတိုင်း မျှော်လင့်ထားတာ ဖြစ်ပါတယ်:

/app/lib/definitions.ts

```ts
export type Invoice = {
  id: string; // Will be created on the database
  customer_id: string;
  amount: number; // Stored in cents
  status: 'pending' | 'paid';
  date: string;
};
```

လောလောဆယ် form ကနေ `customer_id`၊ `amount` နဲ့ `status` တို့ကိုပဲ ရရှိထားပါသေးတယ်။

#### Type validation နဲ့ အမျိုးအစား ပြောင်းလဲခြင်း (Type validation and coercion)

Form ကနေ ရလာတဲ့ data တွေက database ထဲမှာ မျှော်လင့်ထားတဲ့ type တွေနဲ့ ကိုက်ညီမှု ရှိမရှိ validate လုပ်ဖို့ အရေးကြီးပါတယ်။ ဥပမာအနေနဲ့ action ထဲမှာ `console.log` တစ်ခု ထည့်ကြည့်မယ်ဆိုရင်:

```ts
console.log(typeof rawFormData.amount);
```

`amount` ဟာ `number` မဟုတ်ဘဲ `string` type ဖြစ်နေတာကို သတိထားမိပါလိမ့်မယ်။ အဲဒါက `type="number"` ပါတဲ့ `input` element တွေဟာ တကယ်တမ်းမှာ number မဟုတ်ဘဲ string ကိုပဲ ပြန်ထုတ်ပေး (return) တာကြောင့် ဖြစ်ပါတယ်!

Type validation ကို ကိုင်တွယ်ဖြေရှင်းဖို့ ရွေးချယ်စရာ နည်းလမ်းအချို့ ရှိပါတယ်။ Type တွေကို ကိုယ်တိုင် manual validate လုပ်လို့ ရပေမယ့် type validation library တစ်ခုကို သုံးတာက အချိန်နဲ့ အားစိုက်ထုတ်မှုကို သက်သာစေနိုင်ပါတယ်။ ဒီဥပမာအတွက်တော့ ဒီအလုပ်ကို ရိုးရှင်းလွယ်ကူအောင် ကူညီပေးနိုင်တဲ့ TypeScript-first validation library တစ်ခုဖြစ်တဲ့ [Zod](https://zod.dev/) ကို အသုံးပြုသွားပါမယ်။

`actions.ts` ဖိုင်ထဲမှာ Zod ကို import လုပ်ပြီး form object ရဲ့ ပုံစံနဲ့ ကိုက်ညီတဲ့ schema တစ်ခု သတ်မှတ်ပါ။ ဒီ schema က `formData` ကို database ထဲ မသိမ်းဆည်းခင် validate လုပ်ပေးမှာ ဖြစ်ပါတယ်။

/app/lib/actions.ts

```ts
'use server';
 
import { z } from 'zod';
 
const FormSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  amount: z.coerce.number(),
  status: z.enum(['pending', 'paid']),
  date: z.string(),
});
 
const CreateInvoice = FormSchema.omit({ id: true, date: true });
 
export async function createInvoice(formData: FormData) {
  // ...
}
```

`amount` field ကိုတော့ string ကနေ number အဖြစ် အမျိုးအစား ပြောင်းလဲ (coerce) ပေးဖို့နဲ့ တစ်ပြိုင်နက်တည်းမှာ သူ့ရဲ့ type ကိုပါ validate လုပ်ဖို့ အထူးသတ်မှတ်ထားပါတယ်။

အဲဒီနောက် type တွေကို validate လုပ်ဖို့ `rawFormData` ကို `CreateInvoice` ထဲ ထည့်ပေးနိုင်ပါတယ်:

/app/lib/actions.ts

```ts
// ...
export async function createInvoice(formData: FormData) {
  const { customerId, amount, status } = CreateInvoice.parse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
}
```

> [!teaching] 📘 Type validation နဲ့ အမျိုးအစား ပြောင်းလဲခြင်း
> **အဓိကအချက်:** Database ထဲ မသိမ်းဆည်းခင် form ကနေ ရလာတဲ့ data တွေဟာ database မှာ မျှော်လင့်ထားတဲ့ data type တွေနဲ့ ကိုက်ညီမှု ရှိမရှိ validate လုပ်ဖို့နဲ့ လိုအပ်တဲ့ type ကို ပြောင်းလဲ (coerce) ပေးဖို့ လိုအပ်ပါတယ်။ ဒီအတွက် TypeScript-first validation library တစ်ခုဖြစ်တဲ့ Zod ကို `actions.ts` ထဲ import လုပ်ပြီး schema သတ်မှတ်ကာ `amount` ကို `string` ကနေ `number` အဖြစ် coerce လုပ်ရင်း `rawFormData` ကို `CreateInvoice` နဲ့ validate လုပ်ပေးရပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Action ထဲမှာ `console.log` ထည့်စစ်ကြည့်ရင် `type="number"` ပါတဲ့ `input` element တွေကနေ ထွက်လာတဲ့ `amount` ဟာ `number` မဟုတ်ဘဲ `string` type ဖြစ်နေတာကို တွေ့ရပါလိမ့်မယ်။ Data type တွေကို ကိုယ်တိုင် manual validate လုပ်လို့ ရပေမယ့် Zod လို type validation library ကို သုံးခြင်းအားဖြင့် အချိန်နဲ့ အားစိုက်ထုတ်မှုကို သက်သာစေပြီး database ထဲ မှားယွင်းတဲ့ format နဲ့ မရောက်သွားအောင် ကာကွယ်နိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Zod schema က type validation နဲ့ coercion နှစ်ခုစလုံးကို အောက်ပါအတိုင်း လုပ်ဆောင်ပေးပါတယ်။
> 1. `actions.ts` ထဲမှာ Zod ကို import လုပ်ပြီး form object ရဲ့ ပုံစံနဲ့ ကိုက်ညီတဲ့ schema တစ်ခု သတ်မှတ်ပါတယ်။
> 2. အဲဒီ schema ထဲမှာ `amount` field ကို `string` ကနေ `number` အဖြစ် အမျိုးအစား ပြောင်းလဲ (coerce) ပေးဖို့နဲ့ တစ်ပြိုင်နက်တည်းမှာ သူ့ရဲ့ type ကိုပါ validate လုပ်ဖို့ အထူးသတ်မှတ်ထားပါတယ်။
> 3. ထုတ်ယူထားတဲ့ `rawFormData` ကို `CreateInvoice` ထဲ ထည့်ပေးလိုက်တဲ့အခါ `formData` ကို database ထဲ မသိမ်းခင် type တွေ မှန်ကန်မှု ရှိမရှိ validate လုပ်ပေးပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာရင်းစစ်ဂိတ်တစ်ခုက စစ်ဆေးရေးစက်လိုပါပဲ။ ဖောင်ပေါ်မှာ စာသားပုံစံနဲ့ ရေးလိုက်တဲ့ ငွေပမာဏကို ကိန်းဂဏန်းအစစ်အဖြစ် ပြောင်းလဲစစ်ဆေးပေးပြီး သတ်မှတ်ထားတဲ့ စည်းမျဉ်း (`schema`) နဲ့ အကုန်ကိုက်ညီမှသာ ဂိုဒေါင် (`database`) ထဲ သိမ်းခွင့်ပြုတာမျိုး ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** `type="number"` ပါတဲ့ `input` element တွေဟာ တကယ်တမ်းမှာ `number` မဟုတ်ဘဲ `string` ကိုပဲ ပြန်ထုတ်ပေးတာကြောင့် coerce နဲ့ validation မလုပ်ဘဲ တိုက်ရိုက်သုံးရင် type မှားယွင်းနိုင်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `actions.ts` ဖိုင်ထဲမှာ Zod ကို import လုပ်ပြီး form schema သတ်မှတ်ကာ `amount` ကို `string` ကနေ `number` အဖြစ် coerce လုပ်တဲ့ code နဲ့ `rawFormData` ကို `CreateInvoice` ထဲ ထည့်စစ်တဲ့ code တွေကို ထည့်သွင်းစမ်းသပ်ကြည့်ပါ။
>
> > [!question]- Form ထဲက `amount` input ဟာ `type="number"` ဖြစ်ပေမယ့် action ထဲမှာ `console.log` ထုတ်ကြည့်ရင် ဘာ data type အဖြစ် တွေ့ရသလဲ။
> > **အဖြေ:** `number` မဟုတ်ဘဲ `string` type အဖြစ် တွေ့ရပါတယ်။ `type="number"` ပါတဲ့ `input` element တွေဟာ တကယ်တမ်းမှာ `string` ကိုပဲ ပြန်ထုတ်ပေးတာကြောင့် ဖြစ်ပါတယ်။

#### တန်ဖိုးတွေကို cents နဲ့ သိမ်းဆည်းခြင်း (Storing values in cents)

JavaScript ရဲ့ floating-point error တွေကို ဖယ်ရှားဖို့နဲ့ ပိုမိုတိကျမှု ရှိစေဖို့အတွက် ငွေကြေးတန်ဖိုးတွေကို database ထဲမှာ cents ယူနစ်နဲ့ သိမ်းဆည်းထားတာက ပုံမှန်အားဖြင့် ကောင်းမွန်တဲ့ အလေ့အကျင့် ဖြစ်ပါတယ်။

Amount ကို cents အဖြစ် ပြောင်းလဲကြရအောင်:

/app/lib/actions.ts

```ts
// ...
export async function createInvoice(formData: FormData) {
  const { customerId, amount, status } = CreateInvoice.parse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
  const amountInCents = amount * 100;
}
```

> [!teaching] 📘 တန်ဖိုးတွေကို cents နဲ့ သိမ်းဆည်းခြင်း
> **အဓိကအချက်:** ငွေကြေးတန်ဖိုး (`amount`) တွေကို database ထဲမှာ တိုက်ရိုက် မသိမ်းဆည်းခင် cents ယူနစ်အဖြစ် ပြောင်းလဲပြီးမှ သိမ်းဆည်းရပါတယ်။ ဒီလိုပြောင်းလဲထားခြင်းက ငွေကြေးကိန်းဂဏန်းတွေမှာ တိကျမှန်ကန်မှု ရှိစေပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** JavaScript မှာ ဒသမဂဏန်းတွေကို တွက်ချက်တဲ့အခါ floating-point error တွေ ဖြစ်ပေါ်တတ်ပါတယ်။ အဲဒီ JavaScript floating-point error တွေကို ဖယ်ရှားပြီး ငွေကြေးတန်ဖိုးတွေမှာ ပိုမိုတိကျမှု ရှိစေဖို့အတွက် ငွေကြေးတန်ဖိုးတွေကို database ထဲမှာ cents နဲ့ သိမ်းဆည်းတာက ကောင်းမွန်တဲ့ အလေ့အကျင့် ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Type validation လုပ်ပြီး ရလာတဲ့ `amount` တန်ဖိုးကို database ထဲ ထည့်မယ့် SQL query မရေးခင်မှာ cents ယူနစ်အဖြစ် တွက်ချက်ပြောင်းလဲပေးပါတယ်။ `[ဖိုင်ပြင်ပ]` ဒေါ်လာပမာဏကို ကိန်းပြည့် cents တန်ဖိုးအဖြစ် ပြောင်းလဲပြီး သိမ်းဆည်းလိုက်တာကြောင့် ဒသမကိန်း တွက်ချက်မှုအမှားတွေကို ရှောင်ရှားနိုင်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ငွေစာရင်းမှတ်တဲ့အခါ ကျပ်နဲ့ ပြား ရောပြီး ဒသမကိန်းတွေနဲ့ တွက်နေရင် ပေါင်းနုတ်တဲ့အခါ တစ်ပြားနှစ်ပြား ကွဲလွဲမှားယွင်းတတ်တာမို့ အားလုံးကို အသေးဆုံးယူနစ်ဖြစ်တဲ့ "ပြား" နဲ့ပဲ တစ်ပြေးညီ တွက်ချက်သိမ်းဆည်းထားသလိုပါပဲ။
>
> **သတိပြုရန်:** ငွေကြေးတန်ဖိုးတွေကို cents ယူနစ်နဲ့ သိမ်းဆည်းထားခြင်း မရှိဘဲ ဒသမကိန်းအတိုင်း JavaScript မှာ တွက်ချက်သိမ်းဆည်းမယ်ဆိုရင် floating-point error တွေ ကြုံတွေ့ရနိုင်ပါတယ်။
>
> > [!question]- ငွေကြေးတန်ဖိုးတွေကို database ထဲမှာ ဘာကြောင့် cents နဲ့ သိမ်းဆည်းသင့်တာလဲ။
> > **အဖြေ:** JavaScript ရဲ့ floating-point error တွေကို ဖယ်ရှားပေးပြီး ငွေကြေးတန်ဖိုးတွေမှာ ပိုမိုတိကျမှု ရှိစေဖို့အတွက် ဖြစ်ပါတယ်။

#### ရက်စွဲအသစ်တွေ ဖန်တီးခြင်း (Creating new dates)

နောက်ဆုံးအနေနဲ့ ငွေတောင်းခံလွှာ ဖန်တီးတဲ့ရက်စွဲအတွက် "YYYY-MM-DD" format နဲ့ ရက်စွဲအသစ်တစ်ခု ဖန်တီးကြရအောင်:

/app/lib/actions.ts

```ts
// ...
export async function createInvoice(formData: FormData) {
  const { customerId, amount, status } = CreateInvoice.parse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
  const amountInCents = amount * 100;
  const date = new Date().toISOString().split('T')[0];
}
```

### 5. Database ထဲသို့ data ထည့်သွင်းခြင်း (5. Inserting the data into your database)

အခု database အတွက် လိုအပ်တဲ့ တန်ဖိုးတွေအားလုံး ရရှိပြီမို့ ငွေတောင်းခံလွှာအသစ်ကို database ထဲ ထည့်သွင်းဖို့ SQL query တစ်ခု ဖန်တီးပြီး variable တွေကို ထည့်ပေးနိုင်ပါပြီ:

/app/lib/actions.ts

```ts
import { z } from 'zod';
import postgres from 'postgres';
 
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });
 
// ...
 
export async function createInvoice(formData: FormData) {
  const { customerId, amount, status } = CreateInvoice.parse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
  const amountInCents = amount * 100;
  const date = new Date().toISOString().split('T')[0];
 
  await sql`
    INSERT INTO invoices (customer_id, amount, status, date)
    VALUES (${customerId}, ${amountInCents}, ${status}, ${date})
  `;
}
```

လောလောဆယ်မှာတော့ error တွေကို ကိုင်တွယ်ဖြေရှင်းခြင်း မလုပ်သေးပါဘူး။ ဒီအကြောင်းကို နောက်အခန်းမှာ ဆွေးနွေးသွားပါမယ်။ အခုလောလောဆယ်တော့ နောက်တစ်ဆင့်ကို ဆက်သွားကြရအောင်။

> [!teaching] 📘 5. Database ထဲသို့ data ထည့်သွင်းခြင်း
> **အဓိကအချက်:** Database အတွက် လိုအပ်တဲ့ တန်ဖိုးတွေအားလုံးကို validate လုပ်ပြီး format ပြင်ဆင်ပြီးပြီဆိုတာနဲ့ SQL query တစ်ခု ဖန်တီးပြီး ငွေတောင်းခံလွှာအသစ်ကို database ထဲ ထည့်သွင်းနိုင်ပါတယ်။ Variable တွေကို SQL query ထဲ ထည့်ပေးလိုက်ရုံနဲ့ server ပေါ်ကနေ database ထဲ တိုက်ရိုက် သိမ်းဆည်းပေးသွားမှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** ရှေ့အဆင့်တွေမှာ data ထုတ်ယူတာ၊ validate လုပ်တာ၊ cents နဲ့ date ပြင်ဆင်တာတွေ လုပ်ခဲ့ပေမယ့် database ထဲ မထည့်သွင်းရသေးရင် အချက်အလက်အသစ်တွေ အမြဲတမ်း သိမ်းဆည်းကျန်ရစ်မှာ မဟုတ်ပါဘူး။ Server Action ဟာ server ပေါ်မှာ အလုပ်လုပ်တာဖြစ်လို့ API endpoint အပိုမလိုဘဲ SQL query သုံးပြီး database ထဲ တိုက်ရိုက် ထည့်သွင်းနိုင်တာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Validate နဲ့ format ပြင်ဆင်ပြီးသား variable တွေကို SQL query ထဲ ထည့်ပေးပြီး database ဆီ ပေးပို့သိမ်းဆည်းပါတယ်။ ဒီအဆင့်မှာတော့ database ထဲ data ထည့်သွင်းမှု အဆင်ပြေတဲ့ အခြေအနေကိုသာ ရေးသားထားပြီး error တွေကို ကိုင်တွယ်ဖြေရှင်းတဲ့ အပိုင်းကို နောက်အခန်းမှ ဆက်လက်လုပ်ဆောင်သွားမှာ ဖြစ်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာရေးတစ်ယောက်က ဖောင်ထဲက အချက်အလက်တွေ မှန်မမှန် စစ်ဆေးပြီး ငွေကြေးယူနစ်နဲ့ ရက်စွဲတွေ ညှိပြီးတဲ့နောက်မှာ နောက်ဆုံးအနေနဲ့ ပင်မစာရင်းစာအုပ်ကြီး (`database`) ထဲမှာ တရားဝင် မှတ်တမ်းတင် ချရေးလိုက်တာနဲ့ တူပါတယ်။
>
> **သတိပြုရန်:** ဒီအဆင့်မှာ error handling ကို မထည့်သွင်းရသေးတာကြောင့် database query မှာ error တစ်စုံတစ်ရာ ဖြစ်ပေါ်လာရင် ကိုင်တွယ်ဖြေရှင်းနိုင်ဦးမှာ မဟုတ်သေးဘဲ နောက်အခန်းမှာမှ ထည့်သွင်းရမှာ ဖြစ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `actions.ts` ထဲမှာ ပြင်ဆင်ပြီးသား variable တွေကို သုံးပြီး database ထဲ ငွေတောင်းခံလွှာအသစ် ထည့်သွင်းမယ့် SQL query code ကို ထည့်သွင်းကြည့်ပါ။
>
> > [!question]- ဒီအဆင့်မှာ database ထဲ data ထည့်တဲ့အခါ ဘယ်အပိုင်းကို လောလောဆယ် မထည့်သွင်းသေးဘဲ နောက်အခန်းမှ ဆွေးနွေးမယ်လို့ ဆိုထားသလဲ။
> > **အဖြေ:** Error တွေကို ကိုင်တွယ်ဖြေရှင်းခြင်း (error handling) အပိုင်းကို လောလောဆယ် မလုပ်သေးဘဲ နောက်အခန်းမှ ဆွေးနွေးသွားမှာ ဖြစ်ပါတယ်။

### 6. Revalidate လုပ်ခြင်းနဲ့ redirect လုပ်ခြင်း (6. Revalidate and redirect)

Next.js မှာ user ရဲ့ browser ထဲက route segment တွေကို အချိန်အတိုင်းအတာတစ်ခုအထိ သိမ်းဆည်းထားပေးတဲ့ client-side router cache တစ်ခု ရှိပါတယ်။ ဒီ cache က [prefetching](https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating#1-prefetching) နဲ့အတူ server ဆီ ပေးပို့ရတဲ့ request အရေအတွက်ကို လျှော့ချပေးရင်း user တွေအနေနဲ့ route တွေကြားမှာ မြန်မြန်ဆန်ဆန် ကူးပြောင်းသွားလာနိုင်အောင် စွမ်းဆောင်ပေးပါတယ်။

Invoices route မှာ ပြသထားတဲ့ data တွေကို update လုပ်နေတာ ဖြစ်တဲ့အတွက် ဒီ cache ကို ရှင်းလင်းပြီး server ဆီ request အသစ်တစ်ခု ပို့ခိုင်း (trigger) ချင်မှာ ဖြစ်ပါတယ်။ ဒါကို Next.js က [`revalidatePath`](https://nextjs.org/docs/app/api-reference/functions/revalidatePath) function နဲ့ လုပ်ဆောင်နိုင်ပါတယ်:

/app/lib/actions.ts

```ts
'use server';
 
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import postgres from 'postgres';
 
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });
 
// ...
 
export async function createInvoice(formData: FormData) {
  const { customerId, amount, status } = CreateInvoice.parse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
  const amountInCents = amount * 100;
  const date = new Date().toISOString().split('T')[0];
 
  await sql`
    INSERT INTO invoices (customer_id, amount, status, date)
    VALUES (${customerId}, ${amountInCents}, ${status}, ${date})
  `;
 
  revalidatePath('/dashboard/invoices');
}
```

Database ကို update လုပ်ပြီးတာနဲ့ `/dashboard/invoices` path ကို revalidate လုပ်သွားမှာဖြစ်ပြီး server ကနေ data အသစ်တွေကို ပြန်လည် fetch လုပ်ပေးမှာ ဖြစ်ပါတယ်။

ဒီအချိန်မှာ user ကို `/dashboard/invoices` page ဆီ ပြန်လည် redirect လုပ်ပေးချင်မှာလည်း ဖြစ်ပါတယ်။ ဒါကို Next.js က [`redirect`](https://nextjs.org/docs/app/api-reference/functions/redirect) function နဲ့ လုပ်ဆောင်နိုင်ပါတယ်:

/app/lib/actions.ts

```ts
'use server';
 
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import postgres from 'postgres';
 
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });
 
// ...
 
export async function createInvoice(formData: FormData) {
  // ...
 
  revalidatePath('/dashboard/invoices');
  redirect('/dashboard/invoices');
}
```

ဂုဏ်ယူပါတယ်! ပထမဆုံး Server Action ကို အောင်မြင်စွာ တည်ဆောက်ပြီးသွားပါပြီ။ ငွေတောင်းခံလွှာအသစ်တစ်စောင် ထပ်ထည့်ပြီး စမ်းသပ်ကြည့်ပါ၊ အားလုံး မှန်မှန်ကန်ကန် အလုပ်လုပ်တယ်ဆိုရင်:

1. Submit လုပ်လိုက်တဲ့အခါ `/dashboard/invoices` route ဆီကို redirect လုပ်သွားသင့်ပါတယ်။
2. ငွေတောင်းခံလွှာအသစ်ကို table ရဲ့ ထိပ်ဆုံးမှာ မြင်တွေ့ရသင့်ပါတယ်။

> [!teaching] 📘 6. Revalidate လုပ်ခြင်းနဲ့ redirect လုပ်ခြင်း
> **အဓိကအချက်:** Database ကို update လုပ်ပြီးတဲ့အခါ browser ထဲက client-side router cache ကို ရှင်းလင်းပြီး server ကနေ data အသစ် ပြန်လည် fetch လုပ်ဖို့ Next.js ရဲ့ `revalidatePath` function ကို ခေါ်သုံးရပါတယ်။ ပြီးတဲ့နောက် user ကို `/dashboard/invoices` page ဆီ ပြန်ပို့ပေးဖို့ `redirect` function ကို ခေါ်သုံးရပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Next.js မှာ prefetching နဲ့အတူ route segment တွေကို user ရဲ့ browser ထဲ အချိန်အတိုင်းအတာတစ်ခုအထိ သိမ်းဆည်းထားပေးတဲ့ client-side router cache ရှိပါတယ်။ ဒီ cache က route တွေကြား မြန်မြန်သွားလာနိုင်စေပြီး server request အရေအတွက်ကို လျှော့ချပေးပေမယ့် invoices route ထဲက data တွေကို အသစ်ပြောင်းလိုက်ချိန်မှာတော့ cache အဟောင်းကို ရှင်းလင်းပြီး server ဆီ request အသစ် ပို့ခိုင်းမှသာ data အသစ်တွေ ပေါ်လာမှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Database ထဲ ငွေတောင်းခံလွှာအသစ် ထည့်ပြီးတဲ့နောက် `revalidatePath` နဲ့ `redirect` တို့က အောက်ပါအတိုင်း ဆက်တိုက် အလုပ်လုပ်ပါတယ်။
> 1. Database ကို update လုပ်ပြီးတာနဲ့ `revalidatePath` ကို ခေါ်လိုက်ခြင်းအားဖြင့် `/dashboard/invoices` path ကို revalidate လုပ်ပြီး client cache ကို ရှင်းလင်းကာ server ကနေ fresh data တွေကို ပြန်လည် fetch လုပ်ပေးပါတယ်။
> 2. အဲဒီနောက် `redirect` function ကို ခေါ်သုံးပြီး user ကို `/dashboard/invoices` page ဆီ ပြန်လည် redirect လုပ်ပေးပါတယ်။
> 3. အားလုံး မှန်မှန်ကန်ကန် အလုပ်လုပ်ရင် form submit လုပ်လိုက်တာနဲ့ `/dashboard/invoices` route ဆီ ရောက်သွားပြီး ငွေတောင်းခံလွှာအသစ်ကို table ရဲ့ ထိပ်ဆုံးမှာ မြင်တွေ့ရမှာ ဖြစ်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဖုန်းထဲက သတင်း app တစ်ခုမှာ ကိုယ်တိုင် ပို့စ်အသစ်တင်လိုက်ပြီးတဲ့နောက် မူလစာမျက်နှာဆီ အလိုအလျောက် ပြန်ပို့ပေး (`redirect`) ရုံသာမက စာမျက်နှာကိုပါ တစ်ခါတည်း refresh (`revalidatePath`) လုပ်ပေးလိုက်တာကြောင့် ကိုယ်တင်လိုက်တဲ့ ပို့စ်အသစ် ထိပ်ဆုံးမှာ ချက်ချင်းပေါ်နေသလိုပါပဲ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `actions.ts` ထဲမှာ `revalidatePath` နဲ့ `redirect` တို့ကို ထည့်သွင်းပြီးနောက် `/dashboard/invoices/create` ကနေ ငွေတောင်းခံလွှာအသစ်တစ်စောင် ထပ်ထည့်စမ်းသပ်ကြည့်ပါ။ Submit လုပ်ပြီးတာနဲ့ `/dashboard/invoices` ဆီ redirect ဖြစ်သွားပြီး table ထိပ်ဆုံးမှာ ငွေတောင်းခံလွှာအသစ် ပေါ်မပေါ် စစ်ဆေးပါ။
>
> > [!question]- Client-side router cache က ဘာအကျိုးကျေးဇူး ပေးသလဲ၊ ပြီးတော့ data အသစ် ထည့်ပြီးချိန်မှာ ဘာကြောင့် `revalidatePath` ခေါ်ဖို့ လိုအပ်တာလဲ။
> > **အဖြေ:** Client-side router cache က prefetching နဲ့အတူ user တွေ route တွေကြား မြန်မြန်ဆန်ဆန် ကူးပြောင်းသွားလာနိုင်စေပြီး server request အရေအတွက်ကို လျှော့ချပေးပါတယ်။ ဒါပေမယ့် invoices route ထဲက data တွေကို update လုပ်တဲ့အခါ အဲဒီ cache ကို ရှင်းလင်းပြီး server ကနေ fresh data တွေ ပြန်လည် fetch လုပ်ဖို့ `revalidatePath` ကို ခေါ်သုံးရတာ ဖြစ်ပါတယ်။

## ငွေတောင်းခံလွှာတစ်စောင်ကို update လုပ်ခြင်း (Updating an invoice)

ငွေတောင်းခံလွှာ update လုပ်တဲ့ form ဟာ ငွေတောင်းခံလွှာ ဖန်တီးတဲ့ form နဲ့ ဆင်တူပေမယ့် database ထဲက record ကို update လုပ်ဖို့အတွက် ငွေတောင်းခံလွှာရဲ့ `id` ကို ထည့်ပေးရမှာကတော့ ကွဲပြားပါတယ်။ ငွေတောင်းခံလွှာ `id` ကို ဘယ်လို ရယူပြီး ထည့်ပေးရမလဲဆိုတာ ကြည့်ကြရအောင်။

ငွေတောင်းခံလွှာတစ်စောင်ကို update လုပ်ဖို့အတွက် လုပ်ဆောင်ရမယ့် အဆင့်တွေကတော့:

1. ငွေတောင်းခံလွှာ `id` နဲ့ dynamic route segment အသစ်တစ်ခု ဖန်တီးပါ။
2. Page params ကနေ ငွေတောင်းခံလွှာ `id` ကို ဖတ်ယူပါ။
3. Database ထဲက သက်ဆိုင်ရာ ငွေတောင်းခံလွှာကို fetch လုပ်ပါ။
4. ငွေတောင်းခံလွှာ data တွေနဲ့ form ထဲမှာ ကြိုတင်ဖြည့်သွင်း (pre-populate) ထားပါ။
5. Database ထဲက ငွေတောင်းခံလွှာ data တွေကို update လုပ်ပါ။

### 1. ငွေတောင်းခံလွှာ `id` နဲ့ Dynamic Route Segment တစ်ခု ဖန်တီးခြင်း (1. Create a Dynamic Route Segment with the invoice `id`)

Segment နာမည် အတိအကျကို ကြိုမသိထားဘဲ data အပေါ် အခြေခံပြီး route တွေ ဖန်တီးချင်တဲ့အခါ Next.js က [Dynamic Route Segments](https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes) တွေကို ဖန်တီးခွင့်ပေးထားပါတယ်။ အဲဒါတွေက blog post ခေါင်းစဉ်တွေ၊ product page တွေ စသည်ဖြင့် ဖြစ်နိုင်ပါတယ်။ Folder နာမည်ကို လေးထောင့်ကွင်း (square brackets) ထဲ ထည့်ရေးခြင်းအားဖြင့် dynamic route segment တွေကို ဖန်တီးနိုင်ပါတယ်။ ဥပမာအနေနဲ့ `[id]`၊ `[post]` ဒါမှမဟုတ် `[slug]` တို့ ဖြစ်ပါတယ်။

`/invoices` folder ထဲမှာ `[id]` လို့ခေါ်တဲ့ dynamic route အသစ်တစ်ခု ဖန်တီးပြီး အဲဒီအထဲမှာ `page.tsx` ဖိုင်ပါတဲ့ `edit` လို့ခေါ်တဲ့ route အသစ်တစ်ခု ထပ်ဖန်တီးပါ။ ဖိုင်ဖွဲ့စည်းပုံ (file structure) က အောက်ပါအတိုင်း ဖြစ်သင့်ပါတယ်:

![Invoices folder ထဲမှာ ထပ်ဆင့်ထည့်ထားတဲ့ [id] folder နဲ့ အဲဒီအထဲမှာ edit folder ရှိနေပုံ](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fedit-invoice-route.png&w=3840&q=75)

`<Table>` component ထဲမှာ table record တွေကနေ ငွေတောင်းခံလွှာရဲ့ `id` ကို လက်ခံရယူတဲ့ `<UpdateInvoice />` button တစ်ခု ရှိနေတာကို သတိထားမိပါလိမ့်မယ်။

/app/ui/invoices/table.tsx

```tsx
export default async function InvoicesTable({
  query,
  currentPage,
}: {
  query: string;
  currentPage: number;
}) {
  return (
    // ...
    <td className="flex justify-end gap-2 whitespace-nowrap px-6 py-4 text-sm">
      <UpdateInvoice id={invoice.id} />
      <DeleteInvoice id={invoice.id} />
    </td>
    // ...
  );
}
```

`<UpdateInvoice />` component ဆီ သွားပြီး `id` prop ကို လက်ခံနိုင်အောင် `Link` ရဲ့ `href` ကို update လုပ်ပါ။ Dynamic route segment တစ်ခုဆီ ချိတ်ဆက်ဖို့ template literals တွေကို သုံးနိုင်ပါတယ်:

/app/ui/invoices/buttons.tsx

```tsx
import { PencilIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
 
// ...
 
export function UpdateInvoice({ id }: { id: string }) {
  return (
    <Link
      href={`/dashboard/invoices/${id}/edit`}
      className="rounded-md border p-2 hover:bg-gray-100"
    >
      <PencilIcon className="w-5" />
    </Link>
  );
}
```

> [!teaching] 📘 1. ငွေတောင်းခံလွှာ `id` နဲ့ Dynamic Route Segment တစ်ခု ဖန်တီးခြင်း
> **အဓိကအချက်:** ငွေတောင်းခံလွှာတစ်စောင်ချင်းစီကို edit လုပ်နိုင်ဖို့ `/invoices` folder ထဲမှာ `[id]` ဆိုတဲ့ dynamic route segment နဲ့ အဲဒီအထဲမှာ `page.tsx` ဖိုင်ပါတဲ့ `edit` route ကို ဖန်တီးရပါတယ်။ ပြီးရင် `<Table>` ထဲက ငွေတောင်းခံလွှာ `id` ကို လက်ခံရယူတဲ့ `<UpdateInvoice />` component ထဲမှာ template literals သုံးပြီး `Link` ရဲ့ `href` ကို dynamic route segment ဆီ ချိတ်ဆက်ပေးရပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Segment နာမည် အတိအကျကို ကြိုမသိထားဘဲ data အပေါ် အခြေခံပြီး blog post ခေါင်းစဉ်တွေ၊ product page တွေ ဒါမှမဟုတ် ငွေတောင်းခံလွှာ `id` တွေအတွက် route တွေ ဖန်တီးချင်တဲ့အခါ Dynamic Route Segments တွေ လိုအပ်ပါတယ်။ ငွေတောင်းခံလွှာတိုင်းမှာ သီးခြား `id` ရှိနေတာကြောင့် `[id]` folder ကို သုံးမှသာ ဘယ်ငွေတောင်းခံလွှာရဲ့ edit button ကို နှိပ်နှိပ် သက်ဆိုင်ရာ edit page ဆီ တိကျစွာ ချိတ်ဆက်သွားနိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Folder နာမည်ကို လေးထောင့်ကွင်း ထည့်ရေးခြင်းနဲ့ `Link` ကို template literals နဲ့ update လုပ်ခြင်းအားဖြင့် dynamic route ချိတ်ဆက်မှုကို တည်ဆောက်ပါတယ်။
> 1. `/invoices` folder ထဲမှာ folder နာမည်ကို လေးထောင့်ကွင်း (square brackets) ထဲ ထည့်ရေးပြီး `[id]` dynamic route ကို ဖန်တီးကာ အဲဒီအထဲမှာ `page.tsx` ဖိုင်ပါတဲ့ `edit` folder ကို ထပ်ထည့်ပါ။
> 2. `<Table>` component ထဲက table record တွေကနေ ငွေတောင်းခံလွှာရဲ့ `id` ကို `<UpdateInvoice />` button က လက်ခံရယူပါတယ်။
> 3. `buttons.tsx` ထဲက `<UpdateInvoice />` component မှာ `Link` ရဲ့ `href` ကို `id` prop လက်ခံနိုင်အောင် template literals သုံးပြီး dynamic route segment ဆီ ချိတ်ဆက်ပေးပါ။
>
> ```mermaid
> flowchart LR
>     A["/invoices/"] --> B["/[id]/"]
>     B --> C["/edit/"]
>     C --> D["page.tsx"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဟိုတယ်တစ်ခုမှာ အခန်းနံပါတ်တိုင်းအတွက် သီးသန့်လမ်းညွှန်စာရွက် ထုတ်မထားဘဲ "အခန်း `[id]` / ပြင်ဆင်ရန်" ဆိုတဲ့ ပုံစံခွက်တစ်ခုပဲ သတ်မှတ်ထားသလိုပါပဲ။ ဘယ်အခန်းရဲ့ ခလုတ်ကို နှိပ်နှိပ် အဲဒီအခန်းနံပါတ်က `[id]` နေရာမှာ ဝင်သွားပြီး သက်ဆိုင်ရာ ပြင်ဆင်ရေးစာမျက်နှာဆီ တိုက်ရိုက် ချိတ်ဆက်ပေးသွားတာ ဖြစ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/invoices` folder ထဲမှာ `[id]/edit/page.tsx` folder နဲ့ ဖိုင်ဖွဲ့စည်းပုံကို ဖန်တီးပါ။ ပြီးရင် `buttons.tsx` ထဲက `<UpdateInvoice />` component ဆီ သွားပြီး template literals သုံးကာ `Link` ရဲ့ `href` ကို `id` prop နဲ့ ချိတ်ဆက်ကြည့်ပါ။
>
> > [!question]- Dynamic route segment တွေကို ဖန်တီးဖို့ Next.js မှာ folder နာမည်ကို ဘယ်လို ပုံစံနဲ့ ရေးသားရသလဲ။
> > **အဖြေ:** Folder နာမည်ကို လေးထောင့်ကွင်း (square brackets) ထဲ ထည့်ရေးပြီး ဖန်တီးရပါတယ်။ ဥပမာ `[id]`၊ `[post]` ဒါမှမဟုတ် `[slug]` တို့ ဖြစ်ပါတယ်။

### 2. Page `params` ကနေ ငွေတောင်းခံလွှာ `id` ကို ဖတ်ယူခြင်း (2. Read the invoice `id` from page `params`)

`<Page>` component ဆီ ပြန်သွားပြီး အောက်ပါ code ကို paste လုပ်ပါ:

/app/dashboard/invoices/[id]/edit/page.tsx

```tsx
import Form from '@/app/ui/invoices/edit-form';
import Breadcrumbs from '@/app/ui/invoices/breadcrumbs';
import { fetchCustomers } from '@/app/lib/data';
 
export default async function Page() {
  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Invoices', href: '/dashboard/invoices' },
          {
            label: 'Edit Invoice',
            href: `/dashboard/invoices/${id}/edit`,
            active: true,
          },
        ]}
      />
      <Form invoice={invoice} customers={customers} />
    </main>
  );
}
```

(`edit-form.tsx` ဖိုင်ကနေ) မတူညီတဲ့ form တစ်ခုကို import လုပ်ထားတာကလွဲရင် `/create` ငွေတောင်းခံလွှာ page နဲ့ ဆင်တူနေတာကို သတိထားမိပါလိမ့်မယ်။ ဒီ form ထဲမှာ customer ရဲ့ နာမည်၊ ငွေတောင်းခံလွှာ ပမာဏနဲ့ status တို့အတွက် `defaultValue` နဲ့ **ကြိုတင်ဖြည့်သွင်းထား**သင့်ပါတယ်။ Form field တွေကို ကြိုတင်ဖြည့်သွင်းဖို့ `id` ကို သုံးပြီး သက်ဆိုင်ရာ ငွေတောင်းခံလွှာကို fetch လုပ်ဖို့ လိုအပ်ပါတယ်။

`searchParams` အပြင် page component တွေက `id` ကို ရယူအသုံးပြုနိုင်တဲ့ `params` လို့ခေါ်တဲ့ prop တစ်ခုကိုလည်း လက်ခံပါတယ်။ `<Page>` component ကို အဲဒီ prop လက်ခံနိုင်အောင် update လုပ်ပါ:

/app/dashboard/invoices/[id]/edit/page.tsx

```tsx
import Form from '@/app/ui/invoices/edit-form';
import Breadcrumbs from '@/app/ui/invoices/breadcrumbs';
import { fetchCustomers } from '@/app/lib/data';
 
export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = params.id;
  // ...
}
```

> [!teaching] 📘 2. Page `params` ကနေ ငွေတောင်းခံလွှာ `id` ကို ဖတ်ယူခြင်း
> **အဓိကအချက်:** Edit စာမျက်နှာရဲ့ `<Page>` component ဟာ `/create` page နဲ့ ဆင်တူပေမယ့် `edit-form.tsx` ဖိုင်က form ကို import လုပ်ထားပြီး customer နာမည်၊ ငွေတောင်းခံလွှာ ပမာဏနဲ့ status တို့ကို `defaultValue` နဲ့ **ကြိုတင်ဖြည့်သွင်းထား** (pre-populate) ရမှာ ဖြစ်ပါတယ်။ အဲဒီ form field တွေကို ကြိုတင်ဖြည့်သွင်းနိုင်ဖို့ page component တွေ လက်ခံတဲ့ `params` prop ကနေ `id` ကို ဖတ်ယူရပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** ငွေတောင်းခံလွှာတစ်စောင်ကို ပြင်ဆင်တဲ့အခါ user က မူလအချက်အလက်တွေကို မြင်တွေ့ပြီးမှ လိုချင်တဲ့နေရာကို ပြင်နိုင်ဖို့ form ထဲမှာ `defaultValue` တွေ ကြိုဖြည့်ထားပေးဖို့ လိုအပ်ပါတယ်။ ဘယ်ငွေတောင်းခံလွှာရဲ့ အချက်အလက်ကို database ကနေ fetch လုပ်ရမလဲဆိုတာ သိနိုင်ဖို့ page component ရဲ့ `params` prop ကနေ URL ထဲက `id` ကို ဖတ်ယူရတာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** `edit/page.tsx` ထဲက `<Page>` component ဟာ `params` prop ကနေ `id` ကို အောက်ပါအတိုင်း ရယူပါတယ်။
> 1. `/app/dashboard/invoices/[id]/edit/page.tsx` ထဲမှာ `edit-form.tsx` က form ကို သုံးတဲ့ `<Page>` component code ကို ထည့်သွင်းပါ။
> 2. Page component တွေဟာ `searchParams` အပြင် `params` လို့ခေါ်တဲ့ prop တစ်ခုကိုလည်း လက်ခံနိုင်တာကြောင့် `<Page>` component ကို `params` prop လက်ခံနိုင်အောင် update လုပ်ပါ။
> 3. အဲဒီ `params` prop ကနေတစ်ဆင့် URL ထဲက `id` ကို ဖတ်ယူပြီး သက်ဆိုင်ရာ ငွေတောင်းခံလွှာကို fetch လုပ်ရာမှာ အသုံးပြုပါ။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဆေးခန်းမှာ လူနာတစ်ယောက်က ကိုယ်ရေးအချက်အလက် ပြင်ချင်လို့ ဖောင်တောင်းတဲ့အခါ ကောင်တာစာရေးက လူနာနံပါတ် (`params` ထဲက `id`) ကို ကြည့်ပြီး မူလအချက်အလက်တွေကို ဖောင်ပေါ်မှာ ကြိုတင်ဖြည့်ပေး (`pre-populate`) လိုက်သလိုပါပဲ။ ဒါမှ လူနာက ပြင်ချင်တဲ့ အကွက်ကိုပဲ ပြင်ရုံ ဖြစ်သွားပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/dashboard/invoices/[id]/edit/page.tsx` ဖိုင်ထဲမှာ `<Page>` component code ကို ထည့်သွင်းပြီး `params` prop ကို လက်ခံကာ `id` ကို ဖတ်ယူနိုင်အောင် update လုပ်ကြည့်ပါ။
>
> > [!question]- Page component တွေမှာ `searchParams` အပြင် `id` ကို ရယူအသုံးပြုနိုင်ဖို့ ဘယ် prop ကို လက်ခံနိုင်သလဲ။
> > **အဖြေ:** `params` လို့ခေါ်တဲ့ prop ကို လက်ခံပြီး `id` ကို ရယူအသုံးပြုနိုင်ပါတယ်။

### 3. သက်ဆိုင်ရာ ငွေတောင်းခံလွှာကို fetch လုပ်ခြင်း (3. Fetch the specific invoice)

အဲဒီနောက်:

- `fetchInvoiceById` လို့ခေါ်တဲ့ function အသစ်တစ်ခုကို import လုပ်ပြီး `id` ကို argument တစ်ခုအဖြစ် ထည့်ပေးပါ။
- Dropdown အတွက် customer နာမည်တွေကို fetch လုပ်ဖို့ `fetchCustomers` ကို import လုပ်ပါ။

ငွေတောင်းခံလွှာနဲ့ customer တွေ နှစ်ခုစလုံးကို တစ်ပြိုင်နက်တည်း (in parallel) fetch လုပ်ဖို့ `Promise.all` ကို သုံးနိုင်ပါတယ်:

/dashboard/invoices/[id]/edit/page.tsx

```tsx
import Form from '@/app/ui/invoices/edit-form';
import Breadcrumbs from '@/app/ui/invoices/breadcrumbs';
import { fetchInvoiceById, fetchCustomers } from '@/app/lib/data';
 
export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = params.id;
  const [invoice, customers] = await Promise.all([
    fetchInvoiceById(id),
    fetchCustomers(),
  ]);
  // ...
}
```

`invoice` ဟာ `undefined` ဖြစ်နိုင်ခြေ ရှိနေတာကြောင့် terminal ထဲမှာ `invoice` prop အတွက် ယာယီ TypeScript error တစ်ခုကို မြင်တွေ့ရပါလိမ့်မယ်။ လောလောဆယ် ဒါကို စိတ်မပူပါနဲ့၊ နောက်အခန်းမှာ error handling ထည့်သွင်းတဲ့အခါ ဖြေရှင်းသွားမှာ ဖြစ်ပါတယ်။

ကောင်းပါပြီ! အခု အားလုံး မှန်မှန်ကန်ကန် ချိတ်ဆက်ပြီးမပြီး စမ်းသပ်ကြည့်ကြရအောင်။ [http://localhost:3000/dashboard/invoices](http://localhost:3000/dashboard/invoices) ဆီ သွားပြီး ငွေတောင်းခံလွှာတစ်စောင်ကို ပြင်ဆင် (edit) ဖို့ ခဲတံ (Pencil) icon ပေါ် click နှိပ်ပါ။ Page ပြောင်းသွားပြီးတဲ့နောက် ငွေတောင်းခံလွှာ အသေးစိတ်အချက်အလက်တွေနဲ့ ကြိုတင်ဖြည့်သွင်းထားတဲ့ form တစ်ခုကို မြင်တွေ့ရမှာ ဖြစ်ပါတယ်:

![breadcrumbs နဲ့ form ပါဝင်တဲ့ Edit invoices page](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fedit-invoice-page.png&w=1920&q=75)

URL လိပ်စာဟာလည်း အခုလို `id` တစ်ခုနဲ့ update ဖြစ်သွားသင့်ပါတယ်: `http://localhost:3000/dashboard/invoice/uuid/edit`

> **UUID တွေ vs. Auto-incrementing Key တွေ**
> 
> တစ်ခုချင်းတိုးသွားတဲ့ key တွေ (ဥပမာ 1၊ 2၊ 3 စသည်ဖြင့်) အစား UUID တွေကို အသုံးပြုထားပါတယ်။ ဒီလိုသုံးတာက URL ကို ပိုရှည်စေပေမယ့် UUID တွေက ID ချင်း ထပ်တာ (ID collision) ဖြစ်နိုင်ခြေကို ဖယ်ရှားပေးပြီး တစ်ကမ္ဘာလုံးအတိုင်းအတာနဲ့ တစ်ခုတည်းသာ ရှိစေ (globally unique) တဲ့အပြင် enumeration attack တွေ ဖြစ်နိုင်ခြေကိုပါ လျှော့ချပေးတာမို့ database အကြီးစားတွေအတွက် အသင့်တော်ဆုံး ဖြစ်စေပါတယ်။
> 
> ဒါပေမယ့် ပိုမိုသပ်ရပ်ရှင်းလင်းတဲ့ URL တွေကို ပိုနှစ်သက်တယ်ဆိုရင်တော့ auto-incrementing key တွေကို သုံးဖို့ ပိုကြိုက်ကောင်း ကြိုက်နိုင်ပါတယ်။

> [!teaching] 📘 3. သက်ဆိုင်ရာ ငွေတောင်းခံလွှာကို fetch လုပ်ခြင်း
> **အဓိကအချက်:** Edit form ထဲမှာ ကြိုတင်ဖြည့်သွင်းဖို့ `fetchInvoiceById` ထဲကို `id` ကို argument အဖြစ် ထည့်ပြီး fetch လုပ်ရသလို dropdown အတွက် customer နာမည်တွေ ရဖို့ `fetchCustomers` ကိုလည်း import လုပ်ပြီး `Promise.all` သုံးကာ နှစ်ခုစလုံးကို တစ်ပြိုင်နက်တည်း (in parallel) fetch လုပ်ရပါတယ်။ Browser ကနေ ခဲတံ (Pencil) icon ကို နှိပ်စမ်းကြည့်ရင် UUID ပါတဲ့ URL ဆီ ရောက်သွားပြီး အချက်အလက် ကြိုဖြည့်ပြီးသား form ကို မြင်ရမှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Edit form မှာ ရွေးချယ်စရာ customer စာရင်းအားလုံးနဲ့ ပြင်ဆင်မယ့် ငွေတောင်းခံလွှာ တစ်စောင်တည်းရဲ့ အချက်အလက် နှစ်မျိုးစလုံး လိုအပ်တာကြောင့် `Promise.all` နဲ့ ပြိုင်တူ fetch လုပ်တာက ပိုမိုထိရောက်စေပါတယ်။ ဒါ့အပြင် URL ထဲက `id` နေရာမှာ 1၊ 2၊ 3 လို တစ်ခုချင်းတိုးသွားတဲ့ key တွေအစား UUID တွေ သုံးထားခြင်းက ID ချင်း ထပ်တာ (ID collision) ကို ဖယ်ရှားပေးပြီး enumeration attack ဖြစ်နိုင်ခြေကို လျှော့ချပေးတာမို့ database အကြီးစားတွေအတွက် အသင့်တော်ဆုံး ဖြစ်စေပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** `[id]/edit/page.tsx` ထဲမှာ data fetching နဲ့ UUID URL တို့က အောက်ပါအတိုင်း အလုပ်လုပ်ပါတယ်။
> 1. `fetchInvoiceById` ကို import လုပ်ပြီး `id` ကို argument အဖြစ် ထည့်ပေးကာ `fetchCustomers` ကိုလည်း dropdown အတွက် import လုပ်ပါ။
> 2. `Promise.all` ကို သုံးပြီး ငွေတောင်းခံလွှာနဲ့ customer တွေ နှစ်ခုစလုံးကို တစ်ပြိုင်နက်တည်း (in parallel) fetch လုပ်ပါ။
> 3. Browser မှာ `/dashboard/invoices` ကနေ ခဲတံ (Pencil) icon ပေါ် click နှိပ်လိုက်တဲ့အခါ `http://localhost:3000/dashboard/invoice/uuid/edit` လို UUID ပါတဲ့ URL ဆီ ပြောင်းသွားပြီး ငွေတောင်းခံလွှာ အသေးစိတ်တွေ ကြိုတင်ဖြည့်သွင်းထားတဲ့ form ကို မြင်တွေ့ရပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင်မှာ ဟင်းပွဲနှစ်မျိုးကို တစ်ပွဲပြီးမှ တစ်ပွဲ မချက်ဘဲ တစ်ပြိုင်တည်း ချက်ပြုတ် (`Promise.all`) လိုက်သလိုပါပဲ။ UUID သုံးတာကျတော့ သော့နံပါတ်ကို 1၊ 2၊ 3 လို့ အစဉ်လိုက် မပေးဘဲ တစ်ကမ္ဘာလုံးမှာ တစ်ခုတည်းသာ ရှိတဲ့ ရှုပ်ထွေးရှည်လျားတဲ့ ကုဒ်နံပါတ် ပေးထားတာမို့ သူများက နံပါတ်အစဉ်လိုက် ခန့်မှန်းတိုက်ခိုက်တာ (`enumeration attack`) မျိုး လုပ်ရခက်သွားစေပါတယ်။
>
> **သတိပြုရန်:** `invoice` ဟာ `undefined` ဖြစ်နိုင်ခြေ ရှိနေတာကြောင့် terminal ထဲမှာ `invoice` prop အတွက် ယာယီ TypeScript error တစ်ခု ပေါ်နေမှာဖြစ်ပေမယ့် နောက်အခန်းမှာ error handling ထည့်သွင်းတဲ့အခါ ဖြေရှင်းသွားမှာမို့ လောလောဆယ် စိတ်မပူပါနဲ့။ ဒါ့အပြင် UUID တွေဟာ URL ကို ပိုရှည်စေတာကြောင့် သပ်ရပ်တိုတောင်းတဲ့ URL တွေကို ပိုကြိုက်ရင် auto-incrementing key တွေကို ပိုနှစ်သက်ကောင်း နှစ်သက်နိုင်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/dashboard/invoices/[id]/edit/page.tsx` မှာ `fetchInvoiceById` နဲ့ `fetchCustomers` ကို `Promise.all` နဲ့ ခေါ်သုံးကြည့်ပါ။ ပြီးရင် `[http://localhost:3000/dashboard/invoices](http://localhost:3000/dashboard/invoices)` ဆီ သွားပြီး ခဲတံ (Pencil) icon ကို နှိပ်ကာ URL ထဲက `id` နဲ့ form ထဲက ကြိုတင်ဖြည့်ထားတဲ့ အချက်အလက်တွေကို စစ်ဆေးကြည့်ပါ။
>
> > [!question]- Auto-incrementing key တွေအစား UUID တွေကို အသုံးပြုခြင်းရဲ့ အားသာချက်တွေက ဘာတွေလဲ။
> > **အဖြေ:** UUID တွေက URL ကို ပိုရှည်စေပေမယ့် ID ချင်း ထပ်တာ (ID collision) ဖြစ်နိုင်ခြေကို ဖယ်ရှားပေးခြင်း၊ တစ်ကမ္ဘာလုံးအတိုင်းအတာနဲ့ တစ်ခုတည်းသာ ရှိစေ (globally unique) ခြင်းနဲ့ enumeration attack တွေ ဖြစ်နိုင်ခြေကို လျှော့ချပေးခြင်းစတဲ့ အားသာချက်တွေ ရှိတာကြောင့် database အကြီးစားတွေအတွက် အသင့်တော်ဆုံး ဖြစ်စေပါတယ်။

### 4. Server Action ဆီ `id` ထည့်ပေးခြင်း (4. Pass the `id` to the Server Action)

နောက်ဆုံးအနေနဲ့ database ထဲက မှန်ကန်တဲ့ record ကို update လုပ်နိုင်ဖို့ Server Action ဆီ `id` ကို ထည့်ပေးချင်မှာ ဖြစ်ပါတယ်။ အခုလိုမျိုး `id` ကို argument အဖြစ် **ထည့်ပေးလို့ မရပါဘူး**:

/app/ui/invoices/edit-form.tsx

```tsx
// Passing an id as argument won't work
<form action={updateInvoice(id)}>
```

အဲဒီအစား JS ရဲ့ `bind` ကို သုံးပြီး Server Action ဆီ `id` ကို ထည့်ပေးနိုင်ပါတယ်။ ဒါက Server Action ဆီ ထည့်ပေးလိုက်တဲ့ ဘယ်တန်ဖိုးကိုမဆို encode လုပ်ပေးထားမှာ သေချာစေပါတယ်။

/app/ui/invoices/edit-form.tsx

```tsx
// ...
import { updateInvoice } from '@/app/lib/actions';
 
export default function EditInvoiceForm({
  invoice,
  customers,
}: {
  invoice: InvoiceForm;
  customers: CustomerField[];
}) {
  const updateInvoiceWithId = updateInvoice.bind(null, invoice.id);
 
  return <form action={updateInvoiceWithId}>{/* ... */}</form>;
}
```

> **မှတ်ချက်:** Form ထဲမှာ hidden input field တစ်ခု သုံးတာလည်း အလုပ်ဖြစ်ပါတယ် (ဥပမာ `<input type="hidden" name="id" value={invoice.id} />`)။ ဒါပေမယ့် အဲဒီတန်ဖိုးတွေက HTML source ထဲမှာ စာသားအပြည့်အစုံအတိုင်း ပေါ်နေမှာဖြစ်လို့ အရေးကြီးတဲ့ လျှို့ဝှက် data (sensitive data) တွေအတွက်တော့ မသင့်တော်ပါဘူး။

အဲဒီနောက် `actions.ts` ဖိုင်ထဲမှာ `updateInvoice` ဆိုတဲ့ action အသစ်တစ်ခု ဖန်တီးပါ:

/app/lib/actions.ts

```ts
// Use Zod to update the expected types
const UpdateInvoice = FormSchema.omit({ id: true, date: true });
 
// ...
 
export async function updateInvoice(id: string, formData: FormData) {
  const { customerId, amount, status } = UpdateInvoice.parse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
 
  const amountInCents = amount * 100;
 
  await sql`
    UPDATE invoices
    SET customer_id = ${customerId}, amount = ${amountInCents}, status = ${status}
    WHERE id = ${id}
  `;
 
  revalidatePath('/dashboard/invoices');
  redirect('/dashboard/invoices');
}
```

`createInvoice` action နဲ့ ဆင်တူစွာပဲ ဒီနေရာမှာ:

1. `formData` ကနေ data တွေကို ထုတ်ယူနေပါတယ်။
2. Zod နဲ့ type တွေကို validate လုပ်နေပါတယ်။
3. Amount ကို cents အဖြစ် ပြောင်းလဲနေပါတယ်။
4. SQL query ဆီ variable တွေကို ထည့်ပေးနေပါတယ်။
5. Client cache ကို ရှင်းလင်းပြီး server request အသစ်တစ်ခု ပို့ဖို့ `revalidatePath` ကို ခေါ်သုံးနေပါတယ်။
6. User ကို invoices page ဆီ redirect လုပ်ပေးဖို့ `redirect` ကို ခေါ်သုံးနေပါတယ်။

ငွေတောင်းခံလွှာတစ်စောင်ကို ပြင်ဆင် (edit) ပြီး စမ်းသပ်ကြည့်ပါ။ Form ကို submit လုပ်ပြီးတဲ့အခါ invoices page ဆီ redirect လုပ်သွားသင့်ပြီး အဲဒီငွေတောင်းခံလွှာလည်း update ဖြစ်သွားသင့်ပါတယ်။

> [!teaching] 📘 4. Server Action ဆီ `id` ထည့်ပေးခြင်း
> **အဓိကအချက်:** Server Action ဆီ `id` ကို argument အဖြစ် တိုက်ရိုက် ထည့်ပေးလို့ **မရဘဲ** JavaScript ရဲ့ `bind` ကို သုံးပြီး `edit-form.tsx` ကနေ `updateInvoice` ဆီ ထည့်ပေးရပါတယ်။ အဲဒီနောက် `actions.ts` ဖိုင်ထဲမှာ `updateInvoice` action ကို ဖန်တီးပြီး `createInvoice` အတိုင်း data ထုတ်ယူခြင်း၊ Zod validation၊ cents ပြောင်းလဲခြင်း၊ SQL query နဲ့ update လုပ်ခြင်း၊ `revalidatePath` နဲ့ `redirect` ခေါ်ခြင်းတို့ကို လုပ်ဆောင်ရပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Database ထဲက မှန်ကန်တဲ့ record ကို update လုပ်နိုင်ဖို့ Server Action က ငွေတောင်းခံလွှာရဲ့ `id` ကို မဖြစ်မနေ သိဖို့ လိုအပ်ပါတယ်။ Form ထဲမှာ hidden input field (`<input type="hidden" name="id" value={invoice.id} />`) သုံးပြီး ပို့လို့ ရပေမယ့် အဲဒီတန်ဖိုးတွေက HTML source ထဲမှာ စာသားအပြည့်အစုံ ပေါ်နေမှာဖြစ်လို့ sensitive data တွေအတွက် မသင့်တော်ဘဲ JS `bind` ကို သုံးတာက Server Action ဆီ ထည့်ပေးလိုက်တဲ့ တန်ဖိုးတွေကို encode လုပ်ပေးထားတာကြောင့် ပိုမိုလုံခြုံစေပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** `bind` နဲ့ `updateInvoice` တို့က အောက်ပါအဆင့်တွေအတိုင်း အလုပ်လုပ်ပါတယ်။
> 1. `edit-form.tsx` ထဲမှာ JS ရဲ့ `bind` ကို သုံးပြီး Server Action ဆီ `id` ကို encode လုပ် ထည့်ပေးပါတယ်။
> 2. `actions.ts` ထဲက `updateInvoice` action မှာ `formData` ကနေ data တွေ ထုတ်ယူခြင်း၊ Zod နဲ့ type တွေ validate လုပ်ခြင်းနဲ့ `amount` ကို cents အဖြစ် ပြောင်းလဲခြင်းတို့ကို လုပ်ဆောင်ပါတယ်။
> 3. SQL query ဆီ variable တွေ ထည့်ပေးပြီး update လုပ်ကာ client cache ကို ရှင်းလင်းဖို့ `revalidatePath` နဲ့ user ကို invoices page ဆီ ပြန်ပို့ဖို့ `redirect` ကို ခေါ်သုံးပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာအိတ်အပြင်ဘက်မှာ ဖောက်သည်နံပါတ်ကို လူမြင်အောင် ချရေးပြီး ထည့်ပေး (`hidden input`) မယ့်အစား၊ ဖောင်စာရွက်ပေါ်မှာ လျှို့ဝှက်ကုဒ်အဖြစ် encode လုပ်ပြီး တစ်ခါတည်း တွဲပေး (`bind`) လိုက်သလိုပါပဲ။ လက်ခံရရှိတဲ့ ရုံးခန်းက ဘယ်မှတ်တမ်းကို ပြင်ရမလဲဆိုတာ တိတိကျကျ သိနိုင်သလို လမ်းမှာ အချက်အလက် ပေါက်ကြားမှာလည်း မပူရတော့ပါဘူး။
>
> **သတိပြုရန်:** Server Action ဆီ `id` ကို argument အဖြစ် တိုက်ရိုက် ထည့်ပေးလို့ **မရပါဘူး**။ Form ထဲမှာ `<input type="hidden" ...>` သုံးမယ်ဆိုရင်လည်း တန်ဖိုးတွေဟာ HTML source ထဲမှာ စာသားအပြည့်အစုံအတိုင်း ပေါ်နေမှာဖြစ်လို့ အရေးကြီးတဲ့ လျှို့ဝှက် data (sensitive data) တွေအတွက် မသင့်တော်ပါဘူး။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `edit-form.tsx` ထဲမှာ `bind` ကို သုံးပြီး `id` ကို Server Action ဆီ ထည့်ပေးကာ `actions.ts` မှာ `updateInvoice` action ကို ဖန်တီးပါ။ ပြီးရင် browser ကနေ ငွေတောင်းခံလွှာတစ်စောင်ကို edit လုပ် submit နှိပ်ကြည့်ပြီး invoices page ဆီ redirect ဖြစ်ကာ data update ဖြစ်မဖြစ် စစ်ဆေးပါ။
>
> > [!question]- `edit-form.tsx` ထဲမှာ `hidden input field` သုံးမယ့်အစား JS `bind` ကို သုံးပြီး `id` ထည့်ပေးတာက ဘယ်လို အားသာချက် ရှိသလဲ။
> > **အဖြေ:** Hidden input field သုံးရင် တန်ဖိုးတွေဟာ HTML source ထဲမှာ စာသားအပြည့်အစုံ ပေါ်နေတတ်ပေမယ့် JS `bind` ကို သုံးခြင်းအားဖြင့် Server Action ဆီ ထည့်ပေးလိုက်တဲ့ ဘယ်တန်ဖိုးကိုမဆို encode လုပ်ပေးထားမှာ သေချာစေပါတယ်။

## ငွေတောင်းခံလွှာတစ်စောင်ကို ဖျက်ပစ်ခြင်း (Deleting an invoice)

Server Action တစ်ခုကို သုံးပြီး ငွေတောင်းခံလွှာတစ်စောင်ကို ဖျက်ပစ်ဖို့အတွက် delete button ကို `<form>` element တစ်ခုနဲ့ အုပ်ထား (wrap) ပြီး `bind` ကို သုံးကာ Server Action ဆီ `id` ကို ထည့်ပေးပါ:

/app/ui/invoices/buttons.tsx

```tsx
import { deleteInvoice } from '@/app/lib/actions';
 
// ...
 
export function DeleteInvoice({ id }: { id: string }) {
  const deleteInvoiceWithId = deleteInvoice.bind(null, id);
 
  return (
    <form action={deleteInvoiceWithId}>
      <button type="submit" className="rounded-md border p-2 hover:bg-gray-100">
        <span className="sr-only">Delete</span>
        <TrashIcon className="w-4" />
      </button>
    </form>
  );
}
```

`actions.ts` ဖိုင်ထဲမှာ `deleteInvoice` လို့ခေါ်တဲ့ action အသစ်တစ်ခု ဖန်တီးပါ။

/app/lib/actions.ts

```ts
export async function deleteInvoice(id: string) {
  await sql`DELETE FROM invoices WHERE id = ${id}`;
  revalidatePath('/dashboard/invoices');
}
```

ဒီ action ကို `/dashboard/invoices` path ထဲမှာပဲ ခေါ်သုံးနေတာဖြစ်တဲ့အတွက် `redirect` ကို ခေါ်စရာ မလိုပါဘူး။ `revalidatePath` ကို ခေါ်လိုက်တာက server request အသစ်တစ်ခုကို စတင် (trigger) စေပြီး table ကို re-render လုပ်ပေးသွားမှာ ဖြစ်ပါတယ်။

> [!teaching] 📘 ငွေတောင်းခံလွှာတစ်စောင်ကို ဖျက်ပစ်ခြင်း
> **အဓိကအချက်:** Server Action တစ်ခုကို သုံးပြီး ငွေတောင်းခံလွှာတစ်စောင်ကို ဖျက်ပစ်ဖို့အတွက် delete button ကို `<form>` element တစ်ခုနဲ့ အုပ်ထား (wrap) ပြီး `bind` ကို သုံးကာ `id` ကို Server Action ဆီ ထည့်ပေးရပါတယ်။ ပြီးရင် `actions.ts` ထဲမှာ `deleteInvoice` action ကို ဖန်တီးပြီး database ကနေ ဖျက်ပြီးတဲ့အခါ `revalidatePath` ကို ခေါ်ပေးရုံနဲ့ table ကို အသစ်ပြန်လည် re-render လုပ်ပေးသွားမှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Create နဲ့ Edit တို့လို သီးခြား page အသစ်တွေ (`/create` နဲ့ `/edit`) ဆီ သွားပြီးမှ submit လုပ်ရတာမျိုး မဟုတ်ဘဲ Delete ကတော့ invoices table ပေါ်မှာတင် button နှိပ်ပြီး ချက်ချင်း ဖျက်ပစ်ရတာ ဖြစ်ပါတယ်။ ဒီ action ကို `/dashboard/invoices` path ထဲမှာပဲ ခေါ်သုံးနေတာ ဖြစ်တဲ့အတွက် `redirect` ခေါ်စရာ မလိုဘဲ `revalidatePath` ခေါ်လိုက်တာနဲ့ table ထဲက စာရင်းကို ချက်ချင်း အသစ်ပြန်ပြပေးနိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Delete button ကနေ database ထဲက ငွေတောင်းခံလွှာကို ဖျက်ပစ်ပုံက အောက်ပါအတိုင်း ဖြစ်ပါတယ်။
> 1. `buttons.tsx` ထဲမှာ delete button ကို `<form>` element တစ်ခုနဲ့ wrap လုပ်ပြီး JS `bind` သုံးကာ `id` ကို `deleteInvoice` Server Action ဆီ ထည့်ပေးထားပါတယ်။
> 2. User က delete button ကို နှိပ်လိုက်တဲ့အခါ `actions.ts` ထဲက `deleteInvoice` action အလုပ်လုပ်ပြီး database ထဲက သက်ဆိုင်ရာ ငွေတောင်းခံလွှာကို ဖျက်ပစ်ပါတယ်။
> 3. `/dashboard/invoices` path ထဲမှာပဲ ခေါ်သုံးနေတာကြောင့် `redirect` မခေါ်ဘဲ `revalidatePath` ကို ခေါ်လိုက်ခြင်းအားဖြင့် server request အသစ်တစ်ခုကို စတင် (trigger) စေပြီး table ကို re-render လုပ်ပေးသွားပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားပွဲပေါ်က မလိုတော့တဲ့ ဘောက်ချာတစ်စောင်ကို စာရင်းထဲက ပယ်ဖျက်ဖို့ တခြားအခန်းထဲ သွားစရာမလိုဘဲ လက်ရှိစားပွဲမှာတင် ဖျက်ပေးမယ့်သူဆီ လှမ်းပေးလိုက်သလိုပါပဲ။ ဖျက်ပြီးသွားတာနဲ့ နေရာပြန်ပြောင်းစရာ မလိုတော့ဘဲ လက်ရှိစာရင်းစာမျက်နှာကိုပဲ တစ်ချက် refresh လုပ်လိုက်ရုံနဲ့ အဲဒီစာရင်း ပျောက်သွားတာကို ချက်ချင်း မြင်ရပါတယ်။
>
> **သတိပြုရန်:** `deleteInvoice` action ကို `/dashboard/invoices` path ထဲမှာပဲ ခေါ်သုံးနေတာဖြစ်လို့ `createInvoice` နဲ့ `updateInvoice` တို့လို `redirect` ကို ထပ်ခေါ်နေစရာ မလိုပါဘူး။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `buttons.tsx` ထဲက delete button ကို `<form>` နဲ့ wrap လုပ်ပြီး `bind` သုံးကာ `id` ထည့်ပေးပါ။ ပြီးရင် `actions.ts` ထဲမှာ `deleteInvoice` action ကို ဖန်တီးပြီး browser က table ပေါ်က delete button ကို နှိပ်ကာ ဖျက်ကြည့်ပါ။
>
> > [!question]- `deleteInvoice` action ထဲမှာ `revalidatePath` ကို ခေါ်ပေမယ့် ဘာကြောင့် `redirect` ကို ခေါ်စရာ မလိုတာလဲ။
> > **အဖြေ:** ဒီ action ကို `/dashboard/invoices` path ထဲမှာပဲ ခေါ်သုံးနေတာဖြစ်လို့ တခြား page ဆီ ပြန်ပို့စရာ မလိုဘဲ `revalidatePath` ကို ခေါ်လိုက်တာက server request အသစ်တစ်ခုကို trigger ဖြစ်စေပြီး table ကို re-render လုပ်ပေးသွားမှာ ဖြစ်လို့ပါ။

## ထပ်ဆင့်ဖတ်ရန် (Further reading)

ဒီအခန်းမှာ data တွေကို ပြောင်းလဲပြင်ဆင်ဖို့ Server Actions တွေကို ဘယ်လို အသုံးပြုရမလဲဆိုတာ လေ့လာခဲ့ရပါတယ်။ ဒါ့အပြင် Next.js cache ကို revalidate လုပ်ဖို့ `revalidatePath` API နဲ့ user ကို page အသစ်တစ်ခုဆီ redirect လုပ်ဖို့ `redirect` ကို ဘယ်လို သုံးရမလဲဆိုတာကိုပါ လေ့လာခဲ့ရပါတယ်။

ထပ်ဆင့် လေ့လာမှုအနေနဲ့ [Server Actions တွေနဲ့ လုံခြုံရေး](https://nextjs.org/blog/security-nextjs-server-components-actions) အကြောင်းကိုလည်း ဆက်လက်ဖတ်ရှုနိုင်ပါတယ်။
