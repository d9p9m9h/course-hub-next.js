---
title: အသုံးပြုရလွယ်ကူမှုကို မြှင့်တင်ခြင်း (Improving Accessibility)
summary: eslint-plugin-jsx-a11y ဖြင့် accessibility စစ်ဆေးခြင်း၊ semantic HTML နှင့် label များ၊ browser vs server-side form validation နှင့် React useActionState ဖြင့် form error များကို ကိုင်တွယ်ပြသခြင်း။
minutes: 20
objectives:
  - Next.js တွင် eslint-plugin-jsx-a11y ဖြင့် accessibility ပြဿနာများကို စစ်ဆေးဖမ်းယူခြင်း
  - Semantic HTML၊ labelling နှင့် focus outline များဖြင့် form accessibility မြှင့်တင်ခြင်း
  - Zod safeParse ဖြင့် server-side form validation ပြုလုပ်ခြင်း
  - React useActionState hook ဖြင့် form error များနှင့် aria labels များကို ကိုင်တွယ်ပြသခြင်း
---

[မူရင်း Next.js Learn အခန်း 13](https://nextjs.org/learn/dashboard-app/improving-accessibility)

အရင်အခန်းမှာ error တွေ (404 error တွေ အပါအဝင်) ကို ဘယ်လို ဖမ်းယူပြီး user ဆီ fallback ပြသမလဲဆိုတာကို ကြည့်ခဲ့ပါတယ်။ ဒါပေမဲ့ နောက်ထပ် လိုအပ်နေတဲ့ အစိတ်အပိုင်းတစ်ခုဖြစ်တဲ့ form validation အကြောင်းကိုလည်း ဆွေးနွေးဖို့ လိုပါသေးတယ်။ Server Actions တွေနဲ့ server-side validation ကို ဘယ်လို အကောင်အထည်ဖော်မလဲဆိုတာနဲ့ အသုံးပြုရလွယ်ကူမှု (accessibility) ကိုပါ ထည့်သွင်းစဉ်းစားရင်း React ရဲ့ [`useActionState`](https://react.dev/reference/react/useActionState) hook ကို သုံးပြီး form errors တွေကို ဘယ်လို ပြသနိုင်မလဲဆိုတာ ကြည့်လိုက်ရအောင်!

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

အသုံးပြုရလွယ်ကူမှုဆိုင်ရာ အကောင်းဆုံး နည်းလမ်းများ (best practices) ကို အကောင်အထည်ဖော်ဖို့ Next.js နဲ့အတူ `eslint-plugin-jsx-a11y` ကို ဘယ်လို သုံးမလဲ။

Server-side form validation ကို ဘယ်လို အကောင်အထည်ဖော်မလဲ။

![](https://nextjs.org/_next/static/immutable/media/logo-react-dark.1kumm5o_446uk.svg)

Form errors တွေကို ကိုင်တွယ်ပြီး user ဆီ ပြသဖို့ React `useActionState` hook ကို ဘယ်လို သုံးမလဲ။

## အသုံးပြုရလွယ်ကူမှု ဆိုတာ ဘာလဲ? (What is accessibility?)

အသုံးပြုရလွယ်ကူမှု ဆိုတာ မသန်စွမ်းသူတွေ အပါအဝင် လူတိုင်း အသုံးပြုနိုင်တဲ့ web application တွေကို ဒီဇိုင်းဆွဲပြီး တည်ဆောက်တာကို ဆိုလိုပါတယ်။ ဒါဟာ keyboard navigation၊ semantic HTML၊ ပုံတွေ၊ အရောင်တွေ၊ ဗီဒီယိုတွေ စတဲ့ နယ်ပယ်အများကြီးကို လွှမ်းခြုံထားတဲ့ ကျယ်ပြန့်တဲ့ ခေါင်းစဉ်တစ်ခု ဖြစ်ပါတယ်။

ဒီသင်ခန်းစာမှာ အသုံးပြုရလွယ်ကူမှုအကြောင်းကို အသေးစိတ် နက်နက်နဲနဲ မလေ့လာပေမဲ့ Next.js မှာ ရရှိနိုင်တဲ့ အသုံးပြုရလွယ်ကူမှုဆိုင်ရာ feature တွေနဲ့ application တွေကို ပိုပြီး အသုံးပြုရလွယ်ကူစေဖို့ အသုံးများတဲ့ နည်းလမ်းတချို့ကို ဆွေးနွေးသွားပါမယ်။

> အသုံးပြုရလွယ်ကူမှုအကြောင်း ပိုမိုလေ့လာချင်တယ်ဆိုရင် [web.dev](https://web.dev/) ရဲ့ [Learn Accessibility](https://web.dev/learn/accessibility/) သင်ခန်းစာကို လေ့လာဖို့ အကြံပြုပါတယ်။

> [!teaching] 📘 အသုံးပြုရလွယ်ကူမှု ဆိုတာ ဘာလဲ?
> **အဓိကအချက်:** အသုံးပြုရလွယ်ကူမှု (accessibility) ဆိုတာ မသန်စွမ်းသူတွေ အပါအဝင် လူတိုင်း အသုံးပြုနိုင်မယ့် web application တွေကို ဒီဇိုင်းဆွဲပြီး တည်ဆောက်တာကို ဆိုလိုပါတယ်။ ဒီသဘောတရားဟာ keyboard navigation၊ semantic HTML၊ ပုံတွေ၊ အရောင်တွေနဲ့ ဗီဒီယိုတွေ စတဲ့ web ရဲ့ အစိတ်အပိုင်း များစွာကို လွှမ်းခြုံထားတဲ့ ကျယ်ပြန့်တဲ့ နယ်ပယ်တစ်ခု ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Web application တစ်ခုကို အသုံးပြုကြတဲ့ user အားလုံးဟာ mouse ဒါမှမဟုတ် မျက်စိအမြင်အာရုံကို တစ်ပုံစံတည်း သုံးနိုင်ကြတာ မဟုတ်ပါဘူး။ အသုံးပြုရလွယ်ကူမှုကို ထည့်သွင်းစဉ်းစားပြီး တည်ဆောက်ထားမှသာ မတူညီတဲ့ အခြေအနေရှိတဲ့ user တိုင်း application ရဲ့ လုပ်ဆောင်ချက်တွေကို တန်းတူ အသုံးချနိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Web application တစ်ခုမှာ အသုံးပြုရလွယ်ကူမှု ကောင်းမွန်စေဖို့ အဓိက နယ်ပယ်တွေကို အတူတကွ ဂရုစိုက်တည်ဆောက်ရပါတယ်:
> 1. **Keyboard navigation:** Mouse မသုံးဘဲ keyboard နဲ့တင် application အနှံ့ သွားလာအသုံးပြုနိုင်အောင် စီစဉ်ပေးရပါတယ်။
> 2. **Semantic HTML:** HTML tag တွေကို အဓိပ္ပာယ်မှန်ကန်စွာ သုံးပြီး page တည်ဆောက်ပုံကို ရှင်းလင်းစေရပါတယ်။
> 3. **မီဒီယာနဲ့ အမြင်ပိုင်းဆိုင်ရာ:** ပုံတွေ၊ အရောင်တွေနဲ့ ဗီဒီယိုတွေကို လူတိုင်း နားလည်အသုံးပြုနိုင်မယ့် နည်းလမ်းတွေနဲ့ တွဲဖက်ပြသပေးရပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** အများပြည်သူသုံး အဆောက်အအုံတစ်ခုကို တည်ဆောက်တဲ့အခါ လှေကားတွေအပြင် ဘီးတပ်ကုလားထိုင်အတွက် ဆင်ခြေလျှောလမ်း (ramp) နဲ့ မျက်မမြင်လျှောက်လမ်း ဖောင်းကြွပြားတွေ ထည့်ဆောက်ပေးသလိုပါပဲ။ အဲဒီလို ထည့်သွင်းပေးထားမှ ဘယ်သူမဆို အဆောက်အအုံထဲကို အခက်အခဲမရှိ ဝင်ထွက်အသုံးပြုနိုင်မှာ ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** ဒီသင်ခန်းစာမှာ အသုံးပြုရလွယ်ကူမှုအကြောင်းကို အသေးစိတ် နက်နက်နဲနဲ မလေ့လာဘဲ Next.js ထဲမှာ ရရှိနိုင်တဲ့ feature တွေနဲ့ အသုံးများတဲ့ နည်းလမ်းတချို့ကိုပဲ ဦးစားပေး ဖော်ပြထားပါတယ်။ အပြည့်အစုံ ထပ်လေ့လာချင်ရင် web.dev ရဲ့ Learn Accessibility သင်ခန်းစာမှာ ဆက်လက်လေ့လာဖို့ လိုအပ်ပါတယ်။
>
> > [!question]- Web application တစ်ခုမှာ အသုံးပြုရလွယ်ကူမှု (accessibility) ဆိုတာ ဘာကို ရည်ရွယ်တာဖြစ်ပြီး ဘယ်အပိုင်းတွေကို လွှမ်းခြုံထားသလဲ?
> > **အဖြေ:** မသန်စွမ်းသူတွေ အပါအဝင် လူတိုင်း အသုံးပြုနိုင်မယ့် web application တွေ တည်ဆောက်ဖို့ ရည်ရွယ်တာဖြစ်ပြီး keyboard navigation၊ semantic HTML၊ ပုံတွေ၊ အရောင်တွေနဲ့ ဗီဒီယိုတွေ စတဲ့ နယ်ပယ်အများကြီးကို လွှမ်းခြုံထားပါတယ်။

## Next.js မှာ ESLint ရဲ့ အသုံးပြုရလွယ်ကူမှု plugin ကို အသုံးပြုခြင်း (Using the ESLint accessibility plugin in Next.js)

Next.js ရဲ့ ESLint configuration မှာ [`eslint-plugin-jsx-a11y`](https://www.npmjs.com/package/eslint-plugin-jsx-a11y) plugin ပါဝင်ပြီး အဲဒီ plugin က အသုံးပြုရလွယ်ကူမှုဆိုင်ရာ ပြဿနာတွေကို စောစောစီးစီး ရှာဖွေဖမ်းယူနိုင်ဖို့ ကူညီပေးပါတယ်။ ဥပမာအနေနဲ့ `alt` စာသား မပါတဲ့ ပုံတွေ ရှိနေတာ၊ `aria-*` နဲ့ `role` attribute တွေကို မှားယွင်းအသုံးပြုထားတာ စတာတွေ ရှိရင် ဒီ plugin က သတိပေးပါတယ်။

ESLint ကို install လုပ်ခြင်းနဲ့ စတင်ပါ:

Terminal

```bash
pnpm add -D eslint eslint-config-next
```

နောက်တစ်ဆင့်အနေနဲ့ project ရဲ့ root ထဲမှာ အောက်ပါ အကြောင်းအရာ ပါဝင်တဲ့ `eslint.config.mjs` ဖိုင် (file) တစ်ခုကို ဖန်တီးပါ:

eslint.config.mjs

```js
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
 
const eslintConfig = defineConfig([
  ...nextVitals,
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
]);
 
export default eslintConfig;
```

ဒီ configuration မှာ `eslint-config-next/core-web-vitals` ကို အသုံးပြုထားပြီး အဲဒီထဲမှာ အသုံးပြုရလွယ်ကူမှုဆိုင်ရာ ပြဿနာတွေကို ဖမ်းယူဖို့ [`eslint-plugin-jsx-a11y`](https://www.npmjs.com/package/eslint-plugin-jsx-a11y) plugin ပါဝင်ပါတယ်။

အခု `package.json` ဖိုင်ထဲမှာ `lint` script တစ်ခု ထည့်ပါ:

/package.json

```json
"scripts": {
    "build": "next build",
    "dev": "next dev",
    "start": "next start",
    "lint": "eslint ."
},
```

ပြီးရင် terminal ထဲမှာ `pnpm lint` ကို run လိုက်ပါ:

Terminal

```bash
pnpm lint
```

Linting error တွေ မရှိဘူးဆိုရင် ESLint က ဘာ output မှ မထုတ်ဘဲ ပြီးဆုံးသွားပါလိမ့်မယ်။ ဒါပေမဲ့ `alt` စာသား မပါတဲ့ ပုံတစ်ပုံ ရှိနေမယ်ဆိုရင် ဘာဖြစ်သွားမလဲ? ကြည့်လိုက်ရအောင်!

`/app/ui/invoices/table.tsx` ကို သွားပြီး ပုံဆီက `alt` prop ကို ဖယ်ရှားလိုက်ပါ။ `<Image>` ကို မြန်မြန်ရှာတွေ့ဖို့ editor ရဲ့ search feature ကို အသုံးပြုနိုင်ပါတယ်:

/app/ui/invoices/table.tsx

```tsx
<Image
  src={invoice.image_url}
  className="rounded-full"
  width={28}
  height={28}
  alt={`${invoice.name}'s profile picture`} // Delete this line
/>
```

အခု `pnpm lint` ကို ထပ် run လိုက်ရင် အောက်ပါ သတိပေးချက် (warning) ကို မြင်တွေ့ရပါလိမ့်မယ်:

Terminal

```bash
./app/ui/invoices/table.tsx
45:25  Warning: Image elements must have an alt prop,
either with meaningful text, or an empty string for decorative images. jsx-a11y/alt-text
```

Linter တစ်ခု ထည့်သွင်းပြီး configure လုပ်တာက မဖြစ်မနေ လိုအပ်တဲ့ အဆင့်တစ်ခု မဟုတ်ပေမဲ့ development လုပ်ငန်းစဉ်အတွင်း အသုံးပြုရလွယ်ကူမှုဆိုင်ရာ ပြဿနာတွေကို ဖမ်းယူနိုင်ဖို့ အထောက်အကူဖြစ်စေနိုင်ပါတယ်။

> [!teaching] 📘 Next.js မှာ ESLint ရဲ့ အသုံးပြုရလွယ်ကူမှု plugin ကို အသုံးပြုခြင်း
> **အဓိကအချက်:** Next.js ရဲ့ ESLint configuration ထဲမှာ `eslint-plugin-jsx-a11y` plugin တစ်ပါတည်း ပါဝင်လာပြီး code ရေးနေစဉ်မှာပဲ အသုံးပြုရလွယ်ကူမှုဆိုင်ရာ ပြဿနာတွေကို စောစောစီးစီး ရှာဖွေဖမ်းယူပေးနိုင်ပါတယ်။ ပုံတွေမှာ `alt` စာသား မပါတာ ဒါမှမဟုတ် `aria-*` နဲ့ `role` attribute တွေကို မှားယွင်းအသုံးပြုထားတာ ရှိရင် `pnpm lint` run တဲ့အခါ သတိပေးချက် ပြပေးပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Project တစ်ခုလုံးမှာ ရှိတဲ့ ပုံတစ်ပုံချင်းစီရဲ့ `alt` attribute ကျန်မကျန် ဒါမှမဟုတ် ARIA attribute တွေ မှန်မမှန် ကိုယ်တိုင် မျက်စိနဲ့ လိုက်စစ်နေရင် မေ့ကျန်လွတ်သွားနိုင်ပါတယ်။ Linter တစ်ခု တပ်ဆင်ထားခြင်းအားဖြင့် development လုပ်ငန်းစဉ်အတွင်းမှာပဲ ဒီလို အမှားတွေကို အလိုအလျောက် စောစောစီးစီး ဖမ်းယူပြင်ဆင်နိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. ပထမဆုံး terminal မှာ ESLint ကို install လုပ်ပြီး project ရဲ့ root ထဲမှာ `eslint-config-next/core-web-vitals` ကို သုံးထားတဲ့ `eslint.config.mjs` ဖိုင်ကို ဖန်တီးရပါတယ်။
> 2. ဒုတိယအနေနဲ့ `package.json` ဖိုင်ထဲမှာ `lint` script တစ်ခု ထည့်သွင်းပြီး terminal မှာ `pnpm lint` ကို run ပေးရပါတယ်။
> 3. ESLint က code တွေကို စစ်ဆေးပေးပြီး linting error မရှိရင် ဘာ output မှ မထုတ်ဘဲ ပြီးဆုံးသွားပါတယ်။
> 4. တကယ်လို့ `/app/ui/invoices/table.tsx` ထဲက `<Image>` မှာ `alt` prop ကို ဖယ်ရှားလိုက်သလိုမျိုး အသုံးပြုရလွယ်ကူမှု အမှားတစ်ခု ရှိနေရင်တော့ `pnpm lint` run တဲ့အခါ terminal မှာ သတိပေးချက် (warning) တစ်ခု ထုတ်ပြပေးပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာစီစာရိုက် လုပ်တဲ့အခါ စာလုံးပေါင်း စစ်ပေးတဲ့ spell-checker ဖွင့်ထားသလိုပါပဲ။ စာမူကြီး တစ်ခုလုံး ပုံနှိပ်မထုတ်ခင် စာရိုက်နေတုန်းမှာပဲ မှားနေတဲ့ စာလုံးတွေကို ချက်ချင်း ထောက်ပြသတိပေးတာကြောင့် စောစောစီးစီး ပြင်ဆင်နိုင်ပါတယ်။
>
> **သတိပြုရန်:** Linter တစ်ခု ထည့်သွင်းပြီး configure လုပ်တာက မဖြစ်မနေ လိုအပ်တဲ့ အဆင့်တစ်ခု မဟုတ်ပါဘူး။ ဒါ့အပြင် linting error တစ်ခုမှ မတွေ့ရင် ESLint က ဘာ output မှ မထုတ်ဘဲ ပြီးဆုံးသွားမှာဖြစ်လို့ command အလုပ်မလုပ်ဘူးလို့ မထင်မိစေဖို့ သတိပြုပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/ui/invoices/table.tsx` ထဲက `<Image>` မှာ `alt` prop ကို ခဏဖြုတ်ကြည့်ပြီး terminal မှာ `pnpm lint` ကို run ကြည့်ပါ။ ESLint က ပြတဲ့ warning ကို မြင်တွေ့ပြီးသွားရင် ဖယ်ရှားခဲ့တဲ့ `alt` prop ကို ပြန်ထည့်ထားပါ။
>
> > [!question]- Next.js မှာ `eslint-config-next/core-web-vitals` ကို သုံးထားတဲ့ ESLint က အသုံးပြုရလွယ်ကူမှုပိုင်းမှာ ဘယ်လို အမှားမျိုးတွေကို စစ်ဆေးသတိပေးနိုင်သလဲ?
> > **အဖြေ:** အဲဒီထဲမှာ ပါဝင်တဲ့ `eslint-plugin-jsx-a11y` plugin က `alt` စာသား မပါတဲ့ ပုံတွေ ရှိနေတာ၊ `aria-*` နဲ့ `role` attribute တွေကို မှားယွင်းအသုံးပြုထားတာ စတဲ့ အသုံးပြုရလွယ်ကူမှုဆိုင်ရာ ပြဿနာတွေကို စောစောစီးစီး ဖမ်းယူသတိပေးနိုင်ပါတယ်။

## Form အသုံးပြုရလွယ်ကူမှုကို မြှင့်တင်ခြင်း (Improving form accessibility)

ကျွန်တော်တို့ရဲ့ form တွေမှာ အသုံးပြုရလွယ်ကူမှုကို မြှင့်တင်ဖို့ အခုကတည်းက လုပ်ဆောင်ထားပြီးသား အချက် 3 ချက် ရှိပါတယ်:

- **Semantic HTML**: `<div>` အစား semantic element တွေ (`<input>`, `<option>` စတာတွေ) ကို အသုံးပြုခြင်း။ ဒါက အထောက်အကူပြု နည်းပညာတွေ (assistive technologies - AT) ကို input element တွေအပေါ် focus လုပ်နိုင်စေပြီး user ဆီ သင့်လျော်တဲ့ ဆက်စပ်အချက်အလက်တွေ ပေးပို့နိုင်စေတာကြောင့် form ကို သွားလာအသုံးပြုရတာနဲ့ နားလည်ရတာ ပိုလွယ်ကူစေပါတယ်။
- **Label ပေးခြင်း (Labelling)**: `<label>` နဲ့ `htmlFor` attribute တို့ကို ထည့်သွင်းခြင်းက form field တစ်ခုချင်းစီမှာ ရှင်းလင်းဖော်ပြတဲ့ စာသား label တစ်ခု ရှိနေစေဖို့ သေချာစေပါတယ်။ ဒါက ဆက်စပ်အချက်အလက်ကို ပေးစွမ်းပြီး AT ပံ့ပိုးမှုကို ပိုကောင်းစေသလို user တွေကို label ပေါ် click နှိပ်ပြီး သက်ဆိုင်ရာ input field ပေါ် focus လုပ်နိုင်စေတာကြောင့် အသုံးပြုရအဆင်ပြေမှု (usability) ကိုလည်း မြှင့်တင်ပေးပါတယ်။
- **Focus Outline**: Field တွေကို focus ဖြစ်နေချိန်မှာ outline တစ်ခု ပြသနိုင်အောင် သေချာ style လုပ်ထားပါတယ်။ ဒါက page ပေါ်မှာ လက်ရှိအသုံးပြုနေတဲ့ element ကို မျက်မြင်အနေနဲ့ ညွှန်ပြပေးပြီး keyboard နဲ့ screen reader သုံးတဲ့ user နှစ်မျိုးလုံးကို form ရဲ့ ဘယ်နေရာကို ရောက်နေလဲဆိုတာ နားလည်စေဖို့ ကူညီပေးတာကြောင့် အသုံးပြုရလွယ်ကူမှုအတွက် အလွန်အရေးကြီးပါတယ်။ `tab` ကို နှိပ်ပြီး ဒါကို စစ်ဆေးကြည့်နိုင်ပါတယ်။

ဒီနည်းလမ်းတွေက form တွေကို user အများအပြားအတွက် ပိုပြီး အသုံးပြုရလွယ်ကူစေဖို့ ကောင်းမွန်တဲ့ အခြေခံအုတ်မြစ်ကို ချပေးပါတယ်။ ဒါပေမဲ့ အဲဒီအချက်တွေက **form validation** နဲ့ **error တွေ** ကိုတော့ မဖြေရှင်းပေးထားပါဘူး။

> [!teaching] 📘 Form အသုံးပြုရလွယ်ကူမှုကို မြှင့်တင်ခြင်း
> **အဓိကအချက်:** Form တွေကို user အများအပြား အသုံးပြုရလွယ်ကူစေဖို့အတွက် အခြေခံအကျဆုံး နည်းလမ်း 3 ခုကို သုံးထားပြီးသား ဖြစ်ပါတယ်။ အဲဒါတွေကတော့ Semantic HTML element တွေ သုံးခြင်း၊ `<label>` နဲ့ `htmlFor` attribute တွဲသုံးခြင်း၊ ပြီးတော့ focus ဖြစ်နေချိန်မှာ Focus Outline ပြသခြင်းတို့ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Mouse မသုံးဘဲ keyboard တစ်ခုတည်းနဲ့ သုံးသူတွေ ဒါမှမဟုတ် screen reader လို အထောက်အကူပြု နည်းပညာ (AT) သုံးသူတွေဟာ form ထဲက ဘယ်အကွက်ကို ရောက်နေလဲ၊ အဲဒီအကွက်က ဘာဖြည့်ရမှာလဲဆိုတာကို မျက်မြင်နဲ့ရော အသံဖတ်ပြမှုနဲ့ပါ ရှင်းရှင်းလင်းလင်း သိနိုင်ဖို့ လိုအပ်ပါတယ်။ ဒီအချက် 3 ချက် မပါရင် form ကို ဖြည့်သွင်းသွားလာရတာ ခက်ခဲသွားပါလိမ့်မယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. **Semantic HTML:** `<div>` အစား `<input>` နဲ့ `<option>` လို semantic element တွေကို သုံးတဲ့အခါ AT တွေက input တွေအပေါ် မှန်မှန်ကန်ကန် focus လုပ်နိုင်ပြီး user ဆီ သင့်လျော်တဲ့ ဆက်စပ်အချက်အလက် ပေးနိုင်ပါတယ်။
> 2. **Label ပေးခြင်း (Labelling):** `<label>` နဲ့ `htmlFor` attribute ကို ထည့်သွင်းထားတာကြောင့် input field တစ်ခုချင်းစီမှာ ရှင်းလင်းတဲ့ စာသား label ရှိနေသလို label ကို click နှိပ်လိုက်တာနဲ့ သက်ဆိုင်ရာ input field ပေါ် focus ရောက်သွားစေပါတယ်။
> 3. **Focus Outline:** Field တစ်ခု focus ဖြစ်နေချိန်မှာ outline ဘောင် ပြသထားတာမို့ page ပေါ်က active element ကို မျက်မြင်နဲ့ ညွှန်ပြပေးပြီး keyboard နဲ့ screen reader သုံးသူ နှစ်မျိုးလုံး form ရဲ့ ဘယ်နေရာ ရောက်နေလဲဆိုတာ နားလည်စေပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာရွက်ပေါ်က လျှောက်လွှာပုံစံတစ်ခုမှာ ဖြည့်ရမယ့် အကွက်တိုင်းရဲ့ ဘေးမှာ "အမည်"၊ "ဖုန်းနံပါတ်" ဆိုပြီး ခေါင်းစဉ်စာသား တိတိကျကျ ရေးထားပေးသလိုပါပဲ။ ပြီးတော့ လက်ရှိ ဘယ်အကွက်ကို ရေးနေလဲဆိုတာ သိသာအောင် ဘောင်ခတ်ပြထားတာကြောင့် ဘယ်သူမဆို မမှားဘဲ ဖြည့်သွားနိုင်ပါတယ်။
>
> **သတိပြုရန်:** ဒီနည်းလမ်း 3 ခုက form အသုံးပြုရလွယ်ကူမှုအတွက် ကောင်းမွန်တဲ့ အခြေခံအုတ်မြစ် ဖြစ်ပေမဲ့ user က အချက်အလက် မှားဖြည့်တာ ဒါမှမဟုတ် မဖြည့်ဘဲ submit လုပ်တာမျိုးတွေဖြစ်တဲ့ **form validation** နဲ့ **error တွေ** ကိုတော့ မဖြေရှင်းပေးနိုင်သေးပါဘူး။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** Form စာမျက်နှာကို ဖွင့်ပြီး keyboard ပေါ်က `tab` ခလုတ်ကို နှိပ်ကြည့်ပါ။ Field တစ်ခုချင်းစီကို ရောက်တိုင်း Focus Outline ဘောင် ပေါ်လာမလာနဲ့ field ရဲ့ label စာသားကို click နှိပ်ရင် သက်ဆိုင်ရာ input ထဲ focus ရောက်သွားမသွား စမ်းသပ်ကြည့်ပါ။
>
> > [!question]- `<label>` မှာ `htmlFor` attribute တွဲသုံးပေးခြင်းက အသုံးပြုရလွယ်ကူမှုနဲ့ အသုံးပြုရအဆင်ပြေမှုကို ဘယ်လို နှစ်မျိုးလုံး အကျိုးပြုသလဲ?
> > **အဖြေ:** တစ်ဖက်မှာ form field တစ်ခုချင်းစီအတွက် ရှင်းလင်းတဲ့ စာသား label ရှိနေစေပြီး AT တွေအတွက် ဆက်စပ်အချက်အလက် ပံ့ပိုးမှု ပိုကောင်းစေသလို၊ နောက်တစ်ဖက်မှာလည်း user တွေက label ပေါ် click နှိပ်လိုက်ရုံနဲ့ သက်ဆိုင်ရာ input field ပေါ် focus ရောက်သွားစေပါတယ်။

## Form validation လုပ်ခြင်း (Form validation)

[http://localhost:3000/dashboard/invoices/create](http://localhost:3000/dashboard/invoices/create) ကို သွားပြီး ဘာမှ မဖြည့်ထားတဲ့ form အလွတ်တစ်ခုကို submit လုပ်ကြည့်ပါ။ ဘာဖြစ်သွားလဲ?

Error တစ်ခု တက်လာပါလိမ့်မယ်! ဒီလိုဖြစ်ရတာက Server Action ဆီကို အလွတ်ဖြစ်နေတဲ့ form တန်ဖိုးတွေ ပို့လိုက်မိလို့ ဖြစ်ပါတယ်။ Form ကို client ဘက်မှာဖြစ်ဖြစ် server ဘက်မှာဖြစ်ဖြစ် validate လုပ်ခြင်းအားဖြင့် ဒါကို တားဆီးနိုင်ပါတယ်။

### Client-Side မှာ validation လုပ်ခြင်း (Client-Side validation)

Client ဘက်မှာ form တွေကို validate လုပ်နိုင်တဲ့ နည်းလမ်းအနည်းငယ် ရှိပါတယ်။ အရိုးရှင်းဆုံး နည်းလမ်းကတော့ form တွေထဲက `<input>` နဲ့ `<select>` element တွေမှာ `required` attribute ကို ထည့်ပြီး browser က ပေးထားတဲ့ form validation ကို အားကိုးတာ ဖြစ်ပါတယ်။ ဥပမာ:

/app/ui/invoices/create-form.tsx

```tsx
<input
  id="amount"
  name="amount"
  type="number"
  placeholder="Enter USD amount"
  className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
  required
/>
```

Form ကို ထပ်ပြီး submit လုပ်ကြည့်ပါ။ အလွတ်တန်ဖိုးတွေနဲ့ form ကို submit လုပ်ဖို့ ကြိုးစားရင် browser က သတိပေးချက်တစ်ခု ပြသပါလိမ့်မယ်။

AT တချို့က browser validation ကို ပံ့ပိုးပေးတာကြောင့် ဒီနည်းလမ်းက ယေဘုယျအားဖြင့် အဆင်ပြေပါတယ်။

Client-side validation ရဲ့ နောက်ထပ် ရွေးချယ်စရာတစ်ခုကတော့ server-side validation ဖြစ်ပါတယ်။ နောက်တစ်ပိုင်းမှာ အဲဒါကို ဘယ်လို အကောင်အထည်ဖော်မလဲဆိုတာ ကြည့်လိုက်ရအောင်။ လောလောဆယ်တော့ `required` attribute တွေ ထည့်ထားမိတယ်ဆိုရင် ဖျက်လိုက်ပါ။

> [!teaching] 📘 Client-Side မှာ validation လုပ်ခြင်း
> **အဓိကအချက်:** Client ဘက်မှာ form ကို validate လုပ်ဖို့ အရိုးရှင်းဆုံး နည်းလမ်းကတော့ `<input>` နဲ့ `<select>` element တွေမှာ `required` attribute ထည့်သွင်းပြီး browser က ပေးထားတဲ့ မူရင်း form validation စနစ်ကို အသုံးချတာ ဖြစ်ပါတယ်။ ဒီနည်းက code အများကြီး ထပ်ရေးစရာ မလိုဘဲ browser ရဲ့ သတိပေးချက်ကို ချက်ချင်း ရရှိစေပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** User တစ်ယောက်က လိုအပ်တဲ့ အကွက်တွေကို မဖြည့်ဘဲ form အလွတ်ကြီးကို submit လုပ်လိုက်တဲ့အခါ Server Action ဆီ အလွတ်တန်ဖိုးတွေ ရောက်သွားပြီး error တက်နိုင်ပါတယ်။ Client ဘက်မှာ အရင်တားထားနိုင်ရင် မပြည့်စုံတဲ့ form တွေ server ဆီ မရောက်ခင် browser ကနေ ချက်ချင်း သတိပေးတားဆီးနိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/app/ui/invoices/create-form.tsx` ထဲက `<input>` နဲ့ `<select>` element တွေမှာ `required` attribute ကို ထည့်ပေးရပါတယ်။
> 2. User က အဲဒီ field တွေကို မဖြည့်ဘဲ form ကို submit လုပ်ဖို့ ကြိုးစားတဲ့အခါ browser က တောင်းဆိုမှုကို ရပ်တန့်ပြီး သတိပေးချက်တစ်ခု ပြသပေးပါတယ်။
> 3. အထောက်အကူပြု နည်းပညာ (AT) တချို့က browser validation ကို ပံ့ပိုးပေးတာကြောင့် အခြေခံအဆင့်အနေနဲ့ ယေဘုယျအားဖြင့် အဆင်ပြေပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာတိုက်ပုံးထဲ စာအိတ်သွားမထည့်ခင် ဂိတ်ဝက ဝန်ထမ်းက "ဒီစာအိတ်မှာ လိပ်စာမပါသေးဘူး၊ အရင်ဖြည့်ပါဦး" လို့ ချက်ချင်း စစ်ပြီး ပြန်ပေးလိုက်သလိုပါပဲ။ စာပို့ဌာန အတွင်းပိုင်းထိ ရောက်မသွားခင် အပြင်မှာတင် လိုအပ်ချက်ကို ချက်ချင်း ပြန်သတိပေးလိုက်တာ ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** နောက်တစ်ပိုင်းမှာ server-side validation ကို လက်တွေ့ အကောင်အထည်ဖော်ကြည့်မှာ ဖြစ်တဲ့အတွက် `create-form.tsx` ထဲမှာ `required` attribute တွေ စမ်းထည့်ထားမိတယ်ဆိုရင် အခု ပြန်ဖျက်ထားဖို့ လိုပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/ui/invoices/create-form.tsx` ထဲက `<input>` နဲ့ `<select>` မှာ `required` ကို ခဏထည့်ပြီး form အလွတ်ကို submit နှိပ်ကြည့်ပါ။ Browser က ပြတဲ့ သတိပေးချက်ကို မြင်တွေ့ပြီးရင် နောက်အပိုင်းအတွက် `required` ကို ပြန်ဖျက်ထားလိုက်ပါ။
>
> > [!question]- Browser validation အတွက် `required` attribute ကို သုံးတာက အသုံးပြုရလွယ်ကူမှုရှုထောင့်ကနေ ဘာကြောင့် ယေဘုယျအားဖြင့် အဆင်ပြေတာလဲ?
> > **အဖြေ:** အထောက်အကူပြု နည်းပညာ (AT) တချို့က browser ရဲ့ form validation စနစ်ကို ပံ့ပိုးနားလည်ပေးနိုင်တာကြောင့် ဖြစ်ပါတယ်။

### Server-Side မှာ validation လုပ်ခြင်း (Server-Side validation)

Server ဘက်မှာ form တွေကို validate လုပ်ခြင်းအားဖြင့်:

- Data ကို database ဆီ မပို့ခင် မျှော်မှန်းထားတဲ့ format အတိုင်း ရှိမရှိ သေချာစေနိုင်ပါတယ်။
- မသမာတဲ့ user တွေက client-side validation ကို ကျော်ဖြတ်သွားနိုင်တဲ့ အန္တရာယ်ကို လျှော့ချနိုင်ပါတယ်။
- ဘယ်အရာကို _valid_ ဖြစ်တဲ့ data လို့ သတ်မှတ်မလဲဆိုတာအတွက် တစ်ခုတည်းသော မှီငြမ်းရာ (source of truth) ရှိစေပါတယ်။

`create-form.tsx` component ထဲမှာ `react` ကနေ `useActionState` hook ကို import လုပ်ပါ။ `useActionState` ဟာ hook တစ်ခု ဖြစ်တာကြောင့် `"use client"` directive ကို သုံးပြီး form ကို Client Component တစ်ခုအဖြစ် ပြောင်းလဲဖို့ လိုပါလိမ့်မယ်:

/app/ui/invoices/create-form.tsx

```tsx
'use client';
 
// ...
import { useActionState } from 'react';
```

Form Component အတွင်းမှာ `useActionState` hook က:

- Argument 2 ခုကို လက်ခံပါတယ်: `(action, initialState)`။
- တန်ဖိုး 2 ခုကို ပြန်ပေးပါတယ်: `[state, formAction]` - form state နဲ့ form ကို submit လုပ်တဲ့အခါ ခေါ်ဆိုမယ့် function တို့ ဖြစ်ပါတယ်။

`useActionState` ရဲ့ argument တစ်ခုအနေနဲ့ `createInvoice` action ကို ထည့်ပေးပြီး `<form action={}>` attribute ထဲမှာ `formAction` ကို ခေါ်သုံးပါ။

/app/ui/invoices/create-form.tsx

```tsx
// ...
import { useActionState } from 'react';
 
export default function Form({ customers }: { customers: CustomerField[] }) {
  const [state, formAction] = useActionState(createInvoice, initialState);
 
  return <form action={formAction}>...</form>;
}
```

`initialState` ဟာ ကိုယ်သတ်မှတ်ချင်တဲ့ ဘယ်အရာမဆို ဖြစ်နိုင်ပါတယ်၊ ဒီနေရာမှာတော့ `message` နဲ့ `errors` ဆိုတဲ့ အလွတ် key 2 ခု ပါဝင်တဲ့ object တစ်ခုကို ဖန်တီးပြီး `actions.ts` ဖိုင်ကနေ `State` type ကို import လုပ်ပါ။ `State` က မရှိသေးပေမဲ့ နောက်တစ်ဆင့်မှာ ဖန်တီးသွားပါမယ်:

/app/ui/invoices/create-form.tsx

```tsx
// ...
import { createInvoice, State } from '@/app/lib/actions';
import { useActionState } from 'react';
 
export default function Form({ customers }: { customers: CustomerField[] }) {
  const initialState: State = { message: null, errors: {} };
  const [state, formAction] = useActionState(createInvoice, initialState);
 
  return <form action={formAction}>...</form>;
}
```

အစပိုင်းမှာ ဒါက ရှုပ်ထွေးနေသလို ထင်ရပေမဲ့ server action ကို update လုပ်ပြီးသွားရင် ပိုပြီး နားလည်သဘောပေါက်သွားပါလိမ့်မယ်။ အခုပဲ အဲဒါကို လုပ်လိုက်ကြရအောင်။

`action.ts` ဖိုင်ထဲမှာ form data ကို validate လုပ်ဖို့ Zod ကို အသုံးပြုနိုင်ပါတယ်။ `FormSchema` ကို အောက်ပါအတိုင်း update လုပ်ပါ:

/app/lib/actions.ts

```ts
const FormSchema = z.object({
  id: z.string(),
  customerId: z.string({
    invalid_type_error: 'Please select a customer.',
  }),
  amount: z.coerce
    .number()
    .gt(0, { message: 'Please enter an amount greater than $0.' }),
  status: z.enum(['pending', 'paid'], {
    invalid_type_error: 'Please select an invoice status.',
  }),
  date: z.string(),
});
```

- `customerId` - Customer field ဟာ type `string` ကို မျှော်လင့်ထားတာမို့ အဲဒီ field အလွတ်ဖြစ်နေရင် Zod က error ထုတ်ပေးပြီးသား ဖြစ်ပါတယ်။ ဒါပေမဲ့ user က customer တစ်ယောက်ကို မရွေးချယ်ခဲ့ရင် ရှင်းလင်းဖော်ရွေတဲ့ message တစ်ခု ထည့်ပေးလိုက်ကြရအောင်။
- `amount` - Amount type ကို `string` ကနေ `number` အဖြစ် ပြောင်းလဲ (coerce) နေတာကြောင့် string အလွတ်ဖြစ်နေရင် default အနေနဲ့ 0 ဖြစ်သွားပါလိမ့်မယ်။ `.gt()` function ကို သုံးပြီး amount ကို အမြဲတမ်း 0 ထက် ကြီးစေချင်တယ်လို့ Zod ကို ပြောပြထားလိုက်ကြရအောင်။
- `status` - Status field ဟာ "pending" ဒါမှမဟုတ် "paid" ကို မျှော်လင့်ထားတာမို့ အဲဒီ field အလွတ်ဖြစ်နေရင် Zod က error ထုတ်ပေးပြီးသား ဖြစ်ပါတယ်။ User က status တစ်ခုကို မရွေးချယ်ခဲ့ရင်လည်း ရှင်းလင်းဖော်ရွေတဲ့ message တစ်ခု ထည့်ပေးလိုက်ကြရအောင်။

နောက်တစ်ဆင့်အနေနဲ့ `createInvoice` action ကို `prevState` နဲ့ `formData` ဆိုတဲ့ parameter 2 ခု လက်ခံနိုင်အောင် update လုပ်ပါ:

/app/lib/actions.ts

```ts
export type State = {
  errors?: {
    customerId?: string[];
    amount?: string[];
    status?: string[];
  };
  message?: string | null;
};
 
export async function createInvoice(prevState: State, formData: FormData) {
  // ...
}
```

- `formData` - အရင်အတိုင်းပဲ ဖြစ်ပါတယ်။
- `prevState` - `useActionState` hook ကနေ ပေးပို့လိုက်တဲ့ state ပါဝင်ပါတယ်။ ဒီဥပမာမှာတော့ action ထဲမှာ အဲဒါကို သုံးမှာ မဟုတ်ပေမဲ့ မဖြစ်မနေ လိုအပ်တဲ့ prop တစ်ခု ဖြစ်ပါတယ်။

ပြီးရင် Zod ရဲ့ `parse()` function ကို `safeParse()` အဖြစ် ပြောင်းလဲလိုက်ပါ:

/app/lib/actions.ts

```ts
export async function createInvoice(prevState: State, formData: FormData) {
  // Validate form fields using Zod
  const validatedFields = CreateInvoice.safeParse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
 
  // ...
}
```

`safeParse()` က `success` ဒါမှမဟုတ် `error` field ပါဝင်တဲ့ object တစ်ခုကို ပြန်ပေးပါလိမ့်မယ်။ ဒါက ဒီ logic ကို `try/catch` block ထဲ ထည့်ရေးစရာ မလိုဘဲ validation ကို ပိုပြီး စနစ်တကျ ကိုင်တွယ်နိုင်ဖို့ ကူညီပေးပါလိမ့်မယ်။

အချက်အလက်တွေကို database ဆီ မပို့ခင် conditional တစ်ခုနဲ့ form field တွေ မှန်မှန်ကန်ကန် validate ဖြစ်မဖြစ် စစ်ဆေးပါ:

/app/lib/actions.ts

```ts
export async function createInvoice(prevState: State, formData: FormData) {
  // Validate form fields using Zod
  const validatedFields = CreateInvoice.safeParse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
 
  // If form validation fails, return errors early. Otherwise, continue.
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Create Invoice.',
    };
  }
 
  // ...
}
```

`validatedFields` မအောင်မြင်ခဲ့ရင် Zod ဆီက ရတဲ့ error message တွေနဲ့အတူ function ကို စောစော return ပြန်လိုက်ပါတယ်။

> **အကြံပြုချက် (Tip):** `validatedFields` ကို console.log ထုတ်ကြည့်ပြီး form အလွတ်တစ်ခုကို submit လုပ်ကာ သူ့ရဲ့ ပုံစံကို ကြည့်နိုင်ပါတယ်။

နောက်ဆုံးအနေနဲ့ form validation ကို try/catch block ရဲ့ အပြင်ဘက်မှာ သီးခြားစီ ကိုင်တွယ်နေတာကြောင့် database error တွေအတွက် သီးသန့် message တစ်ခု ပြန်ပေးနိုင်ပြီး နောက်ဆုံး code က အောက်ပါအတိုင်း ဖြစ်သင့်ပါတယ်:

/app/lib/actions.ts

```ts
export async function createInvoice(prevState: State, formData: FormData) {
  // Validate form using Zod
  const validatedFields = CreateInvoice.safeParse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
 
  // If form validation fails, return errors early. Otherwise, continue.
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Create Invoice.',
    };
  }
 
  // Prepare data for insertion into the database
  const { customerId, amount, status } = validatedFields.data;
  const amountInCents = amount * 100;
  const date = new Date().toISOString().split('T')[0];
 
  // Insert data into the database
  try {
    await sql`
      INSERT INTO invoices (customer_id, amount, status, date)
      VALUES (${customerId}, ${amountInCents}, ${status}, ${date})
    `;
  } catch (error) {
    // If a database error occurs, return a more specific error.
    return {
      message: 'Database Error: Failed to Create Invoice.',
    };
  }
 
  // Revalidate the cache for the invoices page and redirect the user.
  revalidatePath('/dashboard/invoices');
  redirect('/dashboard/invoices');
}
```

ကောင်းပါပြီ၊ အခု form component ထဲမှာ error တွေကို ပြသလိုက်ကြရအောင်။ `create-form.tsx` component ဆီ ပြန်သွားပြီး form `state` ကို သုံးကာ error တွေကို ယူသုံးနိုင်ပါတယ်။

သက်ဆိုင်ရာ error တစ်ခုချင်းစီကို စစ်ဆေးပေးမယ့် **ternary operator** တစ်ခု ထည့်ပါ။ ဥပမာအနေနဲ့ customer field ရဲ့ အနောက်မှာ အောက်ပါအတိုင်း ထည့်နိုင်ပါတယ်:

/app/ui/invoices/create-form.tsx

```tsx
<form action={formAction}>
  <div className="rounded-md bg-gray-50 p-4 md:p-6">
    {/* Customer Name */}
    <div className="mb-4">
      <label htmlFor="customer" className="mb-2 block text-sm font-medium">
        Choose customer
      </label>
      <div className="relative">
        <select
          id="customer"
          name="customerId"
          className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
          defaultValue=""
          aria-describedby="customer-error"
        >
          <option value="" disabled>
            Select a customer
          </option>
          {customers.map((name) => (
            <option key={name.id} value={name.id}>
              {name.name}
            </option>
          ))}
        </select>
        <UserCircleIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500" />
      </div>
      <div id="customer-error" aria-live="polite" aria-atomic="true">
        {state.errors?.customerId &&
          state.errors.customerId.map((error: string) => (
            <p className="mt-2 text-sm text-red-500" key={error}>
              {error}
            </p>
          ))}
      </div>
    </div>
    // ...
  </div>
</form>
```

> **အကြံပြုချက်:** Component ထဲမှာ `state` ကို console.log ထုတ်ကြည့်ပြီး အားလုံး မှန်မှန်ကန်ကန် ချိတ်ဆက်မိရဲ့လားဆိုတာ စစ်ဆေးနိုင်ပါတယ်။ Form က အခု Client Component ဖြစ်သွားပြီမို့ Dev Tools ထဲက console ကို စစ်ဆေးကြည့်ပါ။

အထက်ပါ code ထဲမှာ အောက်ပါ aria labels တွေကိုလည်း ထည့်သွင်းထားပါတယ်:

- `aria-describedby="customer-error"`: ဒါက `select` element နဲ့ error message container ကြားမှာ ဆက်စပ်မှုတစ်ခု တည်ဆောက်ပေးပါတယ်။ `id="customer-error"` ပါတဲ့ container က `select` element ကို ရှင်းပြပေးနေတယ်ဆိုတာကို ညွှန်ပြပေးပါတယ်။ User က `select` box နဲ့ ထိတွေ့အသုံးပြုတဲ့အခါ error တွေအကြောင်း အသိပေးဖို့ screen reader တွေက ဒီရှင်းလင်းချက်ကို ဖတ်ပြပေးပါလိမ့်မယ်။
- `id="customer-error"`: ဒီ `id` attribute က `select` input အတွက် error message ကို သိမ်းဆည်းထားတဲ့ HTML element ကို သီးသန့်ခွဲခြား ဖော်ပြပေးပါတယ်။ `aria-describedby` အနေနဲ့ ဆက်စပ်မှု တည်ဆောက်နိုင်ဖို့အတွက် ဒါက မဖြစ်မနေ လိုအပ်ပါတယ်။
- `aria-live="polite"`: `div` ထဲက error အသစ်ပြောင်းလဲသွားတဲ့အခါ screen reader က user ကို ယဉ်ကျေးစွာ အသိပေးသင့်ပါတယ်။ အကြောင်းအရာ ပြောင်းလဲသွားတဲ့အခါ (ဥပမာ user က error တစ်ခုကို ပြင်လိုက်တဲ့အခါ) screen reader က ဒီအပြောင်းအလဲတွေကို ကြေညာပေးမှာ ဖြစ်ပေမဲ့ user လုပ်နေတာကို အနှောင့်အယှက် မဖြစ်စေဖို့ user ခေတ္တရပ်နားနေချိန် (idle) မှာပဲ ဖတ်ပြပေးပါလိမ့်မယ်။

> [!teaching] 📘 Server-Side မှာ validation လုပ်ခြင်း
> **အဓိကအချက်:** Server-side validation ဆိုတာ database ဆီ data မပို့ခင် server ပေါ်မှာ Zod နဲ့ data မှန်မမှန် စစ်ဆေးပြီး၊ မမှန်ခဲ့ရင် React ရဲ့ `useActionState` hook ကနေတစ်ဆင့် form component ဆီ error တွေ ပြန်ပို့ပြသတဲ့ စနစ် ဖြစ်ပါတယ်။ အဲဒီ error တွေကို screen reader သုံးသူတွေပါ သိရှိနိုင်ဖို့ ternary operator နဲ့အတူ `aria-describedby`၊ `id` နဲ့ `aria-live="polite"` တို့ကိုပါ တွဲသုံးပေးရပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Client-side validation တစ်ခုတည်းကိုပဲ အားကိုးထားရင် မသမာတဲ့ user တွေက client-side validation ကို ကျော်ဖြတ်ပြီး မမှန်ကန်တဲ့ data တွေ ပို့လာနိုင်ပါတယ်။ Server ဘက်မှာ စစ်ဆေးခြင်းအားဖြင့် database ထဲ မဝင်ခင် မျှော်မှန်းထားတဲ့ format မှန်မမှန် သေချာစေသလို ဘယ် data ကို valid ဖြစ်တယ်လို့ သတ်မှတ်မလဲဆိုတာအတွက် တစ်ခုတည်းသော မှီငြမ်းရာ (source of truth) လည်း ရှိလာစေပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. **Form ကို Client Component ပြောင်းခြင်း:** `create-form.tsx` မှာ `"use client"` directive ထည့်ပြီး `useActionState(createInvoice, initialState)` ကို ခေါ်သုံးကာ ပြန်ရလာတဲ့ `formAction` ကို `<form action={}>` attribute ထဲမှာ ခေါ်ပေးရပါတယ်။ `initialState` ထဲမှာ `message` နဲ့ `errors` ဆိုတဲ့ အလွတ် key 2 ခု ထည့်ပြီး `actions.ts` က `State` type နဲ့ တွဲသုံးရပါတယ်။
> 2. **Zod Schema မှာ Error Message များ ထည့်ခြင်း:** `actions.ts` ထဲက `FormSchema` မှာ `customerId` နဲ့ `status` မရွေးရင် နားလည်ရလွယ်တဲ့ message ပြဖို့နဲ့ `amount` ကို string ကနေ number အဖြစ် coerce လုပ်ချိန် အလွတ်ဆို 0 ဖြစ်သွားတတ်လို့ `.gt()` function နဲ့ 0 ထက် ကြီးရမယ်လို့ သတ်မှတ်ပေးရပါတယ်။
> 3. **`safeParse()` ဖြင့် စစ်ဆေးခြင်း:** `createInvoice` ထဲမှာ `prevState` နဲ့ `formData` ဆိုတဲ့ parameter 2 ခု လက်ခံပြီး Zod ရဲ့ `parse()` အစား `safeParse()` ကို သုံးရပါတယ်။ `safeParse()` က `success` ဒါမှမဟုတ် `error` field ပါတဲ့ object ပြန်ပေးတာကြောင့် validation မအောင်မြင်ရင် `try/catch` ထဲ မထည့်ဘဲ စောစော return ပြန်ပြီး error message တွေ ပေးပို့နိုင်ပါတယ်။
> 4. **UI မှာ Error နဲ့ ARIA Labels ပြသခြင်း:** `create-form.tsx` ထဲမှာ `state` ကနေ ternary operator နဲ့ error တွေကို စစ်ပြီး ပြသရပါတယ်။ Input မှာ `aria-describedby` ထည့်ပြီး error container မှာ တူညီတဲ့ `id` နဲ့ `aria-live="polite"` ထည့်ပေးထားရင် error ပြောင်းလဲချိန်မှာ screen reader က user ခေတ္တရပ်နားနေချိန် (idle) မှ အနှောင့်အယှက် မပေးဘဲ ဖတ်ပြပေးပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဘဏ်မှာ ငွေလွှဲလျှောက်လွှာ သွားတင်သလိုပါပဲ။ ကိုယ့်ဘာသာ ဘောပင်နဲ့ ဖြည့်တုန်းက စစ်ကြည့်တာ (client-side) အပြင် ဘဏ်ကောင်တာဝန်ထမ်း (server-side) က စာရင်းစနစ်ထဲ မသွင်းခင် အချက်အလက်တွေ စုံမစုံ ထပ်စစ်ပါတယ်။ လိုအပ်နေတာ ရှိရင် စာရင်းထဲ မထည့်သေးဘဲ "ဒီအကွက် ကျန်နေတယ်" လို့ စာရွက်ပြန်ပေးပြီး ထောက်ပြပေးတာမျိုး ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:**
> - `createInvoice` ထဲမှာ `prevState` ကို တိုက်ရိုက် မသုံးပေမဲ့ `useActionState` hook က ပို့ပေးတဲ့ state ဖြစ်လို့ မဖြစ်မနေ ပါဝင်ရမယ့် prop တစ်ခု ဖြစ်ပါတယ်။
> - `amount` ကို `string` ကနေ `number` အဖြစ် coerce လုပ်တဲ့အခါ string အလွတ်ဖြစ်နေရင် default အနေနဲ့ `0` ဖြစ်သွားတတ်တာကြောင့် `.gt()` စစ်ဆေးမှု ထည့်ဖို့ အရေးကြီးပါတယ်။
> - `try/catch` block အပြင်ဘက်မှာ form validation ကို သီးခြားစစ်ထားမှသာ database error တွေအတွက် သီးသန့် message တစ်ခု ပြန်ပေးနိုင်မှာ ဖြစ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `actions.ts` ထဲမှာ `validatedFields` ကို ဒါမှမဟုတ် `create-form.tsx` ထဲမှာ `state` ကို `console.log` ထုတ်ကြည့်ပြီး form အလွတ်တစ်ခုကို submit နှိပ်စမ်းကြည့်ပါ။ Form က Client Component ဖြစ်သွားပြီမို့ `state` ရဲ့ log ကို browser ရဲ့ Dev Tools console ထဲမှာ စစ်ဆေးကြည့်နိုင်ပါတယ်။
>
> > [!question]- `actions.ts` ထဲမှာ Zod ရဲ့ `parse()` အစား `safeParse()` ကို ဘာကြောင့် ပြောင်းသုံးတာလဲ၊ ပြီးတော့ `aria-live="polite"` က ဘာအလုပ်လုပ်သလဲ?
> > **အဖြေ:** `safeParse()` က `success` ဒါမှမဟုတ် `error` field ပါတဲ့ object ကို ပြန်ပေးတာကြောင့် validation logic ကို `try/catch` block ထဲ ထည့်ရေးစရာ မလိုဘဲ စနစ်တကျ ကိုင်တွယ်နိုင်ဖို့ ဖြစ်ပါတယ်။ `aria-live="polite"` ကတော့ error message အသစ်ပြောင်းလဲသွားချိန်မှာ screen reader က user ခေတ္တရပ်နားနေတဲ့အချိန် (idle) မှ အနှောင့်အယှက် မပေးဘဲ ဖတ်ပြအသိပေးဖို့ ဖြစ်ပါတယ်။

# လေ့ကျင့်ခန်း: aria labels ထည့်သွင်းခြင်း (Practice: Adding aria labels)

အထက်ပါ ဥပမာကို အသုံးပြုပြီး ကျန်ရှိနေတဲ့ form field တွေမှာ error တွေ ထည့်သွင်းပါ။ Field တစ်ခုခု ကျန်နေခဲ့ရင် form ရဲ့ အောက်ခြေမှာလည်း message တစ်ခု ပြသသင့်ပါတယ်။ UI က အောက်ပါအတိုင်း မြင်တွေ့ရသင့်ပါတယ်:

![Field တစ်ခုချင်းစီအတွက် error message တွေ ပြသနေတဲ့ ငွေတောင်းခံလွှာ (invoice) ဖန်တီးမှု form။](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fform-validation-page.png&w=1920&q=75)

အဆင်သင့်ဖြစ်ပြီဆိုရင် aria labels တွေကို မှန်မှန်ကန်ကန် သုံးထားမထား စစ်ဆေးဖို့ `pnpm lint` ကို run လိုက်ပါ။

ကိုယ့်ကိုယ်ကိုယ် စိန်ခေါ်ကြည့်ချင်တယ်ဆိုရင် ဒီအခန်းမှာ လေ့လာခဲ့တဲ့ အသိပညာတွေကို အသုံးချပြီး `edit-form.tsx` component ထဲမှာ form validation ထည့်သွင်းကြည့်ပါ။

လုပ်ဆောင်ဖို့ လိုအပ်တာတွေက:

- `edit-form.tsx` component ထဲမှာ `useActionState` ကို ထည့်သွင်းပါ။
- Zod ဆီက validation error တွေကို ကိုင်တွယ်နိုင်ဖို့ `updateInvoice` action ကို ပြင်ဆင်ပါ။
- Component ထဲမှာ error တွေကို ပြသပြီး အသုံးပြုရလွယ်ကူမှု ပိုကောင်းစေဖို့ aria labels တွေ ထည့်ပါ။

အဆင်သင့်ဖြစ်ရင် အဖြေကို ကြည့်ဖို့ အောက်က code snippet ကို ဖွင့်ကြည့်ပါ:
> [!tip]- အဖြေကြည့်ရန် (Solution)
> **ငွေတောင်းခံလွှာ ပြင်ဆင်တဲ့ Form:**
>
> /app/ui/invoices/edit-form.tsx
>
> ```tsx
> // ...
> import { updateInvoice, State } from '@/app/lib/actions';
> import { useActionState } from 'react';
>  
> export default function EditInvoiceForm({
>   invoice,
>   customers,
> }: {
>   invoice: InvoiceForm;
>   customers: CustomerField[];
> }) {
>   const initialState: State = { message: null, errors: {} };
>   const updateInvoiceWithId = updateInvoice.bind(null, invoice.id);
>   const [state, formAction] = useActionState(updateInvoiceWithId, initialState);
>  
>   return <form action={formAction}>{/* ... */}</form>;
> }
> ```
>
> **Server Action:**
>
> /app/lib/actions.ts
>
> ```ts
> export async function updateInvoice(
>   id: string,
>   prevState: State,
>   formData: FormData,
> ) {
>   const validatedFields = UpdateInvoice.safeParse({
>     customerId: formData.get('customerId'),
>     amount: formData.get('amount'),
>     status: formData.get('status'),
>   });
>  
>   if (!validatedFields.success) {
>     return {
>       errors: validatedFields.error.flatten().fieldErrors,
>       message: 'Missing Fields. Failed to Update Invoice.',
>     };
>   }
>  
>   const { customerId, amount, status } = validatedFields.data;
>   const amountInCents = amount * 100;
>  
>   try {
>     await sql`
>       UPDATE invoices
>       SET customer_id = ${customerId}, amount = ${amountInCents}, status = ${status}
>       WHERE id = ${id}
>     `;
>   } catch (error) {
>     return { message: 'Database Error: Failed to Update Invoice.' };
>   }
>  
>   revalidatePath('/dashboard/invoices');
>   redirect('/dashboard/invoices');
> }
> ```

> [!teaching] 📘 လေ့ကျင့်ခန်း: aria labels ထည့်သွင်းခြင်း
> **အဓိကအချက်:** ဒီလေ့ကျင့်ခန်းက `create-form.tsx` ထဲက ကျန်နေသေးတဲ့ field တွေအားလုံးမှာ error message နဲ့ aria labels တွေ ပြည့်စုံအောင် ထည့်သွင်းဖို့နဲ့၊ ထပ်မံစိန်ခေါ်ချင်ရင် `edit-form.tsx` နဲ့ `updateInvoice` action မှာပါ တူညီတဲ့ Zod validation ပုံစံကို ကိုယ်တိုင် အကောင်အထည်ဖော်ကြည့်ဖို့ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Customer field တစ်ခုတည်းမှာပဲ validation error ပြနေရုံနဲ့ မလုံလောက်ဘဲ ကျန်တဲ့ form field တွေ မှားယွင်းဖြည့်တာ ဒါမှမဟုတ် ကျန်ခဲ့တာတွေကိုပါ user က တစ်ပြေးညီ သိရှိနိုင်ဖို့ လိုပါတယ်။ Edit form မှာပါ တစ်ပုံစံတည်း ထည့်ပေးနိုင်မှသာ application တစ်ခုလုံးမှာ တသမတ်တည်း ဘေးကင်းပြီး အသုံးပြုရလွယ်ကူတဲ့ form အတွေ့အကြုံကို ရရှိမှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `create-form.tsx` ထဲက ကျန်ရှိနေတဲ့ form field တွေအတွက် customer field နမူနာအတိုင်း input မှာ `aria-describedby` ထည့်ပြီး error container မှာ သီးသန့် `id` တစ်ခုစီနဲ့ `aria-live="polite"` တို့ကို ထည့်သွင်းကာ `state` ထဲက error တွေကို ပြသပေးပါ။
> 2. Field တစ်ခုခု ကျန်နေခဲ့တဲ့အခါ ပြသဖို့ form ရဲ့ အောက်ခြေမှာ `state` ထဲက message ကို စစ်ဆေးပြသမယ့် container တစ်ခု ထပ်ထည့်ပါ။
> 3. ပြီးသွားရင် `pnpm lint` ကို run ပြီး aria labels တွေ မှန်မှန်ကန်ကန် သုံးထားမထား စစ်ဆေးပါ။
> 4. `edit-form.tsx` စိန်ခေါ်မှုအတွက် `create-form.tsx` နဲ့ `createInvoice` မှာ လုပ်ခဲ့တဲ့အတိုင်း `edit-form.tsx` ထဲမှာ `useActionState` ထည့်သွင်းပြီး `updateInvoice` action ကို Zod ဆီက validation error တွေ ကိုင်တွယ်နိုင်အောင် ပြင်ဆင်ကာ component ထဲမှာ error တွေနဲ့ aria labels တွေ ပြသပေးပါ။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** မီးဖိုချောင်မှာ ဟင်းတစ်ပွဲကို ဆရာပြတဲ့အတိုင်း ချက်တတ်ပြီးတဲ့နောက် ကျန်တဲ့ ဟင်းပွဲတွေမှာပါ တူညီတဲ့ အချိုးအစားနဲ့ အရသာထိန်းနည်းကို ကိုယ်တိုင် လက်တွေ့ပြန်ချက်ကြည့်တာနဲ့ တူပါတယ်။ ပထမတစ်ခါ နမူနာအတိုင်း လိုက်လုပ်ကြည့်ပြီး နောက်တစ်ခါမှာ ကိုယ်တိုင် တခြား form တစ်ခုပေါ် ပြန်အသုံးချကြည့်တာ ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** Field တစ်ခုချင်းစီရဲ့ error container မှာ ပေးတဲ့ `id` နဲ့ input ရဲ့ `aria-describedby` တန်ဖိုးတွေဟာ form တစ်ခုတည်းအတွင်းမှာ တခြား field တွေနဲ့ မထပ်ဘဲ သီးသန့်စီ ဖြစ်နေဖို့ လိုပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** အရင်ဆုံး `create-form.tsx` မှာ ကျန် field တွေနဲ့ အောက်ခြေ message ကို ထည့်ပြီး `pnpm lint` run စစ်ကြည့်ပါ။ အဲဒါ ပြီးမှ မူရင်းအဖြေ code snippet ကို မဖွင့်သေးဘဲ `edit-form.tsx` နဲ့ `updateInvoice` ကို ကိုယ်တိုင် အရင် စမ်းရေးကြည့်ပြီး နောက်ဆုံးမှ အဖြေနဲ့ တိုက်စစ်ကြည့်ပါ။
>
> > [!question]- Field တစ်ခုချင်းစီရဲ့ error container မှာ `id` တန်ဖိုးကို ဘာကြောင့် တခြား field တွေနဲ့ မတူဘဲ သီးသန့်ပေးဖို့ လိုအပ်တာလဲ?
> > **အဖြေ:** `aria-describedby` ကနေ သက်ဆိုင်ရာ input element တစ်ခုချင်းစီနဲ့ သူ့ရဲ့ error message container ကြား တိတိကျကျ ဆက်စပ်မှု တည်ဆောက်ပေးနိုင်ဖို့အတွက် `id` attribute က HTML element ကို သီးသန့်ခွဲခြားဖော်ပြပေးဖို့ လိုအပ်တာ ဖြစ်ပါတယ်။
