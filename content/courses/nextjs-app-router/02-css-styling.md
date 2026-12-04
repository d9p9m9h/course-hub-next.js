---
title: CSS ဖြင့် Styling ပြုလုပ်ခြင်း (CSS Styling)
summary: Global CSS ထည့်သွင်းခြင်း၊ Tailwind CSS နဲ့ CSS Modules နှိုင်းယှဉ်အသုံးပြုခြင်း၊ clsx ဖြင့် conditional class name များ toggle လုပ်ခြင်း။
minutes: 15
objectives:
  - Application ထဲသို့ global.css ကို root layout မှတစ်ဆင့် ထည့်သွင်းခြင်း
  - Tailwind utility classes နဲ့ CSS Modules တို့၏ အသုံးပြုပုံနှင့် ကွာခြားချက်ကို နားလည်ခြင်း
  - clsx library ကိုသုံးပြီး state အလိုက် class name များကို conditional toggle လုပ်ခြင်း
---

[မူရင်း Next.js Learn အခန်း 02](https://nextjs.org/learn/dashboard-app/css-styling)

လက်ရှိမှာတော့ home page မှာ style တွေ ဘာမှ မရှိသေးပါဘူး။ Next.js application ကို style လုပ်နိုင်တဲ့ မတူညီတဲ့ နည်းလမ်းတွေကို လေ့လာကြည့်ရအောင်ပါ။

ဒီအခန်းမှာ...
လေ့လာမယ့် ခေါင်းစဉ်များ

Application ထဲကို global CSS ဖိုင် (file) တစ်ခု ဘယ်လို ထည့်သွင်းမလဲ။

Styling လုပ်တဲ့ မတူညီတဲ့ နည်းလမ်းနှစ်ခုဖြစ်တဲ့ Tailwind နဲ့ CSS modules။

`clsx` utility package ကို သုံးပြီး class name တွေကို အခြေအနေအလိုက် (conditionally) ဘယ်လို ထည့်သွင်းမလဲ။

## Global style များ (Global styles)

`/app/ui` folder ထဲကို ကြည့်လိုက်ရင် `global.css` ဆိုတဲ့ ဖိုင်တစ်ဖိုင်ကို တွေ့ရပါလိမ့်မယ်။ CSS reset rule တွေ၊ လင့်ခ် (link) တွေလို HTML element တွေအတွက် site တစ်ခုလုံးဆိုင်ရာ style တွေ စတဲ့ CSS rule တွေကို application ထဲက route **အားလုံး** ဆီ ထည့်သွင်းဖို့ ဒီဖိုင်ကို သုံးနိုင်ပါတယ်။

`global.css` ကို application ထဲက ဘယ် component ထဲမှာမဆို import လုပ်နိုင်ပေမယ့် အပေါ်ဆုံးအဆင့် component ထဲမှာ ထည့်ထားတာက ပုံမှန်အားဖြင့် ကောင်းတဲ့ အလေ့အကျင့် ဖြစ်ပါတယ်။ Next.js မှာဆိုရင် အဲဒါက [root layout](https://nextjs.org/docs/app/api-reference/file-conventions/layout#root-layouts) ပဲ ဖြစ်ပါတယ် (ဒီအကြောင်းကို နောက်ပိုင်းမှာ ထပ်ရှင်းပြပါမယ်)။

`/app/layout.tsx` ဆီ သွားပြီး `global.css` ဖိုင်ကို import လုပ်ခြင်းအားဖြင့် application ထဲကို global style တွေ ထည့်သွင်းပါ:

/app/layout.tsx

```tsx
// /app/layout.tsx
import '@/app/ui/global.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

Development server ဆက် run နေတုန်းမှာပဲ ပြင်ဆင်ထားတာတွေကို save လုပ်ပြီး browser ထဲမှာ preview ကြည့်လိုက်ပါ။ အခုဆိုရင် home page က အခုလို မြင်ရပါလိမ့်မယ်:

!['Acme' logo၊ ဖော်ပြချက်စာသားနဲ့ login လင့်ခ်တို့ ပါဝင်ပြီး style ထည့်ထားတဲ့ စာမျက်နှာ။](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fhome-page-with-tailwind.png&w=1920&q=75)

ဒါပေမယ့် ခဏနေပါဦး၊ CSS rule တွေ ဘာမှ မထည့်ရသေးဘဲနဲ့ ဒီ style တွေက ဘယ်က ရောက်လာတာလဲ။

`global.css` ထဲကို ကြည့်လိုက်မယ်ဆိုရင် `@tailwind` directive တချို့ကို သတိထားမိပါလိမ့်မယ်:

`/app/ui/global.css`

```css
/* /app/ui/global.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

> [!teaching] 📘 Global style များ (Global styles)
> **အဓိကအချက်:** Next.js application တစ်ခုလုံးမှာ တစ်ပြေးညီ သက်ရောက်စေချင်တဲ့ CSS rule တွေကို `/app/ui/global.css` ဖိုင်ထဲမှာ စုစည်းရေးသားနိုင်ပါတယ်။ ဒီဖိုင်ထဲမှာ browser default style တွေကို ညှိပေးတဲ့ CSS reset rule တွေနဲ့ လင့်ခ်တွေလို HTML element တွေအတွက် site တစ်ခုလုံးဆိုင်ရာ style တွေကို ထည့်သွင်းနိုင်ပါတယ်။ ပြီးတဲ့အခါ အဲဒီ `global.css` ဖိုင်ကို application ရဲ့ အပေါ်ဆုံးအဆင့် component ဖြစ်တဲ့ root layout (`/app/layout.tsx`) ထဲမှာ import လုပ်ပေးလိုက်ရုံနဲ့ application ထဲက route အားလုံးဆီကို style တွေ အလိုအလျောက် ရောက်ရှိသွားမှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Page တစ်ခုချင်းစီ၊ route တစ်ခုချင်းစီတိုင်းမှာ အခြေခံ CSS reset တွေ၊ လင့်ခ်ပုံစံတွေလို တူညီတဲ့ အခြေခံ style တွေကို ထပ်ခါတလဲလဲ ပြန်ရေးနေမယ်ဆိုရင် အချိန်ကုန်သလို ထိန်းသိမ်းပြင်ဆင်ရတာလည်း ခက်ခဲပါလိမ့်မယ်။ `global.css` ကို root layout ထဲမှာ တစ်နေရာတည်း ထည့်သွင်းထားခြင်းအားဖြင့် application တစ်ခုလုံးရဲ့ အခြေခံ ဒီဇိုင်းပုံစံကို တစ်နေရာတည်းကနေ ထိန်းချုပ်နိုင်ပါတယ်။ ဒါ့အပြင် Tailwind ကို အလုပ်လုပ်စေတဲ့ `@tailwind` directive တွေကလည်း ဒီ `global.css` ဖိုင်ထဲမှာပဲ ပါဝင်နေတာမို့ ဒီဖိုင်ကို import မလုပ်ရင် home page က style မပါတဲ့ အနေအထားအတိုင်းပဲ ဖြစ်နေမှာပါ။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/app/ui` folder ထဲမှာ `global.css` ဖိုင် ရှိနေပြီး အဲဒီထဲမှာ `@tailwind` directive တွေနဲ့ site တစ်ခုလုံးဆိုင်ရာ CSS rule တွေ ပါဝင်ပါတယ်။
> 2. `/app/layout.tsx` (root layout) ဖိုင်ကို ဖွင့်ပြီး `global.css` ကို import လုပ်ပေးလိုက်ပါတယ်။
> 3. Development server ဆက် run နေတဲ့အချိန်မှာ ဖိုင်ကို save လုပ်လိုက်တာနဲ့ Next.js က root layout ကတစ်ဆင့် route အားလုံးဆီ global style တွေကို သက်ရောက်စေပြီး browser ထဲမှာ 'Acme' logo၊ ဖော်ပြချက်စာသားနဲ့ login လင့်ခ်တို့ကို style စုံစုံလင်လင်နဲ့ မြင်တွေ့ရမှာ ဖြစ်ပါတယ်။
>
> ```mermaid
> flowchart LR
>   A["/app/ui/global.css (@tailwind directives)"] --> B["/app/layout.tsx (root layout)"]
>   B --> C["application ထဲက route အားလုံး"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** အိမ်တစ်အိမ်လုံးရဲ့ မီးကြိုးနဲ့ ရေပိုက်စနစ်ကို အခန်းတိုင်းမှာ သီးခြား မီးစက်၊ ရေတိုင်ကီ တစ်လုံးစီ ထားမယ့်အစား အိမ်ရဲ့ ပင်မမိန်းဘုတ်ကနေ တစ်ခါတည်း ချိတ်ဆက်ဖြန့်ဝေလိုက်တာနဲ့ တူပါတယ်။ ပင်မမိန်းဘုတ်ဖြစ်တဲ့ root layout မှာ `global.css` ကို ချိတ်ဆက်လိုက်တာနဲ့ အခန်းတိုင်း (route တိုင်း) ဆီကို အခြေခံ style တွေ အလိုအလျောက် ရောက်သွားပါတယ်။
>
> **သတိပြုရန်:** `global.css` ကို ဘယ် component ထဲမှာမဆို import လုပ်လို့ ရပေမယ့် root layout (`/app/layout.tsx`) ထဲမှာပဲ ထည့်ထားဖို့ အကြံပြုထားပါတယ်။ ပြီးတော့ ဒီဖိုင်ထဲမှာ ထည့်သမျှ CSS rule တွေဟာ route တစ်ခုတည်းအတွက် မဟုတ်ဘဲ application ထဲက route အားလုံးအပေါ် သက်ရောက်သွားတာမို့ တစ်ဆိုက်လုံးအတွက် လိုအပ်တဲ့ rule တွေကိုပဲ ထည့်သင့်ပါတယ်။ CSS rule အသစ်တစ်ခုမှ မရေးရသေးဘဲ home page မှာ style တွေ ပေါ်လာတာဟာ `global.css` ထဲက `@tailwind` directive တွေကြောင့် ဖြစ်တယ်ဆိုတာကိုလည်း သတိထားပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/layout.tsx` ဖိုင်ကို ဖွင့်ပြီး `/app/ui/global.css` ကို import လုပ်ထည့်ကြည့်ပါ။ ပြီးရင် development server run နေတုန်းမှာပဲ save လုပ်ပြီး browser ထဲက home page မှာ Acme logo နဲ့ login လင့်ခ်တို့ style ပြောင်းသွားတာကို တိုက်ရိုက် စစ်ဆေးကြည့်ပါ။
>
> > [!question]- global.css ကို ဘာကြောင့် component အသေးလေးတွေထဲမှာ မဟုတ်ဘဲ /app/layout.tsx ထဲမှာ import လုပ်သင့်တာလဲ။
> > **အဖြေ:** `/app/layout.tsx` က Next.js application ရဲ့ အပေါ်ဆုံးအဆင့် root layout ဖြစ်တာကြောင့် အဲဒီမှာ import လုပ်လိုက်ခြင်းအားဖြင့် site တစ်ခုလုံးဆိုင်ရာ style တွေနဲ့ `@tailwind` directive တွေကို application ထဲက route အားလုံးဆီ တစ်စုတစ်စည်းတည်း သက်ရောက်စေနိုင်လို့ ဖြစ်ပါတယ်။

## Tailwind (Tailwind)

[Tailwind](https://tailwindcss.com/) ဆိုတာ React code ထဲမှာပဲ [utility class တွေ](https://tailwindcss.com/docs/utility-first) ကို တိုက်ရိုက် မြန်မြန်ဆန်ဆန် ရေးသားခွင့်ပြုခြင်းအားဖြင့် development လုပ်ငန်းစဉ်ကို မြန်ဆန်စေတဲ့ CSS framework တစ်ခု ဖြစ်ပါတယ်။

Tailwind မှာဆိုရင် class name တွေ ထည့်ပြီး element တွေကို style လုပ်ပါတယ်။ ဥပမာ `"text-blue-500"` ကို ထည့်ပေးလိုက်ရင် `<h1>` စာသားက အပြာရောင် ပြောင်းသွားပါလိမ့်မယ်:

```tsx
<h1 className="text-blue-500">I'm blue!</h1>
```

CSS style တွေကို global အနေနဲ့ မျှဝေသုံးစွဲထားပေမယ့် class တစ်ခုချင်းစီကို element တစ်ခုချင်းစီအပေါ်မှာပဲ သီးသန့် သက်ရောက်စေပါတယ်။ ဆိုလိုတာက element တစ်ခုကို ထပ်ထည့်တာပဲဖြစ်ဖြစ် ဖျက်လိုက်တာပဲဖြစ်ဖြစ် သီးခြား stylesheet တွေကို ထိန်းသိမ်းနေရတာမျိုး၊ style ချင်း ထပ်တာ (style collision) မျိုး ဒါမှမဟုတ် application ကြီးမားလာတာနဲ့အမျှ CSS bundle အရွယ်အစား ကြီးထွားလာတာမျိုးတွေအတွက် စိတ်ပူစရာ မလိုတော့ပါဘူး။

Project အသစ်တစ်ခု စတင်ဖို့ `create-next-app` ကို သုံးတဲ့အခါ Next.js က Tailwind သုံးချင်လားလို့ မေးပါလိမ့်မယ်။ `yes` ကို ရွေးလိုက်မယ်ဆိုရင် Next.js က လိုအပ်တဲ့ package တွေကို အလိုအလျောက် install လုပ်ပေးပြီး application ထဲမှာ Tailwind ကို configure လုပ်ပေးသွားမှာ ဖြစ်ပါတယ်။

`/app/page.tsx` ကို ကြည့်လိုက်ရင် နမူနာထဲမှာ Tailwind class တွေ သုံးထားတာကို တွေ့ရပါလိမ့်မယ်။

`/app/page.tsx`

```tsx
// /app/page.tsx (Tailwind example)
import AcmeLogo from '@/app/ui/acme-logo';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function Page() {
  return (
    // These are Tailwind classes:
    <main className="flex min-h-screen flex-col p-6">
      <div className="flex h-20 shrink-0 items-end rounded-lg bg-blue-500 p-4 md:h-52">
    // ...
  )
}
```

Tailwind ကို ပထမဆုံးအကြိမ် သုံးဖူးတာဆိုရင်လည်း စိတ်မပူပါနဲ့။ အချိန်ကုန်သက်သာအောင် အသုံးပြုရမယ့် component တွေအားလုံးကို ကြိုတင် style လုပ်ပေးထားပြီးသား ဖြစ်ပါတယ်။

Tailwind နဲ့ စမ်းသပ်ကြည့်ကြရအောင်! အောက်က code ကို copy ကူးပြီး `/app/page.tsx` ထဲက `<p>` element ရဲ့ အပေါ်မှာ paste လုပ်လိုက်ပါ:

`/app/page.tsx`

```tsx
// /app/page.tsx (triangle div)
<div
  className="relative w-0 h-0 border-l-[15px] border-r-[15px] border-b-[26px] border-l-transparent border-r-transparent border-b-black"
/>
```

> [!teaching] 📘 Tailwind (Tailwind)
> **အဓိကအချက်:** Tailwind ဆိုတာ React code ထဲမှာပဲ အသင့်သုံး utility class တွေကို တိုက်ရိုက်ထည့်ရေးပြီး UI ကို မြန်မြန်ဆန်ဆန် style လုပ်နိုင်တဲ့ CSS framework တစ်ခု ဖြစ်ပါတယ်။ ဥပမာ `"text-blue-500"` ဆိုတဲ့ class name လေးကို `<h1>` element မှာ ထည့်ပေးလိုက်ရုံနဲ့ စာသားအရောင်က အပြာရောင် ပြောင်းသွားပါတယ်။ `create-next-app` နဲ့ project အသစ်စတဲ့အခါ Tailwind သုံးမလားဆိုတာကို `yes` ရွေးလိုက်ရင် Next.js က လိုအပ်တဲ့ package တွေနဲ့ configuration တွေကို အလိုအလျောက် ပြင်ဆင်ပေးထားပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** ပုံမှန် CSS ရေးသားနည်းမှာ element တစ်ခု style ထည့်ဖို့ stylesheet ဖိုင်တစ်ခု သီးခြားဖွင့်၊ class name အသစ်စဉ်းစား၊ CSS ဖိုင်နဲ့ component ဖိုင်ကြား အသွားအပြန် ကူးပြောင်းနေရတတ်ပါတယ်။ Application ကြီးလာတာနဲ့အမျှ stylesheet ဖိုင်တွေ များလာတာ၊ class name ချင်း တူသွားလို့ style ချင်း ထပ်ကုန်တာ (style collision) နဲ့ CSS bundle အရွယ်အစား ကြီးထွားလာတာမျိုးတွေ ကြုံရတတ်ပါတယ်။ Tailwind မှာတော့ CSS style တွေကို global အနေနဲ့ မျှဝေထားပေမယ့် class တစ်ခုချင်းစီက သက်ဆိုင်ရာ element တစ်ခုချင်းစီအပေါ်မှာပဲ သီးသန့် သက်ရောက်တာမို့ element တွေကို ထပ်ထည့်တာပဲဖြစ်ဖြစ် ဖျက်လိုက်တာပဲဖြစ်ဖြစ် အဲဒီပြဿနာတွေအတွက် စိတ်ပူစရာ မလိုတော့ပါဘူး။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `global.css` ထဲက `@tailwind` directive တွေက Tailwind ရဲ့ utility class တွေကို project ထဲမှာ အသုံးပြုနိုင်အောင် ပြင်ဆင်ပေးပါတယ်။
> 2. `/app/page.tsx` လို React component တွေထဲက JSX element တွေ (ဥပမာ `<p>`, `<h1>`, `<div>`) မှာ Tailwind class name တွေကို တိုက်ရိုက် ထည့်သွင်းရေးသားပါတယ်။
> 3. Element တစ်ခုကို ပြင်ဆင်တာ ဒါမှမဟုတ် ဖျက်လိုက်တာ လုပ်တဲ့အခါ သီးခြား CSS ဖိုင်ကို လိုက်ပြင်နေစရာ မလိုဘဲ အဲဒီ JSX element ပေါ်က class name တွေသာ အတူပါသွားတာကြောင့် တခြားနေရာက element တွေရဲ့ style ကို သွားမထိခိုက်စေပါဘူး။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင်တစ်ဆိုင်မှာ ဟင်းတစ်ပွဲစီအတွက် ဟင်းချက်နည်းစာအုပ် အသစ်တစ်အုပ်စီ သီးခြားရေးမှတ်နေမယ့်အစား မီးဖိုချောင်ထဲမှာ အသင့်ရှိပြီးသား ဟင်းခတ်အမွှေးအကြိုင်ပုလင်းလေးတွေ ("အချို"၊ "အစပ်"၊ "အငန်") ကို လိုအပ်တဲ့ ပန်းကန်ထဲ တိုက်ရိုက် ဖြူးထည့်လိုက်တာနဲ့ တူပါတယ်။ ပန်းကန်တစ်ချပ်ထဲ ထည့်လိုက်တဲ့ အမွှေးအကြိုင်က အဲဒီပန်းကန်တစ်ချပ်တည်းပေါ်မှာပဲ အရသာပြောင်းစေပြီး ဘေးက တခြားပန်းကန်တွေနဲ့ ရောထွေးမသွားပါဘူး။
>
> **သတိပြုရန်:** Tailwind ကို ပထမဆုံး စသုံးဖူးသူဆိုရင် class name တွေ အများကြီးမြင်ရလို့ စိတ်ရှုပ်စရာ မလိုပါဘူး။ ဒီသင်ခန်းစာထဲမှာ အချိန်ကုန်သက်သာစေဖို့ component တွေအားလုံးကို ကြိုတင် style လုပ်ပေးထားပြီးသား ဖြစ်ပါတယ်။ လေ့ကျင့်ခန်းအနေနဲ့ `/app/page.tsx` ထဲက `<p>` element အပေါ်မှာ code snippet အသစ် ထည့်စမ်းတဲ့အခါ နေရာမှန်အောင် သေချာဂရုစိုက် ထည့်ပေးပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/page.tsx` ဖိုင်ကို ဖွင့်ပြီး အခန်းထဲမှာ ပေးထားတဲ့ code snippet ကို copy ကူးကာ `<p>` element ရဲ့ အပေါ်တည့်တည့်မှာ paste လုပ်ကြည့်ပါ။ Save လုပ်ပြီး browser ထဲမှာ ဘယ်လိုပုံသဏ္ဌာန် ထွက်ပေါ်လာသလဲဆိုတာ ကြည့်ပြီးတဲ့နောက် အဲဒီ `<div>` ထဲက class name တွေကို နားလည်သလို ပြောင်းလဲစမ်းသပ်ကြည့်နိုင်ပါတယ်။
>
> > [!question]- Tailwind မှာ class တွေကို global အနေနဲ့ မျှဝေသုံးစွဲထားပေမယ့် ဘာကြောင့် style ချင်း ထပ်တာ (style collision) မဖြစ်တာလဲ။
> > **အဖြေ:** Utility class တစ်ခုချင်းစီဟာ ကိုယ်ထည့်သွင်းထားတဲ့ သက်ဆိုင်ရာ element တစ်ခုချင်းစီအပေါ်မှာပဲ သီးသန့် သက်ရောက်စေတာကြောင့် element အသစ်ထည့်တာ ဒါမှမဟုတ် ဖျက်လိုက်တာတွေ လုပ်တဲ့အခါ တခြား element တွေနဲ့ style ချင်း ငြိစွန်းတာမျိုး မဖြစ်စေလို့ ဖြစ်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

အထက်က code snippet ကို သုံးလိုက်တဲ့အခါ ဘယ်လို ပုံသဏ္ဌာန်ကို မြင်ရသလဲ။

A

`A yellow star`
အဝါရောင် ကြယ်တစ်ပွင့်

B

`A blue triangle`
အပြာရောင် တြိဂံတစ်ခု

C

`A black triangle`
အနက်ရောင် တြိဂံတစ်ခု

D

`A red circle`
အနီရောင် စက်ဝိုင်းတစ်ခု

သမားရိုးကျ CSS rule တွေ ရေးရတာ ဒါမှမဟုတ် style တွေကို JSX နဲ့ သီးခြားခွဲထားရတာကို ပိုနှစ်သက်တယ်ဆိုရင် CSS Modules က အစားထိုး ရွေးချယ်စရာကောင်းတစ်ခု ဖြစ်ပါတယ်။

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** C — [ဖိုင်ပြင်ပ] `/app/page.tsx` ထဲက `<p>` element အပေါ်မှာ paste လုပ်လိုက်တဲ့ `<div>` code snippet ဟာ အကျယ်နဲ့ အမြင့်ကို သုညထားပြီး border တွေရဲ့ အရောင်နဲ့ transparent border တွေကို ချိန်ညှိပေးထားတဲ့ Tailwind utility class တွေကို သုံးထားတာကြောင့် browser ထဲမှာ အနက်ရောင် တြိဂံတစ်ခု (A black triangle) အဖြစ် ပေါ်လာမှာ ဖြစ်ပါတယ်။

## CSS Modules (CSS Modules)

[CSS Modules](https://nextjs.org/docs/app/getting-started/css#css-modules) က သီးသန့် (unique) class name တွေကို အလိုအလျောက် ဖန်တီးပေးခြင်းအားဖြင့် CSS ကို component တစ်ခုအတွင်းမှာပဲ scope သတ်မှတ်ပေးနိုင်တာမို့ style ချင်း ထပ်မှာကိုလည်း စိတ်ပူစရာ မလိုတော့ပါဘူး။

ဒီသင်ခန်းစာမှာ Tailwind ကိုပဲ ဆက်လက်အသုံးပြုသွားမှာ ဖြစ်ပေမယ့် CSS modules ကို သုံးပြီး အထက်က quiz ထဲက ရလဒ်အတိုင်း ဘယ်လို ရရှိနိုင်မလဲဆိုတာ ခဏလောက် ကြည့်ကြည့်ရအောင်ပါ။

`/app/ui` ထဲမှာ `home.module.css` ဆိုတဲ့ ဖိုင်အသစ်တစ်ဖိုင် ဖန်တီးပြီး အောက်ပါ CSS rule တွေကို ထည့်သွင်းလိုက်ပါ:

`/app/ui/home.module.css`

```css
/* /app/ui/home.module.css */
.shape {
  height: 0;
  width: 0;
  border-bottom: 30px solid black;
  border-left: 20px solid transparent;
  border-right: 20px solid transparent;
}
```

ပြီးရင် `/app/page.tsx` ဖိုင်ထဲမှာ style တွေကို import လုပ်ပြီး ကိုယ်ထည့်ထားတဲ့ `<div>` ထဲက Tailwind class name တွေနေရာမှာ `styles.shape` နဲ့ အစားထိုးလိုက်ပါ:

`/app/page.tsx`

```tsx
// /app/page.tsx (CSS modules)
import AcmeLogo from '@/app/ui/acme-logo';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import styles from '@/app/ui/home.module.css';

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col p-6">
      <div className={styles.shape} />
    // ...
  )
}
```

ပြင်ဆင်ထားတာတွေကို save လုပ်ပြီး browser ထဲမှာ preview ကြည့်လိုက်ပါ။ အရင်အတိုင်း တူညီတဲ့ ပုံသဏ္ဌာန်ကိုပဲ မြင်ရပါလိမ့်မယ်။

Tailwind နဲ့ CSS modules တို့က Next.js application တွေကို style လုပ်ရာမှာ အသုံးအများဆုံး နည်းလမ်းနှစ်ခု ဖြစ်ပါတယ်။ တစ်ခုကိုပဲ သုံးမလား၊ နောက်တစ်ခုကိုပဲ သုံးမလားဆိုတာကတော့ ကိုယ့်ရဲ့ နှစ်သက်မှုပေါ်မှာ မူတည်ပါတယ် - application တစ်ခုတည်းမှာပဲ နှစ်ခုလုံးကိုတောင် တွဲသုံးလို့ ရပါသေးတယ်!

> [!teaching] 📘 CSS Modules (CSS Modules)
> **အဓိကအချက်:** CSS Modules ဆိုတာ သမားရိုးကျ CSS rule တွေ ရေးသားရတာကို နှစ်သက်သူတွေ၊ ဒါမှမဟုတ် style code တွေကို JSX နဲ့ သီးခြားခွဲထားချင်သူတွေအတွက် Tailwind အစား ရွေးချယ်သုံးနိုင်တဲ့ နည်းလမ်းတစ်ခု ဖြစ်ပါတယ်။ CSS Modules က CSS class name တွေကို နောက်ကွယ်မှာ မတူညီတဲ့ သီးသန့် (unique) နာမည်တွေအဖြစ် အလိုအလျောက် ဖန်တီးပေးပြီး CSS ကို component တစ်ခုအတွင်းမှာပဲ scope သတ်မှတ်ပေးပါတယ်။ ဒါကြောင့် ဖိုင်မတူတဲ့ component တွေမှာ class name တူနေရင်တောင် style ချင်း ထပ်မှာကို စိတ်ပူစရာ မလိုတော့ပါဘူး။
>
> **ဘာကြောင့်လိုသလဲ:** Developer တိုင်းက JSX ထဲမှာ utility class တွေ အရှည်ကြီး ထည့်ရေးရတာကို နှစ်သက်ကြတာ မဟုတ်ပါဘူး။ တကယ်လို့ ကိုယ်က ရိုးရိုး CSS ဖိုင်သီးသန့်ခွဲရေးချင်တယ်ဆိုရင် [ဖိုင်ပြင်ပ] သာမန် global CSS ဖိုင်တွေမှာ ကြုံရတတ်တဲ့ ပြဿနာကတော့ တခြား component တစ်ခုက class name နဲ့ သွားတူပြီး style ချင်း ရောထွေးသွားတတ်တာပါပဲ။ CSS Modules ကို သုံးခြင်းအားဖြင့် သမားရိုးကျ CSS ရေးသားပုံအတိုင်း ရေးနိုင်သလို component တစ်ခုချင်းစီအလိုက် style တွေကို သီးသန့်ခွဲထုတ်ကာကွယ်ပေးထားနိုင်တဲ့ အကျိုးကျေးဇူးကိုပါ တစ်ပြိုင်နက် ရရှိနိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/app/ui` folder ထဲမှာ `home.module.css` လို [ဖိုင်ပြင်ပ] `.module.css` နဲ့ အဆုံးသတ်တဲ့ CSS ဖိုင်အသစ်တစ်ခု ဖန်တီးပြီး လိုချင်တဲ့ CSS rule တွေကို ရေးသားပါတယ်။
> 2. `/app/page.tsx` လို component ဖိုင်ထဲမှာ အဲဒီ CSS ဖိုင်ကို import လုပ်ပါတယ်။
> 3. JSX ထဲက `<div>` မှာ Tailwind class name တွေအစား `styles.shape` လို object property ပုံစံနဲ့ ထည့်သွင်းပေးလိုက်တဲ့အခါ Next.js က unique class name တစ်ခုအဖြစ် ပြောင်းလဲချိတ်ဆက်ပေးပြီး browser ထဲမှာ အရင်တြိဂံပုံစံအတိုင်းပဲ မြင်ရမှာ ဖြစ်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာသင်ခန်းတိုင်းမှာ "ခေါင်းဆောင်" ဆိုတဲ့ ရာထူးနာမည် တူနေပေမယ့် ကျောင်းအုပ်ကြီးက "၁-တန်း-ခေါင်းဆောင်-ကခဂ"၊ "၂-တန်း-ခေါင်းဆောင်-ဃငစ" ဆိုပြီး အခန်းနဲ့ နံပါတ်တွဲလျက် သီးသန့်တံဆိပ်ကပ်ပေးလိုက်တာနဲ့ တူပါတယ်။ ကိုယ့်အခန်းထဲမှာ ကိုယ်က "ခေါင်းဆောင်" လို့ပဲ ရိုးရိုးခေါ်ပေမယ့် တခြားအခန်းက "ခေါင်းဆောင်" နဲ့ ဘယ်တော့မှ လူမှားမသွားတော့ပါဘူး။
>
> **သတိပြုရန်:** ဒီသင်ခန်းစာတစ်လျှောက်လုံးမှာတော့ Tailwind ကိုပဲ ဆက်လက်အသုံးပြုသွားမှာ ဖြစ်ပါတယ်။ CSS Modules ကို သုံးဖို့ `home.module.css` ဖိုင်ဖန်တီးပြီး စမ်းသပ်ပြတာက နှစ်မျိုးလုံး ဘယ်လိုအလုပ်လုပ်တယ်ဆိုတာ နားလည်စေဖို့ပဲ ဖြစ်ပါတယ်။ လက်တွေ့ project တွေမှာ Tailwind နဲ့ CSS Modules ထဲက ကိုယ်ကြိုက်ရာကို ရွေးသုံးနိုင်သလို application တစ်ခုတည်းမှာပဲ နှစ်ခုလုံးကိုတောင် တွဲသုံးလို့ ရပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/ui` ထဲမှာ `home.module.css` ဖိုင်အသစ် ဖန်တီးပြီး CSS rule တွေ ထည့်ကြည့်ပါ။ ပြီးရင် `/app/page.tsx` ထဲမှာ အဲဒီ style ကို import လုပ်ကာ စောစောက ထည့်ထားတဲ့ `<div>` ရဲ့ Tailwind class name တွေအစား `styles.shape` ကို အစားထိုးပြီး browser ထဲမှာ တူညီတဲ့ ပုံသဏ္ဌာန် ထွက်မထွက် စစ်ဆေးကြည့်ပါ။
>
> > [!question]- application တစ်ခုတည်းမှာ Tailwind နဲ့ CSS Modules နှစ်ခုလုံးကို အတူတကွ တွဲသုံးလို့ ရနိုင်ပါသလား။
> > **အဖြေ:** ရပါတယ်။ Tailwind နဲ့ CSS Modules ဟာ Next.js application တွေမှာ အသုံးအများဆုံး နည်းလမ်းနှစ်ခုဖြစ်ပြီး ကိုယ့်နှစ်သက်မှုပေါ် မူတည်ကာ တစ်ခုတည်းကိုပဲ သုံးနိုင်သလို application တစ်ခုတည်းမှာပဲ နှစ်ခုလုံးကို တွဲဖက်အသုံးပြုနိုင်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

CSS modules ကို အသုံးပြုခြင်းရဲ့ အကျိုးကျေးဇူးတစ်ခုက ဘာလဲ။

A

`Increase the global scope of CSS classes, making them easier to manage across different files.`
CSS class တွေရဲ့ global scope ကို တိုးမြှင့်ပေးပြီး မတူညီတဲ့ ဖိုင်တွေကြားမှာ စီမံခန့်ခွဲရ ပိုလွယ်ကူစေပါတယ်။

B

`Provide a way to make CSS classes locally scoped to components by default, reducing the risk of styling conflicts.`
CSS class တွေကို default အနေနဲ့ component တွေဆီမှာပဲ locally scoped ဖြစ်အောင် လုပ်ဆောင်ပေးနိုင်ပြီး styling conflict ဖြစ်နိုင်ခြေကို လျှော့ချပေးပါတယ်။

C

Automatically compress and minify CSS files for faster page loading.
Page load မြန်ဆန်စေဖို့ CSS ဖိုင်တွေကို အလိုအလျောက် compress နဲ့ minify လုပ်ပေးပါတယ်။

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** B — CSS Modules ဟာ component တစ်ခုချင်းစီအတွက် သီးသန့် (unique) class name တွေကို အလိုအလျောက် ဖန်တီးပေးခြင်းအားဖြင့် CSS class တွေကို default အနေနဲ့ အဲဒီ component အတွင်းမှာပဲ locally scoped ဖြစ်အောင် လုပ်ဆောင်ပေးပြီး styling conflict ဖြစ်နိုင်ခြေကို လျှော့ချပေးပါတယ်။ (Option A က global scope ကို တိုးစေတယ်ဆိုတာနဲ့ ပြောင်းပြန်ဖြစ်နေပြီး၊ Option C က CSS Modules ရဲ့ လုပ်ဆောင်ချက် မဟုတ်ပါဘူး။)

## `clsx` library ကို သုံးပြီး class name တွေကို toggle လုပ်ခြင်း (Using the `clsx` library to toggle class names)

State ဒါမှမဟုတ် တခြား သတ်မှတ်ချက်တစ်ခုခုပေါ် မူတည်ပြီး element တစ်ခုကို အခြေအနေအလိုက် style လုပ်ဖို့ လိုအပ်တဲ့ အခါမျိုးတွေ ရှိနိုင်ပါတယ်။

[`clsx`](https://www.npmjs.com/package/clsx) က class name တွေကို လွယ်လွယ်ကူကူ toggle လုပ်နိုင်စေတဲ့ library တစ်ခု ဖြစ်ပါတယ်။ အသေးစိတ်အချက်အလက်တွေအတွက် [documentation](https://github.com/lukeed/clsx) ကို ကြည့်ကြည့်ဖို့ အကြံပြုပါတယ်၊ ဒါပေမယ့် အခြေခံ အသုံးပြုပုံကတော့ အခုလို ဖြစ်ပါတယ်:

- `status` ကို လက်ခံတဲ့ `InvoiceStatus` component တစ်ခု ဖန်တီးချင်တယ်လို့ ယူဆကြည့်ပါ။ အဲဒီ status က `'pending'` ဒါမှမဟုတ် `'paid'` ဖြစ်နိုင်ပါတယ်။
- တကယ်လို့ `'paid'` ဖြစ်နေရင် အရောင်ကို အစိမ်းရောင် ဖြစ်စေချင်ပါတယ်။ တကယ်လို့ `'pending'` ဖြစ်နေရင် အရောင်ကို မီးခိုးရောင် ဖြစ်စေချင်ပါတယ်။

`clsx` ကို သုံးပြီး class တွေကို အခြေအနေအလိုက် အခုလို ထည့်သွင်းအသုံးပြုနိုင်ပါတယ်:

`/app/ui/invoices/status.tsx`

```tsx
// /app/ui/invoices/status.tsx
import clsx from 'clsx';

