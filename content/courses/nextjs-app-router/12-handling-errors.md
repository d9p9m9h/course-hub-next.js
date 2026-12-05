---
title: Error များကို ကိုင်တွယ်ဖြေရှင်းခြင်း (Handling Errors)
summary: Server Actions ထဲတွင် try/catch ဖြင့် error ဖမ်းယူခြင်း၊ error.tsx ဖြင့် fallback UI ပြသခြင်းနှင့် notFound() / not-found.tsx ဖြင့် 404 error ကိုင်တွယ်ခြင်း။
minutes: 15
objectives:
  - Server Actions များထဲတွင် try/catch နှင့် redirect အသုံးပြုပုံကို နားလည်ခြင်း
  - Route segment များအတွက် error.tsx boundary ဖြင့် fallback UI ပြသခြင်း
  - မရှိသော resource များအတွက် notFound() နှင့် not-found.tsx ဖြင့် 404 error ကိုင်တွယ်ခြင်း
---

[မူရင်း Next.js Learn အခန်း 12](https://nextjs.org/learn/dashboard-app/error-handling)

ပြီးခဲ့တဲ့ အခန်းမှာ Server Actions တွေကို သုံးပြီး data ကို ဘယ်လို ပြောင်းလဲပြင်ဆင် (mutate) လုပ်ရမလဲဆိုတာ လေ့လာခဲ့ပြီးပါပြီ။ JavaScript ရဲ့ `try/catch` statement တွေနဲ့ uncaught exception တွေအတွက် Next.js API တွေကို သုံးပြီး error တွေကို _အဆင်ပြေချောမွေ့စွာ_ ဘယ်လို ကိုင်တွယ်ဖြေရှင်းနိုင်မလဲဆိုတာ ကြည့်လိုက်ကြရအောင်။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

route segment တွေထဲက error တွေကို ဖမ်းယူဖို့နဲ့ user ဆီ fallback UI ပြသဖို့ အထူး `error.tsx` ဖိုင် (file) ကို ဘယ်လို အသုံးပြုရမလဲ။

404 error တွေ (မရှိတဲ့ resource တွေအတွက်) ကို ကိုင်တွယ်ဖြေရှင်းဖို့ `notFound` function နဲ့ `not-found` ဖိုင်ကို ဘယ်လို အသုံးပြုရမလဲ။

## Server Actions တွေထဲ `try/catch` ထည့်သွင်းခြင်း (Adding `try/catch` to Server Actions)

ပထမဆုံးအနေနဲ့ error တွေကို အဆင်ပြေချောမွေ့စွာ ကိုင်တွယ်ဖြေရှင်းနိုင်စေဖို့ Server Actions တွေထဲမှာ JavaScript ရဲ့ `try/catch` statement တွေကို ထည့်သွင်းလိုက်ကြရအောင်။

ဒါကို ဘယ်လိုလုပ်ရမလဲ သိပြီးသားဆိုရင် Server Actions တွေကို update လုပ်ဖို့ မိနစ်အနည်းငယ် အချိန်ပေးလိုက်ပါ၊ ဒါမှမဟုတ် အောက်က code ကို ကူးယူအသုံးပြုနိုင်ပါတယ်:
> [!tip]- အဖြေကြည့်ရန် (Solution)
> /app/lib/actions.ts
> ```ts
> export async function createInvoice(formData: FormData) {
>   const { customerId, amount, status } = CreateInvoice.parse({
>     customerId: formData.get('customerId'),
>     amount: formData.get('amount'),
>     status: formData.get('status'),
>   });
>  
>   const amountInCents = amount * 100;
>   const date = new Date().toISOString().split('T')[0];
>  
>   try {
>     await sql`
>       INSERT INTO invoices (customer_id, amount, status, date)
>       VALUES (${customerId}, ${amountInCents}, ${status}, ${date})
>     `;
>   } catch (error) {
>     // We'll also log the error to the console for now
>     console.error(error);
>     return {
>       message: 'Database Error: Failed to Create Invoice.',
>     };
>   }
>  
>   revalidatePath('/dashboard/invoices');
>   redirect('/dashboard/invoices');
> }
> ```

> [!tip]- အဖြေကြည့်ရန် (Solution)
> /app/lib/actions.ts
> ```ts
> export async function updateInvoice(id: string, formData: FormData) {
>   const { customerId, amount, status } = UpdateInvoice.parse({
>     customerId: formData.get('customerId'),
>     amount: formData.get('amount'),
>     status: formData.get('status'),
>   });
>  
>   const amountInCents = amount * 100;
>  
>   try {
>     await sql`
>         UPDATE invoices
>         SET customer_id = ${customerId}, amount = ${amountInCents}, status = ${status}
>         WHERE id = ${id}
>       `;
>   } catch (error) {
>     // We'll also log the error to the console for now
>     console.error(error);
>     return { message: 'Database Error: Failed to Update Invoice.' };
>   }
>  
>   revalidatePath('/dashboard/invoices');
>   redirect('/dashboard/invoices');
> }
> ```

`redirect` ကို `try/catch` block ရဲ့ အပြင်ဘက်မှာ ဘယ်လို ခေါ်ဆိုထားသလဲဆိုတာ သတိပြုကြည့်ပါ။ ဘာလို့လဲဆိုတော့ `redirect` က error တစ်ခုကို throw လုပ်ပြီး အလုပ်လုပ်တာကြောင့် အဲဒီ error ကို `catch` block က ဖမ်းယူမိသွားနိုင်လို့ ဖြစ်ပါတယ်။ ဒါကို ရှောင်ရှားဖို့ `try/catch` **နောက်မှာ** `redirect` ကို ခေါ်ဆိုနိုင်ပါတယ်။ `try` အောင်မြင်မှသာ `redirect` ဆီကို ရောက်ရှိနိုင်မှာ ဖြစ်ပါတယ်။

database ပြဿနာကို ဖမ်းယူပြီး Server Action ကနေ အသုံးဝင်တဲ့ message တစ်ခု ပြန်ပို့ပေးခြင်းအားဖြင့် ဒီ error တွေကို အဆင်ပြေချောမွေ့စွာ ကိုင်တွယ်ဖြေရှင်းနေတာ ဖြစ်ပါတယ်။

action ထဲမှာ uncaught exception တစ်ခု ရှိလာရင် ဘာဖြစ်သွားမလဲ။ ဒါကို error တစ်ခု ကိုယ်တိုင် throw လုပ်ပြီး simulate လုပ်ကြည့်နိုင်ပါတယ်။ ဥပမာအနေနဲ့ `deleteInvoice` action ထဲက function ရဲ့ ထိပ်ဆုံးမှာ error တစ်ခု throw လုပ်ကြည့်ပါ:

/app/lib/actions.ts

```ts
export async function deleteInvoice(id: string) {
  throw new Error('Failed to Delete Invoice');
 
  // Unreachable code block
  await sql`DELETE FROM invoices WHERE id = ${id}`;
  revalidatePath('/dashboard/invoices');
}
```

ငွေတောင်းခံလွှာ (invoice) တစ်ခုကို ဖျက်ဖို့ ကြိုးစားတဲ့အခါ localhost ပေါ်မှာ error ကို မြင်ရပါလိမ့်မယ်။ production ကို သွားတဲ့အခါကျရင်တော့ မမျှော်လင့်ထားတဲ့ အရာတစ်ခုခု ဖြစ်ပွားချိန်မှာ user ကို message တစ်ခု ပိုပြီး အဆင်ပြေချောမွေ့စွာ ပြသချင်မှာပါ။

ဒီနေရာမှာ Next.js ရဲ့ [`error.tsx`](https://nextjs.org/docs/app/api-reference/file-conventions/error) ဖိုင်က အသုံးဝင်လာတာ ဖြစ်ပါတယ်။ စမ်းသပ်ပြီးတဲ့နောက်နဲ့ နောက်အပိုင်းကို မကူးပြောင်းခင်မှာ ကိုယ်တိုင် ထပ်ထည့်ထားတဲ့ ဒီ error ကို ပြန်ဖယ်ရှားဖို့ သေချာအောင် လုပ်ပါ။

> [!teaching] 📘 Server Actions တွေထဲ `try/catch` ထည့်သွင်းခြင်း
> **အဓိကအချက်:** ဒီအပိုင်းမှာ Server Actions တွေက database ကို ပြောင်းလဲပြင်ဆင် (mutate) လုပ်တဲ့အခါ ဖြစ်ပေါ်လာနိုင်တဲ့ error တွေကို JavaScript ရဲ့ `try/catch` statement သုံးပြီး စနစ်တကျ ဖမ်းယူကိုင်တွယ်ပုံကို လေ့လာရပါတယ်။ ဒါ့အပြင် `redirect` ကို `try/catch` block ရဲ့ အပြင်ဘက် နောက်မှာသာ ခေါ်ဆိုရမယ်ဆိုတဲ့ အရေးကြီးတဲ့ စည်းမျဉ်းနဲ့ `try/catch` က မဖမ်းမိတဲ့ uncaught exception တွေ ဖြစ်လာရင် ဘယ်လိုမြင်ရသလဲဆိုတာကို `deleteInvoice` ထဲ error ကိုယ်တိုင် throw လုပ်ပြီး simulate လုပ်ပြထားပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Server Action တစ်ခုက database နဲ့ ချိတ်ဆက်အလုပ်လုပ်တဲ့အခါ database ပြဿနာတစ်ခုခု အချိန်မရွေး ကြုံတွေ့နိုင်ပါတယ်။ `try/catch` နဲ့ ဖမ်းယူမထားဘူးဆိုရင် application က error ကို အဆင်ပြေချောမွေ့စွာ မကိုင်တွယ်နိုင်ဘဲ ရုတ်တရက် ရပ်တန့်သွားနိုင်ပါတယ်။ `try/catch` ထည့်ထားခြင်းအားဖြင့် database ပြဿနာဖြစ်ချိန်မှာ error ကို ဖမ်းယူပြီး Server Action ကနေ user ဆီ အသုံးဝင်တဲ့ message တစ်ခု ပြန်ပို့ပေးနိုင်ပါတယ်။ ဒါ့အပြင် `try/catch` နဲ့ မဖမ်းမိတဲ့ မမျှော်လင့်ထားတဲ့ error တွေဟာ localhost မှာ error အကြမ်းကြီး ပေါ်လာတတ်တာကြောင့် production မှာ user ကို ပိုပြီး အဆင်ပြေချောမွေ့စွာ ပြသနိုင်ဖို့ `error.tsx` ဘာကြောင့် လိုအပ်လာသလဲဆိုတာကိုပါ နားလည်စေဖို့ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/app/lib/actions.ts` ထဲက Server Actions တွေမှာ database လုပ်ဆောင်ချက်ကို `try` block ထဲ ထည့်ရေးပြီး ပြဿနာဖြစ်ရင် `catch` block က ဖမ်းယူကာ အသုံးဝင်တဲ့ message တစ်ခု ပြန်ပို့ပေးပါတယ်။
> 2. `redirect` ကိုတော့ `try/catch` block ရဲ့ အပြင်ဘက် **နောက်မှာ** သီးသန့် ခေါ်ဆိုရပါတယ်။ `redirect` ဟာ error တစ်ခု throw လုပ်ပြီး အလုပ်လုပ်တာကြောင့် `try` ထဲ ထည့်ထားမိရင် `catch` block က အဲဒီ error ကို ဖမ်းယူမိသွားမှာ ဖြစ်လို့ပါ။ `try/catch` နောက်မှာ ထားလိုက်မှသာ `try` အောင်မြင်တဲ့အခါမှ `redirect` ဆီကို ရောက်ရှိမှာ ဖြစ်ပါတယ်။
> 3. Uncaught exception ဖြစ်ရင် ဘာဖြစ်မလဲ မြင်နိုင်ဖို့ `deleteInvoice` action ရဲ့ ထိပ်ဆုံးမှာ error တစ်ခု ကိုယ်တိုင် throw လုပ်ပြီး ငွေတောင်းခံလွှာ (invoice) တစ်ခုကို ဖျက်ကြည့်ခြင်းအားဖြင့် စမ်းသပ်နိုင်ပါတယ်။
>
> ```mermaid
> flowchart TD
>     A["Server Action စတင်"] --> B["try block လုပ်ဆောင်"]
>     B -->|"အောင်မြင်"| C["redirect ခေါ်ဆို"]
>     B -->|"Database error"| D["catch block ဖမ်းယူ"]
>     D --> E["အသုံးဝင်တဲ့ message ပြန်ပို့"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင်တစ်ဆိုင်မှာ စားပွဲထိုးက မီးဖိုချောင်ကို ဟင်းပွဲမှာပေးတဲ့အခါ `try/catch` ဆိုတာ မီးဖိုချောင်မှာ ဟင်းချက်စရာ ကုန်သွားရင် ဧည့်သည်ကို ယဉ်ယဉ်ကျေးကျေး အကြောင်းပြန်ပေးမယ့် အစီအစဉ်နဲ့ တူပါတယ်။ "ဟင်းပွဲ အဆင်သင့်ဖြစ်လို့ စားပွဲဆီ သွားပို့မယ် (`redirect`)" ဆိုတဲ့ အလုပ်ကတော့ ဟင်းချက်တာ အောင်မြင်ပြီးမှ အပြင်ဘက်မှာ သီးသန့်လုပ်ရမယ့် အဆင့် ဖြစ်ပါတယ်။ တကယ်လို့ ပြဿနာတက်မှ ခေါ်မယ့် လူခေါ်ခေါင်းလောင်း (`catch`) အနားမှာ သွားတီးမိရင် ဟင်းပွဲအောင်မြင်တာကိုပါ ပြဿနာတက်တယ်လို့ အထင်မှားပြီး ဖမ်းဆွဲထားသလို ဖြစ်သွားနိုင်ပါတယ်။
>
> **သတိပြုရန်:** `redirect` ကို `try` block ထဲ မထည့်မိစေဖို့ အထူးသတိထားပါ။ `deleteInvoice` ထဲမှာ စမ်းသပ်ဖို့ ကိုယ်တိုင် ထည့်ထားတဲ့ error ကိုလည်း စမ်းသပ်ပြီးတာနဲ့ နောက်အပိုင်းကို မကူးခင် ပြန်ဖယ်ရှားပေးရပါမယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/lib/actions.ts` ထဲက Server Actions တွေမှာ `try/catch` ထည့်သွင်းပြီး `redirect` က `try/catch` ရဲ့ အပြင်ဘက် နောက်မှာ ရှိနေအောင် ပြင်ဆင်ကြည့်ပါ။ ပြီးရင် `deleteInvoice` ရဲ့ ထိပ်ဆုံးမှာ error တစ်ခု ယာယီထည့်ပြီး localhost ပေါ်မှာ ငွေတောင်းခံလွှာတစ်ခုကို ဖျက်စမ်းကြည့်ပါ။ Error တက်လာတာကို မြင်တွေ့ပြီးရင် အဲဒီ error စာကြောင်းကို ပြန်ဖျက်ထားပါ။
>
> > [!question]- redirect ကို ဘာကြောင့် try/catch block ရဲ့ အပြင်ဘက် နောက်မှာ ခေါ်ဆိုရတာလဲ။
> > **အဖြေ:** `redirect` ဟာ error တစ်ခုကို throw လုပ်ပြီး အလုပ်လုပ်တဲ့အတွက် `try` block ထဲမှာ ထည့်ခေါ်မိရင် `catch` block က ဖမ်းယူမိသွားနိုင်လို့ ဖြစ်ပါတယ်။ `try/catch` နောက်မှာ ထားမှသာ `try` အောင်မြင်တဲ့အခါမှ `redirect` ဆီ ရောက်ရှိမှာ ဖြစ်ပါတယ်။

## `error.tsx` နဲ့ error အားလုံးကို ကိုင်တွယ်ဖြေရှင်းခြင်း (Handling all errors with `error.tsx`)

`error.tsx` ဖိုင်ကို route segment တစ်ခုအတွက် UI boundary တစ်ခု သတ်မှတ်ဖို့ အသုံးပြုနိုင်ပါတယ်။ ဒါက မမျှော်လင့်ထားတဲ့ error တွေအတွက် **catch-all** တစ်ခုအဖြစ် လုပ်ဆောင်ပေးပြီး user တွေဆီ fallback UI တစ်ခု ပြသနိုင်စေပါတယ်။

`/dashboard/invoices` folder ထဲမှာ `error.tsx` လို့ခေါ်တဲ့ ဖိုင်အသစ်တစ်ခု ဖန်တီးပြီး အောက်က code ကို ကူးထည့်လိုက်ပါ:

/dashboard/invoices/error.tsx

```tsx
'use client';
 
import { useEffect } from 'react';
 
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Optionally log the error to an error reporting service
    console.error(error);
  }, [error]);
 
  return (
    <main className="flex h-full flex-col items-center justify-center">
      <h2 className="text-center">Something went wrong!</h2>
      <button
        className="mt-4 rounded-md bg-blue-500 px-4 py-2 text-sm text-white transition-colors hover:bg-blue-400"
        onClick={
          // Attempt to recover by trying to re-render the invoices route
          () => reset()
        }
      >
        Try again
      </button>
    </main>
  );
}
```

အထက်က code နဲ့ပတ်သက်ပြီး သတိပြုမိမယ့် အချက်အနည်းငယ် ရှိပါတယ်:

- **"use client"** - `error.tsx` က Client Component တစ်ခု ဖြစ်ဖို့ လိုအပ်ပါတယ်။
- ဒါက prop နှစ်ခုကို လက်ခံပါတယ်:
    - `error`: ဒီ object က JavaScript ရဲ့ မူရင်း [`Error`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error) object ရဲ့ instance တစ်ခု ဖြစ်ပါတယ်။
    - `reset`: ဒါက error boundary ကို reset လုပ်ဖို့ function တစ်ခု ဖြစ်ပါတယ်။ လုပ်ဆောင်တဲ့အခါ ဒီ function က route segment ကို re-render လုပ်ဖို့ ကြိုးစားပါလိမ့်မယ်။

ငွေတောင်းခံလွှာတစ်ခုကို ထပ်ပြီး ဖျက်ဖို့ ကြိုးစားတဲ့အခါ အောက်ပါ UI ကို မြင်ရပါလိမ့်မယ်:

![လက်ခံတဲ့ prop တွေကို ပြသနေတဲ့ error.tsx ဖိုင်](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Ferror-page.png&w=1920&q=75)

> [!teaching] 📘 `error.tsx` နဲ့ error အားလုံးကို ကိုင်တွယ်ဖြေရှင်းခြင်း
> **အဓိကအချက်:** Next.js ရဲ့ အထူးဖိုင်ဖြစ်တဲ့ `error.tsx` ဟာ route segment တစ်ခုအတွက် UI boundary တစ်ခုကို သတ်မှတ်ပေးပြီး မမျှော်လင့်ထားတဲ့ error တွေအားလုံးကို ဖမ်းယူပေးတဲ့ **catch-all** အဖြစ် လုပ်ဆောင်ပါတယ်။ ဒီဖိုင်ဟာ Client Component ဖြစ်ဖို့ လိုအပ်ပြီး ဖြစ်ပွားတဲ့ error အချက်အလက်ကို ကိုင်ထားတဲ့ `error` prop နဲ့ route segment ကို re-render လုပ်ဖို့ ကြိုးစားပေးတဲ့ `reset` function prop ဆိုပြီး prop နှစ်ခုကို လက်ခံအသုံးပြုပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Code ထဲမှာ `try/catch` တွေ ထည့်ထားပေမဲ့လည်း ကြိုမမြင်နိုင်တဲ့ uncaught exception တွေ အချိန်မရွေး ဖြစ်ပွားနိုင်ပါတယ်။ အဲဒီလို အခြေအနေမှာ application တစ်ခုလုံး ပျက်စီးသွားသလို error စာသားအကြမ်းကြီး ပေါ်လာမယ့်အစား user တွေဆီ သပ်ရပ်ပြီး ပြန်လည်ကြိုးစားနိုင်မယ့် fallback UI တစ်ခု ပြသပေးနိုင်ဖို့ `error.tsx` ကို အသုံးပြုရတာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/dashboard/invoices` folder ထဲမှာ `error.tsx` ဖိုင်ကို ဖန်တီးလိုက်တာနဲ့ အဲဒီ route segment နဲ့ သူ့အောက်က child route တွေအတွက် error UI boundary တစ်ခု တည်ဆောက်ပြီးသား ဖြစ်သွားပါတယ်။
> 2. ဖိုင်ထိပ်ဆုံးမှာ `"use client"` ထည့်ပြီး Client Component အဖြစ် သတ်မှတ်ပေးရပါတယ်။ ([ဖိုင်ပြင်ပ] User က UI ပေါ်က ခလုတ်ကို နှိပ်ပြီး reset လုပ်တာမျိုး browser ဘက်က interactive လုပ်ဆောင်ချက်တွေ ပါဝင်နိုင်တာကြောင့် Client Component ဖြစ်ဖို့ လိုအပ်တာ ဖြစ်ပါတယ်။)
> 3. `error.tsx` က လက်ခံတဲ့ `error` prop ဟာ JavaScript ရဲ့ မူရင်း `Error` object ရဲ့ instance တစ်ခုဖြစ်ပြီး `reset` prop ကတော့ error boundary ကို reset လုပ်ပေးမယ့် function ဖြစ်ပါတယ်။
> 4. Error တစ်ခု ဖမ်းမိတဲ့အခါ fallback UI ကို ပြသပေးပြီး `reset` function ကို လုပ်ဆောင်စေတဲ့အခါမှာတော့ route segment ကို re-render လုပ်ဖို့ ပြန်လည်ကြိုးစားပေးပါတယ်။
>
> ```mermaid
> flowchart TD
>     A["Route segment မှာ မမျှော်လင့်တဲ့ error ဖြစ်"] --> B["error.tsx UI boundary က ဖမ်းယူ"]
>     B --> C["Fallback UI ပြသ"]
>     C --> D["reset function ကို လုပ်ဆောင်"]
>     D --> E["Route segment ကို re-render လုပ်ဖို့ ကြိုးစား"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** `error.tsx` က ဆပ်ကပ်ရုံထဲက ကြိုးတန်းအောက်မှာ ခင်းထားတဲ့ လုံခြုံရေးပိုက်ကွန် (safety net) နဲ့ တူပါတယ်။ ကြိုးတန်းလျှောက်သူက အပေါ်မှာ ဟန်ချက်မပျက်အောင် ထိန်းနေပေမဲ့ (`try/catch`) မမျှော်လင့်ဘဲ ခြေချော်ကျသွားရင် အောက်က ပိုက်ကွန် (`error.tsx`) က ဖမ်းထားပေးပြီး ထပ်မံကြိုးစားခွင့် (`reset`) ပေးလိုက်တာမျိုး ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** `error.tsx` ဖိုင်ထဲမှာ `"use client"` မဖြစ်မနေ ပါဝင်ရပါမယ်။ ဒါ့အပြင် `/invoices` folder ထဲမှာ ထားလိုက်တဲ့ `error.tsx` ဟာ သူ့အောက်က child route တွေမှာ ဖြစ်တဲ့ error တွေကိုပါ ဖမ်းယူနိုင်တယ်ဆိုတာ သတိပြုပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/dashboard/invoices/error.tsx` ဖိုင်ကို ဖန်တီးပြီးနောက် `deleteInvoice` ထဲမှာ error throw လုပ်ပြီး ထပ်စမ်းကြည့်လိုက်ပါ။ Localhost မှာ error အကြမ်းကြီးအစား `error.tsx` ရဲ့ fallback UI ပေါ်လာတာကို စစ်ဆေးနိုင်ပါတယ်။ (စမ်းသပ်ပြီးရင် `deleteInvoice` ထဲက manual error ကို ပြန်ဖယ်ထားဖို့ မမေ့ပါနဲ့။)
>
> > [!question]- error.tsx ဖိုင်က လက်ခံတဲ့ props နှစ်ခုက ဘာတွေဖြစ်ပြီး ဘာအလုပ်လုပ်သလဲ။
> > **အဖြေ:** `error` နဲ့ `reset` ဖြစ်ပါတယ်။ `error` က JavaScript ရဲ့ မူရင်း `Error` object ရဲ့ instance တစ်ခုဖြစ်ပြီး `reset` ကတော့ error boundary ကို reset လုပ်ကာ route segment ကို re-render လုပ်ဖို့ ကြိုးစားပေးတဲ့ function ဖြစ်ပါတယ်။

