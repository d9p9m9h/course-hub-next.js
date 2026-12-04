---
title: Data Fetch လုပ်ခြင်း (Fetching Data)
summary: APIs၊ ORMs နှင့် SQL တို့ဖြင့် data fetch လုပ်နည်း၊ Server Components အသုံးပြုပုံ၊ request waterfall နှင့် Promise.all() parallel fetching ကို လေ့လာခြင်း။
minutes: 20
objectives:
  - APIs၊ ORMs နှင့် SQL စသည့် data fetch လုပ်နည်းများအကြောင်း လေ့လာခြင်း
  - Server Components များက back-end resource များကို လုံခြုံစွာ ရယူပုံကို နားလည်ခြင်း
  - Network waterfall များ၏ သဘောသဘာဝနှင့် သက်ရောက်မှုကို နားလည်ခြင်း
  - Promise.all() ဖြင့် parallel data fetching အကောင်အထည်ဖော်ခြင်း
---

[မူရင်း Next.js Learn အခန်း 07](https://nextjs.org/learn/dashboard-app/fetching-data)

အခု database ကို ဖန်တီးပြီး seed လုပ်ပြီးပြီဆိုတော့ application အတွက် data fetch လုပ်နိုင်တဲ့ နည်းလမ်းအမျိုးမျိုးအကြောင်း ဆွေးနွေးပြီး dashboard overview page ကို တည်ဆောက်ကြည့်ကြရအောင်။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

Data fetch လုပ်တဲ့ နည်းလမ်းတချို့ဖြစ်တဲ့ APIs၊ ORMs၊ SQL စတာတွေအကြောင်း လေ့လာပါမယ်။

Server Components တွေက back-end resource တွေကို ပိုပြီး လုံလုံခြုံခြုံ ရယူအသုံးပြုနိုင်အောင် ဘယ်လို ကူညီပေးနိုင်သလဲ။

Network waterfall တွေဆိုတာ ဘာတွေလဲ။

JavaScript pattern တစ်ခုကို သုံးပြီး တစ်ပြိုင်နက်တည်း (in parallel) data fetching ကို ဘယ်လို အကောင်အထည်ဖော်မလဲ။

## Data fetch လုပ်မယ့် နည်းလမ်းကို ရွေးချယ်ခြင်း (Choosing how to fetch data)

### API layer (API layer)

API တွေဆိုတာ application code နဲ့ database ကြားက ကြားခံအလွှာတစ်ခု ဖြစ်ပါတယ်။ API တစ်ခုကို အသုံးပြုနိုင်တဲ့ အခြေအနေတချို့ ရှိပါတယ်-

- API တစ်ခု ထောက်ပံ့ပေးထားတဲ့ third-party service တွေကို အသုံးပြုနေတဲ့အခါ။
- Client ဘက်ကနေ data fetch လုပ်နေတဲ့အခါ database လျှို့ဝှက်အချက်အလက် (database secrets) တွေ client ဆီ ပေါက်ကြားမသွားစေဖို့ server ပေါ်မှာ run တဲ့ API layer တစ်ခု ထားရှိချင်တဲ့အခါ။

Next.js မှာတော့ [Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers) တွေကို သုံးပြီး API endpoint တွေ ဖန်တီးနိုင်ပါတယ်။

> [!teaching] 📘 API layer
> **အဓိကအချက်:** API ဆိုတာ application code နဲ့ database ကြားမှာ ကြားခံအဖြစ် ဆောင်ရွက်ပေးတဲ့ အလွှာတစ်ခု ဖြစ်ပါတယ်။ Next.js မှာတော့ Route Handlers တွေကို အသုံးပြုပြီး ကိုယ်ပိုင် API endpoint တွေကို ဖန်တီးနိုင်ပါတယ်။ Application က data ရယူဖို့ လိုအပ်တဲ့အခါ တိုက်ရိုက်ချိတ်ဆက်မယ့်အစား ဒီ API layer ကတစ်ဆင့် ဆက်သွယ်လုပ်ဆောင်တာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Client ဘက် (browser) ကနေ data fetch လုပ်တဲ့အခါ database ကို တိုက်ရိုက် ချိတ်ဆက်မယ်ဆိုရင် database လျှို့ဝှက်အချက်အလက်တွေ client ဆီ ပေါက်ကြားသွားနိုင်ပါတယ်။ Server ပေါ်မှာ run တဲ့ API layer တစ်ခု ကြားခံထားခြင်းအားဖြင့် အဲဒီလျှို့ဝှက်အချက်အလက်တွေကို လုံလုံခြုံခြုံ ကာကွယ်ထားနိုင်ပါတယ်။ ဒါ့အပြင် API ပေးထားတဲ့ third-party service တွေနဲ့ ချိတ်ဆက်သုံးစွဲဖို့အတွက်လည်း API ကို အသုံးပြုဖို့ လိုအပ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. Client ဘက်က data လိုအပ်တဲ့အခါ database ဆီ တိုက်ရိုက်မသွားဘဲ server ပေါ်မှာ ရှိနေတဲ့ API endpoint ဆီကို request ပို့ရပါတယ်။
> 2. Next.js မှာ Route Handlers တွေနဲ့ တည်ဆောက်ထားတဲ့ API layer က အဲဒီ request ကို လက်ခံပြီး server ပေါ်ကနေ database ဒါမှမဟုတ် third-party service နဲ့ ချိတ်ဆက်ကာ လိုအပ်တဲ့ data ကို ရယူပေးပါတယ်။
> 3. ရရှိလာတဲ့ ရလဒ် data ကိုမှ client ဆီ ပြန်ပို့ပေးတာကြောင့် database လျှို့ဝှက်အချက်အလက်တွေ client ဘက်ကို ရောက်မသွားတော့ပါဘူး။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင်တစ်ဆိုင်က စားပွဲထိုး (waiter) နဲ့ တူပါတယ်။ ဧည့်သည် (client) တွေက မီးဖိုချောင် (database) ထဲကို ကိုယ်တိုင်ဝင်ပြီး ဟင်းချက်စရာတွေ သွားယူခွင့် မရှိပါဘူး။ စားပွဲထိုး (API layer) ကတစ်ဆင့် မှာယူလိုက်ရင် စားပွဲထိုးက မီးဖိုချောင်ဆီ သွားယူပြီး ဧည့်သည်ဆီ ပြန်ချပေးတာမျိုး ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** Client ဘက်ကနေ data fetch လုပ်နေတဲ့ အခြေအနေမျိုးမှာ database လျှို့ဝှက်အချက်အလက်တွေ ပေါက်ကြားမသွားစေဖို့ server ပေါ်မှာ run တဲ့ API layer တစ်ခု ထားရှိဖို့ အမြဲသတိပြုရပါမယ်။
>
> > [!question]- Client ဘက်ကနေ data fetch လုပ်ချင်ရင် ဘာကြောင့် server ပေါ်မှာ run တဲ့ API layer လိုအပ်တာလဲ?
> > **အဖြေ:** Client ဘက်ကနေ database ကို တိုက်ရိုက်ချိတ်ဆက်ရင် database လျှို့ဝှက်အချက်အလက်တွေ client ဆီ ပေါက်ကြားသွားနိုင်တာကြောင့် server ပေါ်မှာ run တဲ့ ကြားခံ API layer ကို သုံးပြီး ကာကွယ်ဖို့ လိုအပ်တာ ဖြစ်ပါတယ်။

### Database query များ (Database queries)

Full-stack application တစ်ခု တည်ဆောက်တဲ့အခါ database နဲ့ ချိတ်ဆက်လုပ်ဆောင်ဖို့ logic တွေလည်း ရေးသားဖို့ လိုအပ်ပါတယ်။ Postgres လို [relational database](https://aws.amazon.com/relational-database/) တွေအတွက်တော့ ဒါကို SQL ဒါမှမဟုတ် [ORM](https://vercel.com/docs/storage/vercel-postgres/using-an-orm) တစ်ခုခုနဲ့ လုပ်ဆောင်နိုင်ပါတယ်။

Database query တွေ ရေးသားရမယ့် အခြေအနေတချို့ ရှိပါတယ်-

- ကိုယ်ပိုင် API endpoint တွေ ဖန်တီးတဲ့အခါ database နဲ့ ချိတ်ဆက်လုပ်ဆောင်ဖို့ logic တွေ ရေးသားဖို့ လိုအပ်ပါတယ်။
- React Server Components တွေကို သုံးနေတယ်ဆိုရင် (server ပေါ်မှာ data fetch လုပ်နေတာဆိုရင်) API layer ကို ကျော်လိုက်ပြီး database လျှို့ဝှက်အချက်အလက်တွေ client ဆီ ပေါက်ကြားမယ့် အန္တရာယ်မရှိဘဲ database ကို တိုက်ရိုက် query လုပ်နိုင်ပါတယ်။

> [!teaching] 📘 Database query များ
> **အဓိကအချက်:** Full-stack application တစ်ခု တည်ဆောက်တဲ့အခါ database နဲ့ အပြန်အလှန် ချိတ်ဆက်လုပ်ဆောင်ဖို့ logic တွေ ရေးသားရပါတယ်။ Postgres လို relational database တွေအတွက်ဆိုရင် SQL ဒါမှမဟုတ် ORM တစ်ခုခုကို သုံးပြီး database query တွေ ရေးသားနိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Application ထဲက data တွေကို database ကနေ ရယူဖို့နဲ့ ချိတ်ဆက်အလုပ်လုပ်ဖို့ database query တွေ မရှိမဖြစ် လိုအပ်ပါတယ်။ ကိုယ်ပိုင် API endpoint တွေ ဖန်တီးတဲ့အခါ database နဲ့ ချိတ်ဆက်ဖို့ query logic ရေးရသလို React Server Components တွေကို သုံးပြီး server ပေါ်ကနေ data fetch လုပ်တဲ့အခါမှာလည်း database ကို တိုက်ရိုက် query လုပ်ဖို့ လိုအပ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Database query တွေကို အခြေအနေ 2 မျိုးမှာ အဓိက ထည့်သွင်းရေးသားကြပါတယ်။ ပထမတစ်မျိုးက ကိုယ်ပိုင် API endpoint တွေ တည်ဆောက်တဲ့အခါ အဲဒီ API ထဲမှာ database နဲ့ ချိတ်ဆက်မယ့် logic အဖြစ် ရေးသားတာပါ။ ဒုတိယတစ်မျိုးကတော့ React Server Components တွေ သုံးတဲ့အခါ ဖြစ်ပြီး code က server ပေါ်မှာ run တာမို့ ကြားခံ API layer ကို ကျော်လိုက်ပြီး database ကို တိုက်ရိုက် query လုပ်နိုင်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာကြည့်တိုက်ထဲက စာအုပ်ရှာပုံနဲ့ တူပါတယ်။ အပြင်ဧည့်သည် (client) ကတော့ ကောင်တာဝန်ထမ်း (API) ကတစ်ဆင့် စာအုပ်မှာရပေမဲ့ စာကြည့်တိုက်ဝန်ထမ်းကိုယ်တိုင် (React Server Component) ကတော့ စာအုပ်စင် (database) ဆီ တိုက်ရိုက်သွားပြီး လိုချင်တဲ့ စာအုပ်ကို ကိုယ်တိုင်ထုတ်ယူလို့ ရသလိုပါပဲ။
>
> **သတိပြုရန်:** Database ကို တိုက်ရိုက် query လုပ်တဲ့အခါ server ပေါ်မှာ run တဲ့ React Server Components ဒါမှမဟုတ် server-side API endpoint ထဲမှာသာ လုပ်ဆောင်ရမှာ ဖြစ်ပြီး client ဘက်ကို database လျှို့ဝှက်အချက်အလက်တွေ ပေါက်ကြားမသွားအောင် သတိပြုရပါမယ်။
>
> > [!question]- ဘယ်အခြေအနေမှာ API layer ကို ကျော်ပြီး database ကို တိုက်ရိုက် query လုပ်လို့ ရသလဲ?
> > **အဖြေ:** Server ပေါ်မှာ data fetch လုပ်ပေးတဲ့ React Server Components တွေကို အသုံးပြုတဲ့အခါ database လျှို့ဝှက်အချက်အလက်တွေ client ဆီ ပေါက်ကြားမယ့် အန္တရာယ်မရှိဘဲ API layer ကို ကျော်ကာ database ကို တိုက်ရိုက် query လုပ်နိုင်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

အောက်ပါ အခြေအနေတွေထဲက ဘယ်အခြေအနေမှာ database ကို တိုက်ရိုက် query မလုပ်သင့်ပါသလဲ?

A

Client ဘက်မှာ data fetch လုပ်နေတဲ့အခါ

B

Server ဘက်မှာ data fetch လုပ်နေတဲ့အခါ

C

Database နဲ့ ချိတ်ဆက်လုပ်ဆောင်ဖို့ ကိုယ်ပိုင် API layer ဖန်တီးနေတဲ့အခါ

React Server Components တွေအကြောင်း ထပ်ပြီး လေ့လာကြည့်ရအောင်။

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** A — Client ဘက်မှာ data fetch လုပ်နေတဲ့အခါ database ကို တိုက်ရိုက် query မလုပ်သင့်ပါဘူး။ API layer အပိုင်းမှာ ရှင်းပြထားသလို client ကနေ data fetch လုပ်မယ်ဆိုရင် database လျှို့ဝှက်အချက်အလက်တွေ client ဆီ ပေါက်ကြားမသွားအောင် server ပေါ်မှာ run တဲ့ API layer တစ်ခုကို ကြားခံထားရှိဖို့ လိုအပ်ပါတယ်။ Server ဘက်မှာ fetch လုပ်တဲ့အခါနဲ့ ကိုယ်ပိုင် API layer ဖန်တီးတဲ့အခါတွေမှာတော့ server ပေါ်မှာ ဖြစ်တာကြောင့် database ကို တိုက်ရိုက် query လုပ်နိုင်ပါတယ်။

### Server Components တွေကို သုံးပြီး data fetch လုပ်ခြင်း (Using Server Components to fetch data)

Default အနေနဲ့ Next.js application တွေက **React Server Components** ကို သုံးပါတယ်။ Server Components တွေနဲ့ data fetch လုပ်တာဟာ အတော်အတန် အသစ်ဖြစ်တဲ့ ချဉ်းကပ်ပုံတစ်ခု ဖြစ်ပြီး အဲဒါတွေကို သုံးခြင်းအားဖြင့် အကျိုးကျေးဇူးတချို့ ရှိပါတယ်-

- Server Components တွေက JavaScript Promises ကို ထောက်ပံ့ပေးတာကြောင့် data fetching လို asynchronous လုပ်ငန်းတွေအတွက် မူရင်းအတိုင်း ဖြေရှင်းချက်တစ်ခု ပေးစွမ်းနိုင်ပါတယ်။ `useEffect`၊ `useState` ဒါမှမဟုတ် တခြား data fetching library တွေ မလိုအပ်ဘဲ `async/await` syntax ကို အသုံးပြုနိုင်ပါတယ်။
- Server Components တွေက server ပေါ်မှာ run တာကြောင့် resource အကုန်အကျများတဲ့ data fetch လုပ်မှုတွေနဲ့ logic တွေကို server ပေါ်မှာပဲ ထားရှိနိုင်ပြီး ရလဒ်ကိုပဲ client ဆီ ပို့ပေးနိုင်ပါတယ်။
- Server Components တွေက server ပေါ်မှာ run တာမို့ API layer အပို မလိုဘဲ database ကို တိုက်ရိုက် query လုပ်လို့ရပါတယ်။ ဒါက code အပိုတွေ ထပ်ရေးသားပြီး ထိန်းသိမ်းနေရတာကနေ သက်သာစေပါတယ်။

> [!teaching] 📘 Server Components တွေကို သုံးပြီး data fetch လုပ်ခြင်း
> **အဓိကအချက်:** Next.js application တွေဟာ default အနေနဲ့ React Server Components တွေကို အသုံးပြုထားတာကြောင့် component တွေထဲမှာပဲ data fetch လုပ်ငန်းတွေကို တိုက်ရိုက် ဆောင်ရွက်နိုင်ပါတယ်။ ဒါဟာ JavaScript Promises နဲ့ `async/await` syntax ကို မူရင်းအတိုင်း ထောက်ပံ့ပေးထားတဲ့ ချဉ်းကပ်ပုံတစ်ခု ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** အရင်လို client ဘက်မှာ `useEffect`၊ `useState` ဒါမှမဟုတ် တခြား data fetching library တွေကို သုံးနေစရာ မလိုဘဲ code ကို ပိုမိုရိုးရှင်းအောင် ရေးသားနိုင်ဖို့ ဖြစ်ပါတယ်။ ဒါ့အပြင် resource အကုန်အကျများတဲ့ data fetch လုပ်မှုတွေနဲ့ logic တွေကို server ပေါ်မှာပဲ ထားခဲ့နိုင်ပြီး API layer အပိုတွေ ထပ်ရေးသားထိန်းသိမ်းနေရတဲ့ ဝန်ထုပ်ဝန်ပိုးကိုပါ လျှော့ချပေးနိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. Server Components တွေက JavaScript Promises ကို ထောက်ပံ့ပေးတာကြောင့် component ထဲမှာ `async/await` syntax ကို တိုက်ရိုက်သုံးပြီး asynchronous data fetching တွေကို လုပ်ဆောင်နိုင်ပါတယ်။
> 2. Component code တွေက server ပေါ်မှာပဲ run တာမို့ API layer အပို မလိုဘဲ database ကို တိုက်ရိုက် query လုပ်နိုင်ပါတယ်။
> 3. တွက်ချက်မှုနဲ့ data fetch လုပ်မှုအားလုံးကို server ပေါ်မှာ ပြီးစီးအောင် လုပ်ဆောင်ပြီးမှ ရရှိလာတဲ့ ရလဒ်ကိုသာ client ဆီ ပို့ပေးပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ကိုယ်တိုင် ဟင်းချက်စရာတွေ ဝယ်၊ လှီးချွတ်ချက်ပြုတ်ရမယ့်အစား စားသောက်ဆိုင်မီးဖိုချောင်ကနေ အဆင်သင့် ချက်ပြုတ်ပြင်ဆင်ပြီးသား ပန်းကန်ကိုပဲ စားပွဲပေါ် လာချပေးတာနဲ့ တူပါတယ်။ လေးလံတဲ့ အလုပ်တွေအားလုံး မီးဖိုချောင် (server) ထဲမှာပဲ ပြီးသွားပြီး ဧည့်သည် (client) ဆီကို အဆင်သင့် စားသုံးနိုင်တဲ့ ရလဒ်ပဲ ရောက်လာတာ ဖြစ်ပါတယ်။
>
> > [!question]- React Server Components တွေကို သုံးပြီး data fetch လုပ်တဲ့အခါ useEffect နဲ့ useState တွေ မလိုတော့တာ ဘာကြောင့်လဲ?
> > **အဖြေ:** Server Components တွေက JavaScript Promises ကို မူရင်းအတိုင်း ထောက်ပံ့ပေးထားတာကြောင့် asynchronous data fetching လုပ်ငန်းတွေအတွက် async/await syntax ကို တိုက်ရိုက် အသုံးပြုနိုင်လို့ ဖြစ်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Data fetch လုပ်ဖို့ React Server Components တွေကို သုံးခြင်းရဲ့ အားသာချက်တစ်ခုက ဘာလဲ?

A

SQL injection ကနေ အလိုအလျောက် ကာကွယ်ပေးပါတယ်။

B

API layer အပို မလိုဘဲ server ကနေ database ကို တိုက်ရိုက် query လုပ်ခွင့် ပေးပါတယ်။

C

API layer တစ်ခု သုံးပြီး endpoint တွေ ဖန်တီးဖို့ လိုအပ်ပါတယ်။

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** B — Server Components တွေဟာ server ပေါ်မှာ run တာကြောင့် API layer အပို မလိုအပ်ဘဲ database ကို တိုက်ရိုက် query လုပ်ခွင့် ပေးတာဟာ အားသာချက်တစ်ခု ဖြစ်ပါတယ်။ SQL injection ကနေ ကာကွယ်ပေးတာက နောက်အပိုင်းမှာ ရှင်းပြထားတဲ့ `postgres.js` library ရဲ့ လုပ်ဆောင်ချက်သာ ဖြစ်ပြီး Server Components တွေကြောင့် API endpoint တွေ မဖြစ်မနေ ဖန်တီးရတာမျိုးလည်း မဟုတ်ပါဘူး။

### SQL အသုံးပြုခြင်း (Using SQL)

Dashboard application အတွက် [postgres.js](https://github.com/porsager/postgres) library နဲ့ SQL ကို သုံးပြီး database query တွေ ရေးသားရပါမယ်။ SQL ကို အသုံးပြုရတဲ့ အကြောင်းရင်းတချို့ ရှိပါတယ်-

- SQL ဟာ relational database တွေကို query လုပ်တဲ့နေရာမှာ လုပ်ငန်းနယ်ပယ် စံနှုန်း ဖြစ်ပါတယ် (ဥပမာ- ORM တွေဟာ နောက်ကွယ်မှာ SQL ကို ထုတ်ပေးတာ ဖြစ်ပါတယ်)။
- SQL အကြောင်း အခြေခံ နားလည်ထားတာက relational database တွေရဲ့ အခြေခံသဘောတရားတွေကို နားလည်စေပြီး ကိုယ့်ရဲ့ ဗဟုသုတကို တခြား tool တွေမှာပါ အသုံးချနိုင်စေပါတယ်။
- SQL က ဘက်စုံအသုံးဝင်တာကြောင့် တိကျတဲ့ data တွေကို fetch လုပ်ပြီး ကိုင်တွယ်ပြုပြင်နိုင်စေပါတယ်။
- `postgres.js` library က [SQL injection](https://github.com/porsager/postgres?tab=readme-ov-file#query-parameters) တွေကနေ အကာအကွယ် ပေးထားပါတယ်။

အရင်က SQL မသုံးဖူးရင်လည်း စိတ်မပူပါနဲ့ — query တွေကို အဆင်သင့် ထည့်ပေးထားပါတယ်။

`/app/lib/data.ts` ကို သွားပါ။ အဲဒီမှာ `postgres` ကို သုံးထားတာ တွေ့ရပါလိမ့်မယ်။ `sql` [function](https://github.com/porsager/postgres) က database ကို query လုပ်ခွင့် ပေးပါတယ်-

/app/lib/data.ts

```ts
import postgres from 'postgres';
 
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });
 
// ...
```

Server Component တစ်ခုလိုမျိုး server ပေါ်က ဘယ်နေရာမှာမဆို `sql` ကို ခေါ်သုံးနိုင်ပါတယ်။ ဒါပေမဲ့ component တွေကို ပိုပြီး အလွယ်တကူ ရှာဖွေကြည့်ရှုနိုင်အောင် data query တွေအားလုံးကို `data.ts` ဖိုင် (file) ထဲမှာ စုထားပေးထားပြီး component တွေထဲကို import လုပ်နိုင်ပါတယ်။

> [!teaching] 📘 SQL အသုံးပြုခြင်း
> **အဓိကအချက်:** ဒီ dashboard application မှာတော့ `postgres.js` library နဲ့ SQL ကို အသုံးပြုပြီး database query တွေ ရေးသားသွားမှာ ဖြစ်ပါတယ်။ Query တွေအားလုံးကို `/app/lib/data.ts` ဖိုင်ထဲမှာ `sql` function သုံးပြီး အဆင်သင့် ရေးသားစုစည်းပေးထားပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** SQL ဟာ relational database တွေကို query လုပ်တဲ့နေရာမှာ လုပ်ငန်းနယ်ပယ် စံနှုန်းတစ်ခု ဖြစ်ပြီး ORM တွေကိုယ်တိုင်တောင် နောက်ကွယ်မှာ SQL ကိုပဲ ထုတ်ပေးတာ ဖြစ်ပါတယ်။ SQL အခြေခံကို နားလည်ထားရင် relational database တွေရဲ့ အခြေခံသဘောတရားတွေကိုပါ သဘောပေါက်စေပြီး တခြား tool တွေမှာလည်း ပြန်အသုံးချနိုင်ပါတယ်။ ဒါ့အပြင် ကိုယ်လိုချင်တဲ့ တိကျတဲ့ data တွေကိုပဲ ရွေးချယ် fetch လုပ်ပြီး ကိုင်တွယ်ပြုပြင်နိုင်စွမ်းလည်း ရှိပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/app/lib/data.ts` ဖိုင်ထဲမှာ `postgres` ကနေ ရရှိတဲ့ `sql` function ကို သုံးပြီး database query function တွေကို ရေးသားထားပါတယ်။
> 2. `sql` function ကို Server Component လိုမျိုး server ပေါ်က ဘယ်နေရာမှာမဆို ခေါ်သုံးနိုင်ပေမဲ့ component တွေကို ရှာဖွေကြည့်ရှုရ လွယ်ကူစေဖို့ query တွေအားလုံးကို `data.ts` ထဲမှာပဲ သီးသန့်စုထားပါတယ်။
> 3. လိုအပ်တဲ့ component တွေထဲကိုကျမှ `data.ts` ထဲက သက်ဆိုင်ရာ query function တွေကို import လုပ်ပြီး ခေါ်သုံးတာ ဖြစ်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ကုမ္ပဏီတစ်ခုမှာ စာရင်းကိုင်အလုပ်အားလုံးကို စာရင်းကိုင်ဌာန (data.ts) တစ်ခုတည်းမှာ စုစည်းထားသလိုပါပဲ။ တခြားဌာနတွေ (component တွေ) က လိုအပ်တဲ့ အချက်အလက်တွေ ရှိလာတဲ့အခါ ကိုယ်တိုင် စာရင်းစာအုပ်တွေ လိုက်တွက်နေမယ့်အစား စာရင်းကိုင်ဌာနဆီကနေ အဆင်သင့် လှမ်းတောင်း (import လုပ်) သုံးလိုက်ရုံပါပဲ။
>
> **သတိပြုရန်:** `postgres.js` library က SQL injection တိုက်ခိုက်မှုတွေကနေ အကာအကွယ် ပေးထားပါတယ်။ ဒါ့အပြင် အခန်း 6 မှာ ကိုယ်ပိုင် database provider တစ်ခုခုကို သုံးခဲ့တယ်ဆိုရင်တော့ `/app/lib/data.ts` ထဲက database query တွေကို ကိုယ့် provider နဲ့ ကိုက်ညီအောင် update လုပ်ပေးဖို့ လိုအပ်ပါမယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** Project ထဲက `/app/lib/data.ts` ဖိုင်ကို ဖွင့်ပြီး `sql` function နဲ့ database query တွေကို ဘယ်လို ဖွဲ့စည်းရေးသားထားသလဲဆိုတာ ဝင်ရောက်လေ့လာကြည့်ပါ။
>
> > [!question]- sql function ကို server ပေါ်က ဘယ်နေရာမှာမဆို ခေါ်သုံးနိုင်ပါလျက်နဲ့ ဘာကြောင့် data.ts ဖိုင်ထဲမှာ စုထားတာလဲ?
> > **အဖြေ:** Component တွေကြားထဲမှာ ပိုပြီး အလွယ်တကူ ရှာဖွေကြည့်ရှုနိုင်အောင် data query တွေအားလုံးကို data.ts ဖိုင်ထဲမှာ စုစည်းထားပြီး component တွေထဲကို import လုပ်သုံးစေတာ ဖြစ်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Data fetch လုပ်တဲ့အပိုင်းမှာ SQL က ဘာတွေ လုပ်ခွင့်ပေးသလဲ?

A

Data အားလုံးကို မခွဲခြားဘဲ fetch လုပ်ခြင်း

B

တိကျတဲ့ data တွေကို fetch လုပ်ပြီး ကိုင်တွယ်ပြုပြင်ခြင်း

C

ပိုကောင်းတဲ့ စွမ်းဆောင်ရည် (performance) အတွက် data တွေကို အလိုအလျောက် cache လုပ်ခြင်း

D

Database schema ကို ချက်ချင်းလက်ငင်း ပြောင်းလဲခြင်း

> **မှတ်ချက်:** အခန်း 6 မှာ ကိုယ်ပိုင် database provider ကို သုံးခဲ့တယ်ဆိုရင် ကိုယ့် provider နဲ့ အလုပ်လုပ်အောင် database query တွေကို update လုပ်ပေးဖို့ လိုပါလိမ့်မယ်။ Query တွေကို `/app/lib/data.ts` ထဲမှာ ရှာတွေ့နိုင်ပါတယ်။

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** B — SQL အသုံးပြုခြင်းအပိုင်းမှာ ဖော်ပြထားသလို SQL ဟာ ဘက်စုံအသုံးဝင်တာကြောင့် တိကျတဲ့ data တွေကို fetch လုပ်ပြီး ကိုင်တွယ်ပြုပြင်နိုင်စေပါတယ်။ Data အားလုံးကို မခွဲခြားဘဲ ဆွဲထုတ်တာမျိုး မဟုတ်ဘဲ ကိုယ်လိုချင်တဲ့ data ကိုသာ ရွေးချယ်ရယူနိုင်သလို SQL က data တွေကို အလိုအလျောက် cache လုပ်ပေးတာမျိုး၊ database schema ကို ချက်ချင်းပြောင်းလဲပေးတာမျိုးလည်း မဟုတ်ပါဘူး။

## Dashboard overview page အတွက် data fetch လုပ်ခြင်း (Fetching data for the dashboard overview page)

အခု data fetch လုပ်တဲ့ နည်းလမ်းအမျိုးမျိုးကို နားလည်သွားပြီဆိုတော့ dashboard overview page အတွက် data fetch လုပ်ကြည့်ကြရအောင်။ `/app/dashboard/page.tsx` ကို သွားပြီး အောက်က code ကို paste လုပ်ကာ ခဏလောက် လေ့လာကြည့်ပါ-

/app/dashboard/page.tsx

```tsx
import { Card } from '@/app/ui/dashboard/cards';
import RevenueChart from '@/app/ui/dashboard/revenue-chart';
import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
import { lusitana } from '@/app/ui/fonts';
 
export default async function Page() {
  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Dashboard
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* <Card title="Collected" value={totalPaidInvoices} type="collected" /> */}
        {/* <Card title="Pending" value={totalPendingInvoices} type="pending" /> */}
        {/* <Card title="Total Invoices" value={numberOfInvoices} type="invoices" /> */}
        {/* <Card
          title="Total Customers"
          value={numberOfCustomers}
          type="customers"
        /> */}
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        {/* <RevenueChart revenue={revenue}  /> */}
        {/* <LatestInvoices latestInvoices={latestInvoices} /> */}
      </div>
    </main>
  );
}
```

အပေါ်က code ကို တမင် comment ပိတ်ထားတာ ဖြစ်ပါတယ်။ အခု တစ်ပိုင်းချင်းစီကို စတင် လေ့လာစစ်ဆေးကြည့်ကြပါမယ်။

- `page` က **async** server component တစ်ခု ဖြစ်ပါတယ်။ ဒါက data fetch လုပ်ဖို့ `await` ကို အသုံးပြုခွင့် ပေးပါတယ်။
- Data လက်ခံရယူတဲ့ component 3 ခုလည်း ရှိပါတယ်- `<Card>`၊ `<RevenueChart>` နဲ့ `<LatestInvoices>` တို့ ဖြစ်ပါတယ်။ လက်ရှိမှာ အဲဒါတွေကို comment ပိတ်ထားပြီး အကောင်အထည်ဖော်ထားခြင်း မရှိသေးပါဘူး။

> [!teaching] 📘 Dashboard overview page အတွက် data fetch လုပ်ခြင်း
> **အဓိကအချက်:** Dashboard overview page ကို တည်ဆောက်ဖို့ `/app/dashboard/page.tsx` ဖိုင်ကို **async** server component တစ်ခုအဖြစ် ပြင်ဆင်ပြီး data လက်ခံပြသမယ့် UI component 3 ခုကို ချိတ်ဆက်ဖို့ ပြင်ဆင်ရပါတယ်။ လက်ရှိအဆင့်မှာတော့ data တွေ မထည့်သွင်းရသေးခင် အခြေခံ ဖွဲ့စည်းပုံကို နားလည်အောင် code တွေကို comment ပိတ်ပြီး ထည့်သွင်းထားတာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Dashboard စာမျက်နှာတစ်ခုလုံးမှာ ဝင်ငွေ chart၊ နောက်ဆုံးရ ငွေတောင်းခံလွှာတွေနဲ့ စုစုပေါင်း ကိန်းဂဏန်း card တွေကို ပြသနိုင်ဖို့အတွက် အရင်ဆုံး page component ကိုယ်တိုင်က asynchronous data fetching လုပ်နိုင်ဖို့ လိုအပ်ပါတယ်။ `page` ကို `async` လုပ်ထားမှသာ data fetch လုပ်တဲ့ function တွေရှေ့မှာ `await` ခံပြီး စောင့်ယူနိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/app/dashboard/page.tsx` ထဲက `page` component ကို `async` server component အဖြစ် သတ်မှတ်ထားတာကြောင့် component ကိုယ်ထည်ထဲမှာ `await` ကို သုံးပြီး server ပေါ်ကနေ data fetch လုပ်နိုင်ပါတယ်။
> 2. Overview page ထဲမှာ data လက်ခံရယူမယ့် component 3 ခု ဖြစ်တဲ့ `<Card>`၊ `<RevenueChart>` နဲ့ `<LatestInvoices>` တို့ကို ထည့်သွင်းထားပါတယ်။
> 3. အခုအချိန်မှာတော့ အဲဒီ component တွေကို comment ပိတ်ထားပြီး တစ်ခုချင်းစီအတွက် data fetch လုပ်ကာ အဆင့်ဆင့် ပြန်ဖွင့် (uncomment) ပေးသွားမှာ ဖြစ်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** အိမ်တစ်လုံး ဆောက်တဲ့အခါ ပရိဘောဂတွေ မထည့်ခင် ဧည့်ခန်း၊ မီးဖိုချောင်၊ အိပ်ခန်း (component 3 ခု) နေရာတွေကို မြေပုံကြမ်းပေါ်မှာ အရင်နေရာချ သတ်မှတ်ထားသလိုပါပဲ။ နေရာတွေ အသင့်ရှိနေပြီးမှ တစ်ခန်းချင်းစီထဲကို ပစ္စည်းတွေ ထည့်သွင်းအလှဆင်သွားတာ ဖြစ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/dashboard/page.tsx` ဖိုင်ကို ဖွင့်ပြီး သင်ခန်းစာထဲက code ကို paste လုပ်ပါ။ ဘယ်နေရာတွေမှာ comment ပိတ်ထားသလဲ၊ `<Card>`၊ `<RevenueChart>` နဲ့ `<LatestInvoices>` component 3 ခုကို ဘယ်လို နေရာချထားသလဲဆိုတာ သေချာဖတ်ကြည့်ပါ။
>
> > [!question]- /app/dashboard/page.tsx ထဲက page component ကို ဘာကြောင့် async server component အဖြစ် ရေးသားထားတာလဲ?
> > **အဖြေ:** Component ထဲမှာ data fetch လုပ်ဖို့အတွက် await keyword ကို တိုက်ရိုက် အသုံးပြုနိုင်စေဖို့ page ကို async server component အဖြစ် ရေးသားထားတာ ဖြစ်ပါတယ်။

## **`<RevenueChart/>`** အတွက် data fetch လုပ်ခြင်း (Fetching data for **`<RevenueChart/>`**)

`<RevenueChart/>` component အတွက် data fetch လုပ်ဖို့ `data.ts` ကနေ `fetchRevenue` function ကို import လုပ်ပြီး component ထဲမှာ ခေါ်သုံးပါ-

/app/dashboard/page.tsx

```tsx
import { Card } from '@/app/ui/dashboard/cards';
import RevenueChart from '@/app/ui/dashboard/revenue-chart';
import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
import { lusitana } from '@/app/ui/fonts';
import { fetchRevenue } from '@/app/lib/data';
 
export default async function Page() {
  const revenue = await fetchRevenue();
  // ...
}
```

နောက်တစ်ဆင့်အနေနဲ့ အောက်ပါအတိုင်း လုပ်ဆောင်ကြည့်ပါ-

1. `<RevenueChart/>` component ကို uncomment လုပ်ပါ။
2. Component ဖိုင် (`/app/ui/dashboard/revenue-chart.tsx`) ကို သွားပြီး အထဲက code ကို uncomment လုပ်ပါ။
3. `localhost:3000/dashboard` ကို စစ်ကြည့်လိုက်ရင် `revenue` data ကို သုံးထားတဲ့ chart တစ်ခုကို မြင်တွေ့ရပါလိမ့်မယ်။

![ပြီးခဲ့တဲ့ 12 လအတွက် စုစုပေါင်း ဝင်ငွေကို ပြသနေတဲ့ revenue chart](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Frecent-revenue.png&w=1920&q=75)

နောက်ထပ် data တွေ ဆက်ပြီး import လုပ်ကာ dashboard ပေါ်မှာ ပြသကြည့်ကြရအောင်။

> [!teaching] 📘 **`<RevenueChart/>`** အတွက် data fetch လုပ်ခြင်း
> **အဓိကအချက်:** Dashboard ရဲ့ ပထမဆုံး UI အစိတ်အပိုင်း ဖြစ်တဲ့ `<RevenueChart/>` component အတွက် `data.ts` ကနေ `fetchRevenue` function ကို import လုပ်ပြီး server component ထဲမှာ ခေါ်သုံးရပါမယ်။ ပြီးရင်တော့ page နဲ့ component ဖိုင်ထဲက သက်ဆိုင်ရာ code တွေကို uncomment လုပ်ပြီး browser မှာ chart ကို စစ်ဆေးကြည့်ရမှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** `<RevenueChart/>` component က ပြီးခဲ့တဲ့ 12 လအတွက် စုစုပေါင်း ဝင်ငွေ chart ကို ပြသနိုင်ဖို့ `revenue` data ကို လိုအပ်ပါတယ်။ Server component ဖြစ်တဲ့ `page.tsx` ထဲမှာ data ကို ကြိုတင် fetch လုပ်ပြီး component ဆီ ပို့ပေးမှသာ chart ကို မှန်မှန်ကန်ကန် ဆွဲပြနိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/app/dashboard/page.tsx` ထဲမှာ `data.ts` ကနေ `fetchRevenue` function ကို import လုပ်ပြီး component ထဲမှာ ခေါ်သုံးကာ `revenue` data ကို ရယူပါတယ်။
> 2. Page ဖိုင်ထဲက comment ပိတ်ထားတဲ့ `<RevenueChart/>` component ကို uncomment လုပ်ပါတယ်။
> 3. `/app/ui/dashboard/revenue-chart.tsx` ဖိုင်ထဲကို ထပ်သွားပြီး အဲဒီ component ကိုယ်တိုင်ထဲမှာ comment ပိတ်ထားတဲ့ code တွေကိုပါ uncomment လုပ်ပေးရပါတယ်။
> 4. အဲဒီနောက် `localhost:3000/dashboard` ကို ဖွင့်ကြည့်ရင် 12 လစာ ဝင်ငွေ chart ကို မြင်တွေ့ရပါပြီ။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** တီဗီတစ်လုံး (component) ကို ပလပ်ပေါက် (data) နဲ့ ချိတ်ဆက်ပြီး ခလုတ်နှိပ်ဖွင့် (uncomment) လိုက်တာနဲ့ တူပါတယ်။ ပလပ်ကြိုးတပ်ပြီး ခလုတ်ဖွင့်ပေးမှသာ ဖန်သားပြင်ပေါ်မှာ ရုပ်ပုံ (revenue chart) ပေါ်လာမှာ ဖြစ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/dashboard/page.tsx` မှာ `fetchRevenue` ကို import လုပ်ပြီး `<RevenueChart/>` ကို uncomment လုပ်ပါ။ ပြီးရင် `/app/ui/dashboard/revenue-chart.tsx` ထဲက code ကိုပါ uncomment လုပ်ပြီး `localhost:3000/dashboard` မှာ chart ပေါ်မပေါ် စစ်ဆေးကြည့်ပါ။
>
> > [!question]- <RevenueChart/> component ကို browser မှာ မြင်ရဖို့ ဖိုင်ဘယ်နှခုမှာ uncomment လုပ်ဖို့ လိုသလဲ?
> > **အဖြေ:** ဖိုင် 2 ခုမှာ uncomment လုပ်ဖို့ လိုပါတယ်။ /app/dashboard/page.tsx ထဲက <RevenueChart/> component ကို uncomment လုပ်ရသလို /app/ui/dashboard/revenue-chart.tsx ဖိုင်ထဲက code ကိုလည်း uncomment လုပ်ပေးရပါတယ်။

## **`<LatestInvoices/>`** အတွက် data fetch လုပ်ခြင်း (Fetching data for **`<LatestInvoices/>`**)

`<LatestInvoices />` component အတွက်တော့ ရက်စွဲအလိုက် စီထားတဲ့ နောက်ဆုံးရ ငွေတောင်းခံလွှာ (invoice) 5 စောင်ကို ရယူဖို့ လိုအပ်ပါတယ်။

ငွေတောင်းခံလွှာအားလုံးကို fetch လုပ်ပြီး JavaScript သုံးကာ စီယူလို့လည်း ရပါတယ်။ ကျွန်တော်တို့ရဲ့ data က နည်းသေးတာမို့ ဒါက ပြဿနာမရှိပေမဲ့ application ကြီးထွားလာတာနဲ့အမျှ request တစ်ခုချင်းစီမှာ ပေးပို့ရတဲ့ data ပမာဏနဲ့ အဲဒါကို စီဖို့ လိုအပ်တဲ့ JavaScript ကို သိသိသာသာ တိုးလာစေနိုင်ပါတယ်။

နောက်ဆုံးရ ငွေတောင်းခံလွှာတွေကို memory ထဲမှာ (in-memory) စီမယ့်အစား SQL query တစ်ခု သုံးပြီး နောက်ဆုံး ငွေတောင်းခံလွှာ 5 စောင်ကိုပဲ fetch လုပ်နိုင်ပါတယ်။ ဥပမာအားဖြင့် ဒါဟာ `data.ts` ဖိုင်ထဲက SQL query ဖြစ်ပါတယ်-

/app/lib/data.ts

```ts
// Fetch the last 5 invoices, sorted by date
const data = await sql<LatestInvoiceRaw[]>`
  SELECT invoices.amount, customers.name, customers.image_url, customers.email
  FROM invoices
  JOIN customers ON invoices.customer_id = customers.id
  ORDER BY invoices.date DESC
  LIMIT 5`;
```

Page ထဲမှာ `fetchLatestInvoices` function ကို import လုပ်ပါ-

/app/dashboard/page.tsx

```tsx
import { Card } from '@/app/ui/dashboard/cards';
import RevenueChart from '@/app/ui/dashboard/revenue-chart';
import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
import { lusitana } from '@/app/ui/fonts';
import { fetchRevenue, fetchLatestInvoices } from '@/app/lib/data';
 
export default async function Page() {
  const revenue = await fetchRevenue();
  const latestInvoices = await fetchLatestInvoices();
  // ...
}
```

ပြီးရင် `<LatestInvoices />` component ကို uncomment လုပ်ပါ။ `/app/ui/dashboard/latest-invoices` မှာ ရှိတဲ့ `<LatestInvoices />` component ကိုယ်တိုင်ထဲက သက်ဆိုင်ရာ code ကိုလည်း uncomment လုပ်ဖို့ လိုပါလိမ့်မယ်။

Localhost ကို ဝင်ကြည့်လိုက်ရင် database ကနေ နောက်ဆုံး 5 ခုကိုပဲ ပြန်ပေးထားတာ တွေ့ရပါလိမ့်မယ်။ Database ကို တိုက်ရိုက် query လုပ်ခြင်းရဲ့ အားသာချက်တွေကို စတင်မြင်တွေ့နေပြီလို့ မျှော်လင့်ပါတယ်!

![Revenue chart နဲ့ ဘေးချင်းယှဉ် တွဲပြထားတဲ့ နောက်ဆုံးရ ငွေတောင်းခံလွှာ component](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Flatest-invoices.png&w=1920&q=75)

> [!teaching] 📘 **`<LatestInvoices/>`** အတွက် data fetch လုပ်ခြင်း
> **အဓိကအချက်:** `<LatestInvoices />` component အတွက် ရက်စွဲအလိုက် စီထားတဲ့ နောက်ဆုံးရ ငွေတောင်းခံလွှာ 5 စောင်ကိုပဲ ရယူပြသဖို့ `fetchLatestInvoices` function ကို အသုံးပြုရပါတယ်။ Database ထဲက ငွေတောင်းခံလွှာအားလုံးကို ဆွဲထုတ်ပြီး JavaScript နဲ့ စီမယ့်အစား SQL query နဲ့တင် လိုအပ်တဲ့ 5 စောင်ကိုပဲ တိုက်ရိုက် ဖြတ်ယူတာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Data ပမာဏ နည်းသေးချိန်မှာ ငွေတောင်းခံလွှာအားလုံးကို fetch လုပ်ပြီး memory ထဲမှာ JavaScript နဲ့ စီတာက ပြဿနာမရှိသလို ထင်ရပေမဲ့ application ကြီးထွားလာတာနဲ့အမျှ request တစ်ခုချင်းစီမှာ ပေးပို့ရတဲ့ data ပမာဏ အလွန်များလာပြီး စီယူရတဲ့ JavaScript ဝန်အားလည်း သိသိသာသာ တက်လာနိုင်ပါတယ်။ SQL နဲ့ လိုချင်တဲ့ 5 စောင်တည်းကိုပဲ တိုက်ရိုက် query လုပ်ခြင်းအားဖြင့် မလိုအပ်တဲ့ data ပေးပို့မှုတွေကို လျှော့ချနိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `data.ts` ဖိုင်ထဲက `fetchLatestInvoices` function ဟာ SQL query ကို သုံးပြီး database ထဲကနေ ရက်စွဲအလိုက် နောက်ဆုံး ငွေတောင်းခံလွှာ 5 စောင်ကိုပဲ တိုက်ရိုက် ရွေးချယ် fetch လုပ်ပေးပါတယ်။
> 2. `/app/dashboard/page.tsx` ထဲမှာ `fetchLatestInvoices` ကို import လုပ်ပြီး component ထဲမှာ ခေါ်သုံးပါတယ်။
> 3. `/app/dashboard/page.tsx` ထဲက `<LatestInvoices />` နဲ့ `/app/ui/dashboard/latest-invoices` component ဖိုင်ထဲက သက်ဆိုင်ရာ code တွေကို uncomment လုပ်ပေးရပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဂိုဒေါင်ထဲက နောက်ဆုံးရောက်တဲ့ စာအိတ် 5 အိတ်ကိုပဲ လိုချင်တဲ့အခါ ဂိုဒေါင်တစ်ခုလုံးထဲက စာအိတ်ထောင်ပေါင်းများစွာကို အိမ်သယ်လာပြီးမှ ရွေးထုတ်မယ့်အစား ဂိုဒေါင်မှူးကို နောက်ဆုံး 5 အိတ်တည်းပဲ ထုတ်ပေးပါလို့ တိုက်ရိုက် မှာလိုက်တာနဲ့ တူပါတယ်။ သယ်ယူပို့ဆောင်စရိတ်ရော ရွေးချယ်ရတဲ့ အချိန်ပါ အများကြီး သက်သာသွားပါတယ်။
>
> **သတိပြုရန်:** Data နည်းနေတုန်းမှာ ငွေတောင်းခံလွှာအားလုံးကို fetch လုပ်ပြီး memory ထဲမှာ JavaScript နဲ့ စီယူချင်စိတ် ဖြစ်တတ်ပေမဲ့ application ကြီးလာတဲ့အခါ request တိုင်းမှာ data ပမာဏနဲ့ JavaScript ဝန်အား သိသိသာသာ တက်လာစေတာမို့ SQL နဲ့ တိုက်ရိုက် စစ်ထုတ်ရယူတဲ့ အလေ့အကျင့်ကို သုံးသင့်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/dashboard/page.tsx` ထဲမှာ `fetchLatestInvoices` ကို import လုပ်ကာ `<LatestInvoices />` ကို uncomment လုပ်ပါ။ ပြီးရင် `/app/ui/dashboard/latest-invoices` ထဲက code ကိုပါ uncomment လုပ်ပြီး localhost မှာ နောက်ဆုံး ငွေတောင်းခံလွှာ 5 ခုပဲ ပေါ်လာတာကို စစ်ကြည့်ပါ။
>
> > [!question]- ငွေတောင်းခံလွှာအားလုံးကို fetch လုပ်ပြီး JavaScript နဲ့ စီမယ့်အစား ဘာကြောင့် SQL query နဲ့ နောက်ဆုံး 5 စောင်ကိုပဲ fetch လုပ်သင့်တာလဲ?
> > **အဖြေ:** Application ကြီးထွားလာတဲ့အခါ ငွေတောင်းခံလွှာအားလုံးကို fetch လုပ်ရင် request တစ်ခုချင်းစီမှာ ပေးပို့ရတဲ့ data ပမာဏနဲ့ စီဖို့လိုတဲ့ JavaScript ဝန်အား သိသိသာသာ တိုးလာနိုင်တာကြောင့် SQL query နဲ့ လိုအပ်တဲ့ 5 စောင်ကိုပဲ တိုက်ရိုက် fetch လုပ်သင့်တာ ဖြစ်ပါတယ်။

## လေ့ကျင့်ခန်း: `<Card>` component တွေအတွက် data fetch လုပ်ခြင်း (Practice: Fetch data for the `<Card>` components)

အခု `<Card>` component တွေအတွက် data fetch လုပ်ရမယ့် သင့်အလှည့် ဖြစ်ပါတယ်။ Card တွေက အောက်ပါ data တွေကို ပြသပေးပါမယ်-

- ကောက်ခံရရှိပြီး ငွေတောင်းခံလွှာ စုစုပေါင်း ပမာဏ။
- ဆိုင်းငံ့နေတဲ့ (pending) ငွေတောင်းခံလွှာ စုစုပေါင်း ပမာဏ။
- ငွေတောင်းခံလွှာ စုစုပေါင်း အရေအတွက်။
- စုစုပေါင်း ဖောက်သည် (customer) အရေအတွက်။

တစ်ဖန် ငွေတောင်းခံလွှာတွေနဲ့ ဖောက်သည်တွေအားလုံးကို fetch လုပ်ပြီး data ကို JavaScript သုံးကာ ကိုင်တွယ်ပြုပြင်ချင်စိတ် ဖြစ်မိနိုင်ပါတယ်။ ဥပမာ- ငွေတောင်းခံလွှာနဲ့ ဖောက်သည် စုစုပေါင်း အရေအတွက်ကို ရဖို့ `Array.length` ကို သုံးနိုင်ပါတယ်-

```ts
const totalInvoices = allInvoices.length;
const totalCustomers = allCustomers.length;
```

ဒါပေမဲ့ SQL နဲ့ဆိုရင် လိုအပ်တဲ့ data ကိုပဲ fetch လုပ်နိုင်ပါတယ်။ `Array.length` သုံးတာထက်တော့ နည်းနည်း ပိုရှည်ပေမဲ့ request လုပ်နေစဉ်အတွင်း data ပေးပို့ရမှု ပိုနည်းသွားစေပါတယ်။ ဒါကတော့ SQL နဲ့ အစားထိုးလုပ်ဆောင်နည်း ဖြစ်ပါတယ်-

/app/lib/data.ts

```ts
const invoiceCountPromise = sql`SELECT COUNT(*) FROM invoices`;
const customerCountPromise = sql`SELECT COUNT(*) FROM customers`;
```

Import လုပ်ဖို့ လိုအပ်မယ့် function နာမည်က `fetchCardData` ဖြစ်ပါတယ်။ အဲဒီ function ကနေ ပြန်ပေးတဲ့ တန်ဖိုးတွေကို destructure လုပ်ဖို့ လိုပါလိမ့်မယ်။

> **အရိပ်အမြွက် (Hint):**
>
> - ဘယ် data တွေ လိုအပ်လဲဆိုတာ သိဖို့ card component တွေကို စစ်ကြည့်ပါ။
> - Function က ဘာတွေ ပြန်ပေးလဲဆိုတာ သိဖို့ `data.ts` ဖိုင်ကို စစ်ကြည့်ပါ။

အဆင်သင့်ဖြစ်ရင် နောက်ဆုံး code ကို ကြည့်ဖို့ အောက်က toggle ကို ဖွင့်ကြည့်ပါ-
> [!tip]- အဖြေကြည့်ရန် (Solution)
> /app/dashboard/page.tsx
>
> ```tsx
> import { Card } from '@/app/ui/dashboard/cards';
> import RevenueChart from '@/app/ui/dashboard/revenue-chart';
> import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
> import { lusitana } from '@/app/ui/fonts';
> import {
>   fetchRevenue,
>   fetchLatestInvoices,
>   fetchCardData,
> } from '@/app/lib/data';
>  
> export default async function Page() {
>   const revenue = await fetchRevenue();
>   const latestInvoices = await fetchLatestInvoices();
>   const {
>     numberOfInvoices,
>     numberOfCustomers,
>     totalPaidInvoices,
>     totalPendingInvoices,
>   } = await fetchCardData();
>  
>   return (
>     <main>
>       <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
>         Dashboard
>       </h1>
>       <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
>         <Card title="Collected" value={totalPaidInvoices} type="collected" />
>         <Card title="Pending" value={totalPendingInvoices} type="pending" />
>         <Card title="Total Invoices" value={numberOfInvoices} type="invoices" />
>         <Card
>           title="Total Customers"
>           value={numberOfCustomers}
>           type="customers"
>         />
>       </div>
>       <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
>         <RevenueChart revenue={revenue} />
>         <LatestInvoices latestInvoices={latestInvoices} />
>       </div>
>     </main>
>   );
> }
> ```

အရမ်းကောင်းပါတယ်! အခု dashboard overview page အတွက် data အားလုံးကို fetch လုပ်ပြီးသွားပါပြီ။ Page က အခုလိုမျိုး မြင်ရသင့်ပါတယ်-

![Data အားလုံး fetch လုပ်ပြီးသား Dashboard page](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fcomplete-dashboard.png&w=1920&q=75)

ဒါပေမဲ့... သတိထားရမယ့် အချက် 2 ချက် ရှိပါတယ်-

1. Data request တွေက မရည်ရွယ်ဘဲ တစ်ခုနဲ့တစ်ခု ပိတ်ဆို့ (block) နေကြပြီး **request waterfall** တစ်ခုကို ဖန်တီးနေပါတယ်။
2. Default အနေနဲ့ Next.js ဟာ စွမ်းဆောင်ရည် ပိုကောင်းအောင် route တွေကို **prerender** လုပ်ထားပါတယ်၊ ဒါကို **Static Rendering** လို့ ခေါ်ပါတယ်။ ဒါကြောင့် ကိုယ့်ရဲ့ data ပြောင်းလဲသွားရင် dashboard ထဲမှာ ထင်ဟပ်လာမှာ မဟုတ်ပါဘူး။

ဒီအခန်းမှာ နံပါတ် 1 အကြောင်းကို ဆွေးနွေးပြီး နောက်အခန်းမှာတော့ နံပါတ် 2 အကြောင်းကို အသေးစိတ် ဆက်လက်လေ့လာကြပါမယ်။

> [!teaching] 📘 လေ့ကျင့်ခန်း: `<Card>` component တွေအတွက် data fetch လုပ်ခြင်း
> **အဓိကအချက်:** ဒီလေ့ကျင့်ခန်းမှာတော့ dashboard ပေါ်က `<Card>` component တွေအတွက် စုစုပေါင်း ကောက်ခံရရှိပြီး ငွေတောင်းခံလွှာ ပမာဏ၊ ဆိုင်းငံ့နေတဲ့ ငွေတောင်းခံလွှာ ပမာဏ၊ ငွေတောင်းခံလွှာ စုစုပေါင်း အရေအတွက်နဲ့ ဖောက်သည် စုစုပေါင်း အရေအတွက်တို့ကို `fetchCardData` function သုံးပြီး ကိုယ်တိုင် fetch လုပ်ပြသရမှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** စုစုပေါင်း အရေအတွက်နဲ့ ပမာဏတွေကို တွက်ချက်ဖို့ ငွေတောင်းခံလွှာတွေနဲ့ ဖောက်သည် data အားလုံးကို fetch လုပ်ပြီး JavaScript ရဲ့ `Array.length` နဲ့ တွက်မယ်ဆိုရင် မလိုအပ်ဘဲ data အများကြီး ပေးပို့ရပါလိမ့်မယ်။ SQL ကို သုံးထားတဲ့ `fetchCardData` နဲ့ဆိုရင် လိုအပ်တဲ့ ရလဒ်တန်ဖိုးတွေကိုပဲ တိုက်ရိုက် တွက်ချက်ယူနိုင်တာမို့ request အတွင်း data ပေးပို့ရမှု ပိုနည်းသွားစေပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. အရင်ဆုံး `<Card>` component တွေဆီ ဘယ် data တွေ လိုအပ်သလဲဆိုတာ `/app/dashboard/page.tsx` နဲ့ card component ဖိုင်တွေထဲမှာ ဝင်စစ်ကြည့်ပါ။
> 2. ပြီးရင် `/app/lib/data.ts` ဖိုင်ထဲက `fetchCardData` function ကို ကြည့်ပြီး အဲဒီ function ကနေ ဘယ်တန်ဖိုးတွေ ပြန်ပေးနေသလဲဆိုတာ စစ်ဆေးပါ။
> 3. `/app/dashboard/page.tsx` ထဲမှာ `fetchCardData` ကို import လုပ်ပြီး `await` နဲ့ ခေါ်သုံးကာ ပြန်ရလာတဲ့ တန်ဖိုးတွေကို destructure လုပ်ယူပြီး `<Card>` component တွေဆီ ထည့်ပေးကာ uncomment လုပ်ကြည့်ပါ။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စူပါမားကတ်တစ်ခုမှာ ဒီနေ့ စုစုပေါင်း ရောင်းရငွေနဲ့ ဖောက်သည် ဘယ်နှယောက် ဝင်သလဲ သိချင်တဲ့အခါ ပြေစာစာရွက်အားလုံးကို အိမ်ယူသွားပြီး တစ်ရွက်ချင်း ရေတွက်နေမယ့်အစား ငွေရှင်းစက် (SQL) ဆီကနေ စုစုပေါင်း ကိန်းဂဏန်း 4 ခုတည်းကိုပဲ တိုက်ရိုက် ပရင့်ထုတ်ယူလိုက်တာနဲ့ တူပါတယ်။
>
> **သတိပြုရန်:** Data အားလုံး fetch လုပ်ပြီးသွားတဲ့အခါ dashboard မှာ မြင်ရပြီဆိုပေမဲ့ အရေးကြီးတဲ့ အချက် 2 ချက်ကို သတိထားရပါမယ်- (1) data request တွေက မရည်ရွယ်ဘဲ တစ်ခုကိုတစ်ခု ပိတ်ဆို့နေပြီး **request waterfall** ဖြစ်နေပါတယ်၊ (2) default အနေနဲ့ Next.js က route တွေကို **prerender** လုပ်ထားတာကြောင့် (**Static Rendering**) နောက်ပိုင်း data ပြောင်းလဲသွားရင် dashboard မှာ ချက်ချင်း ပြောင်းလဲမြင်ရမှာ မဟုတ်ပါဘူး။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** အထက်က ချဉ်းကပ်နည်းအတိုင်း `data.ts` ထဲက `fetchCardData` ရဲ့ return တန်ဖိုးတွေကို အရင်စစ်ဆေးပြီး `/app/dashboard/page.tsx` မှာ ကိုယ်တိုင် destructure လုပ်ထည့်ကြည့်ပါ။ ပြီးမှ သင်ခန်းစာထဲက toggle ကို ဖွင့်ပြီး ကိုယ့် code နဲ့ ပြန်တိုက်စစ်ကြည့်ပါ။
>
> > [!question]- Array.length နဲ့ ရေတွက်မယ့်အစား fetchCardData ထဲကလို SQL query သုံးပြီး တွက်ထုတ်ခြင်းရဲ့ အဓိက အားသာချက်က ဘာလဲ?
> > **အဖြေ:** SQL query က လိုအပ်တဲ့ စုစုပေါင်း ကိန်းဂဏန်း data တွေကိုပဲ တိုက်ရိုက် fetch လုပ်ပေးတာကြောင့် request လုပ်နေစဉ်အတွင်း data ပေးပို့ရမှု ပမာဏကို လျှော့ချပေးနိုင်ပါတယ်။

## Request waterfall တွေဆိုတာ ဘာတွေလဲ? (What are request waterfalls?)

"Waterfall" ဆိုတာ ရှေ့ request ပြီးဆုံးမှသာ နောက် request ကို စတင်နိုင်တဲ့ network request အစဉ်လိုက်ကို ဆိုလိုတာပါ။ Data fetching အခြေအနေမှာတော့ ရှေ့ request က data ပြန်ပေးပြီးမှသာ နောက် request တစ်ခုချင်းစီကို စတင်နိုင်တာ ဖြစ်ပါတယ်။

![အစဉ်လိုက် data fetch လုပ်ခြင်းနဲ့ တစ်ပြိုင်နက်တည်း data fetch လုပ်ခြင်းတို့ရဲ့ အချိန်ကြာမြင့်မှုကို ပြသထားတဲ့ diagram](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fsequential-parallel-data-fetching.png&w=3840&q=75)

ဥပမာအားဖြင့် `fetchLatestInvoices()` စတင် run နိုင်ဖို့အတွက် `fetchRevenue()` လုပ်ဆောင်ပြီးစီးတာကို စောင့်ဆိုင်းရပါတယ်၊ စသည်ဖြင့်ပေါ့။

/app/dashboard/page.tsx

```tsx
const revenue = await fetchRevenue();
const latestInvoices = await fetchLatestInvoices(); // wait for fetchRevenue() to finish
const {
  numberOfInvoices,
  numberOfCustomers,
  totalPaidInvoices,
  totalPendingInvoices,
} = await fetchCardData(); // wait for fetchLatestInvoices() to finish
```

ဒီ pattern က မကောင်းဘူးလို့တော့ မဆိုလိုပါဘူး။ နောက် request တစ်ခု မလုပ်ခင် အခြေအနေတစ်ခု ပြည့်မီစေချင်တာကြောင့် waterfall တွေကို လိုချင်တဲ့ အခြေအနေတွေ ရှိနိုင်ပါတယ်။ ဥပမာ- အရင်ဆုံး user တစ်ဦးရဲ့ ID နဲ့ profile အချက်အလက်တွေကို fetch လုပ်ချင်တာမျိုးပါ။ ID ကို ရပြီးမှသာ သူ့ရဲ့ သူငယ်ချင်းစာရင်းကို ဆက်ပြီး fetch လုပ်ချင်တာ ဖြစ်နိုင်ပါတယ်။ ဒီအခြေအနေမှာ request တစ်ခုချင်းစီဟာ ရှေ့ request ကနေ ပြန်ပေးလိုက်တဲ့ data အပေါ်မှာ မူတည်နေတာ ဖြစ်ပါတယ်။

ဒါပေမဲ့ ဒီအပြုအမူဟာ မရည်ရွယ်ဘဲ ဖြစ်ပေါ်လာနိုင်ပြီး စွမ်းဆောင်ရည်ကို ထိခိုက်စေနိုင်ပါတယ်။

> [!teaching] 📘 Request waterfall တွေဆိုတာ ဘာတွေလဲ?
> **အဓိကအချက်:** "Waterfall" ဆိုတာ ရှေ့ request ပြီးဆုံးမှသာ နောက် request ကို စတင်နိုင်တဲ့ network request အစဉ်လိုက် ဖြစ်စဉ်ကို ခေါ်တာပါ။ Data fetching မှာဆိုရင် ရှေ့က request က data ပြန်ပေးပြီးမှသာ နောက် request တစ်ခုချင်းစီ စတင်အလုပ်လုပ်နိုင်တာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Waterfall pattern ဟာ အမြဲတမ်း မကောင်းတဲ့အရာတော့ မဟုတ်ပါဘူး။ နောက် request တစ်ခု မလုပ်ခင် အရင် request ရဲ့ ရလဒ်တစ်ခုခုအပေါ် မူတည်နေတဲ့ အခြေအနေတွေမှာ လိုအပ်ပါတယ်။ ဥပမာ- user ရဲ့ ID နဲ့ profile အချက်အလက်ကို အရင် fetch လုပ်ပြီး အဲဒီ ID ရရှိလာမှသာ သူ့ရဲ့ သူငယ်ချင်းစာရင်းကို ဆက်ပြီး fetch လုပ်တာမျိုးမှာ waterfall ကို ရည်ရွယ်ချက်ရှိရှိ အသုံးပြုရပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. လက်ရှိ `/app/dashboard/page.tsx` ထဲမှာ `await fetchRevenue()` ကို အရင်ခေါ်ထားတာကြောင့် အဲဒီ function လုပ်ဆောင်ပြီး data ပြန်ပေးတဲ့အထိ စောင့်နေရပါတယ်။
> 2. `fetchRevenue()` ပြီးဆုံးသွားမှသာ နောက်တစ်ကြောင်းက `await fetchLatestInvoices()` က စတင် run နိုင်ပါတယ်။
> 3. အဲဒီလို တစ်ခုပြီးမှ တစ်ခု အစဉ်လိုက် စောင့်ဆိုင်းလုပ်ဆောင်နေရတာကြောင့် တကယ်တမ်း တစ်ခုနဲ့တစ်ခု မမှီခိုနေတဲ့ data တွေမှာပါ အချိန်ပိုကြာမြင့်သွားစေပါတယ်။
>
> ```mermaid
> flowchart LR
>     A["Sequential: fetchRevenue()"] --> B["ပြီးမှ fetchLatestInvoices()"] --> C["ပြီးမှ fetchCardData()"]
>     D["Parallel (တစ်ပြိုင်နက်တည်း)"] --> E["fetchRevenue()"]
>     D --> F["fetchLatestInvoices()"]
>     D --> G["fetchCardData()"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** အိမ်မှာ ထမင်းပွဲပြင်တဲ့အခါ ရေနွေးအိုး တည်ထားပြီး ရေနွေးဆူမှ ဟင်းရွက်စဆေးမယ်၊ ဟင်းကျက်မှ ထမင်းစချက်မယ်ဆိုပြီး တစ်ခုပြီးမှ တစ်ခု စောင့်လုပ်နေတာနဲ့ တူပါတယ်။ တကယ်လို့ ဟင်းချက်တာနဲ့ ထမင်းချက်တာက တစ်ခုနဲ့တစ်ခု မမှီခိုဘူးဆိုရင် ဒီလိုစောင့်နေတာက အချိန်အများကြီး ပိုကြာသွားစေပါတယ်။
>
> **သတိပြုရန်:** တစ်ခုနဲ့တစ်ခု မှီခိုနေစရာမလိုဘဲ မရည်ရွယ်ဘဲ ဖြစ်ပေါ်နေတဲ့ request waterfall တွေဟာ page load ကြာချိန်ကို တိုးစေပြီး application ရဲ့ စွမ်းဆောင်ရည်ကို ထိခိုက်စေနိုင်ပါတယ်။
>
> > [!question]- လက်ရှိ dashboard page မှာ request waterfall ဖြစ်နေတာကို ဘယ်လို သိနိုင်သလဲ?
> > **အဖြေ:** /app/dashboard/page.tsx ထဲမှာ await fetchRevenue() လုပ်ဆောင်ပြီးစီးမှသာ fetchLatestInvoices() စတင် run နိုင်ပြီး အဲဒီနောက်မှ fetchCardData() ဆက်လုပ်ဆောင်နေရတဲ့ အစဉ်လိုက် ပုံစံကြောင့် request waterfall ဖြစ်နေတာ ဖြစ်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Waterfall pattern တစ်ခုကို ဘယ်အချိန်မှာ သုံးချင်နိုင်သလဲ?

A

နောက် request တစ်ခု မလုပ်ခင် အခြေအနေတစ်ခု ပြည့်မီစေဖို့

B

Request တွေအားလုံးကို တစ်ပြိုင်နက်တည်း လုပ်ဆောင်ဖို့

C

တစ်ကြိမ်မှာ fetch တစ်ခုပဲ လုပ်ခြင်းအားဖြင့် server ဝန်အားကို လျှော့ချဖို့

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** A — သင်ခန်းစာထဲမှာ ရှင်းပြထားသလို နောက် request တစ်ခု မလုပ်ခင် အခြေအနေတစ်ခု ပြည့်မီစေချင်တဲ့အခါ (ဥပမာ- user ID ကို အရင်ရယူပြီးမှ သူငယ်ချင်းစာရင်းကို fetch လုပ်တာမျိုး) waterfall pattern ကို အသုံးပြုချင်နိုင်ပါတယ်။ Request တွေအားလုံးကို တစ်ပြိုင်နက်တည်း လုပ်ဆောင်တာက parallel data fetching ဖြစ်ပြီး waterfall pattern ဟာ server ဝန်အားလျှော့ချဖို့ ရည်ရွယ်သုံးတာ မဟုတ်ပါဘူး။

## တစ်ပြိုင်နက်တည်း data fetch လုပ်ခြင်း (Parallel data fetching)

Waterfall တွေကို ရှောင်ရှားနိုင်တဲ့ အသုံးများတဲ့ နည်းလမ်းတစ်ခုကတော့ data request တွေအားလုံးကို တစ်ချိန်တည်း - တစ်ပြိုင်နက်တည်း စတင်လုပ်ဆောင်ခြင်း ဖြစ်ပါတယ်။

JavaScript မှာ promise တွေအားလုံးကို တစ်ချိန်တည်း စတင်လုပ်ဆောင်ဖို့ [`Promise.all()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all) ဒါမှမဟုတ် [`Promise.allSettled()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled) function တွေကို အသုံးပြုနိုင်ပါတယ်။ ဥပမာအားဖြင့် `data.ts` ထဲက `fetchCardData()` function မှာ `Promise.all()` ကို အသုံးပြုထားပါတယ်-

/app/lib/data.ts

```ts
export async function fetchCardData() {
  try {
    const invoiceCountPromise = sql`SELECT COUNT(*) FROM invoices`;
    const customerCountPromise = sql`SELECT COUNT(*) FROM customers`;
    const invoiceStatusPromise = sql`SELECT
         SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS "paid",
         SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END) AS "pending"
         FROM invoices`;
 
    const data = await Promise.all([
      invoiceCountPromise,
      customerCountPromise,
      invoiceStatusPromise,
    ]);
    // ...
  }
}
```

ဒီ pattern ကို အသုံးပြုခြင်းအားဖြင့်-

- Data fetch လုပ်မှုတွေအားလုံးကို တစ်ချိန်တည်း စတင်လုပ်ဆောင်နိုင်ပြီး အဲဒါက waterfall တစ်ခုထဲမှာ request တစ်ခုချင်းစီ ပြီးဆုံးတာကို စောင့်နေရတာထက် ပိုမြန်ပါတယ်။
- ဘယ် library ဒါမှမဟုတ် framework မှာမဆို အသုံးချနိုင်တဲ့ JavaScript ရဲ့ မူရင်း pattern တစ်ခုကို အသုံးပြုနိုင်ပါတယ်။

ဒါပေမဲ့ ဒီ JavaScript pattern တစ်ခုတည်းအပေါ် မှီခိုရတာမှာ **အားနည်းချက်** တစ်ခု ရှိပါတယ်- data request တစ်ခုက တခြား request တွေအားလုံးထက် ပိုနှေးနေခဲ့ရင် ဘာဖြစ်သွားမလဲ? နောက်အခန်းမှာ ဆက်ပြီး လေ့လာကြည့်ကြရအောင်။

> [!teaching] 📘 တစ်ပြိုင်နက်တည်း data fetch လုပ်ခြင်း
> **အဓိကအချက်:** မလိုလားအပ်တဲ့ waterfall တွေကို ရှောင်ရှားနိုင်တဲ့ အသုံးများတဲ့ နည်းလမ်းကတော့ data request တွေအားလုံးကို တစ်ချိန်တည်း တစ်ပြိုင်နက်တည်း စတင်လုပ်ဆောင်ခြင်း (parallel data fetching) ဖြစ်ပါတယ်။ JavaScript မှာတော့ `Promise.all()` ဒါမှမဟုတ် `Promise.allSettled()` function တွေကို သုံးပြီး promise တွေအားလုံးကို တစ်ပြိုင်တည်း စတင်နိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Data request တစ်ခုပြီးမှ တစ်ခု စောင့်နေရတဲ့ waterfall ပုံစံထက်စာရင် request တွေအားလုံးကို တစ်ပြိုင်နက်တည်း စတင်လိုက်တာက အချိန်ပိုမြန်ပြီး စွမ်းဆောင်ရည် ပိုကောင်းစေပါတယ်။ ဒါ့အပြင် ဒါဟာ JavaScript ရဲ့ မူရင်း pattern တစ်ခု ဖြစ်တာကြောင့် ဘယ် library ဒါမှမဟုတ် framework မှာမဆို ပြန်လည်အသုံးချနိုင်တဲ့ အားသာချက် ရှိပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `data.ts` ထဲက `fetchCardData()` function ထဲမှာ `Promise.all()` ကို အသုံးပြုပြီး လိုအပ်တဲ့ database query promise တွေကို တစ်ချိန်တည်းမှာ အားလုံး စတင်လုပ်ဆောင်စေပါတယ်။
> 2. Promise တွေ တစ်ခုပြီးမှ တစ်ခု စောင့်မနေဘဲ အပြိုင် အလုပ်လုပ်ကြတာကြောင့် အားလုံးပြီးစီးဖို့ ကြာမြင့်ချိန်က waterfall ထက် သိသိသာသာ လျော့နည်းသွားပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင်တစ်ခုမှာ ဟင်း 3 မျိုး မှာတဲ့အခါ စားဖိုမှူး 3 ယောက်ကို တစ်ပြိုင်တည်း စချက်ခိုင်းလိုက်တာနဲ့ တူပါတယ်။ ပထမဟင်း ကျက်ပြီးမှ ဒုတိယဟင်း စချက်တာ (waterfall) ထက် အားလုံး တစ်ချိန်တည်း စချက်တာက စားပွဲပေါ်ကို အစားအစာတွေ အများကြီး ပိုမြန်မြန် ရောက်လာစေပါတယ်။
>
> **သတိပြုရန်:** ဒီ JavaScript pattern တစ်ခုတည်းအပေါ် မှီခိုရတာမှာ အားနည်းချက်တစ်ခု ရှိနေပါတယ်- data request တွေထဲက တစ်ခုက တခြား request တွေအားလုံးထက် အရမ်းပိုနှေးနေခဲ့ရင် ဘာဖြစ်သွားမလဲဆိုတဲ့ ပြဿနာ ဖြစ်ပါတယ်။ `[ဖိုင်ပြင်ပ]` `Promise.all()` ဟာ ထည့်ပေးထားတဲ့ promise တွေအားလုံး ပြီးဆုံးမှသာ ရလဒ်ပြန်ပေးတာမို့ အနှေးဆုံး request တစ်ခုကြောင့် ကျန်တဲ့ မြန်ပြီးသား request တွေပါ စောင့်နေရနိုင်ပါတယ်။
>
> > [!question]- Parallel data fetching အတွက် JavaScript မှာ ဘယ် built-in function တွေကို အသုံးပြုနိုင်ပြီး အဲဒီ pattern ရဲ့ အားနည်းချက်တစ်ခုက ဘာဖြစ်နိုင်သလဲ?
> > **အဖြေ:** Promise.all() ဒါမှမဟုတ် Promise.allSettled() ကို အသုံးပြုနိုင်ပါတယ်။ အားနည်းချက်ကတော့ data request တွေထဲက တစ်ခုက တခြား request တွေအားလုံးထက် ပိုနှေးနေခဲ့ရင် ဖြစ်ပေါ်လာနိုင်တဲ့ ကြန့်ကြာမှုပြဿနာ ဖြစ်ပါတယ်။