export default function InvoiceStatus({ status }: { status: string }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-2 py-1 text-sm',
        {
          'bg-gray-100 text-gray-500': status === 'pending',
          'bg-green-500 text-white': status === 'paid',
        },
      )}
    >
    // ...
)}
```

> [!teaching] 📘 `clsx` library ကို သုံးပြီး class name တွေကို toggle လုပ်ခြင်း
> **အဓိကအချက်:** Web application တစ်ခုမှာ component ရဲ့ `state` ဒါမှမဟုတ် တခြား သတ်မှတ်ချက်တစ်ခုခုပေါ် မူတည်ပြီး အရောင်နဲ့ style တွေကို ပြောင်းလဲပြသဖို့ လိုအပ်လာတတ်ပါတယ်။ `clsx` ဆိုတာ အဲဒီလို အခြေအနေအလိုက် CSS class name တွေကို လွယ်လွယ်ကူကူ အဖွင့်အပိတ်/အပြောင်းအလဲ (toggle) လုပ်ပေးနိုင်တဲ့ library တစ်ခု ဖြစ်ပါတယ်။ ဥပမာ `InvoiceStatus` component ထဲမှာ `status` က `'paid'` ဖြစ်ရင် အစိမ်းရောင်၊ `'pending'` ဖြစ်ရင် မီးခိုးရောင် ပြသဖို့အတွက် `clsx` ကို သုံးနိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** [ဖိုင်ပြင်ပ] အခြေအနေပေါ် မူတည်ပြီး `className` string တွေကို ကိုယ်တိုင် ternary operator ဒါမှမဟုတ် string တွေ ဆက်ပြီး ရေးသားမယ်ဆိုရင် condition တွေ များလာတဲ့အခါ code ဖတ်ရခက်သလို space ကျန်ခဲ့တာ၊ `undefined` စာသား ဝင်ကုန်တာမျိုး အမှားတွေ ဖြစ်တတ်ပါတယ်။ `clsx` library ကို သုံးလိုက်ခြင်းအားဖြင့် ဘယ်အခြေအနေမှာ ဘယ် class ကို ထည့်မလဲဆိုတာကို သပ်သပ်ရပ်ရပ်နဲ့ ဖတ်ရလွယ်အောင် ရေးသားနိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/app/ui/invoices/status.tsx` ထဲက `InvoiceStatus` component လိုမျိုး `status` ကို လက်ခံမယ့် component ထဲမှာ `clsx` ကို import လုပ်ထားပါတယ်။
> 2. Component ထဲက `className` နေရာမှာ `clsx(...)` ကို ခေါ်သုံးပြီး [ဖိုင်ပြင်ပ] အမြဲတမ်းပါဝင်မယ့် အခြေခံ class တွေနဲ့အတူ object တစ်ခုထဲမှာ အခြေအနေအလိုက် ထည့်ချင်တဲ့ class တွေကို တွဲပေးလိုက်ပါတယ်။
> 3. `status` တန်ဖိုးက `'pending'` ဖြစ်နေရင် မီးခိုးရောင်အတွက် class တွေကိုပဲ ရွေးထည့်ပေးပြီး၊ `'paid'` ဖြစ်နေရင် အစိမ်းရောင်အတွက် class တွေကို အလိုအလျောက် ပြောင်းထည့်ပေးသွားမှာ ဖြစ်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** လမ်းဆုံမီးပွိုင့်တစ်ခုက အခြေအနေပေါ် မူတည်ပြီး မီးလုံးတိုင် တစ်တိုင်တည်းပေါ်မှာပဲ အစိမ်းမီးနဲ့ အနီမီးကို အလှည့်ကျ လင်းပေးနေတာနဲ့ တူပါတယ်။ မီးတိုင်ကြီးတစ်ခုလုံး (component ရဲ့ အခြေခံ style) က အမြဲတမ်း အတူတူပဲ ရှိနေပေမယ့် လက်ရှိအခြေအနေ (`status`) ပေါ် မူတည်ပြီး ဖွင့်ပေးတဲ့ မီးရောင် (class name) ကတော့ အလိုအလျောက် ပြောင်းလဲသွားပါတယ်။
>
> **သတိပြုရန်:** `clsx` ထဲမှာ condition တွေ မှားမရေးမိအောင် `status` တန်ဖိုးတွေ (`'pending'` လား `'paid'` လား) ကို တိတိကျကျ စစ်ဆေးဖို့ လိုပါတယ်။ အသေးစိတ် အချက်အလက်တွေနဲ့ တခြား အသုံးပြုပုံတွေကို ပိုသိချင်ရင် အခန်းထဲမှာ ညွှန်းထားတဲ့ `clsx` documentation ကို ဆက်လက် ဖတ်ရှုနိုင်ပါတယ်။
>
> > [!question]- InvoiceStatus component ထဲမှာ status က 'paid' ဖြစ်တဲ့အခါ အစိမ်းရောင်၊ 'pending' ဖြစ်တဲ့အခါ မီးခိုးရောင် ပြောင်းပေးဖို့ ဘယ် library ကို အသုံးပြုထားသလဲ။
> > **အဖြေ:** အခြေအနေအလိုက် class name တွေကို အလွယ်တကူ toggle လုပ်နိုင်စေတဲ့ `clsx` library ကို အသုံးပြုထားပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Code editor ထဲမှာ "clsx" ကို ရှာကြည့်ပါ၊ ဘယ် component တွေက class name တွေကို အခြေအနေအလိုက် ထည့်သွင်းဖို့ အဲဒါကို သုံးထားသလဲ။

