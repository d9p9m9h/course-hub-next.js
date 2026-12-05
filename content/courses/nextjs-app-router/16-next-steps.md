---
title: နောက်ထပ် ခြေလှမ်းများ
summary: Next.js dashboard သင်တန်းအပြီး ဆက်လက်လေ့လာရန် documentation၊ templates၊ repository နှင့် community အရင်းအမြစ်များကို ရှာဖွေပြီး ကိုယ်တည်ဆောက်ထားသော app ကို မျှဝေခြင်း။
minutes: 5
objectives:
  - Next.js ကို ဆက်လက်လေ့လာရန် တရားဝင် documentation၊ templates၊ repository နှင့် community အရင်းအမြစ်များကို ရှာဖွေနိုင်ခြင်း
  - Next.js template တစ်ခုကို ရွေးချယ်လေ့လာပြီး ကိုယ်ပိုင် project အတွက် အကြံဉာဏ်ရယူနိုင်ခြင်း
  - သင်တန်းတွင် တည်ဆောက်ခဲ့သော Next.js app ကို မျှဝေနိုင်ခြင်း
---
[အခန်း 16](https://nextjs.org/learn/dashboard-app/next-steps)

ဂုဏ်ယူပါတယ်! Next.js ရဲ့ အဓိက feature တွေနဲ့ web application တွေ တည်ဆောက်ဖို့ အကောင်းဆုံး နည်းလမ်းများ (best practices) အကြောင်း လေ့လာခဲ့ရတဲ့ Next.js dashboard သင်တန်းကို ပြီးမြောက်သွားပါပြီ။

ဒါပေမဲ့ ဒါဟာ အစပဲ ရှိပါသေးတယ်—Next.js မှာ တခြား feature တွေ အများကြီး ရှိပါသေးတယ်။ side project အသေးလေးတွေ၊ ကိုယ့်ရဲ့ နောက်ထပ် startup idea တစ်ခု၊ ဒါမှမဟုတ် ကိုယ့်အဖွဲ့နဲ့အတူ အကြီးစား application တွေကိုတောင် တည်ဆောက်ရာမှာ ကူညီပေးနိုင်ဖို့ ဒီဇိုင်းထုတ်ထားတာ ဖြစ်ပါတယ်။

Next.js ကို ဆက်လက် စူးစမ်းလေ့လာဖို့ အရင်းအမြစ်တချို့ကို ဖော်ပြပေးလိုက်ပါတယ်:

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js Templates](https://vercel.com/templates/next.js):
    - [Admin Dashboard Template](https://vercel.com/templates/next.js/admin-dashboard-tailwind-postgres-react-nextjs)
    - [Next.js Commerce](https://vercel.com/templates/next.js/nextjs-commerce)
    - [Blog Starter Kit](https://vercel.com/templates/next.js/blog-starter-kit)
    - [Chatbot](https://vercel.com/templates/next.js/chatbot)
    - [Image Gallery Starter](https://vercel.com/templates/next.js/image-gallery-starter)
- [Next.js Repository](https://github.com/vercel/next.js)
- [Vercel YouTube](https://www.youtube.com/@VercelHQ/videos)
- [Vercel Reddit](https://www.reddit.com/r/vercel/)

> [!teaching] 📘 နောက်ထပ် ခြေလှမ်းများ
> **အဓိကအချက်:** Next.js dashboard သင်တန်းမှာ လေ့လာခဲ့ရတာတွေဟာ Next.js ရဲ့ အဓိက feature တွေနဲ့ web application တွေ တည်ဆောက်ရာမှာ သုံးတဲ့ အကောင်းဆုံး နည်းလမ်းများ (best practices) ရဲ့ အခြေခံအစပဲ ရှိပါသေးတယ်။ Next.js မှာ ဒီထက်မက feature တွေ အများကြီး ထပ်ရှိနေပြီး ကိုယ်ပိုင် side project အသေးလေးတွေ၊ startup idea သစ်တွေကနေ အဖွဲ့လိုက် အကြီးစား application တွေအထိ တည်ဆောက်နိုင်အောင် ဒီဇိုင်းထုတ်ထားတာ ဖြစ်ပါတယ်။ ဒါကြောင့် သင်တန်းအပြီးမှာ ဆက်လက်လေ့လာနိုင်ဖို့ တရားဝင် documentation၊ အသင့်သုံး template တွေ၊ repository နဲ့ community အရင်းအမြစ်တွေကို စုစည်းပေးထားတာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** သင်ခန်းစာတစ်ခုကို လိုက်လုပ်ပြီးသွားတဲ့အခါ နောက်ထပ် ဘာဆက်လေ့လာရမလဲ၊ ကိုယ်ပိုင် project တစ်ခု ဘယ်ကစတည်ဆောက်ရမလဲ ဆိုတာ မသေချာဘဲ ရပ်တန့်သွားတတ်ပါတယ်။ သင်ခန်းစာထဲက dashboard ဥပမာတစ်ခုတည်းမှာ မရပ်တန့်ဘဲ Next.js Templates စာရင်းမှာ ပါတဲ့ Admin Dashboard Template၊ Next.js Commerce၊ Blog Starter Kit၊ Chatbot ဒါမှမဟုတ် Image Gallery Starter လို မတူညီတဲ့ project ပုံစံတွေကိုပါ ဆက်လက်လေ့လာ တည်ဆောက်ကြည့်နိုင်ဖို့ လမ်းညွှန်အရင်းအမြစ်တွေ လိုအပ်ပါတယ်။ ဒီအရင်းအမြစ်တွေက ကိုယ့်ရဲ့ side project အသေးလေးကနေ အကြီးစား application တွေဆီ တက်လှမ်းရာမှာ ဆက်လက်လေ့လာဖို့ လမ်းကြောင်းမှန်ကို ပြပေးနိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** သင်တန်းအပြီး ဆက်လက်လေ့လာရာမှာ ပေးထားတဲ့ အရင်းအမြစ်တွေကို အမျိုးအစားအလိုက် အဆင့်ဆင့် အသုံးချသွားနိုင်ပါတယ်-
> 1. **Next.js Documentation ကို ကိုးကားပါ:** သင်တန်းမှာ မပါသေးတဲ့ တခြား feature တွေအကြောင်း အသေးစိတ် သိချင်တဲ့အခါ Next.js Documentation မှာ ဝင်ရောက်ဖတ်ရှုပြီး လက်တွေ့ပြန်သုံးကြည့်နိုင်ပါတယ်။
> 2. **Next.js Templates တွေကို အခြေခံအဖြစ် လေ့လာပါ:** ကိုယ်တည်ဆောက်ချင်တဲ့ project အမျိုးအစားအလိုက် Admin Dashboard Template၊ Next.js Commerce၊ Blog Starter Kit၊ Chatbot ဒါမှမဟုတ် Image Gallery Starter စတဲ့ template တွေကို ဖွင့်ကြည့်ပြီး စတင်လေ့လာနိုင်ပါတယ်။
> 3. **Repository နဲ့ Community ချန်နယ်တွေကနေ ဆက်လေ့လာပါ:** Next.js Repository ကို လေ့လာတာအပြင် Vercel YouTube နဲ့ Vercel Reddit ချန်နယ်တွေကနေတစ်ဆင့် ဆက်လက်စူးစမ်းနိုင်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဒါဟာ ကားမောင်းသင်တန်း အခြေခံ ပြီးဆုံးသွားတာနဲ့ တူပါတယ်။ သင်တန်းကနေ အခြေခံမောင်းနှင်နည်းနဲ့ စည်းကမ်းတွေကို တတ်မြောက်ခဲ့ပေမဲ့ တကယ့်လမ်းမပေါ်မှာ မြို့တွင်းခရီးတို (side project) ကနေ ခရီးဝေးသယ်ယူပို့ဆောင်ရေး (large-scale application) အထိ မောင်းနှင်နိုင်ဖို့ လမ်းညွှန်စာအုပ် (Documentation)၊ စံပြခရီးစဉ်နမူနာတွေ (Templates) နဲ့ တခြားကားသမားတွေ စုဝေးရာနေရာ (Vercel YouTube / Reddit) တွေကို ဆက်ပြီး အသုံးချသွားရသလိုပါပဲ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** ပေးထားတဲ့ Next.js Templates စာရင်းထဲက ကိုယ်စိတ်ဝင်စားတဲ့ template တစ်ခု (ဥပမာ Admin Dashboard Template ဒါမှမဟုတ် Blog Starter Kit) ကို ဖွင့်ကြည့်ပြီး Next.js Documentation နဲ့ တွဲဖက်လေ့လာဖို့ စူးစမ်းကြည့်ပါ။
>
> > [!question]- Next.js dashboard သင်တန်း ပြီးဆုံးသွားပြီးနောက် ဘယ်လို project အရွယ်အစားတွေအထိ Next.js ကို သုံးနိုင်သလဲ၊ ဘယ်အရင်းအမြစ်တွေနဲ့ ဆက်လေ့လာနိုင်သလဲ။
> > **အဖြေ:** Next.js ကို side project အသေးလေးတွေ၊ startup idea သစ်တွေကနေ အဖွဲ့လိုက် တည်ဆောက်ရတဲ့ အကြီးစား application တွေအထိ သုံးနိုင်ပါတယ်။ ဆက်လက်လေ့လာဖို့ Next.js Documentation၊ Next.js Templates (Admin Dashboard Template၊ Next.js Commerce၊ Blog Starter Kit၊ Chatbot၊ Image Gallery Starter)၊ Next.js Repository၊ Vercel YouTube နဲ့ Vercel Reddit တို့ကို အသုံးပြုနိုင်ပါတယ်။

## ကိုယ့်ရဲ့ Next.js app ကို မျှဝေပါ (Share your Next.js app)

ဒီသင်ခန်းစာမှာ တည်ဆောက်ခဲ့တဲ့ app ကို X ပေါ်မှာ မျှဝေဖို့ တိုက်တွန်းပါတယ်။ မျှဝေဖြစ်ရင် ကျွန်တော်တို့အဖွဲ့ ဝင်ကြည့်နိုင်အောင် [@nextjs](https://twitter.com/nextjs) ကို mention လုပ်ပေးပါ! ဒီသင်တန်းနဲ့ပတ်သက်ပြီး ကိုယ့်ရဲ့ အကြံပြုချက်ကိုလည်း ကျွန်တော်တို့ ရရှိချင်ပါသေးတယ်။

ဒီသင်တန်းကို နှစ်သက်ခဲ့မယ်လို့ မျှော်လင့်ပါတယ်၊ ပြီးတော့ ဆက်လက်လေ့လာသွားဖို့ တိုက်တွန်းပါတယ် - လက်တွေ့တည်ဆောက်ရင်းနဲ့ပါ။

## သင်တန်း ပြီးမြောက်သွားပါပြီ! (You‘ve Completed the Course!)

Next.js App Router Fundamentals သင်တန်းကို ပြီးမြောက်သွားတဲ့အတွက် ဂုဏ်ယူပါတယ်!

အခု နောက်ဆုံးအခန်း ပြီးဆုံးသွားပြီဖြစ်လို့ Next.js App Router နဲ့ app တစ်ခုကို ထုတ်လွှင့်ဖို့ (ship လုပ်ဖို့) အဆင်သင့် ဖြစ်နေပါပြီ။

![အောင်လက်မှတ်](https://nextjs.org/api/learn-certificate-og?course=dashboard-app&user=173665&mode=dark&name=Depar&dpl=dpl_dXgSBAnjJ6FVMm7GARpEV5bqKYAR)
