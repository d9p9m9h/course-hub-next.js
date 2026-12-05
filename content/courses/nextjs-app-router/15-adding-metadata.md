---
title: Metadata ထည့်သွင်းခြင်း
summary: Metadata အမျိုးအစားများနှင့် SEO၊ social sharing အတွက် အရေးပါပုံကို လေ့လာပြီး Next.js Metadata API ဖြင့် page title၊ Open Graph image နှင့် favicon တို့ကို ထည့်သွင်းခြင်း။
minutes: 15
objectives:
  - Metadata ၏ ရည်ရွယ်ချက်နှင့် Title၊ Description၊ Keyword၊ Open Graph၊ Favicon အမျိုးအစားများကို ရှင်းပြနိုင်ခြင်း
  - Next.js ၏ Config-based နှင့် File-based Metadata API နည်းလမ်းများကို ခွဲခြားအသုံးပြုနိုင်ခြင်း
  - Page title၊ Open Graph image နှင့် favicon တို့ကို Next.js app ထဲသို့ ထည့်သွင်းနိုင်ခြင်း
  - Layout metadata inheritance နှင့် title template ကို အသုံးပြုပြီး page တစ်ခုချင်းစီအတွက် title သတ်မှတ်နိုင်ခြင်း
---
[အခန်း 15](https://nextjs.org/learn/dashboard-app/adding-metadata)

Metadata ဟာ SEO နဲ့ မျှဝေနိုင်စွမ်း (shareability) အတွက် အလွန်အရေးကြီးပါတယ်။ ဒီအခန်းမှာ Next.js application ထဲကို metadata ဘယ်လိုထည့်သွင်းနိုင်သလဲဆိုတာ ဆွေးနွေးသွားပါမယ်။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

Metadata ဆိုတာ ဘာလဲ။

Metadata အမျိုးအစားများ။

Metadata ကို သုံးပြီး Open Graph image ဘယ်လိုထည့်သွင်းမလဲ။

Metadata ကို သုံးပြီး favicon ဘယ်လိုထည့်သွင်းမလဲ။

## Metadata ဆိုတာ ဘာလဲ (What is metadata?)

Web development မှာ metadata က web စာမျက်နှာတစ်ခုနဲ့ ပတ်သက်တဲ့ အပိုအချက်အလက်တွေကို ပေးစွမ်းပါတယ်။ Metadata ကို စာမျက်နှာဆီ လာရောက်ကြည့်ရှုတဲ့ user တွေ မြင်ရမှာ မဟုတ်ပါဘူး။ အဲဒီအစား စာမျက်နှာရဲ့ HTML ထဲမှာ၊ အများအားဖြင့် `<head>` element ထဲမှာ ထည့်သွင်းမြှုပ်နှံထားပြီး နောက်ကွယ်ကနေ အလုပ်လုပ်ပါတယ်။ ဒီဖုံးကွယ်ထားတဲ့ အချက်အလက်တွေဟာ web စာမျက်နှာထဲက အကြောင်းအရာတွေကို ပိုမိုကောင်းမွန်စွာ နားလည်ဖို့ လိုအပ်တဲ့ search engine တွေနဲ့ တခြားစနစ်တွေအတွက် အလွန်အရေးကြီးပါတယ်။

> [!teaching] 📘 Metadata ဆိုတာ ဘာလဲ
> **အဓိကအချက်:** Web development မှာ metadata ဆိုတာ web စာမျက်နှာတစ်ခုနဲ့ ပတ်သက်တဲ့ အပိုအချက်အလက်တွေကို ပေးစွမ်းတဲ့ နောက်ကွယ်က အချက်အလက်အစုအဝေး ဖြစ်ပါတယ်။ ဒီအချက်အလက်တွေကို စာမျက်နှာဆီ လာရောက်ကြည့်ရှုတဲ့ user တွေအနေနဲ့ စာမျက်နှာပေါ်မှာ တိုက်ရိုက်မြင်တွေ့ရမှာ မဟုတ်ဘဲ စာမျက်နှာရဲ့ HTML တည်ဆောက်ပုံထဲမှာ မြှုပ်နှံထားတာ ဖြစ်ပါတယ်။ ဒါပေမဲ့ search engine တွေနဲ့ တခြားစနစ်တွေအတွက်ကတော့ စာမျက်နှာရဲ့ အကြောင်းအရာကို ပိုမိုကောင်းမွန်စွာ နားလည်နိုင်ဖို့ အဓိကအားကိုးရတဲ့ အချက်အလက်တွေ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** လူတွေက web စာမျက်နှာတစ်ခုကို ဖွင့်ကြည့်တဲ့အခါ မျက်နှာပြင်ပေါ်မှာ မြင်ရတဲ့ စာသားတွေ၊ ပုံတွေကနေတစ်ဆင့် အကြောင်းအရာကို အလွယ်တကူ နားလည်နိုင်ကြပါတယ်။ ဒါပေမဲ့ search engine တွေနဲ့ တခြားစနစ်တွေကတော့ စာမျက်နှာတစ်ခုက ဘာအကြောင်း ရေးထားတာလဲဆိုတာကို ပိုမိုကောင်းမွန်စွာ နားလည်နိုင်ဖို့ စနစ်တကျ ခွဲခြားသတ်မှတ်ပေးထားတဲ့ အချက်အလက်တွေ လိုအပ်ပါတယ်။ Metadata မပါဘူးဆိုရင် အဲဒီစနစ်တွေအနေနဲ့ စာမျက်နှာရဲ့ အကြောင်းအရာကို ထိထိရောက်ရောက် ဖတ်ရှုနားလည်ဖို့ ခက်ခဲသွားနိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Web စာမျက်နှာတစ်ခု တည်ဆောက်တဲ့အခါ metadata ကို စာမျက်နှာရဲ့ HTML code ထဲမှာ ထည့်သွင်းမြှုပ်နှံထားပြီး အများအားဖြင့် `<head>` element အတွင်းမှာ ထားရှိပါတယ်။
>
> 1. User က browser မှာ စာမျက်နှာကို ဖွင့်လိုက်တဲ့အခါ မြင်ကွင်းအပိုင်းမှာ metadata တွေ ပေါ်မလာဘဲ ပင်မစာမျက်နှာ အကြောင်းအရာကိုပဲ ပြသပေးပါတယ်။
> 2. တစ်ချိန်တည်းမှာပဲ `<head>` element ထဲမှာ ဖုံးကွယ်ထည့်သွင်းထားတဲ့ metadata တွေက နောက်ကွယ်ကနေ အလုပ်လုပ်နေပါတယ်။
> 3. Search engine တွေနဲ့ တခြားစနစ်တွေ စာမျက်နှာဆီ ရောက်လာတဲ့အခါ အဲဒီ `<head>` element ထဲက အချက်အလက်တွေကို ဖတ်ရှုပြီး စာမျက်နှာအကြောင်းကို ပိုမိုနားလည်အောင် ရယူအသုံးပြုကြပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာကြည့်တိုက်ထဲက စာအုပ်တစ်အုပ်ရဲ့ အတွင်းဖုံးမှာ ကပ်ထားတဲ့ စာကြည့်တိုက်ကတ်ပြား ဒါမှမဟုတ် ပါဆယ်ဘူးတစ်ခုရဲ့ အပြင်ဘက်က ပို့ဆောင်ရေးတံဆိပ် (shipping label) နဲ့ တူပါတယ်။ စာဖတ်သူ ဒါမှမဟုတ် လက်ခံမယ့်သူက အထဲက စာအုပ်အကြောင်းအရာနဲ့ ပစ္စည်းကိုပဲ အဓိက စိတ်ဝင်စားကြပေမဲ့ စာကြည့်တိုက်မှူးနဲ့ ပို့ဆောင်ရေးစနစ်တွေကတော့ အထဲမှာ ဘာပါလဲ၊ ဘယ်အမျိုးအစားလဲဆိုတာ မြန်မြန်ဆန်ဆန် နားလည်နိုင်ဖို့ အဲဒီနောက်ကွယ်က အချက်အလက်တံဆိပ်ကို ဖတ်ရှုကြတာ ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** Metadata ဟာ user တွေ စာမျက်နှာပေါ်မှာ မြင်ရတဲ့ စာသားမဟုတ်ဘဲ HTML ရဲ့ `<head>` element ထဲမှာ နောက်ကွယ်ကနေ အလုပ်လုပ်တဲ့ အချက်အလက်သာ ဖြစ်ပါတယ်။
>
> > [!question]- Metadata ကို web စာမျက်နှာရဲ့ HTML ထဲက ဘယ်နေရာမှာ အများအားဖြင့် ထည့်သွင်းထားလေ့ရှိသလဲ၊ စာမျက်နှာလာကြည့်တဲ့ user တွေက အဲဒါကို မြင်ရပါသလား။
> > **အဖြေ:** Metadata ကို HTML ရဲ့ `<head>` element ထဲမှာ အများအားဖြင့် ထည့်သွင်းမြှုပ်နှံထားလေ့ရှိပြီး စာမျက်နှာလာကြည့်တဲ့ user တွေ မြင်ရမှာ မဟုတ်ဘဲ နောက်ကွယ်ကနေပဲ အလုပ်လုပ်ပါတယ်။

## Metadata ဘာကြောင့် အရေးကြီးတာလဲ (Why is metadata important?)

Metadata ဟာ web စာမျက်နှာတစ်ခုရဲ့ SEO ကို မြှင့်တင်ပေးရာမှာ အရေးပါတဲ့ အခန်းကဏ္ဍကနေ ပါဝင်ပြီး search engine တွေနဲ့ social media platform တွေအတွက် ပိုမိုလွယ်ကူစွာ ဝင်ရောက်ဖတ်ရှုနိုင်ပြီး နားလည်နိုင်စေပါတယ်။ သင့်တော်မှန်ကန်တဲ့ metadata က search engine တွေကို web စာမျက်နှာတွေကို ထိထိရောက်ရောက် index လုပ်နိုင်အောင် ကူညီပေးပြီး ရှာဖွေမှုရလဒ်တွေမှာ အဆင့် (ranking) မြင့်တက်စေပါတယ်။ ဒါ့အပြင် Open Graph လို metadata တွေက social media ပေါ်မှာ မျှဝေထားတဲ့ link တွေရဲ့ ပုံပန်းသွင်ပြင်ကို ပိုမိုကောင်းမွန်စေပြီး အကြောင်းအရာကို user တွေအတွက် ပိုမိုဆွဲဆောင်မှုရှိကာ အချက်အလက်ပြည့်စုံစေပါတယ်။

> [!teaching] 📘 Metadata ဘာကြောင့် အရေးကြီးတာလဲ
> **အဓိကအချက်:** Metadata ဟာ web စာမျက်နှာတစ်ခုရဲ့ SEO ကို မြှင့်တင်ပေးရာမှာသာမက social media ပေါ်မှာ ပြန်လည်မျှဝေတဲ့အခါ ဆွဲဆောင်မှုရှိပြီး အချက်အလက်ပြည့်စုံအောင် ပြသပေးရာမှာပါ အဓိကအခန်းကဏ္ဍကနေ ပါဝင်ပါတယ်။ ကောင်းမွန်တိကျတဲ့ metadata ရှိတာကြောင့် search engine တွေရော social media platform တွေကပါ စာမျက်နှာကို လွယ်ကူစွာ ဝင်ရောက်ဖတ်ရှုပြီး နားလည်နိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Website တစ်ခု ဘယ်လောက်ပဲ ကောင်းမွန်အောင် တည်ဆောက်ထားပါစေ၊ search engine တွေက စာမျက်နှာကို ရှာမတွေ့နိုင်ဘူး ဒါမှမဟုတ် နားမလည်နိုင်ဘူးဆိုရင် ရှာဖွေမှုရလဒ်တွေမှာ အပေါ်ပိုင်းရောက်ဖို့ ခက်ခဲပါတယ်။ အလားတူပဲ user တွေက စာမျက်နှာ link ကို social media ပေါ်မှာ မျှဝေတဲ့အခါ ခေါင်းစဉ်နဲ့ ဖော်ပြချက်ကောင်းကောင်း မပါဘဲ link အတိုင်းပဲ ပေါ်နေမယ်ဆိုရင် လူတွေရဲ့ စိတ်ဝင်စားမှုကို ရရှိနိုင်မှာ မဟုတ်ပါဘူး။ ဒါကြောင့် ရှာဖွေရလွယ်ကူဖို့နဲ့ မျှဝေတဲ့အခါ ကြည့်ကောင်းဖို့ metadata က မရှိမဖြစ် လိုအပ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Metadata က အဓိက နည်းလမ်းနှစ်မျိုးနဲ့ စာမျက်နှာရဲ့ ထိရောက်မှုကို မြှင့်တင်ပေးပါတယ်။
>
> 1. **SEO နဲ့ ရှာဖွေမှုရလဒ်:** သင့်တော်မှန်ကန်တဲ့ metadata တွေက search engine တွေကို web စာမျက်နှာတွေကို ထိထိရောက်ရောက် index လုပ်နိုင်အောင် ကူညီပေးပြီး ရှာဖွေမှုရလဒ်တွေမှာ အဆင့် (ranking) မြင့်တက်လာစေပါတယ်။
> 2. **Social Media မျှဝေမှု:** Open Graph လို metadata တွေကတော့ social media ပေါ်မှာ မျှဝေလိုက်တဲ့ link တွေရဲ့ ပုံပန်းသွင်ပြင်ကို ပိုမိုကောင်းမွန်အောင် ဖန်တီးပေးတာကြောင့် user တွေအတွက် အကြောင်းအရာက ပိုပြီးဆွဲဆောင်မှုရှိကာ အချက်အလက်ပြည့်စုံတဲ့ ပုံစံနဲ့ မြင်တွေ့ရစေပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဆိုင်တစ်ဆိုင်ရဲ့ အပြင်ဘက်က လမ်းညွှန်ဆိုင်းဘုတ်ကြီးနဲ့ ဆိုင်အဝင်ဝက မီနူးကတ်ပြားလှလှလေးလိုပါပဲ။ လမ်းညွှန်ဆိုင်းဘုတ်ကောင်းရင် မြို့ထဲက လမ်းညွှန်စာအုပ်တွေနဲ့ ဖောက်သည်တွေ ဆိုင်ကို အလွယ်တကူ ရှာတွေ့နိုင်သလို (SEO နဲ့ indexing)၊ ဆိုင်ရှေ့က ဓာတ်ပုံနဲ့ အညွှန်းပါတဲ့ မီနူးကတ်ပြားလှလှလေးကလည်း မိတ်ဆွေတွေဆီ ဓာတ်ပုံရိုက်ပို့ပြီး ညွှန်းပေးတဲ့အခါ ပိုပြီးစိတ်ဝင်စားစရာကောင်းစေပါတယ် (Open Graph)။
>
> **သတိပြုရန်:** Metadata ဟာ search engine တွေအတွက်သာမက social media platform တွေပေါ်က user တွေ link ကို ကြည့်ရှုတဲ့ အတွေ့အကြုံအပေါ်မှာပါ တိုက်ရိုက်အကျိုးသက်ရောက်မှု ရှိပါတယ်။
>
> > [!question]- Metadata ကောင်းကောင်း ထည့်သွင်းထားရင် ဘယ်လို အကျိုးကျေးဇူး နှစ်ခုကို အဓိက ရရှိစေသလဲ။
> > **အဖြေ:** Search engine တွေက စာမျက်နှာကို ထိထိရောက်ရောက် index လုပ်နိုင်ပြီး ရှာဖွေမှုရလဒ်တွေမှာ ranking မြင့်တက်စေသလို၊ Open Graph လို metadata တွေကြောင့် social media ပေါ်မှာ မျှဝေတဲ့ link တွေရဲ့ ပုံပန်းသွင်ပြင်ကို ပိုမိုဆွဲဆောင်မှုရှိပြီး အချက်အလက်ပြည့်စုံစေပါတယ်။

## Metadata အမျိုးအစားများ (Types of metadata)

Metadata အမျိုးအစား အမျိုးမျိုးရှိပြီး တစ်ခုချင်းစီက သီးသန့်ရည်ရွယ်ချက်တစ်ခုစီကို ဆောင်ရွက်ပေးပါတယ်။ အသုံးများတဲ့ အမျိုးအစားတချို့ကတော့:

**Title Metadata**: Browser tab ပေါ်မှာ ပြသတဲ့ web စာမျက်နှာရဲ့ ခေါင်းစဉ်အတွက် တာဝန်ယူပါတယ်။ Search engine တွေကို web စာမျက်နှာက ဘာအကြောင်းအရာလဲဆိုတာ နားလည်စေဖို့ ကူညီပေးတာမို့ SEO အတွက် အလွန်အရေးကြီးပါတယ်။

```tsx
<title>Page Title</title>
```

**Description Metadata**: ဒီ metadata က web စာမျက်နှာရဲ့ အကြောင်းအရာ အကျဉ်းချုပ်ကို ပေးစွမ်းပြီး search engine ရလဒ်တွေမှာ မကြာခဏ ပြသလေ့ရှိပါတယ်။

```tsx
<meta name="description" content="A brief description of the page content." />
```

**Keyword Metadata**: ဒီ metadata ထဲမှာ web စာမျက်နှာရဲ့ အကြောင်းအရာနဲ့ ဆက်စပ်တဲ့ keyword တွေ ပါဝင်ပြီး search engine တွေကို စာမျက်နှာကို index လုပ်နိုင်အောင် ကူညီပေးပါတယ်။

```tsx
<meta name="keywords" content="keyword1, keyword2, keyword3" />
```

**Open Graph Metadata**: ဒီ metadata က web စာမျက်နှာတစ်ခုကို social media platform တွေပေါ် မျှဝေတဲ့အခါ ဖော်ပြပုံကို ပိုမိုကောင်းမွန်စေပြီး ခေါင်းစဉ် (title)၊ ဖော်ပြချက် (description) နဲ့ preview image တို့လို အချက်အလက်တွေကို ပေးစွမ်းပါတယ်။

```tsx
<meta property="og:title" content="Title Here" />
<meta property="og:description" content="Description Here" />
<meta property="og:image" content="image_url_here" />
```

**Favicon Metadata**: ဒီ metadata က browser ရဲ့ address bar ဒါမှမဟုတ် tab မှာ ပြသတဲ့ favicon (icon အသေးလေး) ကို web စာမျက်နှာနဲ့ ချိတ်ဆက်ပေးပါတယ်။

```tsx
<link rel="icon" href="path/to/favicon.ico" />
```

> [!teaching] 📘 Metadata အမျိုးအစားများ
> **အဓိကအချက်:** Metadata မှာ အမျိုးအစား အမျိုးမျိုးရှိပြီး တစ်ခုချင်းစီက browser ပြသပုံ၊ search engine တွေရဲ့ နားလည်မှု၊ social media မျှဝေပုံ စတဲ့ သီးသန့်တာဝန်တစ်ခုစီကို ဆောင်ရွက်ပေးပါတယ်။ ဒီအခန်းမှာ အသုံးများတဲ့ metadata အမျိုးအစား 5 မျိုးဖြစ်တဲ့ Title၊ Description၊ Keyword၊ Open Graph နဲ့ Favicon Metadata တို့ကို ခွဲခြားမိတ်ဆက်ထားပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** နေရာတိုင်းအတွက် metadata တစ်မျိုးတည်းနဲ့ လုံလောက်နိုင်မှာ မဟုတ်ပါဘူး။ Browser tab ပေါ်မှာ ခေါင်းစဉ်တိုတိုပြဖို့၊ ရှာဖွေမှုရလဒ်မှာ အကျဉ်းချုပ်ပြဖို့၊ social media မှာ preview image နဲ့ တွဲပြဖို့၊ address bar မှာ icon သေးသေးလေး ပြဖို့ စတဲ့ လိုအပ်ချက်တွေက မတူညီကြတာကြောင့် ရည်ရွယ်ချက်အလိုက် သင့်တော်တဲ့ metadata အမျိုးအစားတွေကို တွဲဖက်အသုံးပြုဖို့ လိုအပ်တာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** အသုံးများတဲ့ metadata အမျိုးအစား 5 မျိုးက အောက်ပါအတိုင်း တာဝန်ခွဲဝေ အလုပ်လုပ်ကြပါတယ်။
>
> 1. **Title Metadata:** Browser tab ပေါ်မှာ ပြသတဲ့ စာမျက်နှာခေါင်းစဉ်အတွက် တာဝန်ယူပြီး search engine တွေ စာမျက်နှာအကြောင်း နားလည်စေဖို့ ကူညီတာကြောင့် SEO အတွက် အလွန်အရေးကြီးပါတယ်။
> 2. **Description Metadata:** Web စာမျက်နှာထဲက အကြောင်းအရာ အကျဉ်းချုပ်ကို ပေးစွမ်းပြီး search engine ရှာဖွေမှုရလဒ်တွေမှာ မကြာခဏ ပြသပေးပါတယ်။
> 3. **Keyword Metadata:** စာမျက်နှာအကြောင်းအရာနဲ့ ဆက်စပ်တဲ့ keyword တွေကို ထည့်သွင်းထားပြီး search engine တွေ စာမျက်နှာကို index လုပ်ရာမှာ ကူညီပေးပါတယ်။
> 4. **Open Graph Metadata:** Social media platform တွေပေါ် စာမျက်နှာကို မျှဝေတဲ့အခါ ခေါင်းစဉ် (title)၊ ဖော်ပြချက် (description) နဲ့ preview image တို့လို အချက်အလက်တွေနဲ့ ဖော်ပြပုံကို ပိုမိုကောင်းမွန်စေပါတယ်။
> 5. **Favicon Metadata:** Browser ရဲ့ address bar ဒါမှမဟုတ် tab မှာ မြင်ရတဲ့ icon အသေးလေး (favicon) ကို web စာမျက်နှာနဲ့ ချိတ်ဆက်ပေးပါတယ်။
>
> ```mermaid
> flowchart LR
>   A["Metadata Types"] --> B["Title Metadata: Browser tab & SEO"]
>   A --> C["Description Metadata: Search results overview"]
>   A --> D["Keyword Metadata: Search indexing"]
>   A --> E["Open Graph Metadata: Social media preview"]
>   A --> F["Favicon Metadata: Browser tab & address bar icon"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာအုပ်တစ်အုပ်ရဲ့ အပြင်ပန်းဖွဲ့စည်းပုံတွေနဲ့ နှိုင်းယှဉ်ကြည့်နိုင်ပါတယ်။ စာအုပ်အဖုံးပေါ်က ခေါင်းစဉ်ကြီးက Title Metadata ဖြစ်ပြီး၊ အနောက်ဖုံးက စာအုပ်မိတ်ဆက်အတိုချုပ်က Description Metadata နဲ့ တူပါတယ်။ စာအုပ်အမျိုးအစား တံဆိပ်တုံးလေးတွေက Keyword Metadata ဖြစ်သလို၊ စာအုပ်အရောင်းဆိုင် ပိုစတာမှာ ဓာတ်ပုံနဲ့ တွဲကြော်ငြာတာက Open Graph Metadata ဖြစ်ပြီး စာအုပ်တိုက်ရဲ့ အမှတ်တံဆိပ်လိုဂိုသေးသေးလေးကတော့ Favicon Metadata နဲ့ တူပါတယ်။
>
> **သတိပြုရန်:** Metadata အမျိုးအစားတစ်ခုချင်းစီဟာ တစ်ခုနဲ့တစ်ခု အစားထိုးတာမဟုတ်ဘဲ နေရာအသီးသီး (browser tab၊ search results၊ social media) မှာ ဖြည့်စွက်အလုပ်လုပ်ကြတာ ဖြစ်ပါတယ်။
>
> > [!question]- Social media ပေါ်မှာ link မျှဝေတဲ့အခါ ခေါင်းစဉ်၊ ဖော်ပြချက်နဲ့ preview image တို့ ပိုကောင်းမွန်စွာ ပေါ်လာအောင် ဘယ် metadata အမျိုးအစားက တာဝန်ယူပေးသလဲ။
> > **အဖြေ:** Open Graph Metadata ဖြစ်ပါတယ်။ Social media platform တွေပေါ် မျှဝေတဲ့အခါ title၊ description နဲ့ preview image တို့လို အချက်အလက်တွေကို ပေးစွမ်းပြီး စာမျက်နှာဖော်ပြပုံကို ပိုမိုကောင်းမွန်စေပါတယ်။

## Metadata ထည့်သွင်းခြင်း (Adding metadata)

Next.js မှာ application ရဲ့ metadata ကို သတ်မှတ်ဖို့ သုံးနိုင်တဲ့ Metadata API ရှိပါတယ်။ Application ထဲကို metadata ထည့်သွင်းနိုင်တဲ့ နည်းလမ်း နှစ်မျိုး ရှိပါတယ်:

- **Config-based**: `layout.js` ဒါမှမဟုတ် `page.js` ဖိုင် (file) တစ်ခုထဲမှာ [static `metadata` object](https://nextjs.org/docs/app/api-reference/functions/generate-metadata#metadata-object) တစ်ခု ဒါမှမဟုတ် dynamic [`generateMetadata` function](https://nextjs.org/docs/app/api-reference/functions/generate-metadata#generatemetadata-function) တစ်ခုကို export လုပ်ပါ။
- **File-based**: Next.js မှာ metadata ရည်ရွယ်ချက်တွေအတွက် သီးသန့်အသုံးပြုတဲ့ အထူးဖိုင်အမျိုးမျိုး ရှိပါတယ်:
    - `favicon.ico`၊ `apple-icon.jpg` နဲ့ `icon.jpg`: Favicon တွေနဲ့ icon တွေအတွက် အသုံးပြုပါတယ်
    - `opengraph-image.jpg` နဲ့ `twitter-image.jpg`: Social media ပုံတွေအတွက် အသုံးပြုပါတယ်
    - `robots.txt`: Search engine crawling အတွက် ညွှန်ကြားချက်တွေကို ပေးပါတယ်
    - `sitemap.xml`: Website ရဲ့ ဖွဲ့စည်းပုံနဲ့ ပတ်သက်တဲ့ အချက်အလက်တွေကို ပေးစွမ်းပါတယ်

Static metadata အတွက် ဒီဖိုင်တွေကို လွတ်လွတ်လပ်လပ် အသုံးပြုနိုင်သလို၊ project ထဲမှာပဲ code နဲ့ (programmatically) ထုတ်ပေးနိုင်ပါတယ်။

ဒီနည်းလမ်းနှစ်ခုစလုံးမှာ Next.js က page တွေအတွက် သက်ဆိုင်ရာ `<head>` element တွေကို အလိုအလျောက် ထုတ်ပေးသွားမှာ ဖြစ်ပါတယ်။

> [!teaching] 📘 Metadata ထည့်သွင်းခြင်း
> **အဓိကအချက်:** Next.js မှာ application ရဲ့ metadata တွေကို စီမံသတ်မှတ်နိုင်ဖို့ Metadata API ပါဝင်ပြီး **Config-based** (code ထဲမှာ configuration ရေးသားသတ်မှတ်နည်း) နဲ့ **File-based** (သတ်မှတ်ထားတဲ့ အထူးဖိုင်အမည်တွေ ထည့်သွင်းအသုံးပြုနည်း) ဆိုပြီး နည်းလမ်း နှစ်မျိုးနဲ့ ထည့်သွင်းနိုင်ပါတယ်။ ဒီနည်းလမ်းနှစ်ခုစလုံးအတွက် Next.js က သက်ဆိုင်ရာ `<head>` element တွေကို အလိုအလျောက် ထုတ်ပေးသွားမှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** စာမျက်နှာတိုင်းအတွက် HTML `<head>` element တွေကို ကိုယ်တိုင်လက်နဲ့ လိုက်ရေးနေရမယ်ဆိုရင် အလုပ်ရှုပ်ပြီး အမှားအယွင်းဖြစ်နိုင်ခြေ များပါတယ်။ Next.js ရဲ့ Metadata API က static metadata အတွက် ဖိုင်တွေ အသုံးပြုချင်တာပဲဖြစ်ဖြစ်၊ project ထဲမှာ code နဲ့ (programmatically) ထုတ်ပေးချင်တာပဲဖြစ်ဖြစ် လိုအပ်သလို ရွေးချယ်အသုံးပြုနိုင်တဲ့ ပြောင်းလွယ်ပြင်လွယ်ရှိမှုကို ပေးစွမ်းပြီး `<head>` code ထုတ်ပေးတဲ့အပိုင်းကို အလိုအလျောက် တာဝန်ယူပေးပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Next.js မှာ metadata ထည့်သွင်းပုံ နည်းလမ်း နှစ်ခုက အောက်ပါအတိုင်း အလုပ်လုပ်ပါတယ်။
>
> 1. **Config-based နည်းလမ်း:** `layout.js` ဒါမှမဟုတ် `page.js` ဖိုင်တစ်ခုထဲမှာ static `metadata` object တစ်ခုကိုဖြစ်စေ၊ dynamic `generateMetadata` function တစ်ခုကိုဖြစ်စေ export လုပ်ပေးရပါတယ်။
> 2. **File-based နည်းလမ်း:** Next.js က သီးသန့်သတ်မှတ်ထားတဲ့ အထူးဖိုင်အမည်တွေကို အသုံးပြုတာ ဖြစ်ပါတယ်။ ဥပမာ `favicon.ico`၊ `apple-icon.jpg` နဲ့ `icon.jpg` ကို favicon နဲ့ icon တွေအတွက်၊ `opengraph-image.jpg` နဲ့ `twitter-image.jpg` ကို social media ပုံတွေအတွက်၊ `robots.txt` ကို search engine crawling ညွှန်ကြားချက်အတွက်၊ `sitemap.xml` ကို website ဖွဲ့စည်းပုံ အချက်အလက်အတွက် သီးသန့်အသုံးပြုပါတယ်။
> 3. နည်းလမ်းနှစ်ခုစလုံးမှာ သတ်မှတ်ပြီးတာနဲ့ Next.js က စာမျက်နှာတွေအတွက် လိုအပ်တဲ့ `<head>` element တွေကို အလိုအလျောက် ထုတ်ပေးသွားပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာအိတ်တစ်ခု ပို့တဲ့အခါ ဖောင်ဖြည့်ပြီး အချက်အလက်ပေးတာနဲ့ အသင့်ရိုက်ပြီးသား တံဆိပ်ပြားတွေ လာကပ်ပေးတာနဲ့ တူပါတယ်။ စာရွက်ပေါ်မှာ လိပ်စာနဲ့ အချက်အလက်တွေ ရေးသွင်းပေးလိုက်တာက Config-based နဲ့ တူပြီး၊ အသင့်ပြင်ထားတဲ့ တံဆိပ်တုံးပုံတွေနဲ့ ညွှန်ကြားချက်စာရွက်တွေကို သတ်မှတ်ထားတဲ့ နေရာမှာ ထည့်ပေးလိုက်တာက File-based နဲ့ တူပါတယ်။ နှစ်နည်းလုံးမှာ စာတိုက်စနစ် (Next.js) က စာအိတ်မျက်နှာစာမှာ လိုအပ်သလို အလိုအလျောက် စီစဉ်ထုတ်ပေးသွားတာ ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** File-based နည်းလမ်းကို သုံးတဲ့အခါ `favicon.ico`၊ `opengraph-image.jpg`၊ `robots.txt`၊ `sitemap.xml` စတဲ့ Next.js က သတ်မှတ်ထားတဲ့ အထူးဖိုင်အမည်တွေ အတိအကျ ဖြစ်နေဖို့ လိုအပ်ပါတယ်။
>
> > [!question]- Next.js မှာ dynamic ဖြစ်တဲ့ metadata ကို code နဲ့ သတ်မှတ်ချင်တယ်ဆိုရင် Config-based နည်းလမ်းထဲက ဘယ်အရာကို export လုပ်သင့်သလဲ။
> > **အဖြေ:** `layout.js` ဒါမှမဟုတ် `page.js` ဖိုင်ထဲမှာ dynamic `generateMetadata` function ကို export လုပ်ပြီး သတ်မှတ်နိုင်ပါတယ်။

### Favicon နဲ့ Open Graph image (Favicon and Open Graph image)

`/public` folder ထဲမှာ `favicon.ico` နဲ့ `opengraph-image.jpg` ဆိုတဲ့ ပုံနှစ်ပုံ ရှိနေတာကို သတိထားမိပါလိမ့်မယ်။

ဒီပုံတွေကို `/app` folder ရဲ့ root ထဲကို ရွှေ့လိုက်ပါ။

ဒီလိုလုပ်ပြီးသွားရင် Next.js က ဒီဖိုင်တွေကို favicon နဲ့ OG image အဖြစ် အလိုအလျောက် သိရှိပြီး အသုံးပြုသွားမှာ ဖြစ်ပါတယ်။ Dev tools ထဲက application ရဲ့ `<head>` element ကို စစ်ဆေးကြည့်ပြီး ဒါကို အတည်ပြုနိုင်ပါတယ်။

> **သိထားသင့်တာ:** [`ImageResponse`](https://nextjs.org/docs/app/api-reference/functions/image-response) constructor ကို သုံးပြီး dynamic OG image တွေကိုလည်း ဖန်တီးနိုင်ပါတယ်။

> [!teaching] 📘 Favicon နဲ့ Open Graph image
> **အဓိကအချက်:** Next.js ရဲ့ File-based metadata စနစ်ကို လက်တွေ့အသုံးပြုနိုင်ဖို့အတွက် `favicon.ico` နဲ့ `opengraph-image.jpg` ဖိုင်နှစ်ခုကို `/public` folder ထဲကနေ `/app` folder ရဲ့ root ထဲကို ရွှေ့ပေးရုံနဲ့ Next.js က အလိုအလျောက် သိရှိပြီး favicon နဲ့ OG image အဖြစ် အသုံးပြုသွားမှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** `/public` folder ထဲမှာ ဒီအတိုင်း ထားထားရုံနဲ့တော့ Next.js က အဲဒီပုံတွေကို စာမျက်နှာရဲ့ `<head>` ထဲကို favicon နဲ့ Open Graph image အဖြစ် အလိုအလျောက် ချိတ်ဆက်ပေးမှာ မဟုတ်ပါဘူး။ `/app` folder ရဲ့ root ထဲကို နေရာမှန် ရွှေ့ပေးလိုက်မှသာ အထူးဖိုင်အမည် စည်းမျဉ်းအတိုင်း Next.js က အလိုအလျောက် မှတ်မိပြီး `<head>` element ထဲမှာ ထည့်သွင်းပေးမှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** ဒီလုပ်ငန်းစဉ်က ရိုးရှင်းတဲ့ အဆင့်တွေအတိုင်း အလုပ်လုပ်ပါတယ်။
>
> 1. ပထမဆုံး `/public` folder ထဲမှာ ရှိနေတဲ့ `favicon.ico` နဲ့ `opengraph-image.jpg` ပုံနှစ်ပုံကို ရှာဖွေပါ။
> 2. အဲဒီပုံနှစ်ပုံကို `/app` folder ရဲ့ root ထဲကို ရွှေ့ထည့်လိုက်ပါ။
> 3. ရွှေ့ပြီးသွားတာနဲ့ Next.js က အဲဒီဖိုင်နှစ်ခုကို favicon နဲ့ OG image အဖြစ် အလိုအလျောက် သိရှိအသုံးပြုသွားပါတယ်။
> 4. Browser ရဲ့ dev tools ထဲက application `<head>` element ကို ဖွင့်စစ်ကြည့်ပြီး မှန်ကန်စွာ ထည့်သွင်းပြီးကြောင်း အတည်ပြုနိုင်ပါတယ်။
> (တကယ်လို့ ပုံအသေမဟုတ်ဘဲ dynamic OG image တွေ ဖန်တီးချင်ရင်လည်း `ImageResponse` constructor ကို သုံးနိုင်ပါတယ်။)
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ရုံးခန်းတစ်ခုမှာ ပစ္စည်းတွေကို သာမန်သိုလှောင်ခန်း (`/public`) ထဲမှာ သိမ်းထားရာကနေ ရုံးအဝင်ဝက "အရေးကြီးတံဆိပ်တုံးနဲ့ ကြော်ငြာပုံထည့်ရန်" သီးသန့်ဗန်း (`/app` root) ထဲကို ရွှေ့ထည့်လိုက်တာနဲ့ တူပါတယ်။ အဲဒီသီးသန့်ဗန်းထဲ ရောက်သွားတာနဲ့ တာဝန်ကျဝန်ထမ်း (Next.js) က ဘာမှထပ်ပြောစရာမလိုဘဲ အလိုအလျောက် ယူသုံးပေးသွားတာ ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** ဖိုင်တွေကို `/app` folder ရဲ့ root ထဲမှာ တိုက်ရိုက်ထားရှိဖို့ သတိပြုပါ။ `/public` folder ထဲမှာပဲ ကျန်နေခဲ့ရင် File-based metadata အဖြစ် အလိုအလျောက် အသုံးပြုမှာ မဟုတ်ပါဘူး။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/public` folder ထဲက `favicon.ico` နဲ့ `opengraph-image.jpg` ကို `/app` folder ရဲ့ root ထဲ ရွှေ့ကြည့်ပါ။ ပြီးရင် browser dev tools ကို ဖွင့်ပြီး application ရဲ့ `<head>` element ထဲမှာ favicon နဲ့ OG image တွေ ထည့်သွင်းထားတာကို ရှာဖွေစစ်ဆေးကြည့်ပါ။
>
> > [!question]- `/public` ထဲက `favicon.ico` နဲ့ `opengraph-image.jpg` ကို `/app` root ထဲ ရွှေ့ပြီးနောက် မှန်ကန်စွာ အလုပ်လုပ်မလုပ် ဘယ်နေရာမှာ စစ်ဆေးအတည်ပြုနိုင်သလဲ။
> > **အဖြေ:** Browser ရဲ့ dev tools ထဲက application `<head>` element ကို ဖွင့်စစ်ဆေးကြည့်ပြီး အတည်ပြုနိုင်ပါတယ်။

### Page title နဲ့ description များ (Page title and descriptions)

Title နဲ့ description တို့လို အပို page အချက်အလက်တွေ ထည့်သွင်းဖို့အတွက် ဘယ် `layout.js` ဒါမှမဟုတ် `page.js` ဖိုင်ကနေမဆို [`metadata` object](https://nextjs.org/docs/app/api-reference/functions/generate-metadata#metadata-fields) တစ်ခုကိုလည်း ထည့်သွင်းပေးနိုင်ပါတယ်။ `layout.js` ထဲက ဘယ် metadata ကိုမဆို အဲဒီ layout ကို သုံးတဲ့ page အားလုံးက ဆက်ခံ (inherit) ရရှိမှာ ဖြစ်ပါတယ်။

Root layout ထဲမှာ အောက်ပါ field တွေပါဝင်တဲ့ `metadata` object အသစ်တစ်ခုကို ဖန်တီးပါ:

/app/layout.tsx

```tsx
import { Metadata } from 'next';
 
export const metadata: Metadata = {
  title: 'Acme Dashboard',
  description: 'The official Next.js Course Dashboard, built with App Router.',
  metadataBase: new URL('https://next-learn-dashboard.vercel.sh'),
};
 
export default function RootLayout() {
  // ...
}
```

Next.js က title နဲ့ metadata တွေကို application ထဲကို အလိုအလျောက် ထည့်သွင်းပေးသွားမှာ ဖြစ်ပါတယ်။

ဒါပေမဲ့ သတ်မှတ်ထားတဲ့ page တစ်ခုအတွက် သီးသန့် custom title ထည့်ချင်တယ်ဆိုရင်ကော ဘယ်လိုလုပ်မလဲ။ Page ကိုယ်တိုင်ထဲမှာ `metadata` object တစ်ခု ထည့်သွင်းပြီး ဒီလိုလုပ်ဆောင်နိုင်ပါတယ်။ Nested page တွေထဲက metadata က parent ထဲက metadata ကို အစားထိုးလွှမ်းမိုး (override) သွားမှာ ဖြစ်ပါတယ်။

ဥပမာအနေနဲ့ `/dashboard/invoices` page မှာ page title ကို update လုပ်နိုင်ပါတယ်:

/app/dashboard/invoices/page.tsx

```tsx
import { Metadata } from 'next';
 
export const metadata: Metadata = {
  title: 'Invoices | Acme Dashboard',
};
```

ဒါက အလုပ်ဖြစ်ပေမဲ့ page တိုင်းမှာ application ရဲ့ title ကို ထပ်ခါတလဲလဲ ပြန်ရေးနေရပါတယ်။ တကယ်လို့ ကုမ္ပဏီနာမည်လိုမျိုး တစ်ခုခု ပြောင်းလဲသွားခဲ့ရင် page တိုင်းမှာ လိုက်ပြီး update လုပ်နေရမှာ ဖြစ်ပါတယ်။

အဲဒီအစား page title တွေအတွက် template တစ်ခု သတ်မှတ်ဖို့ `metadata` object ထဲက `title.template` field ကို အသုံးပြုနိုင်ပါတယ်။ ဒီ template ထဲမှာ page title နဲ့ ထည့်သွင်းချင်တဲ့ တခြားဘယ်အချက်အလက်ကိုမဆို ထည့်ထားနိုင်ပါတယ်။

Root layout ထဲမှာ template တစ်ခုပါဝင်အောင် `metadata` object ကို update လုပ်ပါ:

/app/layout.tsx

```tsx
import { Metadata } from 'next';
 
export const metadata: Metadata = {
  title: {
    template: '%s | Acme Dashboard',
    default: 'Acme Dashboard',
  },
  description: 'The official Next.js Learn Dashboard built with App Router.',
  metadataBase: new URL('https://next-learn-dashboard.vercel.sh'),
};
```

Template ထဲက `%s` နေရာမှာ သက်ဆိုင်ရာ page title နဲ့ အစားထိုးသွားမှာ ဖြစ်ပါတယ်။

အခု `/dashboard/invoices` page ထဲမှာ page title ကို ထည့်သွင်းနိုင်ပါပြီ:

/app/dashboard/invoices/page.tsx

```tsx
export const metadata: Metadata = {
  title: 'Invoices',
};
```

`/dashboard/invoices` page ဆီ သွားပြီး `<head>` element ကို စစ်ဆေးကြည့်ပါ။ Page title က အခု `Invoices | Acme Dashboard` ဖြစ်နေတာကို မြင်တွေ့ရပါလိမ့်မယ်။

> [!teaching] 📘 Page title နဲ့ description များ
> **အဓိကအချက်:** `layout.js` ဒါမှမဟုတ် `page.js` ဖိုင်တိုင်းကနေ `metadata` object တစ်ခုကို ထည့်သွင်းပြီး title နဲ့ description တို့လို အချက်အလက်တွေ သတ်မှတ်နိုင်ပါတယ်။ `layout.js` ထဲက metadata ကို အဲဒီ layout သုံးတဲ့ page အားလုံးက ဆက်ခံ (inherit) ရရှိမှာဖြစ်ပြီး nested page တွေကတော့ ကိုယ်ပိုင် `metadata` object နဲ့ parent metadata ကို အစားထိုးလွှမ်းမိုး (override) နိုင်ပါတယ်။ ဒါ့အပြင် page တိုင်းမှာ application နာမည်ကို ထပ်ခါတလဲလဲ မရေးရအောင် root layout ထဲမှာ `title.template` နဲ့ `%s` ကို သုံးပြီး template သတ်မှတ်ပေးနိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Page တစ်ခုချင်းစီမှာ သီးသန့်ခေါင်းစဉ်နဲ့ ဖော်ပြချက် မထည့်ထားရင် page အားလုံးက root layout ရဲ့ ခေါင်းစဉ်တစ်ခုတည်းကိုပဲ မျှသုံးနေရပါလိမ့်မယ်။ ဒါပေမဲ့ nested page တိုင်းမှာ application နာမည်အပြည့်အစုံကို ကိုယ်တိုင်ထပ်ထည့်နေရမယ်ဆိုရင် ကုမ္ပဏီနာမည် ပြောင်းသွားတဲ့အခါမျိုးမှာ page တိုင်းလိုက်ပြင်နေရတဲ့ ပြဿနာ ကြုံရပါတယ်။ `title.template` ကို သုံးတာကြောင့် app နာမည်ကို တစ်နေရာတည်းမှာပဲ ထိန်းသိမ်းထားပြီး page တိုင်းက ကိုယ်ပိုင်ခေါင်းစဉ်အပိုင်းကိုပဲ ပေးရုံနဲ့ အဆင်ပြေစေပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Page title နဲ့ template စနစ်က အဆင့်ဆင့် အလုပ်လုပ်ပုံကို ကြည့်ကြရအောင်။
>
> 1. **Layout ဆက်ခံမှု (Inheritance):** Root layout (`/app/layout.tsx`) ထဲမှာ `metadata` object ဖန်တီးလိုက်ရင် အဲဒီ layout ကို သုံးတဲ့ page အားလုံးက metadata ကို အလိုအလျောက် ဆက်ခံရရှိပါတယ်။
> 2. **Nested page မှ Override လုပ်ခြင်း:** သတ်မှတ်ထားတဲ့ page (ဥပမာ `/app/dashboard/invoices/page.tsx`) ထဲမှာ `metadata` object ထပ်ထည့်လိုက်ရင် parent layout ထဲက metadata ကို အစားထိုးလွှမ်းမိုးသွားပါတယ်။
> 3. **Template သတ်မှတ်ခြင်း:** Root layout (`/app/layout.tsx`) ထဲက `metadata` object မှာ `title.template` field ကို သုံးပြီး `%s` ပါဝင်တဲ့ ပုံစံတစ်ခု သတ်မှတ်ပေးပါတယ်။
> 4. **Template အစားထိုးခြင်း:** အဲဒီနောက် `/app/dashboard/invoices/page.tsx` ထဲမှာ သီးသန့် page title ထည့်ပေးလိုက်တဲ့အခါ template ထဲက `%s` နေရာမှာ page title နဲ့ အစားထိုးသွားပြီး `/dashboard/invoices` စာမျက်နှာရဲ့ `<head>` ထဲမှာ `Invoices | Acme Dashboard` လို့ ပေါ်လာပါတယ်။
>
> ```mermaid
> flowchart TD
>   A["/app/layout.tsx: title.template with %s"] --> B["/app/dashboard/invoices/page.tsx: page title"]
>   B --> C["Result in head: Invoices | Acme Dashboard"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ကုမ္ပဏီရုံးချုပ်က စာရွက်ခေါင်းစီးတံဆိပ် (letterhead) ပုံစံနဲ့ တူပါတယ်။ ရုံးချုပ်က `"[ဌာနအမည်] | Acme ကုမ္ပဏီ"` ဆိုတဲ့ ပုံစံခွက်တစ်ခု (`title.template`) သတ်မှတ်ပေးထားရင် ဌာနခွဲတစ်ခုချင်းစီက စာထုတ်တဲ့အခါ ကုမ္ပဏီနာမည် ထပ်ရိုက်စရာမလိုဘဲ ကိုယ့်ဌာနအမည် (`Invoices`) ကိုပဲ ဖြည့်ပေးရုံပါပဲ။ ကုမ္ပဏီနာမည် ပြောင်းသွားရင်လည်း ရုံးချုပ်ပုံစံခွက် တစ်နေရာတည်းကို ပြင်လိုက်တာနဲ့ ဌာနအားလုံးမှာ အလိုအလျောက် ပြောင်းလဲသွားမှာ ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** Nested page ထဲက metadata ဟာ parent layout ထဲက metadata ကို အစားထိုးလွှမ်းမိုးသွားတတ်တာနဲ့ `title.template` ထဲမှာ `%s` ဟာ သက်ဆိုင်ရာ page title နဲ့ အစားထိုးမယ့် နေရာဖြစ်တာကို ဂရုပြုပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/layout.tsx` ထဲမှာ `title.template` ပါဝင်အောင် update လုပ်ပြီး `/app/dashboard/invoices/page.tsx` ထဲမှာ page title ထည့်ကြည့်ပါ။ ပြီးရင် `/dashboard/invoices` page ဆီ သွားပြီး dev tools က `<head>` element ထဲမှာ title က `Invoices | Acme Dashboard` ဖြစ်နေမနေ စစ်ဆေးကြည့်ပါ။
>
> > [!question]- Root layout ထဲမှာ `title.template` ကို အသုံးပြုတဲ့အခါ `%s` နေရာကို ဘာနဲ့ အစားထိုးသွားသလဲ။
> > **အဖြေ:** `%s` နေရာမှာ သက်ဆိုင်ရာ nested page က သတ်မှတ်ပေးထားတဲ့ သီးသန့် page title နဲ့ အစားထိုးသွားမှာ ဖြစ်ပါတယ်။

## လေ့ကျင့်ခန်း: Metadata ထည့်သွင်းခြင်း (Practice: Adding metadata)

အခု metadata အကြောင်း လေ့လာပြီးပြီဆိုတော့ တခြား page တွေမှာလည်း title တွေ ထည့်သွင်းပြီး လေ့ကျင့်ကြည့်ပါ:

1. `/login` page။
2. `/dashboard/` page။
3. `/dashboard/customers` page။
4. `/dashboard/invoices/create` page။
5. `/dashboard/invoices/[id]/edit` page။

Next.js Metadata API ဟာ အစွမ်းထက်ပြီး ပြောင်းလွယ်ပြင်လွယ်ရှိတာကြောင့် application ရဲ့ metadata အပေါ် အပြည့်အဝ ထိန်းချုပ်နိုင်စွမ်းကို ပေးစွမ်းပါတယ်။ ဒီနေရာမှာ အခြေခံ metadata တချို့ ဘယ်လိုထည့်ရမလဲဆိုတာကို ပြသပေးခဲ့ပေမဲ့ `keywords`၊ `robots`၊ `canonical` နဲ့ တခြား field များစွာကိုလည်း ထည့်သွင်းနိုင်ပါတယ်။ [documentation](https://nextjs.org/docs/app/api-reference/functions/generate-metadata) ကို စိတ်ကြိုက်ဝင်ရောက်လေ့လာပြီး application ထဲကို ထပ်ထည့်ချင်တဲ့ ဘယ် metadata ကိုမဆို ထည့်သွင်းကြည့်နိုင်ပါတယ်။

> [!teaching] 📘 လေ့ကျင့်ခန်း: Metadata ထည့်သွင်းခြင်း
> **အဓိကအချက်:** ဒီလေ့ကျင့်ခန်းမှာတော့ `/login`၊ `/dashboard/`၊ `/dashboard/customers`၊ `/dashboard/invoices/create` နဲ့ `/dashboard/invoices/[id]/edit` စတဲ့ ကျန်ရှိနေတဲ့ page 5 ခုစလုံးအတွက် သီးသန့် page title တွေ ထည့်သွင်းပြီး metadata စနစ်ကို လက်တွေ့ကျင့်သုံးရမှာ ဖြစ်ပါတယ်။ ဒါ့အပြင် `keywords`၊ `robots`၊ `canonical` စတဲ့ တခြား metadata field တွေကိုပါ documentation ကို ကြည့်ရှုပြီး ထပ်တိုးလေ့လာနိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Invoices စာမျက်နှာတစ်ခုတည်းမှာပဲ title ရှိနေရင် `/login`၊ `/dashboard/`၊ `/dashboard/customers` စတဲ့ တခြားစာမျက်နှာတွေကို ဝင်ကြည့်တဲ့အခါ browser tab နဲ့ search indexing မှာ စာမျက်နှာတစ်ခုချင်းစီကို ခွဲခြားသိရှိနိုင်မှာ မဟုတ်ပါဘူး။ Page တိုင်းမှာ ကိုယ်ပိုင် title ထည့်သွင်းပေးမှသာ application တစ်ခုလုံးမှာ စနစ်တကျနဲ့ ပြည့်စုံတဲ့ metadata ဖွဲ့စည်းပုံ ဖြစ်လာမှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** လေ့ကျင့်ခန်းကို ဖြေရှင်းဖို့ အောက်ပါချဉ်းကပ်နည်း အဆင့်ဆင့်အတိုင်း လုပ်ဆောင်ကြည့်ပါ။
>
> 1. သတ်မှတ်ထားတဲ့ route 5 ခု (`/login`၊ `/dashboard/`၊ `/dashboard/customers`၊ `/dashboard/invoices/create`၊ `/dashboard/invoices/[id]/edit`) နဲ့ သက်ဆိုင်တဲ့ page ဖိုင်တစ်ခုချင်းစီကို project folder ထဲမှာ ရှာဖွေဖွင့်ပါ။
> 2. ရှေ့အပိုင်းမှာ `/app/dashboard/invoices/page.tsx` အတွက် လုပ်ဆောင်ခဲ့တဲ့ ပုံစံအတိုင်း အဲဒီ page ဖိုင်တစ်ခုချင်းစီမှာ `metadata` object တစ်ခု export လုပ်ပြီး `title` field ကို ထည့်သွင်းပေးပါ။
> 3. Root layout (`/app/layout.tsx`) ထဲမှာ `title.template` သတ်မှတ်ထားပြီးသားဖြစ်တာကြောင့် page တစ်ခုချင်းစီမှာ application နာမည်အပြည့်အစုံ ထပ်ထည့်စရာမလိုဘဲ သက်ဆိုင်ရာ page ခေါင်းစဉ်ကိုပဲ ရေးသားပေးရုံနဲ့ template ထဲက `%s` နေရာမှာ အလိုအလျောက် ဝင်ရောက်ပေါင်းစပ်သွားပါလိမ့်မယ်။
> 4. ပြီးရင် browser ထဲကနေ route တစ်ခုချင်းစီဆီ သွားရောက်ပြီး `<head>` element ထဲမှာ မျှော်လင့်ထားတဲ့ title ပေါ်နေမနေ စစ်ဆေးအတည်ပြုပါ။
>
> **သတိပြုရန်:** Root layout မှာ `title.template` ရှိပြီးသားမို့ page တိုင်းရဲ့ `title` ထဲမှာ `| Acme Dashboard` ကို ထပ်မထည့်မိအောင် ဂရုပြုပါ။ ဒါ့အပြင် `/dashboard/invoices/[id]/edit` အပါအဝင် path တစ်ခုချင်းစီရဲ့ သက်ဆိုင်ရာ page ဖိုင်လမ်းကြောင်းကို မှန်ကန်အောင် ရှာဖွေပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** ဖော်ပြထားတဲ့ page 5 ခုလုံးမှာ သင့်တော်တဲ့ title တွေ ထည့်သွင်းပြီး browser dev tools ထဲက `<head>` element မှာ စစ်ဆေးကြည့်ပါ။ အားလုံးအဆင်ပြေသွားရင် Next.js Metadata API documentation ထဲက `keywords`၊ `robots`၊ `canonical` စတဲ့ တခြား field တွေကိုပါ ဖတ်ရှုပြီး ထပ်ထည့်စမ်းသပ်ကြည့်ပါ။
>
> > [!question]- Root layout မှာ `title.template` သတ်မှတ်ထားပြီးသားဆိုရင် `/login` နဲ့ `/dashboard/customers` လို page တွေမှာ title ထည့်တဲ့အခါ ဘာကို ထပ်ရေးနေစရာ မလိုတော့ဘူးလဲ။
> > **အဖြေ:** Page တိုင်းမှာ application ရဲ့ နာမည်အပြည့်အစုံ (ဥပမာ `| Acme Dashboard`) ကို ထပ်ခါတလဲလဲ ရေးနေစရာ မလိုတော့ဘဲ သက်ဆိုင်ရာ page ရဲ့ title ကိုပဲ သတ်မှတ်ပေးရုံနဲ့ template ထဲက `%s` နေရာမှာ အလိုအလျောက် အစားထိုးသွားမှာ ဖြစ်ပါတယ်။
