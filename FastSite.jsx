import React from 'react';

export default function FastSite() {
  const HERO_TEXT = `وإنّي لأنظرُ فِي الوُجُودِ بأسْرِهِ
لارَى الوَجُوهَ .. فلا أرَى إيَاكِ..
قالو: ويَخلٌْق أرَبعِينّ مُشاَبِهًا
مِن أربَعِينِكِ لا أريِدُ سَواكِ..

مجنون غلا..

انشهد اني ماابي غيرك ولا اشوف غيرك ولا احب غيرك حتى اي والله اني احبك ام عزيز ولا احب اشوفك الا راضيه ومبسوطه وانا اتقدم باعتذار لك يااغلا ماعندي بالدنيا هذي واعتذر لك من كل قلبي واتمنى تسامحيني وماتكونين زعلانه مني لولتي

وهذا اهداء بسيط`;
  const HERO_LINK = 'https://youtu.be/pDy8B_r81vY?si=oJxTo0RxwCYs2Y92';

  return (
    <div className="min-h-screen bg-pink-50 text-gray-900 antialiased relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.toptal.com/designers/subtlepatterns/uploads/roses.png')] opacity-10 bg-repeat"></div>

      <main className="relative max-w-6xl mx-auto px-6 py-24 flex flex-col items-center text-center gap-6 whitespace-pre-line z-10">
        <h1 className="text-3xl md:text-5xl font-extrabold leading-relaxed tracking-wide max-w-4xl text-pink-700 drop-shadow-lg">
          {HERO_TEXT}
        </h1>
        <a href={HERO_LINK} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-pink-600 mt-4 underline hover:text-pink-800 transition">
          اضغط هنا لفتح الإهداء
        </a>
      </main>
    </div>
  );
}
