---
title: ရှာဖွေမှုနဲ့ စာမျက်နှာခွဲပြသမှု ထည့်သွင်းခြင်း (Adding Search and Pagination)
summary: Next.js useSearchParams၊ usePathname နှင့် useRouter တို့ဖြင့် URL-based search၊ debouncing နှင့် pagination တည်ဆောက်ခြင်း။
minutes: 25
objectives:
  - URL search params ကို အသုံးပြုခြင်း၏ အားသာချက်များကို နားလည်ခြင်း
  - useSearchParams၊ usePathname နှင့် useRouter ဖြင့် search functionality တည်ဆောက်ခြင်း
  - use-debounce ဖြင့် database query များကို optimize လုပ်ခြင်း
  - URL params နှင့် server-fetched totalPages ဖြင့် pagination တည်ဆောက်ခြင်း
---

[မူရင်း Next.js Learn အခန်း 10](https://nextjs.org/learn/dashboard-app/adding-search-and-pagination)

ပြီးခဲ့တဲ့ အခန်းမှာ dashboard ရဲ့ ကနဦး loading စွမ်းဆောင်ရည် (performance) ကို streaming နဲ့ ပိုကောင်းအောင် ပြုလုပ်ခဲ့ပြီးပါပြီ။ အခု `/invoices` page ကို ဆက်သွားပြီး ရှာဖွေမှု (search) နဲ့ စာမျက်နှာခွဲပြသမှု (pagination) ကို ဘယ်လို ထည့်သွင်းမလဲဆိုတာ လေ့လာကြပါမယ်။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

![](https://nextjs.org/_next/static/immutable/media/logo-next-dark.1oybuvpermeie.svg)

Next.js API တွေဖြစ်တဲ့ `useSearchParams`၊ `usePathname` နဲ့ `useRouter` တို့ကို ဘယ်လို အသုံးပြုမလဲဆိုတာ လေ့လာပါမယ်။

URL search params ကို သုံးပြီး ရှာဖွေမှုနဲ့ စာမျက်နှာခွဲပြသမှုကို တည်ဆောက်ပါမယ်။

## စတင်မယ့် code (Starting code)

ကိုယ့်ရဲ့ `/dashboard/invoices/page.tsx` ဖိုင် (file) ထဲမှာ အောက်က code ကို ကူးထည့်ပါ:

/app/dashboard/invoices/page.tsx

```tsx
import Pagination from '@/app/ui/invoices/pagination';
import Search from '@/app/ui/search';
import Table from '@/app/ui/invoices/table';
import { CreateInvoice } from '@/app/ui/invoices/buttons';
import { lusitana } from '@/app/ui/fonts';
import { InvoicesTableSkeleton } from '@/app/ui/skeletons';
import { Suspense } from 'react';
 
export default async function Page() {
  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${lusitana.className} text-2xl`}>Invoices</h1>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
        <Search placeholder="Search invoices..." />
        <CreateInvoice />
      </div>
      {/*  <Suspense key={query + currentPage} fallback={<InvoicesTableSkeleton />}>
        <Table query={query} currentPage={currentPage} />
      </Suspense> */}
      <div className="mt-5 flex w-full justify-center">
        {/* <Pagination totalPages={totalPages} /> */}
      </div>
    </div>
  );
}
```

အခု အလုပ်လုပ်သွားမယ့် page နဲ့ component တွေနဲ့ ရင်းနှီးကျွမ်းဝင်အောင် အချိန်နည်းနည်းပေးပြီး ကြည့်လိုက်ပါ:

1. `<Search/>` က user တွေကို သီးခြား ငွေတောင်းခံလွှာ (invoice) တွေ ရှာဖွေနိုင်စေပါတယ်။
2. `<Pagination/>` က user တွေကို ငွေတောင်းခံလွှာ စာမျက်နှာတွေကြား ကူးပြောင်းနိုင်စေပါတယ်။
3. `<Table/>` က ငွေတောင်းခံလွှာတွေကို ပြသပေးပါတယ်။

ကိုယ့်ရဲ့ ရှာဖွေမှု လုပ်ဆောင်ချက်က client နဲ့ server နှစ်ဖက်လုံးမှာ ချိတ်ဆက်အလုပ်လုပ်မှာ ဖြစ်ပါတယ်။ User တစ်ယောက်က client ဘက်ကနေ ငွေတောင်းခံလွှာတစ်ခုကို ရှာဖွေလိုက်တဲ့အခါ URL params တွေ update ဖြစ်သွားမယ်၊ server ဘက်မှာ data ကို fetch လုပ်မယ်၊ ပြီးရင် table က data အသစ်တွေနဲ့ server ပေါ်မှာ ပြန် re-render လုပ်ပေးသွားမှာ ဖြစ်ပါတယ်။

> [!teaching] 📘 စတင်မယ့် code
> **အဓိကအချက်:** `/app/dashboard/invoices/page.tsx` page ဟာ `<Search/>`၊ `<Pagination/>` နဲ့ `<Table/>` ဆိုတဲ့ component 3 ခုကို စုစည်းထားတဲ့ ပင်မနေရာ ဖြစ်ပါတယ်။ ဒီ page မှာ ရှာဖွေမှု လုပ်ဆောင်ချက်က client တစ်ဖက်တည်းမှာတင် အလုပ်လုပ်တာမျိုး မဟုတ်ဘဲ client နဲ့ server နှစ်ဖက်လုံး ချိတ်ဆက်ပြီး အလုပ်လုပ်သွားမယ့် စီးဆင်းမှုကို အခြေခံတည်ဆောက်ထားပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Component တစ်ခုချင်းစီကို တာဝန်ခွဲဝေမထားဘူးဆိုရင် ရှာဖွေမှု၊ စာမျက်နှာခွဲပြသမှုနဲ့ table ပြသမှု အားလုံး ရောထွေးသွားပြီး ထိန်းသိမ်းပြင်ဆင်ရ ခက်ခဲသွားပါလိမ့်မယ်။ Client ဘက်က user ရဲ့ ရှာဖွေမှုကို လက်ခံပြီး server ဘက်က data ကို fetch လုပ်ကာ table ကို ပြန် re-render လုပ်ပေးတဲ့ စနစ်ကို နားလည်ထားမှသာ နောက်အဆင့်တွေမှာ component တစ်ခုချင်းစီကို မှန်မှန်ကန်ကန် ချိတ်ဆက်နိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** User တစ်ယောက်က ငွေတောင်းခံလွှာတစ်ခုကို ရှာဖွေလိုက်တဲ့အခါ အောက်ပါ အဆင့်တွေအတိုင်း client နဲ့ server ကြား လှည့်ပတ်အလုပ်လုပ်သွားပါတယ်:
> 1. `<Search/>` component ထဲမှာ user က ရှာဖွေချင်တဲ့ စာသားကို client ဘက်ကနေ ရိုက်ထည့်လိုက်ပါတယ်။
> 2. ရိုက်ထည့်လိုက်တဲ့ စာသားအတိုင်း URL params တွေ update ဖြစ်သွားပါတယ်။
> 3. Update ဖြစ်သွားတဲ့ URL params အပေါ် မူတည်ပြီး server ဘက်မှာ လိုအပ်တဲ့ ငွေတောင်းခံလွှာ data ကို fetch လုပ်ယူပါတယ်။
> 4. `<Table/>` component က ရရှိလာတဲ့ data အသစ်တွေနဲ့ server ပေါ်မှာပဲ ပြန် re-render လုပ်ပြီး user ကို ပြသပေးပါတယ်။ `<Pagination/>` ကတော့ စာမျက်နှာတွေကြား ကူးပြောင်းနိုင်အောင် လုပ်ဆောင်ပေးပါတယ်။
>
> ```mermaid
> flowchart LR
>     A["User က client ဘက်မှာ ရှာဖွေ"] --> B["URL params update ဖြစ်"]
>     B --> C["Server ပေါ်မှာ data fetch လုပ်"]
>     C --> D["Table ကို data အသစ်နဲ့ server ပေါ်မှာ re-render လုပ်"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင်တစ်ခုမှာ မှာစာတင်သလိုပါပဲ။ စားပွဲဝိုင်း (client) မှာ ထိုင်နေတဲ့ ဧည့်သည်က ဟင်းပွဲနာမည် ပြောလိုက်တဲ့အခါ စားပွဲထိုးက အမှာစာစာရွက် (URL params) မှာ ရေးမှတ်ပြီး မီးဖိုချောင် (server) ဆီ ပို့ပေးပါတယ်။ မီးဖိုချောင်က မှာထားတဲ့ ဟင်းပွဲတွေကိုပဲ ရွေးချယ်ချက်ပြုတ်ပြင်ဆင်ပြီး ပန်းကန်ပြား (`<Table/>`) နဲ့ စားပွဲဆီ ပြန်ချပေးတာနဲ့ အတူတူပါပဲ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/dashboard/invoices/page.tsx` ဖိုင်ထဲမှာ code ကူးထည့်ပြီးတဲ့အခါ `<Search/>`၊ `<Pagination/>` နဲ့ `<Table/>` component 3 ခု ဘယ်နေရာတွေမှာ ချိတ်ဆက်ထားသလဲဆိုတာ ဖိုင်ထဲမှာ အရင် ရှာဖတ်ကြည့်ပါ။
>
> > [!question]- User က client ဘက်မှာ ငွေတောင်းခံလွှာတစ်ခု ရှာလိုက်တဲ့အခါ data ကို ဘယ်နေရာမှာ fetch လုပ်ပြီး `<Table/>` ကို ဘယ်နေရာမှာ re-render လုပ်ပေးသလဲ။
> > **အဖြေ:** URL params တွေ update ဖြစ်သွားပြီးနောက် data ကို server ဘက်မှာ fetch လုပ်ပြီး `<Table/>` ကိုလည်း data အသစ်တွေနဲ့ server ပေါ်မှာပဲ ပြန် re-render လုပ်ပေးပါတယ်။

## URL search params ကို ဘာကြောင့် သုံးရသလဲ (Why use URL search params?)

အပေါ်မှာ ပြောခဲ့သလိုပဲ search state ကို စီမံခန့်ခွဲဖို့ URL search params ကို အသုံးပြုသွားမှာ ဖြစ်ပါတယ်။ Client-side state နဲ့ လုပ်နေကျဖြစ်တယ်ဆိုရင် ဒီပုံစံက အသစ်အဆန်း ဖြစ်နေနိုင်ပါတယ်။

URL params တွေနဲ့ ရှာဖွေမှုကို တည်ဆောက်မယ်ဆိုရင် အကျိုးကျေးဇူး အချို့ ရှိပါတယ်:

- **Bookmark မှတ်ထားနိုင်ပြီး မျှဝေနိုင်တဲ့ URL တွေ**: search parameter တွေက URL ထဲမှာ ရှိနေတာကြောင့် user တွေအနေနဲ့ သူတို့ရဲ့ search query တွေနဲ့ filter တွေ အပါအဝင် application ရဲ့ လက်ရှိ state ကို နောင်ပြန်ကြည့်ဖို့ ဒါမှမဟုတ် တခြားသူတွေကို မျှဝေဖို့ bookmark မှတ်သိမ်းထားနိုင်ပါတယ်။
- **Server-side rendering**: URL parameter တွေကို ကနဦး state ကို render လုပ်ဖို့ server ပေါ်မှာ တိုက်ရိုက် ယူသုံးနိုင်တာမို့ server rendering ကို ကိုင်တွယ်ရတာ ပိုလွယ်ကူစေပါတယ်။
- **Analytics နဲ့ tracking**: search query တွေနဲ့ filter တွေကို URL ထဲမှာ တိုက်ရိုက်ထည့်ထားတာကြောင့် client-side logic အပိုတွေ ထပ်လိုအပ်စရာမလိုဘဲ user ရဲ့ အပြုအမူကို ခြေရာခံ (track လုပ်) ရတာ ပိုလွယ်ကူစေပါတယ်။

> [!teaching] 📘 URL search params ကို ဘာကြောင့် သုံးရသလဲ
> **အဓိကအချက်:** ရှာဖွေမှု state ကို client-side state ထဲမှာ သိမ်းမယ့်အစား URL search params ထဲမှာ သိမ်းဆည်းစီမံခြင်းဟာ Next.js App Router ရဲ့ အဓိကပုံစံတစ်ခု ဖြစ်ပါတယ်။ ဒီနည်းလမ်းကြောင့် application ရဲ့ လက်ရှိ ရှာဖွေမှုအခြေအနေကို URL လိပ်စာထဲမှာတင် တိုက်ရိုက် ဖော်ပြထားနိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Client-side state ထဲမှာပဲ ရှာဖွေစာသားကို သိမ်းထားမယ်ဆိုရင် page ကို refresh လုပ်လိုက်တာနဲ့ ဒါမှမဟုတ် link ကို သူများဆီ မျှဝေလိုက်တာနဲ့ ရှာထားတဲ့ ရလဒ်တွေ ပျောက်သွားပါလိမ့်မယ်။ ဒါ့အပြင် server ဘက်ကနေ ကနဦး state ကို တိုက်ရိုက်သိရှိပြီး render လုပ်ပေးနိုင်ဖို့အတွက်လည်း client state တစ်ခုတည်းနဲ့ မလုံလောက်ဘဲ URL ထဲမှာ params တွေ ထည့်ထားဖို့ လိုအပ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Search query တွေနဲ့ filter တွေကို URL parameter အဖြစ် ထားရှိလိုက်တဲ့အခါ အောက်ပါ အကျိုးကျေးဇူး 3 ခုကို တစ်ပြိုင်နက် ရရှိစေပါတယ်:
> 1. **Bookmark မှတ်ထားနိုင်ပြီး မျှဝေနိုင်ခြင်း**: လက်ရှိ ရှာဖွေမှုနဲ့ filter အခြေအနေအားလုံး URL ထဲမှာ ပါနေတာကြောင့် user တွေက အဲဒီ link ကို bookmark သိမ်းထားနိုင်သလို တခြားသူတွေဆီ ပို့ပေးလိုက်ရင်လည်း တူညီတဲ့ ရလဒ်အတိုင်း ပြန်မြင်ရပါတယ်။
> 2. **Server-Side Rendering (SSR) နဲ့ ကိုက်ညီခြင်း**: Server က URL parameter တွေကို တိုက်ရိုက်ဖတ်ယူပြီး ကနဦး state ကို render လုပ်ပေးနိုင်တာကြောင့် server rendering ကိုင်တွယ်ရတာ ပိုလွယ်ကူစေပါတယ်။
> 3. **Analytics နဲ့ tracking လုပ်ရလွယ်ခြင်း**: Search query နဲ့ filter တွေ URL ထဲ တိုက်ရိုက်ပါနေတဲ့အတွက် client-side မှာ ခြေရာခံတဲ့ logic အပိုတွေ ထပ်ရေးစရာမလိုဘဲ user အသုံးပြုပုံကို track လုပ်နိုင်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာအုပ်ဆိုင်ကြီးတစ်ခုမှာ စာအုပ်ရှာပြီးတဲ့နောက် ကိုယ်တွေ့ထားတဲ့ စင်နံပါတ်နဲ့ အတန်းနံပါတ်ကို လက်မှတ်စာရွက်တစ်ခုပေါ် ရေးမှတ်ထားလိုက်သလိုပါပဲ။ နောက်တစ်ခါ ပြန်လာတဲ့အခါ ဒါမှမဟုတ် သူငယ်ချင်းကို အဲဒီစာရွက်လေး ပေးလိုက်တဲ့အခါ အစကနေ ပြန်ရှာစရာမလိုဘဲ ရေးမှတ်ထားတဲ့ လိပ်စာအတိုင်း တန်းပြီး သွားယူနိုင်သလိုမျိုး ဖြစ်ပါတယ်။
>
> > [!question]- ရှာဖွေမှု state ကို client-side state အစား URL search params ထဲမှာ သိမ်းထားခြင်းအားဖြင့် server-side rendering အတွက် ဘာအားသာချက် ရသလဲ။
> > **အဖြေ:** URL parameter တွေကို server ပေါ်မှာ တိုက်ရိုက် ယူသုံးပြီး ကနဦး state ကို render လုပ်ပေးနိုင်တာကြောင့် server rendering ကို ကိုင်တွယ်ရတာ ပိုလွယ်ကူစေပါတယ်။

## ရှာဖွေမှု လုပ်ဆောင်ချက် ထည့်သွင်းခြင်း (Adding the search functionality)

ရှာဖွေမှု လုပ်ဆောင်ချက်ကို တည်ဆောက်ဖို့ အသုံးပြုရမယ့် Next.js client hook တွေကတော့ အောက်ပါအတိုင်း ဖြစ်ပါတယ်:

- **`useSearchParams`** - လက်ရှိ URL ရဲ့ parameter တွေကို ရယူအသုံးပြုခွင့် ပေးပါတယ်။ ဥပမာအားဖြင့် `/dashboard/invoices?page=1&query=pending` ဆိုတဲ့ URL အတွက် search params က `{page: '1', query: 'pending'}` ပုံစံမျိုး ဖြစ်နေပါလိမ့်မယ်။
- **`usePathname`** - လက်ရှိ URL ရဲ့ pathname ကို ဖတ်ရှုခွင့် ပေးပါတယ်။ ဥပမာ `/dashboard/invoices` ဆိုတဲ့ route အတွက် `usePathname` က `'/dashboard/invoices'` ကို ပြန်ပေးပါလိမ့်မယ်။
- **`useRouter`** - client component တွေအတွင်းမှာ route တွေကြား code ကနေတစ်ဆင့် (programmatically) ကူးပြောင်းသွားလာနိုင်စေပါတယ်။ အသုံးပြုနိုင်တဲ့ [နည်းလမ်းများစွာ](https://nextjs.org/docs/app/api-reference/functions/use-router#userouter) ရှိပါတယ်။

တည်ဆောက်မယ့် အဆင့်တွေရဲ့ အကျဉ်းချုပ်ကတော့ အောက်ပါအတိုင်း ဖြစ်ပါတယ်:

1. User ရိုက်ထည့်လိုက်တဲ့ input ကို ဖမ်းယူပါမယ်။
2. URL ကို search params တွေနဲ့ update လုပ်ပါမယ်။
3. URL နဲ့ input field ကို တစ်ထပ်တည်း sync ဖြစ်နေအောင် ထားပါမယ်။
4. Search query နဲ့ ကိုက်ညီအောင် table ကို update လုပ်ပါမယ်။

> [!teaching] 📘 ရှာဖွေမှု လုပ်ဆောင်ချက် ထည့်သွင်းခြင်း
> **အဓိကအချက်:** Client component ထဲကနေ URL ကို ဖတ်ယူဖို့နဲ့ ပြုပြင်ပြောင်းလဲဖို့အတွက် Next.js က `useSearchParams`၊ `usePathname` နဲ့ `useRouter` ဆိုတဲ့ client hook 3 ခုကို ပေးထားပါတယ်။ ဒီ hook တွေကို သုံးပြီး user input ကို ဖမ်းယူတာကနေ table update ဖြစ်တဲ့အထိ အဆင့် 4 ဆင့်နဲ့ တည်ဆောက်သွားရမှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** User က ရှာဖွေမှု box ထဲ စာရိုက်ထည့်တဲ့အခါ browser page တစ်ခုလုံး reload မဖြစ်ဘဲ URL ကို ချောချောမွေ့မွေ့ ပြောင်းလဲပေးနိုင်ဖို့ လိုအပ်ပါတယ်။ လက်ရှိ path ကို သိဖို့၊ လက်ရှိ query param တွေကို ဖတ်ဖို့နဲ့ route အသစ်ဆီ ပြောင်းပေးဖို့အတွက် Next.js ရဲ့ client hook တွေ မရှိဘဲနဲ့ လွယ်လွယ်ကူကူ ချိတ်ဆက်လို့ မရပါဘူး။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Hook တစ်ခုချင်းစီရဲ့ တာဝန်နဲ့ လုပ်ဆောင်မယ့် အဆင့်တွေက အောက်ပါအတိုင်း ဖြစ်ပါတယ်:
> 1. `useSearchParams` က လက်ရှိ URL ထဲက parameter တွေ (ဥပမာ `/dashboard/invoices?page=1&query=pending` ဆိုရင် `{page: '1', query: 'pending'}`) ကို ဖတ်ယူအသုံးပြုခွင့် ပေးပါတယ်။
> 2. `usePathname` က လက်ရှိ URL ရဲ့ pathname (ဥပမာ `'/dashboard/invoices'`) ကို ဖတ်ပေးပါတယ်။
> 3. `useRouter` က client component အတွင်းမှာ route တွေကြား code ကနေတစ်ဆင့် ကူးပြောင်းသွားလာနိုင်စေပါတယ်။
>
> ဒီ 3 ခုကို သုံးပြီး (1) User input ဖမ်းမယ်၊ (2) URL ကို search params နဲ့ update လုပ်မယ်၊ (3) URL နဲ့ input ကို sync ထားမယ်၊ (4) Table ကို update လုပ်မယ် ဆိုတဲ့ အဆင့် 4 ဆင့်အတိုင်း ဆက်လုပ်သွားပါမယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာတိုက်ပုံးလိပ်စာ ပြင်ရေးသလို စဉ်းစားကြည့်နိုင်ပါတယ်။ `usePathname` က မြို့နယ်နဲ့ လမ်းနာမည် (`/dashboard/invoices`) ကို ကြည့်ပေးတယ်၊ `useSearchParams` က လမ်းကြားထဲက အိမ်နံပါတ်နဲ့ မှတ်စု (`?page=1&query=pending`) ကို ဖတ်ပေးတယ်၊ ပြီးတော့ `useRouter` က ပြင်ရေးထားတဲ့ လိပ်စာအသစ်ဆီ စာပို့သမားလို လမ်းကြောင်းပြောင်းပေးတာ ဖြစ်ပါတယ်။
>
> > [!question]- လက်ရှိ URL က `/dashboard/invoices?page=1&query=pending` ဖြစ်နေတယ်ဆိုရင် `usePathname` နဲ့ `useSearchParams` တို့က ဘာတန်ဖိုးတွေကို အသီးသီး ရယူပေးသလဲ။
> > **အဖြေ:** `usePathname` က လက်ရှိ route pathname ဖြစ်တဲ့ `'/dashboard/invoices'` ကို ပြန်ပေးပြီး `useSearchParams` က `{page: '1', query: 'pending'}` လိုမျိုး URL ရဲ့ search parameter တွေကို ရယူအသုံးပြုခွင့် ပေးပါတယ်။

### 1. User ရဲ့ input ကို ဖမ်းယူခြင်း (1. Capture the user's input)

`<Search>` Component (`/app/ui/search.tsx`) ထဲကို ဝင်ကြည့်လိုက်ရင် အောက်ပါတို့ကို တွေ့ရပါလိမ့်မယ်:

- `"use client"` - ဒါက Client Component တစ်ခု ဖြစ်တာကြောင့် event listener တွေနဲ့ hook တွေကို သုံးလို့ရပါတယ်။
- `<input>` - ဒါကတော့ ရှာဖွေဖို့ စာရိုက်ထည့်ရတဲ့ search input ဖြစ်ပါတယ်။

`handleSearch` function အသစ်တစ်ခု ဖန်တီးပြီး `<input>` element ထဲမှာ `onChange` listener တစ်ခု ထည့်ပေးပါ။ Input တန်ဖိုး ပြောင်းလဲသွားတိုင်း `onChange` က `handleSearch` ကို ခေါ်ဆို (invoke) ပေးသွားမှာ ဖြစ်ပါတယ်။

/app/ui/search.tsx

```tsx
'use client';
 
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
 
export default function Search({ placeholder }: { placeholder: string }) {
  function handleSearch(term: string) {
    console.log(term);
  }
 
  return (
    <div className="relative flex flex-1 shrink-0">
      <label htmlFor="search" className="sr-only">
        Search
      </label>
      <input
        className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
        placeholder={placeholder}
        onChange={(e) => {
          handleSearch(e.target.value);
        }}
      />
      <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
    </div>
  );
}
```

Browser developer tools ထဲက console ကို ဖွင့်ပြီး search field ထဲမှာ စာရိုက်ထည့်ကြည့်ရင်း မှန်မှန်ကန်ကန် အလုပ်လုပ်မလုပ် စစ်ဆေးကြည့်ပါ။ Browser console ထဲမှာ ရှာဖွေစာသား (search term) ကို log ထုတ်ပြနေတာ မြင်ရပါလိမ့်မယ်။

ကောင်းပါပြီ! User ရဲ့ ရှာဖွေမှု input ကို ဖမ်းယူနိုင်နေပါပြီ။ အခု ရှာဖွေစာသားနဲ့ URL ကို update လုပ်ပေးဖို့ လိုအပ်ပါတယ်။

> [!teaching] 📘 1. User ရဲ့ input ကို ဖမ်းယူခြင်း
> **အဓိကအချက်:** ပထမဆုံးအဆင့်အနေနဲ့ `/app/ui/search.tsx` ထဲက `<Search>` component မှာ user ရိုက်ထည့်လိုက်တဲ့ စာသားကို ဖမ်းယူရပါမယ်။ `<Search>` component က `"use client"` သုံးထားတဲ့ Client Component ဖြစ်တာကြောင့် `<input>` element ပေါ်မှာ `onChange` event listener နဲ့ `handleSearch` function ကို တွဲဖက်အသုံးပြုနိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** URL ကို update မလုပ်ခင် user က search field ထဲမှာ ဘာစာသားတွေ ရိုက်ထည့်နေသလဲဆိုတာကို application က အချိန်နဲ့တစ်ပြေးညီ သိရှိနေဖို့ လိုပါတယ်။ Event listener နဲ့ user ရဲ့ input ကို စောင့်ဖမ်းထားနိုင်မှသာ စာသားပြောင်းလဲတိုင်း နောက်ဆက်တွဲ URL update လုပ်တဲ့ အလုပ်တွေကို ဆက်လုပ်နိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** `<Search>` component ထဲမှာ `handleSearch` function တစ်ခု ဖန်တီးပြီး `<input>` element ရဲ့ `onChange` listener နဲ့ ချိတ်ဆက်ပေးလိုက်ပါတယ်။ User က search input ထဲမှာ စာလုံးတစ်လုံး ရိုက်ထည့်လိုက်တာ ဒါမှမဟုတ် ဖျက်လိုက်တာမျိုးနဲ့ input တန်ဖိုး ပြောင်းလဲသွားတိုင်း `onChange` က `handleSearch` ကို အလိုအလျောက် ခေါ်ဆိုပေးပြီး လက်ရှိ ရှာဖွေစာသားကို ဖမ်းယူပေးသွားပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဆိုင်ကောင်တာမှာ စကားပြောစက် ဖွင့်ထားသလိုပါပဲ။ ဝယ်သူက ခလုတ်နှိပ်ပြီး ပါးစပ်က စကားတစ်ခွန်းပြောလိုက်တိုင်း (`onChange`) ကောင်တာက စာရေး (`handleSearch`) က ချက်ချင်း ကြားပြီး မှတ်စုစာအုပ်ထဲ ချရေးထားလိုက်တာနဲ့ တူပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** Code ရေးပြီးသွားရင် browser developer tools ထဲက console ကို ဖွင့်ပြီး search field ထဲ စာရိုက်ကြည့်ပါ။ ကိုယ်ရိုက်ထည့်လိုက်တဲ့ ရှာဖွေစာသားတွေ console ထဲမှာ ချက်ချင်း log ထုတ်ပြနေတာကို စစ်ဆေးအတည်ပြုပါ။
>
> > [!question]- `<Search>` component ထဲမှာ `onChange` event listener နဲ့ React hook တွေကို ဘာကြောင့် သုံးခွင့်ရနေတာလဲ။
> > **အဖြေ:** ဖိုင်ထိပ်မှာ `"use client"` ပါဝင်ပြီး Client Component တစ်ခု ဖြစ်နေတာကြောင့် event listener တွေနဲ့ hook တွေကို အသုံးပြုနိုင်တာ ဖြစ်ပါတယ်။

### 2. Search params တွေနဲ့ URL ကို update လုပ်ခြင်း (2. Update the URL with the search params)

`next/navigation` ကနေ `useSearchParams` hook ကို Import လုပ်ပြီး variable တစ်ခုထဲ ထည့်သတ်မှတ် (assign) လိုက်ပါ:

/app/ui/search.tsx

```tsx
'use client';
 
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useSearchParams } from 'next/navigation';
 