A

`status.tsx` နဲ့ `pagination.tsx`

B

`table.tsx` နဲ့ `status.tsx`

C

`nav-links.tsx` နဲ့ `table.tsx`

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** A — ဒီအခန်းထဲက `/app/ui/invoices/status.tsx` မှာ `clsx` ကို သုံးပြီး `'pending'` နဲ့ `'paid'` status အလိုက် class name တွေကို toggle လုပ်ထားတာကို တွေ့ရပါတယ်။ [ဖိုင်ပြင်ပ] Starter codebase ထဲမှာ ရှာကြည့်ရင် `pagination.tsx` ထဲမှာလည်း active ဖြစ်နေတဲ့ စာမျက်နှာနံပါတ်နဲ့ disable ဖြစ်နေတဲ့ arrow button တွေကို style ပြောင်းဖို့ `clsx` ကို အသုံးပြုထားတာ တွေ့ရပါလိမ့်မယ် (`table.tsx` ထဲမှာတော့ `InvoiceStatus` component ကို ခေါ်သုံးထားတာပဲ ရှိပြီး `clsx` ကို တိုက်ရိုက် မသုံးထားပါဘူး)။

## တခြား Styling နည်းလမ်းများ (Other styling solutions)

ဆွေးနွေးခဲ့တဲ့ နည်းလမ်းတွေအပြင် Next.js application ကို အောက်ပါတို့နဲ့လည်း style လုပ်နိုင်ပါသေးတယ်:

- `.css` နဲ့ `.scss` ဖိုင်တွေကို import လုပ်ခွင့်ပေးတဲ့ Sass။
- [styled-jsx](https://github.com/vercel/styled-jsx)၊ [styled-components](https://github.com/vercel/next.js/tree/canary/examples/with-styled-components) နဲ့ [emotion](https://github.com/vercel/next.js/tree/canary/examples/with-emotion) တို့လို CSS-in-JS library တွေ။

အချက်အလက် ထပ်မံသိရှိဖို့ [CSS documentation](https://nextjs.org/docs/app/building-your-application/styling) ကို ကြည့်ရှုနိုင်ပါတယ်။
