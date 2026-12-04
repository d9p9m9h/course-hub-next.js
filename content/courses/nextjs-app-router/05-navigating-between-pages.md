---
title: Page တွေကြား ကူးပြောင်းခြင်း (Navigating Between Pages)
summary: next/link ဖြင့် client-side navigation ပြုလုပ်ခြင်း၊ route-level code splitting နှင့် prefetching ကို နားလည်ခြင်း၊ usePathname() ဖြင့် active link ပြသခြင်း။
minutes: 15
objectives:
  - <a> tag အစား <Link> component ကိုသုံး၍ client-side navigation ပြုလုပ်ခြင်း
  - Next.js ၏ automatic code-splitting နှင့် prefetching အလုပ်လုပ်ပုံကို နားလည်ခြင်း
  - use client directive နှင့် usePathname() hook ကိုသုံးပြီး active link ကို highlight ပြသခြင်း
---

[မူရင်း Next.js Learn အခန်း 05](https://nextjs.org/learn/dashboard-app/navigating-between-pages)

အရင်အခန်းမှာ dashboard layout နဲ့ page တွေကို ဖန်တီးခဲ့ပြီးပါပြီ။ အခု dashboard route တွေကြား user တွေ ကူးပြောင်းသွားလာနိုင်ဖို့ link တချို့ ထည့်ကြည့်ရအောင်။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

![](https://nextjs.org/_next/static/immutable/media/logo-next-dark.1oybuvpermeie.svg)

`next/link` component ကို ဘယ်လို သုံးမလဲ။

`usePathname()` hook နဲ့ active link ကို ဘယ်လို ပြသမလဲ။

Next.js မှာ navigation ဘယ်လို အလုပ်လုပ်သလဲ။

## Navigation ကို ဘာကြောင့် optimize လုပ်သင့်သလဲ (Why optimize navigation?)

Page တွေကြား link ချိတ်ဖို့ အရင်တုန်းကတော့ `<a>` HTML element ကို သုံးလေ့ရှိပါတယ်။ လက်ရှိမှာ sidebar link တွေက `<a>` element တွေကို သုံးထားပေမဲ့ browser ပေါ်မှာ home၊ invoices နဲ့ customers page တွေကြား ကူးပြောင်းကြည့်တဲ့အခါ ဘာဖြစ်သွားသလဲ သတိထားကြည့်ပါ။

မြင်လိုက်လား။

Page တစ်ခု ကူးပြောင်းလိုက်တိုင်း page တစ်ခုလုံး refresh ဖြစ်သွားပါတယ်!

> [!teaching] 📘 Navigation ကို ဘာကြောင့် optimize လုပ်သင့်သလဲ
> **အဓိကအချက်:** သမားရိုးကျ `<a>` HTML element တွေကို သုံးပြီး page တွေကြား link ချိတ်ဆက်တဲ့အခါ user က page တစ်ခုကနေ နောက်တစ်ခုကို ကူးပြောင်းလိုက်တိုင်း browser ထဲမှာ page တစ်ခုလုံး (full page refresh) ပြန်လည် load ဖြစ်သွားပါတယ်။ လက်ရှိ dashboard sidebar ထဲက link တွေဟာ `<a>` element တွေကို သုံးထားတာဖြစ်လို့ home၊ invoices နဲ့ customers page တွေကြား သွားလာတိုင်း ဒီလို full page refresh ဖြစ်နေတာကို တွေ့ရမှာပါ။ ဒီပြဿနာကို မြင်တွေ့နားလည်မှသာ Next.js ရဲ့ navigation optimization ဘာကြောင့် အရေးပါသလဲဆိုတာ သဘောပေါက်နိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Application တစ်ခုထဲက page တွေကြား ကူးပြောင်းတိုင်း page တစ်ခုလုံး refresh ဖြစ်နေမယ်ဆိုရင် အသုံးပြုရတာ ချောမွေ့မှု မရှိဘဲ native web app တစ်ခုလို မခံစားရပါဘူး။ `[ဖိုင်ပြင်ပ]` ပုံမှန် `<a>` tag တွေက link နှိပ်လိုက်တိုင်း server ဆီကနေ စာမျက်နှာတစ်ခုလုံးကို အစကနေ ပြန်တောင်းပြီး browser ကို အသစ်ပြန်ဆွဲခိုင်းတာကြောင့် မလိုအပ်ဘဲ နှောင့်နှေးမှုတွေ ဖြစ်စေပါတယ်။ ဒါကြောင့် navigation ကို optimize လုပ်ပေးခြင်းအားဖြင့် page ကူးပြောင်းမှုတွေကို ပိုမြန်ဆန်ပြီး သဘာဝကျတဲ့ အတွေ့အကြုံ ဖြစ်လာစေဖို့ လိုအပ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** လက်ရှိအခြေအနေမှာ ဘာဖြစ်နေသလဲဆိုတာကို အောက်ပါအတိုင်း အဆင့်ဆင့် မြင်ကြည့်နိုင်ပါတယ်:
> 1. Sidebar ထဲက link တွေကို သမားရိုးကျ `<a>` HTML element တွေနဲ့ တည်ဆောက်ထားပါတယ်။
> 2. Browser ပေါ်မှာ home၊ invoices ဒါမှမဟုတ် customers page တစ်ခုခုဆီ နှိပ်ပြီး ကူးပြောင်းလိုက်ပါတယ်။
> 3. နှိပ်လိုက်တဲ့ page အသစ်ဆီ ရောက်သွားတိုင်း browser မှာ page တစ်ခုလုံး refresh ဖြစ်ပြီး အသစ်တစ်ဖန် ပြန်လည် load လုပ်သွားတာကို တွေ့ရပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင်တစ်ခုမှာ မီနူးစာမျက်နှာတစ်ခု ကြည့်ပြီးတိုင်း ဆိုင်အပြင်ကို ပြန်ထွက်၊ တံခါးပြန်ဖွင့်ပြီး အစကနေ ပြန်ဝင်လာရသလိုပါပဲ။ တကယ်ဆိုရင် ဆိုင်ထဲမှာပဲ ထိုင်နေရင်း စာမျက်နှာလှန်ကြည့်လိုက်ရုံနဲ့ အဆင်ပြေသင့်ပေမဲ့၊ `<a>` tag တွေကတော့ page ပြောင်းတိုင်း အစအဆုံး ပြန်စနေရတဲ့ ပုံစံမျိုး ဖြစ်နေပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** Browser ထဲက dashboard sidebar မှာ ရှိတဲ့ home၊ invoices နဲ့ customers link တွေကို တစ်ခုပြီးတစ်ခု နှိပ်ပြီး ကူးပြောင်းကြည့်ပါ။ Link တစ်ခု နှိပ်လိုက်တိုင်း page တစ်ခုလုံး refresh ဖြစ်သွားတာကို သေချာ သတိထားကြည့်ပါ။
>
> > [!question]- လက်ရှိ sidebar link တွေမှာ `<a>` HTML element ကို သုံးထားတဲ့အခါ page ကူးပြောင်းတိုင်း browser မှာ ဘာဖြစ်သွားသလဲ။
> > **အဖြေ:** Page တစ်ခု ကူးပြောင်းလိုက်တိုင်း browser မှာ page တစ်ခုလုံး refresh (full page refresh) ဖြစ်သွားပါတယ်။

## `<Link>` component (The `<Link>` component)

Next.js မှာ ကိုယ့် application ထဲက page တွေကြား link ချိတ်ဖို့ `<Link />` Component ကို သုံးနိုင်ပါတယ်။ `<Link>` က JavaScript နဲ့ [client-side navigation](https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating#how-routing-and-navigation-works) လုပ်ခွင့်ပေးပါတယ်။

`<Link />` component ကို သုံးဖို့ `/app/ui/dashboard/nav-links.tsx` ကို ဖွင့်ပြီး [`next/link`](https://nextjs.org/docs/app/api-reference/components/link) ကနေ `Link` component ကို import လုပ်ပါ။ ပြီးရင် `<a>` tag နေရာမှာ `<Link>` နဲ့ အစားထိုးလိုက်ပါ:

/app/ui/dashboard/nav-links.tsx

```tsx
import {
  UserGroupIcon,
  HomeIcon,
  DocumentDuplicateIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
 
// ...
 
export default function NavLinks() {
  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        return (
          <Link
            key={link.name}
            href={link.href}
            className="flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3"
          >
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{link.name}</p>
          </Link>
        );
      })}
    </>
  );
}
```

မြင်တဲ့အတိုင်းပဲ `Link` component က `<a>` tag တွေ သုံးတာနဲ့ ဆင်တူပေမဲ့ `<a href="…">` အစား `<Link href="…">` ကို သုံးရတာ ဖြစ်ပါတယ်။

ပြင်ဆင်ထားတာတွေကို save လုပ်ပြီး localhost ထဲမှာ အလုပ်လုပ်မလုပ် စစ်ကြည့်ပါ။ အခုဆိုရင် page တစ်ခုလုံး refresh ဖြစ်တာမျိုး မမြင်ရဘဲ page တွေကြား ကူးပြောင်းနိုင်နေပါပြီ။ ကိုယ့် application ရဲ့ အစိတ်အပိုင်းတွေကို server ပေါ်မှာ render လုပ်ထားပေမဲ့ page တစ်ခုလုံး refresh မဖြစ်တဲ့အတွက် native web app တစ်ခုလို ခံစားရစေပါတယ်။ ဘာကြောင့် အဲဒီလို ဖြစ်ရတာလဲ။

> [!teaching] 📘 `<Link>` component
> **အဓိကအချက်:** Next.js မှာ application ထဲက page တွေကြား ကူးပြောင်းဖို့ `<a>` HTML element အစား `next/link` ကနေ import လုပ်ရတဲ့ `<Link />` component ကို အသုံးပြုရပါတယ်။ `<Link>` က JavaScript ကို သုံးပြီး client-side navigation လုပ်ပေးတာကြောင့် application ရဲ့ အစိတ်အပိုင်းတွေကို server ပေါ်မှာ render လုပ်ထားပေမဲ့ page တစ်ခုလုံး refresh မဖြစ်တော့ပါဘူး။ ရလဒ်အနေနဲ့ browser ပေါ်မှာ native web app တစ်ခုကို သုံးနေရသလို ချောမွေ့တဲ့ အတွေ့အကြုံကို ရရှိစေပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** `<a>` element တွေကို ဆက်သုံးနေရင် route ပြောင်းတိုင်း page တစ်ခုလုံး refresh ဖြစ်နေဦးမှာ ဖြစ်ပါတယ်။ Client-side navigation ကို အသုံးပြုနိုင်တဲ့ `<Link>` component ကို ပြောင်းသုံးလိုက်မှသာ page တစ်ခုလုံး ပြန် load မလုပ်ဘဲ လိုအပ်တဲ့ route တွေကြား မြန်မြန်ဆန်ဆန် ကူးပြောင်းနိုင်မှာပါ။ ဒါကြောင့် server-rendered application တစ်ခု ဖြစ်ပေမဲ့ user တွေအတွက် နှောင့်နှေးမှုမရှိဘဲ သွက်လက်တဲ့ navigation ဖြစ်အောင် `<Link>` ကို မဖြစ်မနေ သုံးဖို့ လိုအပ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** `<a>` tag နေရာမှာ `<Link>` component အစားထိုးအသုံးပြုပုံကို အောက်ပါအဆင့်တွေအတိုင်း လုပ်ဆောင်ရပါတယ်:
> 1. `/app/ui/dashboard/nav-links.tsx` ဖိုင်ကို ဖွင့်ပါ။
> 2. `next/link` ကနေ `Link` component ကို import လုပ်ပါ။
> 3. Sidebar link တွေမှာ သုံးထားတဲ့ `<a>` tag နေရာမှာ `<Link>` tag နဲ့ အစားထိုးပြီး `<a href="…">` အစား `<Link href="…">` ပုံစံအတိုင်း `href` ကို ထည့်ပေးပါ။
> 4. ပြင်ဆင်ထားတာတွေကို save လုပ်ပြီး browser ရဲ့ localhost မှာ ကူးပြောင်းစမ်းသပ်ကြည့်တဲ့အခါ full page refresh မရှိဘဲ client-side navigation အလုပ်လုပ်နေတာကို တွေ့ရမှာပါ။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** အိမ်တစ်လုံးထဲမှာ အခန်းတစ်ခန်းကနေ နောက်တစ်ခန်းကို ကူးတဲ့အခါ အိမ်ပြင်ဘက်ထိ ထွက်ပြီး ပင်မတံခါးကနေ တစ်ပတ်ပြန်ပတ်ဝင်စရာ မလိုဘဲ အိမ်တွင်းက အခန်းဆက်တံခါးလေးကနေ တိုက်ရိုက် ဖြတ်ကူးလိုက်သလိုပါပဲ။ အိမ်တစ်ခုလုံးကို အစကနေ ပြန်ဖြတ်သန်းစရာမလိုဘဲ လိုချင်တဲ့ အခန်းဆီ ချက်ချင်း ရောက်သွားစေပါတယ်။
>
> **သတိပြုရန်:** `<Link>` component ရဲ့ အသုံးပြုပုံက `<a>` tag နဲ့ ဆင်တူပေမဲ့ JavaScript နဲ့ client-side navigation လုပ်ပေးနိုင်ဖို့ `next/link` ကနေ မှန်ကန်စွာ import လုပ်ဖို့နဲ့ `<a href="…">` နေရာမှာ `<Link href="…">` ဖြစ်အောင် အပြည့်အစုံ ပြောင်းလဲပေးဖို့ သတိပြုပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/ui/dashboard/nav-links.tsx` ဖိုင်ကို ဖွင့်ပြီး `next/link` ကနေ `Link` ကို import လုပ်ကာ `<a>` tag နေရာမှာ `<Link>` ပြောင်းသုံးကြည့်ပါ။ ပြောင်းလဲပြီးရင် ဖိုင်ကို save လုပ်ပြီး localhost ပေါ်က dashboard page တွေကြား ပြန်နှိပ်ကြည့်ကာ full page refresh ပျောက်သွားမသွား စစ်ဆေးပါ။
>
> > [!question]- `<Link>` component ကို သုံးတဲ့အခါ application ရဲ့ အစိတ်အပိုင်းတွေကို server ပေါ်မှာ render လုပ်ထားပေမဲ့ ဘာကြောင့် full page refresh မဖြစ်ဘဲ native web app လို ခံစားရတာလဲ။
> > **အဖြေ:** `<Link>` component က JavaScript ကို သုံးပြီး client-side navigation လုပ်ပေးတာကြောင့် page တစ်ခုလုံးကို ပြန် refresh လုပ်စရာမလိုဘဲ page တွေကြား ကူးပြောင်းနိုင်လို့ ဖြစ်ပါတယ်။

### အလိုအလျောက် code-splitting နဲ့ prefetching (Automatic code-splitting and prefetching)

Navigation အတွေ့အကြုံ ပိုကောင်းမွန်စေဖို့ Next.js က application ကို route segment တွေအလိုက် အလိုအလျောက် code split လုပ်ပေးပါတယ်။ ဒါက စစချင်း page load လုပ်ချိန်မှာပဲ browser က application code အားလုံးကို တစ်ခါတည်း load လုပ်ရတဲ့ သမားရိုးကျ React [SPA](https://nextjs.org/docs/app/building-your-application/upgrading/single-page-applications) နဲ့ မတူပါဘူး။

Route တွေအလိုက် code ခွဲထုတ်လိုက်တာကြောင့် page တွေက တစ်ခုနဲ့တစ်ခု သီးခြားစီ ဖြစ်သွားပါတယ်။ Page တစ်ခုခုမှာ error တက်ခဲ့ရင်တောင် ကျန်တဲ့ application အပိုင်းတွေက ဆက်အလုပ်လုပ်နေဦးမှာပါ။ ဒါ့အပြင် browser အနေနဲ့ parse လုပ်ရမယ့် code ပမာဏလည်း နည်းသွားတာကြောင့် application ကို ပိုမြန်ဆန်စေပါတယ်။

ဒါ့အပြင် production မှာ [`<Link>`](https://nextjs.org/docs/api-reference/next/link) component တွေ browser ရဲ့ viewport ထဲ ပေါ်လာတိုင်း Next.js က ချိတ်ဆက်ထားတဲ့ route အတွက် code ကို background မှာ အလိုအလျောက် **prefetch** လုပ်ပေးပါတယ်။ User က link ကို နှိပ်လိုက်တဲ့အချိန်မှာ သွားမယ့် page အတွက် code က background မှာ ကြိုတင် load လုပ်ထားပြီးသား ဖြစ်နေတာကြောင့် page transition က ချက်ချင်းဆိုသလို မြန်ဆန်နေတာ ဖြစ်ပါတယ်!

[Navigation ဘယ်လို အလုပ်လုပ်သလဲ](https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating#how-routing-and-navigation-works) ဆိုတာကို ထပ်ပြီး လေ့လာကြည့်နိုင်ပါတယ်။

> [!teaching] 📘 အလိုအလျောက် code-splitting နဲ့ prefetching
> **အဓိကအချက်:** Next.js မှာ navigation အတွေ့အကြုံ ပိုကောင်းပြီး မြန်ဆန်စေဖို့ route segment အလိုက် အလိုအလျောက် code-splitting နဲ့ production မှာ prefetching တို့ကို လုပ်ဆောင်ပေးပါတယ်။ စစချင်း page load ချိန်မှာ application code အားလုံးကို တစ်ခါတည်း load လုပ်ရတဲ့ သမားရိုးကျ React SPA နဲ့ မတူဘဲ Next.js က route အလိုက် code တွေကို ခွဲထုတ်ပေးထားပါတယ်။ ဒါ့အပြင် `<Link>` component တွေ browser ရဲ့ viewport ထဲ ပေါ်လာတဲ့အခါ ချိတ်ဆက်ထားတဲ့ route ရဲ့ code ကို background မှာ ကြိုတင် prefetch လုပ်ပေးထားပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Application code အားလုံးကို တစ်စုတည်း ပေါင်းထားမယ်ဆိုရင် browser အနေနဲ့ စစချင်းမှာပဲ code တွေအများကြီးကို တစ်ခါတည်း load လုပ်ပြီး parse လုပ်ရတဲ့အတွက် နှေးကွေးနိုင်ပါတယ်။ Code တွေကို route တွေအလိုက် ခွဲထုတ်လိုက်တာကြောင့် page တစ်ခုနဲ့တစ်ခု သီးခြားစီ ဖြစ်သွားပြီး page တစ်ခုမှာ error တက်ခဲ့ရင်တောင် ကျန်တဲ့ application အပိုင်းတွေက ဆက်လက် အလုပ်လုပ်နေနိုင်ပါတယ်။ Browser parse လုပ်ရမယ့် code ပမာဏ နည်းသွားတဲ့အပြင် prefetching ကြောင့် user link နှိပ်လိုက်ချိန်မှာ သွားမယ့် page ရဲ့ code က အဆင်သင့် ဖြစ်နေပြီး page transition ကို ချက်ချင်းနီးပါး မြန်ဆန်စေပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Next.js ရဲ့ automatic code-splitting နဲ့ prefetching က အောက်ပါအတိုင်း အလုပ်လုပ်ပါတယ်:
> 1. Navigation အတွေ့အကြုံ ပိုကောင်းမွန်စေဖို့ Next.js က application ကို route segment တွေအလိုက် code တွေ အလိုအလျောက် ခွဲခြမ်း (code split) ပေးထားပါတယ်။
> 2. ဒါကြောင့် page တစ်ခုချင်းစီက သီးခြားစီ ဖြစ်နေပြီး browser က parse လုပ်ရမယ့် code ပမာဏ နည်းသွားတဲ့အတွက် application ကို ပိုမြန်ဆန်စေပါတယ်။
> 3. Production မှာ `<Link>` component တစ်ခု browser ရဲ့ viewport ထဲ ဝင်ရောက်ပေါ်လာတိုင်း Next.js က အဲဒီ link ချိတ်ထားတဲ့ route ရဲ့ code ကို background မှာ အလိုအလျောက် prefetch လုပ်ယူထားပါတယ်။
> 4. User က တကယ်တမ်း link ကို နှိပ်လိုက်တဲ့အချိန်မှာ သွားမယ့် page ရဲ့ code က background မှာ ကြိုတင် load လုပ်ထားပြီးသား ဖြစ်နေတာကြောင့် page ကူးပြောင်းမှုက ချက်ချင်းဆိုသလို ဖြစ်ပေါ်လာပါတယ်။
>
> ```mermaid
> flowchart LR
>   A["Production မှာ Link ကို viewport ထဲ မြင်ရ"] --> B["Route code ကို background မှာ prefetch လုပ်"]
>   B --> C["User က link ကို နှိပ်"]
>   C --> D["Page transition ချက်ချင်းနီးပါး မြန်ဆန်"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာအုပ်တစ်အုပ်လုံးကို တစ်ထိုင်တည်း သယ်သွားမယ့်အစား အခန်းတစ်ခန်းချင်းစီကို အတွဲလိုက် ခွဲထားပြီး လက်ရှိဖတ်မယ့် အခန်းတွဲလေးကိုပဲ ကိုင်ထားသလိုပါပဲ။ ပြီးတော့ သင်က စာအုပ်စင်နား ရောက်နေတုန်း နောက်ဖတ်မယ့် အခန်းကို စာကြည့်တိုက်မှူးက စားပွဲပေါ် ကြိုတင် ယူတင်ပေးထားတာကြောင့် လိုအပ်တဲ့အချိန် လှမ်းယူဖတ်လိုက်ရုံနဲ့ ချက်ချင်း ဖတ်နိုင်သလိုမျိုး ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** Background prefetching လုပ်ဆောင်ချက်က **production** မှာ `<Link>` component တွေ browser ရဲ့ viewport ထဲ ပေါ်လာတဲ့အခါမှသာ အလိုအလျောက် အလုပ်လုပ်တာ ဖြစ်ပါတယ်။ Code splitting ကြောင့် route တစ်ခုမှာ error တက်ရင်တောင် တခြား route တွေအပေါ် မထိခိုက်စေဘဲ သီးခြားစီ ဖြစ်နေစေပါတယ်။
>
> > [!question]- Route တွေအလိုက် code ခွဲထုတ် (code split) လိုက်ခြင်းက application ရဲ့ တည်ငြိမ်မှုနဲ့ မြန်ဆန်မှုအပေါ် ဘယ်လို အကျိုးသက်ရောက်မှု ရှိသလဲ။
> > **အဖြေ:** Page တွေ တစ်ခုနဲ့တစ်ခု သီးခြားစီ ဖြစ်သွားတာကြောင့် page တစ်ခုမှာ error တက်ခဲ့ရင်တောင် ကျန်တဲ့ application အပိုင်းတွေက ဆက်အလုပ်လုပ်နိုင်သလို၊ browser parse လုပ်ရမယ့် code ပမာဏ နည်းသွားတဲ့အတွက် application ကိုလည်း ပိုမြန်ဆန်စေပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Production environment မှာ `<Link>` component တစ်ခု browser ရဲ့ viewport ထဲ ပေါ်လာတဲ့အခါ Next.js က ဘာလုပ်သလဲ။

A

အပို CSS တွေကို download လုပ်ပါတယ်

B

ပုံတွေကို preload လုပ်ပါတယ်

C

ချိတ်ဆက်ထားတဲ့ route အတွက် code ကို prefetch လုပ်ပါတယ်

D

ချိတ်ဆက်ထားတဲ့ route အတွက် lazy loading ကို ဖွင့်ပေးပါတယ်

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** C — Chapter ထဲမှာ ရှင်းပြထားတဲ့အတိုင်း production မှာ `<Link>` component တွေ browser ရဲ့ viewport ထဲ ပေါ်လာတိုင်း Next.js က ချိတ်ဆက်ထားတဲ့ route အတွက် code ကို background မှာ အလိုအလျောက် prefetch လုပ်ပေးပါတယ်။ ဒါကြောင့် user က link ကို နှိပ်လိုက်ချိန်မှာ သွားမယ့် page ရဲ့ code က load လုပ်ထားပြီးသား ဖြစ်နေပြီး page transition ကို ချက်ချင်းနီးပါး မြန်ဆန်စေပါတယ်။ CSS ထပ် download လုပ်တာ (A)၊ ပုံတွေ preload လုပ်တာ (B) ဒါမှမဟုတ် lazy loading ဖွင့်ပေးတာ (D) မဟုတ်ပါဘူး။

## Pattern: Active link တွေကို ပြသခြင်း (Pattern: Showing active links)

User လက်ရှိ ဘယ် page ကို ရောက်နေသလဲဆိုတာ ပြသဖို့ active link ကို ပြပေးတာက အသုံးများတဲ့ UI pattern တစ်ခု ဖြစ်ပါတယ်။ ဒီလိုလုပ်ဖို့ URL ထဲကနေ user ရဲ့ လက်ရှိ path ကို ယူဖို့ လိုအပ်ပါတယ်။ အဲဒီ path ကို စစ်ဆေးပြီး ဒီ pattern ကို အကောင်အထည်ဖော်နိုင်ဖို့ Next.js မှာ [`usePathname()`](https://nextjs.org/docs/app/api-reference/functions/use-pathname) လို့ခေါ်တဲ့ hook တစ်ခု ထည့်ပေးထားပါတယ်။

[`usePathname()`](https://nextjs.org/docs/app/api-reference/functions/use-pathname) က React hook တစ်ခုဖြစ်တာကြောင့် `nav-links.tsx` ကို Client Component အဖြစ် ပြောင်းလဲပေးဖို့ လိုအပ်ပါတယ်။ ဖိုင် (file) ရဲ့ ထိပ်ဆုံးမှာ React ရဲ့ `"use client"` directive ကို ထည့်ပြီး `next/navigation` ကနေ `usePathname()` ကို import လုပ်ပါ:

/app/ui/dashboard/nav-links.tsx

```tsx
'use client';
 
import {
  UserGroupIcon,
  HomeIcon,
  DocumentDuplicateIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
 
// ...
```

အဲဒီနောက် `<NavLinks />` component ထဲမှာ path ကို `pathname` လို့ခေါ်တဲ့ variable တစ်ခုမှာ assign လုပ်ပေးပါ:

/app/ui/dashboard/nav-links.tsx

```
export default function NavLinks() {
  const pathname = usePathname();
  // ...
}
```

> **မှတ်ချက်**: `nav-links.tsx` က Next.js အတွက် အထူးဖိုင်တစ်ခု မဟုတ်ပါဘူး — ကြိုက်တဲ့နာမည် ပေးလို့ရပါတယ်။ တကယ်လို့ နာမည်ပြောင်းလိုက်မယ်ဆိုရင် သက်ဆိုင်ရာ import statement တွေကိုလည်း လိုက်ပြီး update လုပ်ဖို့ သေချာဂရုစိုက်ပါ။

[CSS styling](https://nextjs.org/learn/dashboard-app/css-styling) အခန်းမှာ မိတ်ဆက်ပေးခဲ့တဲ့ `clsx` library ကို သုံးပြီး link active ဖြစ်နေတဲ့အခါ class name တွေကို အခြေအနေအလိုက် (conditionally) ထည့်သွင်းသုံးစွဲနိုင်ပါတယ်။ `link.href` နဲ့ `pathname` ကိုက်ညီတဲ့အခါ link ကို အပြာရောင်စာသားနဲ့ အပြာနုရောင် background နဲ့ ပြသပေးရမှာ ဖြစ်ပါတယ်။

`nav-links.tsx` အတွက် နောက်ဆုံး code ကတော့ အောက်ပါအတိုင်း ဖြစ်ပါတယ်:

/app/ui/dashboard/nav-links.tsx

```tsx
'use client';
 
import {
  UserGroupIcon,
  HomeIcon,
  DocumentDuplicateIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
 
// ...
 
export default function NavLinks() {
  const pathname = usePathname();
 
  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        return (
          <Link
            key={link.name}
            href={link.href}
            className={clsx(
              'flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3',
              {
                'bg-sky-100 text-blue-600': pathname === link.href,
              },
            )}
          >
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{link.name}</p>
          </Link>
        );
      })}
    </>
  );
}
```

Save လုပ်ပြီး localhost မှာ စစ်ကြည့်ပါ။ အခုဆိုရင် active link ကို အပြာရောင်နဲ့ highlight လုပ်ထားတာ မြင်ရမှာ ဖြစ်ပါတယ်။

> [!teaching] 📘 Pattern: Active link တွေကို ပြသခြင်း
> **အဓိကအချက်:** User တွေ လက်ရှိ ဘယ် page ကို ရောက်နေသလဲဆိုတာ ရှင်းရှင်းလင်းလင်း မြင်သာအောင် active link ကို အရောင်ခွဲပြပေးတာဟာ အသုံးများတဲ့ UI pattern တစ်ခု ဖြစ်ပါတယ်။ ဒါကို အကောင်အထည်ဖော်ဖို့ Next.js က ပေးထားတဲ့ `usePathname()` hook ကို `next/navigation` ကနေ import လုပ်ပြီး URL ထဲက လက်ရှိ path ကို ရယူရပါတယ်။ ပြီးတဲ့အခါ `clsx` library ကို သုံးပြီး `link.href` နဲ့ `pathname` ကိုက်ညီတဲ့ link ကို အပြာရောင်စာသားနဲ့ အပြာနုရောင် background ဖြစ်အောင် conditional class name တွေ ထည့်ပေးနိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Dashboard ထဲမှာ page တွေ အများကြီး ရှိတဲ့အခါ user က မိမိလက်ရှိ ဘယ်စာမျက်နှာပေါ် ရောက်နေသလဲဆိုတာ ချက်ချင်း မြင်သာဖို့ လိုအပ်ပါတယ်။ Sidebar ထဲက link တွေအားလုံး ပုံစံတူ ဖြစ်နေမယ်ဆိုရင် လက်ရှိရောက်နေတဲ့ route ကို ခွဲခြားသိမြင်ဖို့ ခက်ခဲပါတယ်။ `usePathname()` နဲ့ `clsx` ကို တွဲသုံးပေးခြင်းအားဖြင့် URL path ပြောင်းသွားတိုင်း လက်ရှိ active link ကို အလိုအလျောက် highlight လုပ်ပြီး ပြသနိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Active link ပြသတဲ့ pattern ကို အဆင့်ဆင့် အောက်ပါအတိုင်း တည်ဆောက်ရပါတယ်:
> 1. `usePathname()` က React hook တစ်ခု ဖြစ်တဲ့အတွက် `nav-links.tsx` ဖိုင်ရဲ့ ထိပ်ဆုံးမှာ React ရဲ့ `"use client"` directive ကို ထည့်ပြီး Client Component အဖြစ် ပြောင်းလဲပေးပါ။
> 2. `next/navigation` ကနေ `usePathname()` ကို import လုပ်ပါ။
> 3. `<NavLinks />` component အတွင်းမှာ လက်ရှိ path ကို `pathname` လို့ခေါ်တဲ့ variable တစ်ခုမှာ assign လုပ်ထားပါ။
> 4. CSS styling အခန်းမှာ သုံးခဲ့တဲ့ `clsx` library ကို သုံးပြီး `link.href` နဲ့ `pathname` ကိုက်ညီတဲ့အခါ (အခြေအနေအလိုက်) အပြာနုရောင် background နဲ့ အပြာရောင်စာသား class name တွေကို active ဖြစ်နေတဲ့ `<Link>` မှာ ထည့်သွင်းပေးပါ။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ကုန်တိုက်ကြီးတစ်ခုရဲ့ ကြမ်းပြင်မြေပုံဘုတ်ပေါ်မှာ "သင် ဒီနေရာမှာ ရောက်နေပါတယ်" ဆိုပြီး အရောင်တောက်တောက်နဲ့ မီးလင်းပြထားတဲ့ အမှတ်အသားလေးလိုပါပဲ။ URL ထဲက `pathname` က သင် ဘယ်နေရာ ရောက်နေသလဲဆိုတာ ဖတ်ပေးပြီး `clsx` ကတော့ ကိုက်ညီတဲ့ မီးလုံးလေးကို အပြာရောင် လင်းပေးလိုက်တာ ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** `usePathname()` က React hook ဖြစ်တာကြောင့် `"use client"` directive ကို ဖိုင်ရဲ့ ထိပ်ဆုံးမှာ မထည့်ဘဲ သုံးလို့မရပါဘူး။ ဒါ့အပြင် `nav-links.tsx` ဟာ Next.js အတွက် သတ်မှတ်ထားတဲ့ အထူးဖိုင်နာမည် မဟုတ်တာကြောင့် ကြိုက်နှစ်သက်ရာ နာမည်ပြောင်းနိုင်ပေမဲ့ နာမည်ပြောင်းရင် သက်ဆိုင်ရာ import statement တွေကိုပါ လိုက်ပြီး update လုပ်ဖို့ မမေ့ပါနဲ့။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/ui/dashboard/nav-links.tsx` ဖိုင်ကို Client Component ပြောင်းဖို့ ထိပ်ဆုံးမှာ `"use client"` ထည့်ပြီး `usePathname()` နဲ့ `clsx` တို့ကို ချိတ်ဆက် စမ်းသပ်ကြည့်ပါ။ Code ပြင်ဆင်ပြီးရင် ဖိုင်ကို save လုပ်ပြီး localhost မှာ home၊ invoices နဲ့ customers link တွေကို နှိပ်ကြည့်ကာ လက်ရှိရောက်နေတဲ့ link မှာ အပြာရောင် highlight ပြောင်းသွားမသွား စစ်ဆေးပါ။
>
> > [!question]- `nav-links.tsx` ဖိုင်ထဲမှာ `usePathname()` ကို သုံးဖို့ ဘာကြောင့် `"use client"` directive ကို ထိပ်ဆုံးမှာ ထည့်ပေးရတာလဲ။
> > **အဖြေ:** `usePathname()` က React hook တစ်ခု ဖြစ်တဲ့အတွက် ဖိုင်ကို Client Component အဖြစ် ပြောင်းလဲမှသာ အသုံးပြုနိုင်မှာ ဖြစ်လို့ `"use client"` directive ကို ထိပ်ဆုံးမှာ ထည့်ပေးရတာ ဖြစ်ပါတယ်။