export default function Search() {
  const searchParams = useSearchParams();
 
  function handleSearch(term: string) {
    console.log(term);
  }
  // ...
}
```

`handleSearch` ထဲမှာ `searchParams` variable အသစ်ကို သုံးပြီး [`URLSearchParams`](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams) instance အသစ်တစ်ခု ဖန်တီးပါ။

/app/ui/search.tsx

```tsx
'use client';
 
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useSearchParams } from 'next/navigation';
 
export default function Search() {
  const searchParams = useSearchParams();
 
  function handleSearch(term: string) {
    const params = new URLSearchParams(searchParams);
  }
  // ...
}
```

`URLSearchParams` ဆိုတာ URL query parameter တွေကို ပြုပြင်ကိုင်တွယ်ဖို့ utility method တွေ ထောက်ပံ့ပေးတဲ့ Web API တစ်ခု ဖြစ်ပါတယ်။ ရှုပ်ထွေးတဲ့ string literal တစ်ခု ကိုယ်တိုင်တည်ဆောက်မယ့်အစား ဒါကို သုံးပြီး `?page=1&query=a` လိုမျိုး params string ကို အလွယ်တကူ ရယူနိုင်ပါတယ်။

ပြီးနောက် user ရိုက်ထည့်လိုက်တဲ့ input အပေါ် မူတည်ပြီး params string ကို `set` လုပ်ပါ။ တကယ်လို့ input က အလွတ်ဖြစ်နေတယ်ဆိုရင် `delete` လုပ်ပစ်ရပါမယ်:

/app/ui/search.tsx

```tsx
'use client';
 
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useSearchParams } from 'next/navigation';
 