## `notFound` function နဲ့ 404 error တွေကို ကိုင်တွယ်ဖြေရှင်းခြင်း (Handling 404 errors with the `notFound` function)

error တွေကို အဆင်ပြေချောမွေ့စွာ ကိုင်တွယ်ဖြေရှင်းနိုင်တဲ့ နောက်ထပ်နည်းလမ်းတစ်ခုကတော့ `notFound` function ကို အသုံးပြုခြင်း ဖြစ်ပါတယ်။ `error.tsx` က uncaught exception တွေကို ဖမ်းယူရာမှာ အသုံးဝင်ပေမဲ့ `notFound` ကိုတော့ မရှိတဲ့ resource တစ်ခုကို fetch လုပ်ဖို့ ကြိုးစားတဲ့အခါ အသုံးပြုနိုင်ပါတယ်။

ဥပမာအနေနဲ့ [http://localhost:3000/dashboard/invoices/2e94d1ed-d220-449f-9f11-f0bbceed9645/edit](http://localhost:3000/dashboard/invoices/2e94d1ed-d220-449f-9f11-f0bbceed9645/edit) ကို ဝင်ကြည့်ပါ။

ဒါက database ထဲမှာ မရှိတဲ့ UUID အတုတစ်ခု ဖြစ်ပါတယ်။

`error.tsx` ကို သတ်မှတ်ထားတဲ့ `/invoices` ရဲ့ child route တစ်ခု ဖြစ်တာကြောင့် `error.tsx` ချက်ချင်း အလုပ်လုပ်သွားတာကို မြင်ရပါလိမ့်မယ်။

ဒါပေမဲ့ ပိုပြီး တိတိကျကျ ဖော်ပြချင်တယ်ဆိုရင်တော့ user ဝင်ရောက်ကြည့်ရှုဖို့ ကြိုးစားနေတဲ့ resource ကို ရှာမတွေ့ကြောင်း ပြောပြဖို့ 404 error တစ်ခု ပြသနိုင်ပါတယ်။

`data.ts` ထဲက `fetchInvoiceById` function ထဲကို သွားပြီး ပြန်ရလာတဲ့ `invoice` အတွက် console log တစ်ခု ထည့်ကြည့်ခြင်းအားဖြင့် အဲဒီ resource ကို ရှာမတွေ့ကြောင်း အတည်ပြုနိုင်ပါတယ်:

/app/lib/data.ts

```ts
export async function fetchInvoiceById(id: string) {
  try {
    // ...
 
    console.log(invoice); // Invoice is an empty array []
    return invoice[0];
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch invoice.');
  }
}
```

database ထဲမှာ အဲဒီ ငွေတောင်းခံလွှာ မရှိဘူးဆိုတာ သိသွားပြီဖြစ်လို့ အဲဒါကို ကိုင်တွယ်ဖြေရှင်းဖို့ `notFound` ကို အသုံးပြုကြရအောင်။ `/dashboard/invoices/[id]/edit/page.tsx` ဖိုင်ဆီကို သွားပြီး `'next/navigation'` ကနေ `{ notFound }` ကို import လုပ်ပါ။

ပြီးရင် ငွေတောင်းခံလွှာ မရှိခဲ့ရင် `notFound` ကို ခေါ်ဆိုဖို့ conditional တစ်ခုကို အသုံးပြုနိုင်ပါတယ်:

/dashboard/invoices/[id]/edit/page.tsx

```tsx
import { fetchInvoiceById, fetchCustomers } from '@/app/lib/data';
import { notFound } from 'next/navigation';
 
export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = params.id;
  const [invoice, customers] = await Promise.all([
    fetchInvoiceById(id),
    fetchCustomers(),
  ]);
 
  if (!invoice) {
    notFound();
  }
 
  // ...
}
```

ပြီးနောက် user ကို error UI ပြသဖို့ `/edit` folder ထဲမှာ `not-found.tsx` ဖိုင်တစ်ခု ဖန်တီးပါ။

![edit folder ထဲက not-found.tsx ဖိုင်](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fnot-found-file.png&w=3840&q=75)

`not-found.tsx` ဖိုင်ထဲမှာ အောက်က code ကို ကူးထည့်လိုက်ပါ:

/dashboard/invoices/[id]/edit/not-found.tsx

```tsx
import Link from 'next/link';
import { FaceFrownIcon } from '@heroicons/react/24/outline';
 
export default function NotFound() {
  return (
    <main className="flex h-full flex-col items-center justify-center gap-2">
      <FaceFrownIcon className="w-10 text-gray-400" />
      <h2 className="text-xl font-semibold">404 Not Found</h2>
      <p>Could not find the requested invoice.</p>
      <Link
        href="/dashboard/invoices"
        className="mt-4 rounded-md bg-blue-500 px-4 py-2 text-sm text-white transition-colors hover:bg-blue-400"
      >
        Go Back
      </Link>
    </main>
  );
}
```

route ကို refresh လုပ်လိုက်ပါ၊ အခုဆိုရင် အောက်ပါ UI ကို မြင်ရပါလိမ့်မယ်:

![404 Not Found စာမျက်နှာ](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2F404-not-found-page.png&w=1920&q=75)

ဒါက မှတ်သားထားသင့်တဲ့ အချက်တစ်ခုပါ၊ `notFound` က `error.tsx` ထက် ဦးစားပေး အလုပ်လုပ်မှာ ဖြစ်လို့ ပိုပြီး တိကျတဲ့ error တွေကို ကိုင်တွယ်ဖြေရှင်းချင်တဲ့အခါ အဲဒါကို ယူသုံးနိုင်ပါတယ်!

> [!teaching] 📘 `notFound` function နဲ့ 404 error တွေကို ကိုင်တွယ်ဖြေရှင်းခြင်း
> **အဓိကအချက်:** `error.tsx` ဟာ မမျှော်လင့်ထားတဲ့ uncaught exception တွေကို ဖမ်းယူရာမှာ အသုံးဝင်ပေမဲ့ database ထဲမှာ တကယ်မရှိတဲ့ resource တစ်ခုကို fetch လုပ်ဖို့ ကြိုးစားတဲ့အခါမျိုးမှာတော့ `notFound` function နဲ့ `not-found.tsx` ဖိုင်ကို သုံးပြီး 404 error UI ကို ပြသနိုင်ပါတယ်။ အရေးကြီးတဲ့ အချက်အနေနဲ့ `notFound` ဟာ `error.tsx` ထက် ဦးစားပေး အလုပ်လုပ်တာကြောင့် ပိုပြီး တိကျတဲ့ error တွေကို ကိုင်တွယ်ချင်တဲ့အခါ ထုတ်သုံးနိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Database ထဲမှာ မရှိတဲ့ UUID အတုတစ်ခုပါတဲ့ edit URL ကို ဝင်ကြည့်တဲ့အခါ `/invoices` မှာ သတ်မှတ်ထားတဲ့ `error.tsx` က child route မို့လို့ ချက်ချင်း ကြားဖြတ်အလုပ်လုပ်သွားပါလိမ့်မယ်။ ဒါပေမဲ့ user ကို ယေဘုယျ error ပြမယ့်အစား "ဝင်ရောက်ကြည့်ရှုဖို့ ကြိုးစားနေတဲ့ resource ကို ရှာမတွေ့ပါဘူး" ဆိုပြီး တိတိကျကျ အသိပေးချင်တဲ့အခါ 404 error စာမျက်နှာကို ပြသပေးဖို့ လိုအပ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. Database ထဲမှာ မရှိတဲ့ UUID အတုနဲ့ `/edit` route ကို ဝင်ကြည့်ပြီး `data.ts` ထဲက `fetchInvoiceById` မှာ ပြန်ရလာတဲ့ `invoice` ကို `console` log ထုတ်ကြည့်ခြင်းအားဖြင့် resource ရှာမတွေ့ကြောင်း အတည်ပြုနိုင်ပါတယ်။
> 2. `/dashboard/invoices/[id]/edit/page.tsx` ထဲမှာ `'next/navigation'` ကနေ `{ notFound }` ကို import လုပ်ပြီး conditional စစ်ဆေးချက်နဲ့ ငွေတောင်းခံလွှာ မရှိခဲ့ရင် `notFound()` ကို ခေါ်ဆိုလိုက်ပါတယ်။
> 3. User ကို error UI ပြသဖို့ `/dashboard/invoices/[id]/edit` (`/edit`) folder ထဲမှာ `not-found.tsx` ဖိုင်ကို ဖန်တီးပေးရပါတယ်။
> 4. Route ကို refresh လုပ်လိုက်တဲ့အခါ `notFound` က `error.tsx` ထက် ဦးစားပေး အလုပ်လုပ်ပြီး `not-found.tsx` ထဲက 404 Not Found စာမျက်နှာကို ပြသပေးပါတယ်။
>
> ```mermaid
> flowchart TD
>     A["/edit route မှာ ငွေတောင်းခံလွှာ ရှာ"] --> B{"ငွေတောင်းခံလွှာ ရှိသလား"}
>     B -->|"မရှိ"| C["notFound() ခေါ်ဆို"]
>     C --> D["not-found.tsx 404 UI ပြသ"]
>     B -->|"မမျှော်လင့်တဲ့ error"| E["error.tsx UI ပြသ"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာတိုက်မှာ ပါဆယ်ထုပ် လာမေးတဲ့အခါ စာတိုက်စနစ်တစ်ခုလုံး ပျက်နေလို့ ရှာမရတာ (`error.tsx`) နဲ့ စနစ်က ပုံမှန်အလုပ်လုပ်နေပေမဲ့ အဲဒီ ပါဆယ်နံပါတ်က စာရင်းထဲမှာ တကယ်မရှိတာ (`notFound` / `not-found.tsx`) မတူပါဘူး။ ဝန်ထမ်းက "စက်ပျက်နေပါတယ်" လို့ ယေဘုယျ ပြောမယ့်အစား "ဒီနံပါတ်နဲ့ ပါဆယ်ထုပ် ရှာမတွေ့ပါဘူး" လို့ တိတိကျကျ ပြန်ပြောပေးတာနဲ့ တူပါတယ်။
>
> **သတိပြုရန်:** `notFound` ဟာ `error.tsx` ထက် ဦးစားပေး အလုပ်လုပ်ပါတယ်။ `not-found.tsx` ဖိုင်ကို `/edit` folder ထဲမှာ မှန်မှန်ကန်ကန် ဖန်တီးထားဖို့နဲ့ `page.tsx` ထဲမှာ ငွေတောင်းခံလွှာ မရှိရင် `notFound()` ခေါ်ထားဖို့ လိုအပ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** Browser မှာ `http://localhost:3000/dashboard/invoices/2e94d1ed-d220-449f-9f11-f0bbceed9645/edit` ကို အရင်ဝင်ကြည့်ပြီး `error.tsx` ပေါ်လာတာကို စစ်ဆေးပါ။ ပြီးရင် `fetchInvoiceById` မှာ `console` log ထည့်စစ်ကြည့်ပြီး `page.tsx` ထဲ `notFound` ထည့်ကာ `/edit/not-found.tsx` ကို ဖန်တီးပြီးနောက် route ကို refresh လုပ်ကြည့်ပါ။ 404 Not Found စာမျက်နှာ ပေါ်လာတာကို တွေ့ရပါလိမ့်မယ်။
>
> > [!question]- /invoices folder မှာ error.tsx ရှိနေပေမဲ့ /invoices/[id]/edit မှာ notFound() ခေါ်ဆိုလိုက်ရင် ဘယ်ဖိုင်က ဦးစားပေး အလုပ်လုပ်သွားမလဲ။
> > **အဖြေ:** `notFound` က `error.tsx` ထက် ဦးစားပေး အလုပ်လုပ်တာကြောင့် `not-found.tsx` က 404 UI ကို ပြသပေးသွားမှာ ဖြစ်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Next.js ထဲက ဘယ်ဖိုင်က route segment တွေထဲက မမျှော်လင့်ထားတဲ့ error တွေအတွက် catch-all တစ်ခုအဖြစ် လုပ်ဆောင်ပေးသလဲ။

A

404.tsx

B

not-found.tsx

C

error.tsx

D

catch-all.tsx

> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** C — `error.tsx` ဖိုင်ဟာ route segment တစ်ခုအတွက် UI boundary တစ်ခု သတ်မှတ်ပေးပြီး မမျှော်လင့်ထားတဲ့ error တွေအတွက် catch-all တစ်ခုအဖြစ် လုပ်ဆောင်ကာ user တွေဆီ fallback UI ပြသပေးနိုင်ပါတယ်။ (`not-found.tsx` ကတော့ မရှိတဲ့ resource တွေအတွက် 404 error ကိုင်တွယ်ဖို့ `notFound` function နဲ့ တွဲသုံးတာ ဖြစ်ပါတယ်။)

## ထပ်ဆင့်ဖတ်ရန် (Further reading)

Next.js ထဲက error handling အကြောင်း ပိုမိုလေ့လာဖို့ အောက်ပါ documentation တွေကို ကြည့်ရှုနိုင်ပါတယ်:

- [Error Handling](https://nextjs.org/docs/app/building-your-application/routing/error-handling)
- [`error.js` API ကိုးကားချက် (API Reference)](https://nextjs.org/docs/app/api-reference/file-conventions/error)
- [`notFound()` API ကိုးကားချက်](https://nextjs.org/docs/app/api-reference/functions/not-found)
- [`not-found.js` API ကိုးကားချက်](https://nextjs.org/docs/app/api-reference/file-conventions/not-found)