export default function Search() {
  const searchParams = useSearchParams();
 
  function handleSearch(term: string) {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set('query', term);
    } else {
      params.delete('query');
    }
  }
  // ...
}
```

အခု query string ရရှိသွားပြီ ဖြစ်ပါတယ်။ URL ကို update လုပ်ဖို့ Next.js ရဲ့ `useRouter` နဲ့ `usePathname` hook တွေကို အသုံးပြုနိုင်ပါပြီ။

`'next/navigation'` ကနေ `useRouter` နဲ့ `usePathname` ကို Import လုပ်ပြီး `handleSearch` ထဲမှာ `useRouter()` ကနေ ရတဲ့ `replace` method ကို အသုံးပြုပါ:

/app/ui/search.tsx

```tsx
'use client';
 
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
 
export default function Search() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
 
  function handleSearch(term: string) {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set('query', term);
    } else {
      params.delete('query');
    }
    replace(`${pathname}?${params.toString()}`);
  }
}
```

ဘာတွေဖြစ်နေသလဲဆိုတာ အသေးစိတ် ကြည့်ရအောင်:

- `${pathname}` ဆိုတာ လက်ရှိ path ဖြစ်ပြီး ဒီနေရာမှာတော့ `"/dashboard/invoices"` ဖြစ်ပါတယ်။
- User က search bar ထဲမှာ စာရိုက်ထည့်လိုက်တာနဲ့ `params.toString()` က ဒီ input ကို URL နဲ့ ကိုက်ညီတဲ့ format အဖြစ် ပြောင်းလဲပေးပါတယ်။
- `replace(${pathname}?${params.toString()})` က user ရဲ့ ရှာဖွေမှု data နဲ့ URL ကို update လုပ်ပေးပါတယ်။ ဥပမာ user က "Lee" လို့ ရှာလိုက်ရင် `/dashboard/invoices?query=lee` ဖြစ်သွားပါလိမ့်မယ်။
- Next.js ရဲ့ client-side navigation ကြောင့် page ကို reload လုပ်စရာမလိုဘဲ URL က update ဖြစ်သွားပါတယ် (ဒီအကြောင်းကို [စာမျက်နှာတွေကြား ကူးပြောင်းခြင်း](https://nextjs.org/learn/dashboard-app/navigating-between-pages) အခန်းမှာ လေ့လာခဲ့ပြီး ဖြစ်ပါတယ်)။

> [!teaching] 📘 2. Search params တွေနဲ့ URL ကို update လုပ်ခြင်း
> **အဓိကအချက်:** User ရဲ့ input ကို ဖမ်းမိပြီဆိုရင် browser ရဲ့ `URLSearchParams` Web API နဲ့ Next.js ရဲ့ `useSearchParams`၊ `usePathname`၊ `useRouter` hook တွေကို ပေါင်းစပ်ပြီး URL ကို update လုပ်ပေးရပါတယ်။ User စာရိုက်ထည့်ရင် query parameter ကို `set` လုပ်ပြီး input ကို ရှင်းပစ်ရင် `delete` လုပ်ကာ `replace` method နဲ့ page reload မဖြစ်ဘဲ URL ကို ပြောင်းလဲပေးပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** URL query string တွေကို string literal တွေနဲ့ ကိုယ်တိုင်ဆက်ရေးနေမယ်ဆိုရင် parameter အများကြီး ပါလာတဲ့အခါ ရှုပ်ထွေးပြီး အမှားဖြစ်လွယ်ပါတယ်။ `URLSearchParams` ကို သုံးလိုက်တဲ့အခါ `?page=1&query=a` လို URL format ကို အလိုအလျောက် မှန်ကန်စွာ တည်ဆောက်ပေးနိုင်သလို Next.js ရဲ့ `replace` ကြောင့် page တစ်ခုလုံး ပြန် load လုပ်စရာမလိုဘဲ မြန်မြန်ဆန်ဆန် update ဖြစ်စေပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** `handleSearch` အတွင်းမှာ အောက်ပါအဆင့်တွေအတိုင်း URL ကို update လုပ်သွားပါတယ်:
> 1. `useSearchParams()` ကနေ ရလာတဲ့ လက်ရှိ `searchParams` ကို သုံးပြီး `URLSearchParams` instance အသစ်တစ်ခု ဖန်တီးပါတယ်။
> 2. User ရိုက်ထည့်လိုက်တဲ့ စာသားပေါ် မူတည်ပြီး `set` method နဲ့ query parameter ကို ထည့်ပေးပါတယ်။ တကယ်လို့ input က အလွတ်ဖြစ်နေရင်တော့ `delete` method နဲ့ ဖယ်ရှားပစ်ပါတယ်။
> 3. `usePathname()` က ရတဲ့ လက်ရှိ path (ဥပမာ `"/dashboard/invoices"`) နဲ့ `params.toString()` က ထုတ်ပေးတဲ့ URL-friendly query string ကို ပေါင်းစပ်ပါတယ်။
> 4. `useRouter()` ရဲ့ `replace(${pathname}?${params.toString()})` ကို ခေါ်လိုက်တဲ့အခါ client-side navigation ကြောင့် page reload မဖြစ်ဘဲ URL (ဥပမာ `/dashboard/invoices?query=lee`) အဖြစ် update ဖြစ်သွားပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ခရီးသွားအိတ်ပေါ်က tag ပြားလေး ပြင်ရေးသလိုပါပဲ။ `URLSearchParams` က ခရီးစဉ်မှတ်စုတွေကို သပ်သပ်ရပ်ရပ် ရေးထည့်ပေးတဲ့ ပုံစံခွက်ဖြစ်ပြီး မှတ်စုမလိုတော့ရင် ဖျက်ပစ် (`delete`) ပေးပါတယ်။ ပြီးတော့ `replace` က လေယာဉ်ပေါ်ကနေ ပြန်ဆင်းစရာမလိုဘဲ (page reload မလုပ်ဘဲ) tag ပြားပေါ်က စာသားကို လက်ရှိနေရာမှာတင် လဲလှယ်တပ်ဆင်ပေးလိုက်တာ ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** Search input ထဲက စာသားအားလုံးကို user က ပြန်ဖျက်လိုက်လို့ အလွတ်ဖြစ်သွားတဲ့အခါ `delete` လုပ်ဖို့ မမေ့ပါနဲ့။ မဟုတ်ရင် URL ထဲမှာ တန်ဖိုးမရှိတဲ့ query param အလွတ်ကြီး ကျန်နေခဲ့ပါလိမ့်မယ်။
>
> > [!question]- `replace` method နဲ့ URL ကို update လုပ်လိုက်တဲ့အခါ page တစ်ခုလုံး ဘာကြောင့် reload မဖြစ်သွားတာလဲ။
> > **အဖြေ:** Next.js ရဲ့ client-side navigation ကြောင့် page ကို reload လုပ်စရာမလိုဘဲ URL ကို update လုပ်ပေးနိုင်တာ ဖြစ်ပါတယ်။

### 3. URL နဲ့ input ကို တစ်ထပ်တည်း ချိတ်ဆက်ထားခြင်း (3. Keeping the URL and input in sync)

Input field က URL နဲ့ တစ်ထပ်တည်း sync ဖြစ်နေပြီး share လုပ်တဲ့အခါမှာလည်း တန်ဖိုး ပြန်ဖြည့်ထားပေးနိုင်အောင် `searchParams` ကနေ ဖတ်ယူပြီး input ထဲကို `defaultValue` ထည့်ပေးနိုင်ပါတယ်:

/app/ui/search.tsx

```tsx
<input
  className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
  placeholder={placeholder}
  onChange={(e) => {
    handleSearch(e.target.value);
  }}
  defaultValue={searchParams.get('query')?.toString()}
/>
```

> **`defaultValue` နဲ့ `value` / Controlled နဲ့ Uncontrolled**
>
> Input တစ်ခုရဲ့ တန်ဖိုးကို ထိန်းချုပ်ဖို့ state ကို သုံးနေတယ်ဆိုရင် controlled component ဖြစ်အောင် `value` attribute ကို သုံးရပါလိမ့်မယ်။ ဆိုလိုတာက React က input ရဲ့ state ကို စီမံခန့်ခွဲပေးသွားမှာ ဖြစ်ပါတယ်။
>
> ဒါပေမယ့် state ကို မသုံးထားတာကြောင့် `defaultValue` ကို သုံးနိုင်ပါတယ်။ ဆိုလိုတာက browser မူရင်း input (native input) ကပဲ သူ့ရဲ့ state ကို သူ့ဘာသာ စီမံခန့်ခွဲသွားမှာ ဖြစ်ပါတယ်။ Search query ကို state အစား URL ထဲမှာ သိမ်းထားတာဖြစ်လို့ ဒီလိုလုပ်တာ အဆင်ပြေပါတယ်။

> [!teaching] 📘 3. URL နဲ့ input ကို တစ်ထပ်တည်း ချိတ်ဆက်ထားခြင်း
> **အဓိကအချက်:** URL ထဲမှာ search query ရှိနေပေမယ့် `<input>` field ထဲမှာပါ အဲဒီစာသားကို တစ်ထပ်တည်း ပြသထားနိုင်ဖို့ `searchParams` ကနေ ဖတ်ယူပြီး input ထဲကို `defaultValue` prop အနေနဲ့ ထည့်ပေးရပါတယ်။ ဒီနေရာမှာ React state ကို မသုံးဘဲ URL ကိုပဲ သုံးထားတာကြောင့် `value` အစား `defaultValue` ကို ရွေးသုံးရတာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** တကယ်လို့ ကိုယ်က `/dashboard/invoices?query=lee` ဆိုတဲ့ link ကို သူများဆီ မျှဝေလိုက်တယ် ဒါမှမဟုတ် browser ကို refresh လုပ်လိုက်တယ်ဆိုရင် `defaultValue` ထည့်မထားဘူးဆိုရင် table ကတော့ ရှာဖွေထားတဲ့ ရလဒ်ပြနေပေမယ့် search box ထဲမှာ စာသားက အလွတ်ကြီး ဖြစ်နေပါလိမ့်မယ်။ User အနေနဲ့ လက်ရှိ ဘာစာသားနဲ့ ရှာထားမိမှန်း မမြင်ရတော့တဲ့ အခြေအနေကို ကာကွယ်ဖို့ sync ဖြစ်အောင် ထားရတာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Input element ကို ထိန်းချုပ်တဲ့ နည်းလမ်း နှစ်မျိုး ရှိပါတယ်:
> 1. **Controlled Component (`value`)**: Input ရဲ့ တန်ဖိုးကို React state နဲ့ စီမံခန့်ခွဲတဲ့အခါ `value` attribute ကို သုံးရပါတယ်။ ဒီအခါ React က input state ကို ထိန်းချုပ်ပေးပါတယ်။
> 2. **Uncontrolled Component (`defaultValue`)**: အခုလို React state ကို မသုံးဘဲ search query ကို URL ထဲမှာ သိမ်းထားတဲ့အခါ `defaultValue` ကို သုံးပါတယ်။ ဒီအခါ native input ကပဲ သူ့ရဲ့ state ကို သူ့ဘာသာ ထိန်းချုပ်ပြီး page load စချိန်မှာ `searchParams` ထဲက စာသားကို ကနဦးတန်ဖိုးအဖြစ် ဖြည့်ပြပေးထားပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဖောင်စာရွက်တစ်ခုမှာ နာမည်ကွက်လပ်ကို ကြိုဖြည့်ပေးထားတာနဲ့ တူပါတယ်။ `defaultValue` က "အစမှာ ဒီနာမည်လေး ဖြည့်ထားပေးမယ်၊ နောက်ပိုင်း စာရွက်ပေါ်မှာ ကိုယ်တိုင် ခဲတံနဲ့ ဆက်ပြင်ရေးသွားလို့ရတယ်" ဆိုတဲ့ သဘောဖြစ်ပြီး `value` ကတော့ စာရွက်ပေါ် ခဲတံနဲ့ ရေးသမျှကို ဘေးက စာရေးက အမြဲလိုက်ထိန်းပြီး ပြန်ရေးပေးနေတဲ့ ပုံစံမျိုး ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** React state မသုံးဘဲ `<input>` မှာ `value` attribute ကို သွားသုံးမိရင် user စာရိုက်လို့ မရတော့တာမျိုး ဖြစ်တတ်ပါတယ်။ URL ထဲမှာပဲ query ကို သိမ်းထားတဲ့အခါ `defaultValue` ကိုပဲ သုံးပါ။
>
> > [!question]- ဒီ search input မှာ `value` အစား `defaultValue` ကို ဘာကြောင့် အသုံးပြုရသလဲ။
> > **အဖြေ:** Input ရဲ့ တန်ဖိုးကို React state နဲ့ မထိန်းချုပ်ဘဲ search query ကို URL ထဲမှာ သိမ်းထားတာကြောင့် native input က သူ့ရဲ့ state ကို သူ့ဘာသာ စီမံခန့်ခွဲနိုင်အောင် `defaultValue` ကို သုံးတာ ဖြစ်ပါတယ်။

### 4. Table ကို update လုပ်ခြင်း (4. Updating the table)

နောက်ဆုံးအနေနဲ့ search query နဲ့ ကိုက်ညီအောင် table component ကို update လုပ်ပေးဖို့ လိုပါတယ်။

ငွေတောင်းခံလွှာ page ကို ပြန်သွားပါ။

Page component တွေက [`searchParams` လို့ခေါ်တဲ့ prop တစ်ခုကို လက်ခံတာကြောင့်](https://nextjs.org/docs/app/api-reference/file-conventions/page) လက်ရှိ URL params တွေကို `<Table>` component ဆီ ထည့်ပေးနိုင်ပါတယ်။

/app/dashboard/invoices/page.tsx

```tsx
import Pagination from '@/app/ui/invoices/pagination';
import Search from '@/app/ui/search';
import Table from '@/app/ui/invoices/table';
import { CreateInvoice } from '@/app/ui/invoices/buttons';
import { lusitana } from '@/app/ui/fonts';
import { Suspense } from 'react';
import { InvoicesTableSkeleton } from '@/app/ui/skeletons';
 
export default async function Page(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;
 
  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${lusitana.className} text-2xl`}>Invoices</h1>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
        <Search placeholder="Search invoices..." />
        <CreateInvoice />
      </div>
      <Suspense key={query + currentPage} fallback={<InvoicesTableSkeleton />}>
        <Table query={query} currentPage={currentPage} />
      </Suspense>
      <div className="mt-5 flex w-full justify-center">
        {/* <Pagination totalPages={totalPages} /> */}
      </div>
    </div>
  );
}
```

`<Table>` Component ထဲကို သွားကြည့်မယ်ဆိုရင် `query` နဲ့ `currentPage` ဆိုတဲ့ prop နှစ်ခုကို `fetchFilteredInvoices()` function ဆီ ထည့်ပေးထားပြီး အဲဒီ function က query နဲ့ ကိုက်ညီတဲ့ ငွေတောင်းခံလွှာတွေကို ပြန်ထုတ်ပေးတာ တွေ့ရပါလိမ့်မယ်။

/app/ui/invoices/table.tsx

```tsx
// ...
export default async function InvoicesTable({
  query,
  currentPage,
}: {
  query: string;
  currentPage: number;
}) {
  const invoices = await fetchFilteredInvoices(query, currentPage);
  // ...
}
```

ဒီပြောင်းလဲမှုတွေ ထည့်သွင်းပြီးပြီဆိုတော့ စမ်းသပ်ကြည့်လိုက်ပါ။ စာသားတစ်ခုခု ရှာဖွေလိုက်တဲ့အခါ URL ကို update လုပ်သွားမယ်၊ အဲဒီကနေ server ဆီ request အသစ်တစ်ခု ပို့မယ်၊ server ပေါ်မှာ data ကို fetch လုပ်မယ်၊ ပြီးရင် ကိုယ့်ရဲ့ query နဲ့ ကိုက်ညီတဲ့ ငွေတောင်းခံလွှာတွေကိုပဲ ပြန်ပေးမှာ ဖြစ်ပါတယ်။

> **`useSearchParams()` hook နဲ့ `searchParams` prop ကို ဘယ်အချိန်မှာ သုံးသင့်သလဲ။**
>
> Search params တွေကို ထုတ်ယူဖို့ မတူညီတဲ့ နည်းလမ်းနှစ်ခု သုံးခဲ့တာကို သတိထားမိမှာပါ။ ဘယ်တစ်ခုကို သုံးမလဲဆိုတာက client ပေါ်မှာ အလုပ်လုပ်နေသလား၊ server ပေါ်မှာ အလုပ်လုပ်နေသလား ဆိုတဲ့အပေါ် မူတည်ပါတယ်။
>
> - `<Search>` က Client Component ဖြစ်တာကြောင့် client ဘက်ကနေ params တွေကို ရယူဖို့ `useSearchParams()` hook ကို သုံးခဲ့ပါတယ်။
> - `<Table>` ကတော့ ကိုယ်ပိုင် data ကို fetch လုပ်တဲ့ Server Component ဖြစ်တာကြောင့် page ကနေ component ဆီ `searchParams` prop ကို လက်ဆင့်ကမ်း ပေးနိုင်ပါတယ်။
>
> ယေဘုယျစည်းမျဉ်းအနေနဲ့ client ဘက်ကနေ params တွေကို ဖတ်ချင်တယ်ဆိုရင် server ဆီ ပြန်သွားစရာမလိုအောင် `useSearchParams()` hook ကို သုံးပါ။

> [!teaching] 📘 4. Table ကို update လုပ်ခြင်း
> **အဓိကအချက်:** URL ကို update လုပ်ပြီးတဲ့နောက်မှာ ရှာဖွေထားတဲ့ ရလဒ်တွေနဲ့ ကိုက်ညီတဲ့ ငွေတောင်းခံလွှာတွေကိုပဲ ပြသနိုင်ဖို့ `<Table>` component ကို update လုပ်ရပါတယ်။ Next.js Page component တွေက `searchParams` prop ကို လက်ခံနိုင်တာကြောင့် page ကနေ `<Table>` component ဆီ `query` နဲ့ `currentPage` တို့ကို လက်ဆင့်ကမ်းပြီး server ပေါ်မှာ data အသစ် fetch လုပ်စေပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** URL ပြောင်းသွားရုံနဲ့ `<Table>` ထဲက data တွေ အလိုအလျောက် ပြောင်းသွားမှာ မဟုတ်ပါဘူး။ `<Table>` component က လက်ရှိ search query နဲ့ page နံပါတ်ကို သိရှိမှသာ database ထဲကနေ ကိုက်ညီတဲ့ ငွေတောင်းခံလွှာတွေကိုပဲ စစ်ထုတ်ယူနိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** `/app/dashboard/invoices/page.tsx` က `searchParams` prop ကို လက်ခံပြီး `<Table>` component ဆီ ထည့်ပေးလိုက်ပါတယ်။ `<Table>` component ထဲမှာတော့ `query` နဲ့ `currentPage` ဆိုတဲ့ prop နှစ်ခုကို `fetchFilteredInvoices()` function ဆီ ပေးပို့ပြီး query နဲ့ ကိုက်ညီတဲ့ ငွေတောင်းခံလွှာတွေကိုပဲ server ပေါ်မှာ fetch လုပ်ယူပါတယ်။
>
> ဒီနေရာမှာ `useSearchParams()` hook နဲ့ `searchParams` prop ကွာခြားချက်က အရေးကြီးပါတယ်:
> 1. `<Search>` က **Client Component** ဖြစ်တာကြောင့် server ဆီ ပြန်သွားစရာမလိုဘဲ client ဘက်ကနေ params ကို ဖတ်ဖို့ `useSearchParams()` hook ကို သုံးပါတယ်။
> 2. `<Table>` ကတော့ ကိုယ်ပိုင် data ကို fetch လုပ်တဲ့ **Server Component** ဖြစ်တာကြောင့် page ကနေ `searchParams` prop ကို တိုက်ရိုက် လက်ဆင့်ကမ်း ပေးပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာကြည့်တိုက်မှာ စာအုပ်ရှာတာနဲ့ နှိုင်းယှဉ်နိုင်ပါတယ်။ ရှေ့ဧည့်ကြိုကောင်တာ (`<Search>`) မှာ ရှိနေသူက စာရွက်ပေါ်က ရှာဖွေစာသားကို ကိုယ်တိုင်ကြည့်ဖတ် (`useSearchParams`) နိုင်ပေမယ့် အတွင်းဘက် စာအုပ်စင်ခန်း (`<Table>`) ထဲက စာကြည့်တိုက်မှူးကတော့ ဝင်ပေါက် (`page.tsx`) ကနေ လှမ်းပေးလိုက်တဲ့ မှာစာ (`searchParams` prop) ကို ကြည့်ပြီးမှ ကိုက်ညီတဲ့ စာအုပ်တွေကို စင်ပေါ်က ဆွဲထုတ်ပေးရတာနဲ့ တူပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** ပြောင်းလဲမှုတွေ ထည့်ပြီးသွားရင် search bar ထဲမှာ စာသားတစ်ခုခု ရိုက်ထည့်စမ်းသပ်ကြည့်ပါ။ URL update ဖြစ်သွားပြီး server ဆီ request အသစ်ရောက်ကာ ကိုယ့်ရဲ့ query နဲ့ ကိုက်ညီတဲ့ ငွေတောင်းခံလွှာတွေပဲ table ထဲ ပြန်ပေါ်လာတာကို စစ်ဆေးပါ။
>
> > [!question]- ဘယ်အချိန်မှာ `useSearchParams()` hook ကို သုံးပြီး ဘယ်အချိန်မှာ `searchParams` prop ကို သုံးသင့်သလဲ။
> > **အဖြေ:** Client Component ထဲကနေ client ဘက်မှာ params တွေ ဖတ်ချင်ရင် server ဆီ ပြန်သွားစရာမလိုအောင် `useSearchParams()` hook ကို သုံးပြီး ကိုယ်ပိုင် data ကို fetch လုပ်တဲ့ Server Component တွေမှာတော့ page ကနေ `searchParams` prop ကို လက်ဆင့်ကမ်း အသုံးပြုပါတယ်။

### အကောင်းဆုံး နည်းလမ်း- Debouncing (Best practice: Debouncing)

ဂုဏ်ယူပါတယ်! Next.js နဲ့ ရှာဖွေမှုကို တည်ဆောက်နိုင်ခဲ့ပါပြီ! ဒါပေမယ့် ဒါကို ပိုကောင်းအောင် optimize လုပ်နိုင်တဲ့ နည်းလမ်းတစ်ခု ရှိပါသေးတယ်။

`handleSearch` function ထဲမှာ အောက်က `console.log` ကို ထည့်ပေးပါ:

/app/ui/search.tsx

```tsx
function handleSearch(term: string) {
  console.log(`Searching... ${term}`);
 
  const params = new URLSearchParams(searchParams);
  if (term) {
    params.set('query', term);
  } else {
    params.delete('query');
  }
  replace(`${pathname}?${params.toString()}`);
}
```

ပြီးရင် search bar ထဲမှာ "Delba" လို့ ရိုက်ထည့်ပြီး dev tools ထဲက console ကို စစ်ကြည့်ပါ။ ဘာတွေ ဖြစ်နေသလဲ။

Dev Tools Console

```tsx
Searching... D
Searching... De
Searching... Del
Searching... Delb
Searching... Delba
```

စာလုံးတစ်လုံး ရိုက်နှိပ်မှု (keystroke) တိုင်းမှာ URL ကို update လုပ်နေပြီး အဲဒါကြောင့် keystroke တိုင်းမှာ database ကို query လုပ်နေမိတာ ဖြစ်ပါတယ်! အခု application က သေးငယ်သေးလို့ ပြဿနာမဟုတ်ပေမယ့် application မှာ user ထောင်ပေါင်းများစွာ ရှိပြီး တစ်ယောက်ချင်းစီက keystroke တိုင်းမှာ database ဆီ request အသစ်တစ်ခုစီ ပို့နေမယ်ဆိုရင် ဘယ်လိုဖြစ်မလဲ မြင်ယောင်ကြည့်ပါ။

**Debouncing** ဆိုတာ function တစ်ခု အလုပ်လုပ်နှုန်း (fire ဖြစ်တဲ့နှုန်း) ကို ကန့်သတ်ပေးတဲ့ programming နည်းစနစ်တစ်ခု ဖြစ်ပါတယ်။ ဒီအခြေအနေမှာတော့ user စာရိုက်တာ ရပ်သွားတဲ့အချိန်မှသာ database ကို query လုပ်ချင်တာ ဖြစ်ပါတယ်။

> **Debouncing အလုပ်လုပ်ပုံ:**
>
> 1. **Trigger Event**: debounce လုပ်သင့်တဲ့ event တစ်ခု (ဥပမာ search box ထဲမှာ keystroke တစ်ခုခု) ဖြစ်ပွားတဲ့အခါ timer တစ်ခု စတင်ပါတယ်။
> 2. **စောင့်ဆိုင်းချိန် (Wait)**: timer အချိန်မကုန်ခင် event အသစ်တစ်ခု ထပ်ဖြစ်လာရင် timer ကို အစကနေ ပြန် reset လုပ်ပါတယ်။
> 3. **အလုပ်လုပ်ဆောင်ခြင်း (Execution)**: timer က countdown အဆုံးထိ ရောက်သွားတဲ့အခါမှ debounce လုပ်ထားတဲ့ function ကို run (execute) လုပ်ပါတယ်။

ကိုယ်ပိုင် debounce function တစ်ခုကို ကိုယ်တိုင်ရေးသားတာ အပါအဝင် debouncing ကို နည်းလမ်းအနည်းငယ်နဲ့ တည်ဆောက်နိုင်ပါတယ်။ ရိုးရှင်းစေဖို့အတွက် [`use-debounce`](https://www.npmjs.com/package/use-debounce) လို့ခေါ်တဲ့ library တစ်ခုကို သုံးကြပါမယ်။

`use-debounce` ကို Install လုပ်ပါ:

Terminal

```bash
pnpm i use-debounce
```

`<Search>` Component ထဲမှာ `useDebouncedCallback` လို့ခေါ်တဲ့ function တစ်ခုကို Import လုပ်ပါ:

/app/ui/search.tsx

```tsx
// ...
import { useDebouncedCallback } from 'use-debounce';
 
// Inside the Search Component...
const handleSearch = useDebouncedCallback((term) => {
  console.log(`Searching... ${term}`);
 
  const params = new URLSearchParams(searchParams);
  if (term) {
    params.set('query', term);
  } else {
    params.delete('query');
  }
  replace(`${pathname}?${params.toString()}`);
}, 300);
```

ဒီ function က `handleSearch` ထဲက code တွေကို wrap လုပ်ပေးမှာဖြစ်ပြီး user စာရိုက်တာ ရပ်သွားပြီးနောက် သတ်မှတ်ထားတဲ့ အချိန်တစ်ခု (300ms) ပြည့်မှသာ code ကို run ပေးမှာ ဖြစ်ပါတယ်။

အခု search bar ထဲမှာ စာပြန်ရိုက်ကြည့်ပြီး dev tools ထဲက console ကို ဖွင့်ကြည့်ပါ။ အောက်ပါအတိုင်း မြင်ရပါလိမ့်မယ်:

Dev Tools Console

```tsx
Searching... Delba
```

Debouncing လုပ်လိုက်တာကြောင့် database ဆီ ပို့တဲ့ request အရေအတွက်ကို လျှော့ချနိုင်ပြီး resource တွေကို ချွေတာနိုင်ပါတယ်။

> [!teaching] 📘 အကောင်းဆုံး နည်းလမ်း- Debouncing
> **အဓိကအချက်:** လက်ရှိအခြေအနေမှာ စာလုံးတစ်လုံး ရိုက်နှိပ်မှု (keystroke) တိုင်း URL ကို update လုပ်ပြီး database ကို query လုပ်နေပါတယ်။ ဒါကို optimize လုပ်ဖို့အတွက် function တစ်ခု run တဲ့နှုန်းကို ကန့်သတ်ပေးတဲ့ **Debouncing** နည်းစနစ်ကို `use-debounce` library ရဲ့ `useDebouncedCallback` နဲ့ အသုံးပြုပြီး user စာရိုက်တာ ရပ်သွားမှ database ကို query လုပ်အောင် ပြုပြင်ရပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** ဥပမာ "Delba" လို့ ရိုက်ထည့်လိုက်ရင် စာလုံးတစ်လုံးချင်းစီအတွက် database ဆီ request 5 ကြိမ် ပို့နေသလို ဖြစ်နေပါတယ်။ Application သေးသေးမှာ မသိသာပေမယ့် user ထောင်ပေါင်းများစွာ ရှိလာတဲ့အခါ keystroke တိုင်း database request အသစ် ပို့နေရင် server နဲ့ database resource တွေ အလဟဿ ဝန်ပိကုန်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Debouncing ဟာ အဆင့် 3 ဆင့်နဲ့ အလုပ်လုပ်ပါတယ်:
> 1. **Trigger Event**: Search box ထဲမှာ keystroke တစ်ခုခု ဖြစ်ပွားတာနဲ့ timer တစ်ခု စတင်ပါတယ်။
> 2. **စောင့်ဆိုင်းချိန် (Wait)**: Timer အချိန် (ဒီမှာ 300ms) မပြည့်ခင် user က နောက်ထပ် စာလုံးအသစ် ရိုက်လိုက်ရင် timer ကို အစကနေ ပြန် reset လုပ်ပါတယ်။
> 3. **အလုပ်လုပ်ဆောင်ခြင်း (Execution)**: User စာရိုက်တာ ရပ်သွားပြီး timer countdown 300ms ပြည့်သွားမှသာ `useDebouncedCallback` နဲ့ wrap လုပ်ထားတဲ့ `handleSearch` code ကို တစ်ကြိမ်တည်း run ပေးပါတယ်။
>
> ```mermaid
> flowchart LR
>     A["User စာလုံးရိုက် (Trigger Event)"] --> B["300ms timer စတင်"]
>     B --> C{"Timer မပြည့်ခင် ထပ်ရိုက်သလား"}
>     C -->|"ထပ်ရိုက်တယ်"| D["Timer ကို reset လုပ်"]
>     D --> B
>     C -->|"300ms ပြည့်"| E["handleSearch ကို run (Execution)"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဓာတ်လှေကားတံခါး ပိတ်သလိုပါပဲ။ လူတစ်ယောက် ဝင်လာပြီးတာနဲ့ တံခါးပိတ်ဖို့ အချိန် 3 စက္ကန့် စောင့်ပါတယ်။ အဲဒီ 3 စက္ကန့် မပြည့်ခင် နောက်တစ်ယောက် ထပ်ဝင်လာရင် တံခါးမပိတ်သေးဘဲ အချိန်ကို အစကနေ ပြန်ရေတွက်ပါတယ်။ နောက်ထပ် လူအသစ် ဝင်မလာတော့ဘဲ 3 စက္ကန့် ပြည့်သွားမှ တံခါးပိတ်ပြီး ဓာတ်လှေကား ထွက်သွားတာနဲ့ အတူတူပါပဲ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** ပထမဆုံး `handleSearch` ထဲ `console.log` ထည့်ပြီး "Delba" လို့ ရိုက်ကြည့်ပါ (တစ်လုံးချင်းစီ log ထွက်နေတာ မြင်ရပါမယ်)။ ပြီးရင် `use-debounce` ကို Install လုပ်ပြီး `useDebouncedCallback` (300ms) ထည့်ပြီးနောက် "Delba" လို့ ပြန်ရိုက်ကြည့်ကာ dev tools console မှာ ရလဒ် ဘယ်လို ပြောင်းလဲသွားသလဲ နှိုင်းယှဉ်စစ်ဆေးပါ။
>
> > [!question]- User က စာလုံးတစ်လုံးရိုက်ပြီး 300ms မပြည့်ခင် နောက်စာလုံးတစ်လုံး ထပ်ရိုက်လိုက်ရင် debouncing timer က ဘာဖြစ်သွားသလဲ။
> > **အဖြေ:** Timer ကို အစကနေ ပြန် reset လုပ်ပေးပြီး နောက်ထပ် event အသစ် မရှိဘဲ countdown အဆုံးထိ ရောက်သွားမှသာ debounce လုပ်ထားတဲ့ function ကို run (execute) ပေးပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

ရှာဖွေမှု feature မှာ debouncing က ဘယ်ပြဿနာကို ဖြေရှင်းပေးသလဲ။

A

Database query တွေကို ပိုမြန်စေတယ်

B

URL ကို bookmark မှတ်ထားနိုင်အောင် လုပ်ပေးတယ်

C

Keystroke တိုင်းမှာ database query အသစ်တစ်ခု လုပ်တာကို တားဆီးပေးတယ်

D

SEO optimization အတွက် ကူညီပေးတယ်

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** C — Chapter ထဲမှာ ရှင်းပြထားတဲ့အတိုင်း debouncing မသုံးခင်မှာ keystroke တိုင်း URL ကို update လုပ်ပြီး database ကို query လုပ်နေမိပါတယ်။ Debouncing က user စာရိုက်တာ ရပ်သွားတဲ့အချိန် (300ms ပြည့်မှ) မှသာ function ကို run စေတာကြောင့် keystroke တိုင်း database query အသစ်တစ်ခု ပို့နေရတာကို တားဆီးပေးပြီး server resource တွေကို ချွေတာနိုင်စေပါတယ်။ (A က query တစ်ခုချင်းစီကို မြန်စေတာမဟုတ်သလို B က URL search params သုံးခြင်းရဲ့ အကျိုးကျေးဇူးသာ ဖြစ်ပါတယ်။)

## စာမျက်နှာခွဲပြသမှု ထည့်သွင်းခြင်း (Adding pagination)

ရှာဖွေမှု feature ကို ထည့်သွင်းပြီးတဲ့နောက်မှာ table က တစ်ကြိမ်ကို ငွေတောင်းခံလွှာ 6 ခုပဲ ပြသနေတာကို သတိထားမိမှာပါ။ ဒါက `data.ts` ထဲက `fetchFilteredInvoices()` function က စာမျက်နှာတစ်ခုစီအတွက် ငွေတောင်းခံလွှာ အများဆုံး 6 ခုပဲ ပြန်ပေးတာကြောင့် ဖြစ်ပါတယ်။

စာမျက်နှာခွဲပြသမှု ထည့်သွင်းလိုက်တာကြောင့် user တွေအနေနဲ့ ငွေတောင်းခံလွှာတွေ အားလုံးကို ကြည့်ရှုနိုင်ဖို့ မတူညီတဲ့ စာမျက်နှာတွေကြား ကူးပြောင်းသွားလာနိုင်စေပါတယ်။ ရှာဖွေမှုမှာ လုပ်ခဲ့သလိုပဲ URL params တွေကို သုံးပြီး စာမျက်နှာခွဲပြသမှုကို ဘယ်လို တည်ဆောက်မလဲဆိုတာ ကြည့်ကြရအောင်။

`<Pagination/>` component ဆီ သွားကြည့်လိုက်ရင် အဲဒါက Client Component တစ်ခု ဖြစ်နေတာကို တွေ့ရပါလိမ့်မယ်။ Client ဘက်မှာ data ကို fetch မလုပ်ချင်ပါဘူး၊ ဘာကြောင့်လဲဆိုတော့ အဲဒီလိုလုပ်ရင် ကိုယ့်ရဲ့ database လျှို့ဝှက်အချက်အလက် (database secrets) တွေ ပေါက်ကြားသွားနိုင်လို့ပါ (API layer တစ်ခု သုံးမထားဘူးဆိုတာ သတိရပါ)။ အဲဒီအစား data ကို server ပေါ်မှာ fetch လုပ်ပြီး component ဆီ prop တစ်ခုအနေနဲ့ ထည့်ပေးနိုင်ပါတယ်။

`/dashboard/invoices/page.tsx` ထဲမှာ `fetchInvoicesPages` လို့ခေါ်တဲ့ function အသစ်တစ်ခုကို Import လုပ်ပြီး `searchParams` ထဲက `query` ကို argument အဖြစ် ထည့်ပေးပါ:

/app/dashboard/invoices/page.tsx

```tsx
// ...
import { fetchInvoicesPages } from '@/app/lib/data';
 
export default async function Page(
  props: {
    searchParams?: Promise<{
      query?: string;
      page?: string;
    }>;
  }
) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;
  const totalPages = await fetchInvoicesPages(query);
 
  return (
    // ...
  );
}
```

`fetchInvoicesPages` က search query အပေါ် မူတည်ပြီး စုစုပေါင်း စာမျက်နှာ အရေအတွက်ကို ပြန်ပေးပါတယ်။ ဥပမာအားဖြင့် search query နဲ့ ကိုက်ညီတဲ့ ငွေတောင်းခံလွှာ 12 ခု ရှိပြီး စာမျက်နှာတစ်ခုစီမှာ ငွေတောင်းခံလွှာ 6 ခု ပြသတယ်ဆိုရင် စုစုပေါင်း စာမျက်နှာ အရေအတွက်က 2 ခု ဖြစ်ပါလိမ့်မယ်။

ပြီးရင် `totalPages` prop ကို `<Pagination/>` component ဆီ ထည့်ပေးပါ:

/app/dashboard/invoices/page.tsx

```tsx
// ...
 
export default async function Page(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;
  const totalPages = await fetchInvoicesPages(query);
 
  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${lusitana.className} text-2xl`}>Invoices</h1>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
        <Search placeholder="Search invoices..." />
        <CreateInvoice />
      </div>
      <Suspense key={query + currentPage} fallback={<InvoicesTableSkeleton />}>
        <Table query={query} currentPage={currentPage} />
      </Suspense>
      <div className="mt-5 flex w-full justify-center">
        <Pagination totalPages={totalPages} />
      </div>
    </div>
  );
}
```

`<Pagination/>` component ဆီ သွားပြီး `usePathname` နဲ့ `useSearchParams` hook တွေကို Import လုပ်ပါ။ ဒါတွေကို လက်ရှိ စာမျက်နှာကို ရယူဖို့နဲ့ စာမျက်နှာ အသစ်ကို သတ်မှတ် (set လုပ်) ဖို့ သုံးသွားမှာ ဖြစ်ပါတယ်။ ဒီ component ထဲက code တွေကိုလည်း uncomment လုပ်ဖို့ မမေ့ပါနဲ့။ `<Pagination/>` logic ကို မတည်ဆောက်ရသေးတာကြောင့် application က ခဏတာ error တက် (break ဖြစ်) နေပါလိမ့်မယ်။ အခု အဲဒါကို တည်ဆောက်ကြပါစို့!

/app/ui/invoices/pagination.tsx

```tsx
'use client';
 
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import Link from 'next/link';
import { generatePagination } from '@/app/lib/utils';
import { usePathname, useSearchParams } from 'next/navigation';
 
export default function Pagination({ totalPages }: { totalPages: number }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;
 
  // ...
}
```

ပြီးနောက် `<Pagination>` Component ထဲမှာ `createPageURL` လို့ခေါ်တဲ့ function အသစ်တစ်ခု ဖန်တီးပါ။ ရှာဖွေမှုတုန်းကလိုပဲ စာမျက်နှာ နံပါတ်အသစ်ကို သတ်မှတ်ဖို့ `URLSearchParams` ကို သုံးမှာဖြစ်ပြီး URL string ကို ဖန်တီးဖို့ `pathName` ကို သုံးပါမယ်။

/app/ui/invoices/pagination.tsx

```tsx
'use client';
 
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import Link from 'next/link';
import { generatePagination } from '@/app/lib/utils';
import { usePathname, useSearchParams } from 'next/navigation';
 
export default function Pagination({ totalPages }: { totalPages: number }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;
 
  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };
 
  // ...
}
```

ဘာတွေဖြစ်နေသလဲဆိုတာ အသေးစိတ် ကြည့်ရအောင်:

- `createPageURL` က လက်ရှိ search parameter တွေရဲ့ instance တစ်ခုကို ဖန်တီးပေးပါတယ်။
- ပြီးတော့ `"page"` parameter ကို ပေးလိုက်တဲ့ စာမျက်နှာ နံပါတ်အဖြစ် update လုပ်ပေးပါတယ်။
- နောက်ဆုံးမှာ pathname နဲ့ update လုပ်ထားတဲ့ search parameter တွေကို သုံးပြီး URL အပြည့်အစုံကို တည်ဆောက်ပေးပါတယ်။

`<Pagination>` component ရဲ့ ကျန်တဲ့အပိုင်းတွေကတော့ styling နဲ့ မတူညီတဲ့ state တွေ (`first`၊ `last`၊ `active`၊ `disabled` စတာတွေ) ကို ကိုင်တွယ်ထားတာ ဖြစ်ပါတယ်။ ဒီသင်ခန်းစာမှာတော့ အဲဒါတွေကို အသေးစိတ် ရှင်းမပြတော့ပေမယ့် `createPageURL` ကို ဘယ်နေရာတွေမှာ ခေါ်သုံးထားသလဲဆိုတာ code ထဲ ဝင်ကြည့်နိုင်ပါတယ်။

နောက်ဆုံးအနေနဲ့ user က search query အသစ်တစ်ခု ရိုက်ထည့်လိုက်တဲ့အခါ စာမျက်နှာ နံပါတ်ကို 1 ဆီ ပြန် reset လုပ်ချင်ပါတယ်။ ဒါကို `<Search>` component ထဲက `handleSearch` function ကို update လုပ်ပေးပြီး လုပ်ဆောင်နိုင်ပါတယ်:

/app/ui/search.tsx

```tsx
'use client';
 
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';
 
export default function Search({ placeholder }: { placeholder: string }) {
  const searchParams = useSearchParams();
  const { replace } = useRouter();
  const pathname = usePathname();
 
  const handleSearch = useDebouncedCallback((term) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', '1');
    if (term) {
      params.set('query', term);
    } else {
      params.delete('query');
    }
    replace(`${pathname}?${params.toString()}`);
  }, 300);
 
```

> [!teaching] 📘 စာမျက်နှာခွဲပြသမှု ထည့်သွင်းခြင်း
> **အဓိကအချက်:** `fetchFilteredInvoices()` က တစ်မျက်နှာကို ငွေတောင်းခံလွှာ အများဆုံး 6 ခုပဲ ပြပေးတာကြောင့် ကျန်တဲ့ ငွေတောင်းခံလွှာတွေ ကြည့်နိုင်ဖို့ URL params ကို သုံးပြီး စာမျက်နှာခွဲပြသမှုကို ထည့်သွင်းရပါတယ်။ `<Pagination/>` ဟာ Client Component ဖြစ်လို့ data ကို client ဘက်မှာ fetch မလုပ်ဘဲ server ဘက်က `fetchInvoicesPages` နဲ့ စုစုပေါင်း စာမျက်နှာအရေအတွက် (`totalPages`) ကို တွက်ယူပြီး prop အဖြစ် လက်ဆင့်ကမ်းပေးရပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Client Component ထဲမှာ database ကို တိုက်ရိုက် fetch လုပ်မယ်ဆိုရင် API layer မသုံးထားတဲ့ ဒီ app မှာ ကိုယ့်ရဲ့ database လျှို့ဝှက်အချက်အလက် (database secrets) တွေ client ဘက်ကို ပေါက်ကြားသွားနိုင်ပါတယ်။ ဒါ့အပြင် user က ရှာဖွေစာသား အသစ်တစ်ခု ရိုက်ထည့်လိုက်တဲ့အခါ စာမျက်နှာနံပါတ်ကို 1 ဆီ ပြန် reset မလုပ်ထားဘူးဆိုရင် ဥပမာ စာမျက်နှာ 3 မှာ ရှိနေတုန်း ရလဒ် 2 မျက်နှာစာပဲ ထွက်တဲ့ query အသစ်ကို ရှာမိတဲ့အခါ ဘာမှမမြင်ရတာမျိုး ဖြစ်တတ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** စာမျက်နှာခွဲပြသမှုကို အောက်ပါအဆင့်တွေအတိုင်း ချိတ်ဆက်တည်ဆောက်ပါတယ်:
> 1. Server page (`/dashboard/invoices/page.tsx`) မှာ `fetchInvoicesPages` ကို Import လုပ်ပြီး `searchParams` ထဲက `query` ကို ထည့်ပေးကာ စုစုပေါင်း စာမျက်နှာအရေအတွက် (ဥပမာ ကိုက်ညီတဲ့ ငွေတောင်းခံလွှာ 12 ခုရှိရင် တစ်မျက်နှာ 6 ခုနှုန်းနဲ့ စုစုပေါင်း 2 မျက်နှာ) ကို တွက်ယူပါတယ်။
> 2. ရလာတဲ့ `totalPages` ကို `<Pagination/>` component ဆီ prop အဖြစ် ထည့်ပေးပါတယ်။
> 3. `/app/ui/invoices/pagination.tsx` ထဲက code တွေကို uncomment လုပ်ပြီး `usePathname` နဲ့ `useSearchParams` ကို Import လုပ်ကာ `createPageURL` function ကို ဖန်တီးပါတယ်။ `createPageURL` က လက်ရှိ search params instance ထဲမှာ `"page"` parameter ကို စာမျက်နှာနံပါတ်အသစ်နဲ့ update လုပ်ပြီး `pathName` နဲ့ ပေါင်းကာ URL အပြည့်အစုံကို တည်ဆောက်ပေးပါတယ်။
> 4. နောက်ဆုံးအနေနဲ့ `<Search>` component ထဲက `handleSearch` မှာ user က search query အသစ် ရိုက်ထည့်တိုင်း စာမျက်နှာနံပါတ်ကို 1 ဆီ ပြန် reset လုပ်ပေးပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာမျက်နှာတွေခွဲထားတဲ့ ကုန်ပစ္စည်းကတ်တလောက်စာအုပ်တစ်အုပ်လိုပါပဲ။ စာမျက်နှာတစ်ခုမှာ ပစ္စည်း 6 ခုပဲ ပြထားပြီး စာအုပ်အဆုံးမှာ စုစုပေါင်း စာမျက်နှာ ဘယ်နှစ်မျက်နှာရှိသလဲ (`totalPages`) ဆိုတာ စတိုးဆိုင်မန်နေဂျာ (server) က ရေတွက်ပြီး ပြောပြထားပေးပါတယ်။ ကိုယ်က ကတ်တလောက်ရဲ့ စာမျက်နှာ 3 ကို လှန်ကြည့်နေတုန်း ပစ္စည်းအမျိုးအစားအသစ် ပြောင်းရှာလိုက်ရင်တော့ စာမျက်နှာ 1 ကနေ ပြန်စကြည့်ရသလိုမျိုး ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:**
> - `<Pagination/>` component ထဲက code တွေကို uncomment လုပ်ဖို့ မမေ့ပါနဲ့။ `createPageURL` logic မပြီးခင်မှာ application က ခဏတာ error တက် (break ဖြစ်) နေတတ်ပါတယ်။
> - `<Search>` ရဲ့ `handleSearch` ထဲမှာ ရှာဖွေမှုအသစ်လုပ်တိုင်း page ကို 1 ဆီ ပြန် reset လုပ်ပေးဖို့ သတိထားပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `<Pagination>` component ရဲ့ code ထဲမှာ `createPageURL` function ကို ဘယ်နေရာတွေမှာ ခေါ်သုံးထားသလဲဆိုတာ ဝင်ကြည့်ပါ။ ပြီးရင် browser ပေါ်မှာ စာမျက်နှာနံပါတ် ပြောင်းနှိပ်ကြည့်တာနဲ့ search query အသစ်ရိုက်တဲ့အခါ URL ထဲက `page` parameter 1 ပြန်ဖြစ်သွားတာကို စမ်းသပ်စစ်ဆေးပါ။
>
> > [!question]- `<Pagination/>` component ကိုယ်တိုင် database ကနေ data ကို fetch မလုပ်ဘဲ server ဘက်ကနေ `totalPages` prop ကို ဘာကြောင့် လက်ဆင့်ကမ်းပေးရသလဲ။
> > **အဖြေ:** `<Pagination/>` ဟာ Client Component ဖြစ်ပြီး API layer လည်း သုံးမထားတာကြောင့် client ဘက်မှာ data fetch လုပ်မိရင် database လျှို့ဝှက်အချက်အလက် (database secrets) တွေ ပေါက်ကြားသွားနိုင်လို့ server ပေါ်မှာ fetch လုပ်ပြီး prop အဖြစ် ထည့်ပေးရတာ ဖြစ်ပါတယ်။

## အနှစ်ချုပ် (Summary)

ဂုဏ်ယူပါတယ်! URL search params နဲ့ Next.js API တွေကို သုံးပြီး ရှာဖွေမှုနဲ့ စာမျက်နှာခွဲပြသမှုကို တည်ဆောက်နိုင်ခဲ့ပါပြီ။

အနှစ်ချုပ်ရမယ်ဆိုရင် ဒီအခန်းမှာ:

- ရှာဖွေမှုနဲ့ စာမျက်နှာခွဲပြသမှုကို client state အစား URL search parameter တွေနဲ့ ကိုင်တွယ်ခဲ့ပါတယ်။
- Server ပေါ်မှာ data ကို fetch လုပ်ခဲ့ပါတယ်။
- ပိုမိုချောမွေ့တဲ့ client-side transition တွေအတွက် `useRouter` router hook ကို အသုံးပြုနေပါတယ်။

ဒီပုံစံတွေက client-side React နဲ့ အလုပ်လုပ်တဲ့အခါ သုံးနေကျပုံစံတွေနဲ့ ကွဲပြားနေနိုင်ပေမယ့် အခုဆိုရင် URL search params ကို သုံးတာနဲ့ ဒီ state ကို server ဘက်ဆီ ရွှေ့တင် (lift လုပ်) တာရဲ့ အကျိုးကျေးဇူးတွေကို ပိုပြီး နားလည်သဘောပေါက်သွားပြီလို့ မျှော်လင့်ပါတယ်။
