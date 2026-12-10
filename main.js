/* ===== LINGUA DASTURI ===== */

// --- ПОДКЛЮЧЕНИЕ SUPABASE БЕЗ БИБЛИОТЕК ---
const supabaseUrl = 'https://cmchoaklrnahrhkcjzbz.supabase.co';
const supabaseKey = 'sb_publishable_2CsIMcXqe6cfEWOO1fKeKw_wgpwPJ9e';

async function supabaseRequest(table, method = 'GET', body = null, query = '') {
  const res = await fetch(`${supabaseUrl}/rest/v1/${table}${query}`, {
    method: method,
    headers: {
      'apikey': supabaseKey,
      'Authorization': `Bearer ${supabaseKey}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    },
    body: body ? JSON.stringify(body) : null
  });
  return await res.json();
}
// -------------------------------------------




const languages = {
  en: {
    name: "Ingliz tili", flag: "🇬🇧", native: "English", voice: "en-US",
    sentences: [
      ["Hello! How are you today?", "Salom! Bugun qalaysiz?"],
      ["My name is Samira. Nice to meet you.", "Mening ismim Samira. Tanishganimdan xursandman."],
      ["Could you help me, please?", "Iltimos, menga yordam bera olasizmi?"],
      ["I would like a cup of tea, please.", "Iltimos, menga bir piyola choy bering."],
      ["How do I get to the train station?", "Vokzalga qanday borsam bo‘ladi?"]
    ],
    quiz: [
      ["“Could you help me, please?” gapining tarjimasi qaysi?", ["Iltimos, menga yordam bera olasizmi?", "Men choy ichishni xohlayman.", "Bugun havo juda yaxshi."], 0],
      ["“Where is the nearest bus stop?” nimani anglatadi?", ["Eng yaqin avtobus bekati qayerda?", "Siz qayerda yashaysiz?", "Avtobus qachon keladi?"], 0],
      ["“Nice to meet you.” tarjimasini tanlang.", ["Tanishganimdan xursandman.", "Sizni kutyapman.", "Yaxshi dam oling."], 0],
      ["“I would like a cup of tea.” nimani anglatadi?", ["Bir piyola choy xohlayman.", "Choy juda issiq.", "Sizga choy yoqadimi?"], 0],
      ["“How are you today?” tarjimasi qaysi?", ["Bugun qalaysiz?", "Bugun nima qilasiz?", "Bugun qayerga borasiz?"], 0]
    ],
    cert: ["Certificate of Achievement", "This certificate is proudly presented to", "for successfully completing the monthly language learning goal in", "Issued on", "English"],
    video: ["Inglizcha tanishuv", "Sayohat uchun iboralar", "Kundalik suhbat", "Talaffuz mashqi"]
  },
  it: {
    name: "IT ingliz tili", flag: "💻", native: "IT English", voice: "en-US",
    sentences: [
      ["Could you share the project repository?", "Loyihaning kod repozitoriysini ulasha olasizmi?"],
      ["The server is down, so the website is unavailable.", "Server ishlamayapti, shuning uchun veb-sayt ochilmayapti."],
      ["Please update the software to the latest version.", "Iltimos, dasturiy ta’minotni eng so‘nggi versiyaga yangilang."],
      ["I found a bug in the login process.", "Kirish jarayonida xatolik topdim."],
      ["Let's review the code before deployment.", "Joylashdan oldin kodni ko‘rib chiqaylik."]
    ],
    quiz: [
      ["“Could you share the project repository?” nimani anglatadi?", ["Loyihaning kod repozitoriysini ulasha olasizmi?", "Serverni qayta yoqa olasizmi?", "Parolni o‘zgartirib bera olasizmi?"], 0],
      ["“The server is down.” tarjimasi qaysi?", ["Server ishlamayapti.", "Server yangilandi.", "Server juda tez."], 0],
      ["“Please update the software.” nimani anglatadi?", ["Iltimos, dasturiy ta’minotni yangilang.", "Iltimos, dasturni o‘chirib tashlang.", "Dastur yaxshi ishlayapti."], 0],
      ["“I found a bug in the login process.” tarjimasini tanlang.", ["Kirish jarayonida xatolik topdim.", "Parolimni unutib qo‘ydim.", "Hisobimga muvaffaqiyatli kirdim."], 0],
      ["“Let's review the code before deployment.” nimani anglatadi?", ["Joylashdan oldin kodni ko‘rib chiqaylik.", "Kod allaqachon o‘chirildi.", "Dasturni hozir yuklab olaylik."], 0]
    ],
    cert: ["Certificate of IT English", "This certificate is proudly presented to", "for successfully completing the monthly IT English learning goal in", "Issued on", "IT English"],
    video: ["Texnik ingliz tili", "Git va dasturlash atamalari", "IT ish suhbatiga tayyorgarlik", "Texnik hujjatlarni o‘qish"]
  },
  tr: {
    name: "Turk tili", flag: "🇹🇷", native: "Türkçe", voice: "tr-TR",
    sentences: [
      ["Merhaba! Bugün nasılsınız?", "Salom! Bugun qalaysiz?"],
      ["Benim adım Samira. Tanıştığıma memnun oldum.", "Mening ismim Samira. Tanishganimdan xursandman."],
      ["Bana yardım edebilir misiniz, lütfen?", "Iltimos, menga yordam bera olasizmi?"],
      ["Bir fincan çay istiyorum, lütfen.", "Iltimos, menga bir piyola choy bering."],
      ["Tren istasyonuna nasıl gidebilirim?", "Vokzalga qanday borsam bo‘ladi?"]
    ],
    quiz: [
      ["“Bana yardım edebilir misiniz?” gapining tarjimasi qaysi?", ["Iltimos, menga yordam bera olasizmi?", "Men uyga ketyapman.", "Bugun havo sovuq."], 0],
      ["“En yakın otobüs durağı nerede?” nimani anglatadi?", ["Eng yaqin avtobus bekati qayerda?", "Siz qayerda ishlaysiz?", "Avtobus qimmatmi?"], 0],
      ["“Tanıştığıma memnun oldum.” tarjimasini tanlang.", ["Tanishganimdan xursandman.", "Sizni ko‘rmayapman.", "Yaxshi dam oling."], 0],
      ["“Bir fincan çay istiyorum.” nimani anglatadi?", ["Bir piyola choy xohlayman.", "Choy juda achchiq.", "Siz choy ichasizmi?"], 0],
      ["“Bugün nasılsınız?” tarjimasi qaysi?", ["Bugun qalaysiz?", "Bugun qayerga borasiz?", "Bugun nima pishirdingiz?"], 0]
    ],
    cert: ["Başarı Sertifikası", "Bu sertifika gururla sunulmuştur:", "aylık dil öğrenme hedefini başarıyla tamamladığı için:", "Veriliş tarihi", "Türkçe"],
    video: ["Türkçe tanışma", "Seyahat ifadeleri", "Günlük konuşma", "Telaffuz alıştırması"]
  },
  ru: {
    name: "Rus tili", flag: "🇷🇺", native: "Русский", voice: "ru-RU",
    sentences: [
      ["Здравствуйте! Как у вас сегодня дела?", "Salom! Bugun qalaysiz?"],
      ["Меня зовут Самира. Очень приятно.", "Mening ismim Samira. Tanishganimdan xursandman."],
      ["Не могли бы вы мне помочь, пожалуйста?", "Iltimos, menga yordam bera olasizmi?"],
      ["Мне, пожалуйста, чашку чая.", "Iltimos, menga bir piyola choy bering."],
      ["Как добраться до вокзала?", "Vokzalga qanday borsam bo‘ladi?"]
    ],
    quiz: [
      ["“Не могли бы вы мне помочь?” gapining tarjimasi qaysi?", ["Iltimos, menga yordam bera olasizmi?", "Men choy ichyapman.", "Bu yer qayerda?"], 0],
      ["“Где ближайшая автобусная остановка?” nimani anglatadi?", ["Eng yaqin avtobus bekati qayerda?", "Avtobus qachon ketadi?", "Bekat uzoqdami?"], 0],
      ["“Очень приятно.” tarjimasini tanlang.", ["Tanishganimdan xursandman.", "Juda chiroyli.", "Iltimos, kuting."], 0],
      ["“Мне чашку чая, пожалуйста.” nimani anglatadi?", ["Iltimos, menga bir piyola choy.", "Choyni yoqtiraman.", "Choy sovib qoldi."], 0],
      ["“Как у вас сегодня дела?” tarjimasi qaysi?", ["Bugun qalaysiz?", "Bugun nima bo‘ldi?", "Bugun havo qanday?"], 0]
    ],
    cert: ["Сертификат достижений", "Настоящий сертификат вручается", "за успешное выполнение ежемесячной цели по изучению языка:", "Дата выдачи", "Русский язык"],
    video: ["Знакомство на русском", "Фразы для путешествий", "Повседневный разговор", "Практика произношения"]
  },
  ko: {
    name: "Koreys tili", flag: "🇰🇷", native: "한국어", voice: "ko-KR",
    sentences: [
      ["안녕하세요! 오늘 어떻게 지내세요?", "Salom! Bugun qalaysiz?"],
      ["제 이름은 사미라예요. 만나서 반가워요.", "Mening ismim Samira. Tanishganimdan xursandman."],
      ["도와주시겠어요?", "Iltimos, menga yordam bera olasizmi?"],
      ["차 한 잔 주세요.", "Iltimos, menga bir piyola choy bering."],
      ["기차역에 어떻게 가요?", "Vokzalga qanday borsam bo‘ladi?"]
    ],
    quiz: [
      ["“도와주시겠어요?” gapining tarjimasi qaysi?", ["Iltimos, menga yordam bera olasizmi?", "Men choy ichaman.", "Uyingiz qayerda?"], 0],
      ["“가장 가까운 버스 정류장이 어디예요?” nimani anglatadi?", ["Eng yaqin avtobus bekati qayerda?", "Avtobus necha pul?", "Bekat bugun ochiqmi?"], 0],
      ["“만나서 반가워요.” tarjimasini tanlang.", ["Tanishganimdan xursandman.", "Sizni sog‘indim.", "Yaxshi boring."], 0],
      ["“차 한 잔 주세요.” nimani anglatadi?", ["Iltimos, bir piyola choy bering.", "Choy ichishni yoqtiraman.", "Choy juda issiq."], 0],
      ["“오늘 어떻게 지내세요?” tarjimasi qaysi?", ["Bugun qalaysiz?", "Bugun qayerga borasiz?", "Bugun kim bilan keldingiz?"], 0]
    ],
    cert: ["성취 인증서", "이 인증서를 다음 분께 드립니다", "월간 언어 학습 목표를 성공적으로 달성하였습니다:", "발급일", "한국어"],
    video: ["한국어로 자기소개", "여행에 필요한 표현", "일상 회화", "발음 연습"]
  },
  zh: {
    name: "Xitoy tili", flag: "🇨🇳", native: "中文", voice: "zh-CN",
    sentences: [
      ["你好！你今天过得怎么样？", "Salom! Bugun qalaysiz?"],
      ["我叫萨米拉。很高兴认识你。", "Mening ismim Samira. Tanishganimdan xursandman."],
      ["请问，你能帮我一下吗？", "Iltimos, menga yordam bera olasizmi?"],
      ["请给我一杯茶。", "Iltimos, menga bir piyola choy bering."],
      ["请问，火车站怎么走？", "Vokzalga qanday borsam bo‘ladi?"]
    ],
    quiz: [
      ["“请问，你能帮我一下吗？” gapining tarjimasi qaysi?", ["Iltimos, menga yordam bera olasizmi?", "Men choy ichmoqchiman.", "Bugun qayerga borasiz?"], 0],
      ["“最近的公交车站在哪里？” nimani anglatadi?", ["Eng yaqin avtobus bekati qayerda?", "Avtobus qachon keladi?", "Bekat uzoqmi?"], 0],
      ["“很高兴认识你。” tarjimasini tanlang.", ["Tanishganimdan xursandman.", "Sizni kutib olaman.", "Ko‘rishguncha."], 0],
      ["“请给我一杯茶。” nimani anglatadi?", ["Iltimos, menga bir piyola choy bering.", "Choyni qayerdan olaman?", "Siz choy ichasizmi?"], 0],
      ["“你今天过得怎么样？” tarjimasi qaysi?", ["Bugun qalaysiz?", "Bugun nima yedingiz?", "Bugun qayerda ishlaysiz?"], 0]
    ],
    cert: ["成就证书", "特此授予", "以表彰其成功完成本月语言学习目标：", "颁发日期", "中文"],
    video: ["中文自我介绍", "旅行常用表达", "日常对话", "发音练习"]
  }
};

const cefrLevels = ["A1", "A2", "B1", "B2", "C1", "C2"];
const levelContent = {
  en: {
    A2: [
      ["I usually take the bus to work.", "Men odatda ishga avtobusda boraman."],
      ["We're going to visit our relatives this weekend.", "Bu hafta oxirida qarindoshlarimizni ko‘rgani boramiz."],
      ["Could I try this jacket in a different size?", "Bu kurtkani boshqa o‘lchamda kiyib ko‘rsam bo‘ladimi?"],
      ["I haven't finished my homework yet.", "Uy vazifamni hali tugatmadim."],
      ["There is a pharmacy across from the station.", "Vokzalning ro‘parasida dorixona bor."]
    ],
    B1: [
      ["I was about to call you when you sent me a message.", "Siz menga xabar yuborganingizda, men qo‘ng‘iroq qilmoqchi edim."],
      ["If the weather stays sunny, we'll have lunch outside.", "Havo ochiq bo‘lib tursa, tushlikni tashqarida qilamiz."],
      ["Could you explain what you mean by “flexible hours”?", "“Moslashuvchan ish vaqti” deganda nimani nazarda tutayotganingizni tushuntira olasizmi?"],
      ["I've lived in this neighborhood since I was a child.", "Bolaligimdan beri shu mahallada yashayman."],
      ["Although the train was delayed, we arrived before the meeting.", "Poyezd kechikkan bo‘lsa-da, uchrashuvdan oldin yetib keldik."]
    ],
    B2: [
      ["The proposal is promising, but we should consider the long-term costs.", "Taklif istiqbolli, ammo uzoq muddatli xarajatlarni ham hisobga olishimiz kerak."],
      ["I would have joined the discussion if I had known it was open to everyone.", "Muhokama hamma uchun ochiq ekanini bilganimda, men ham qo‘shilgan bo‘lardim."],
      ["Could we postpone the launch until the remaining issues have been resolved?", "Qolgan muammolar hal bo‘lguncha ishga tushirishni kechiktirsak bo‘ladimi?"],
      ["What matters most is whether the evidence supports this conclusion.", "Eng muhimi, dalillar ushbu xulosani tasdiqlaydimi-yo‘qmi."],
      ["She adapted quickly to the new role despite the initial uncertainty.", "Dastlabki noaniqliklarga qaramay, u yangi vazifaga tez moslashdi."]
    ],
    C1: [
      ["Had we anticipated the demand, we would have expanded the service sooner.", "Talabni oldindan taxmin qilganimizda, xizmatni ertaroq kengaytirgan bo‘lardik."],
      ["The report draws a distinction between correlation and causation.", "Hisobot korrelyatsiya va sabab-oqibat o‘rtasidagi farqni ko‘rsatadi."],
      ["Far from being a temporary setback, the delay exposed a weakness in our planning.", "Kechikish vaqtinchalik to‘siq bo‘lish u yoqda tursin, rejalashtirishimizdagi zaiflikni ochib berdi."],
      ["I am reluctant to endorse a measure whose consequences remain unclear.", "Oqibatlari hanuz noaniq bo‘lgan chorani qo‘llab-quvvatlashga shoshilmayman."],
      ["The committee's findings should be interpreted in light of several methodological limitations.", "Qo‘mita xulosalarini bir nechta uslubiy cheklovlarni hisobga olgan holda talqin qilish lozim."]
    ],
    C2: [
      ["No sooner had the keynote begun than the fire alarm went off.", "Asosiy ma’ruza boshlanishi bilanoq yong‘in signalizatsiyasi ishga tushdi."],
      ["Her argument is persuasive, not least because it acknowledges its own limitations.", "Uning dalillashi ishontiradi, ayniqsa, o‘z cheklovlarini ham tan olgani uchun."],
      ["Were it not for the timely intervention, the dispute might have escalated.", "O‘z vaqtida aralashilmaganida, nizo yanada keskinlashib ketishi mumkin edi."],
      ["He has a knack for putting complex ideas into plain language.", "U murakkab g‘oyalarni sodda tilda tushuntirishga juda usta."],
      ["The distinction is subtle enough to escape even seasoned observers.", "Bu farq shu qadar nozikki, hatto tajribali kuzatuvchilar ham uni payqamay qolishi mumkin."]
    ]
  },
  it: {
    A2: [
      ["I can't log in to my account; the page keeps refreshing.", "Hisobimga kira olmayapman, sahifa qayta-qayta yangilanmoqda."],
      ["The file is too large to upload.", "Fayl yuklash uchun juda katta."],
      ["Could you show me how to connect to the Wi-Fi?", "Wi-Fi tarmog‘iga qanday ulanishni ko‘rsata olasizmi?"],
      ["I need to save a copy of this document.", "Bu hujjatning nusxasini saqlashim kerak."],
      ["The app works well on my phone.", "Ilova telefonimda yaxshi ishlaydi."]
    ],
    B1: [
      ["The update fixed the login problem, but the search is still slow.", "Yangilanish tizimga kirish muammosini tuzatdi, ammo qidiruv hali ham sekin."],
      ["I couldn't reproduce the error on my computer.", "Xatoni kompyuterimda qayta yuzaga keltira olmadim."],
      ["Please let me know if you need access to the shared folder.", "Umumiy jildga kirish kerak bo‘lsa, menga xabar bering."],
      ["We should back up the database before installing the new version.", "Yangi versiyani o‘rnatishdan oldin ma’lumotlar bazasining zaxira nusxasini olishimiz kerak."],
      ["The instructions are clear, although a few screenshots are missing.", "Ko‘rsatmalar tushunarli, biroq bir nechta skrinshot yetishmayapti."]
    ],
    B2: [
      ["The current design meets our needs, but it may not scale well.", "Amaldagi dizayn ehtiyojlarimizga mos, ammo katta yuklamada yaxshi kengaymasligi mumkin."],
      ["We should cache the results to reduce repeated database queries.", "Ma’lumotlar bazasiga takroriy so‘rovlarni kamaytirish uchun natijalarni keshlashimiz kerak."],
      ["The issue appears only when several users submit the form at once.", "Muammo faqat bir nechta foydalanuvchi bir vaqtda shaklni yuborganda yuzaga keladi."],
      ["Could you review the proposed changes before we merge them?", "O‘zgarishlarni birlashtirishdan oldin taklif qilingan tahrirlarni ko‘rib chiqa olasizmi?"],
      ["The migration should be reversible in case deployment fails.", "Joylashtirish muvaffaqiyatsiz bo‘lsa, migratsiyani ortga qaytarish imkoni bo‘lishi kerak."]
    ],
    C1: [
      ["The root cause was a race condition between two asynchronous processes.", "Asosiy sabab ikki asinxron jarayon o‘rtasidagi poyga holati edi."],
      ["Rather than masking the error, we should make the failure explicit to users.", "Xatoni yashirish o‘rniga, muammo yuz berganini foydalanuvchiga aniq bildirishimiz kerak."],
      ["This abstraction reduces duplication without obscuring the underlying behavior.", "Bu abstraksiya asosiy xatti-harakatni yashirmasdan takroriy kodni kamaytiradi."],
      ["The performance gains are negligible compared with the added complexity.", "Ishlash tezligidagi yutuq qo‘shilgan murakkablikka nisbatan arzimas."],
      ["We need a reproducible test case before changing the implementation.", "Amalga oshirishni o‘zgartirishdan oldin muammoni takrorlay oladigan test holati kerak."]
    ],
    C2: [
      ["The apparent simplicity of the interface belies the complexity of its state management.", "Interfeysning ko‘rinishdagi soddaligi uning holatini boshqarishdagi murakkablikni yashiradi."],
      ["Any optimization is moot if it compromises the integrity of persisted data.", "Saqlanadigan ma’lumotlar yaxlitligiga putur yetsa, har qanday optimallashtirishning qadri qolmaydi."],
      ["The patch is backward-compatible, insofar as it preserves the existing public contract.", "Yamoq mavjud ochiq interfeys shartnomasini saqlagani darajasida oldingi versiyalar bilan mos."],
      ["We deferred the refactor lest it introduce risk ahead of the release.", "Reliz arafasida xavf tug‘dirmasligi uchun qayta tuzishni keyinga qoldirdik."],
      ["The logs are inconclusive; they neither corroborate nor rule out the hypothesis.", "Jurnallar qat’iy xulosa bermaydi: ular taxminni na tasdiqlaydi, na inkor etadi."]
    ]
  },
  tr: {
    A2: [
      ["Genellikle kahvaltımı evde yaparım.", "Odatda nonushtani uyda qilaman."],
      ["Bu hafta sonu arkadaşlarımızı ziyaret edeceğiz.", "Bu hafta oxirida do‘stlarimizni ko‘rgani boramiz."],
      ["Saat kaçta buluşabiliriz?", "Soat nechada uchrashishimiz mumkin?"],
      ["Bu ayakkabıları başka bir numarada deneyebilir miyim?", "Bu oyoq kiyimni boshqa o‘lchamda kiyib ko‘rsam bo‘ladimi?"],
      ["Eczane sokağın sonunda, bankanın yanında.", "Dorixona ko‘chaning oxirida, bank yonida."]
    ],
    B1: [
      ["İşe giderken genellikle podcast dinliyorum.", "Ishga ketayotganda odatda podkast tinglayman."],
      ["Toplantı beklediğimizden uzun sürdüğü için otobüsü kaçırdık.", "Uchrashuv kutilganidan uzoq davom etgani uchun avtobusga ulgurmadik."],
      ["Yeni komşumuz taşınırken ona yardım ettik.", "Yangi qo‘shnimiz ko‘chib kelayotganda unga yordam berdik."],
      ["Bu tarifi daha önce denemiş miydiniz?", "Bu retseptni avval sinab ko‘rganmidingiz?"],
      ["Yağmur yağmasına rağmen yürüyüşe çıkmaya karar verdik.", "Yomg‘ir yog‘ayotganiga qaramay, sayrga chiqishga qaror qildik."]
    ],
    B2: [
      ["Bu karar kısa vadede kolaylık sağlasa da uzun vadeli sonuçlarını değerlendirmeliyiz.", "Bu qaror qisqa muddatda qulaylik bersa-da, uzoq muddatli oqibatlarini baholashimiz kerak."],
      ["Önerinizin uygulanabilir olduğunu düşünüyorum, ancak bütçeyi yeniden gözden geçirmeliyiz.", "Taklifingizni amalga oshirish mumkin deb o‘ylayman, ammo budjetni qayta ko‘rib chiqishimiz kerak."],
      ["Sorun çözülmüş gibi görünse de aynı hatanın tekrarlanmaması için önlem almalıyız.", "Muammo hal bo‘lgandek ko‘rinsa-da, xato takrorlanmasligi uchun chora ko‘rishimiz kerak."],
      ["Toplantıya katılamayacağımı önceden bildirdiğim hâlde davet almaya devam ettim.", "Uchrashuvda qatnasha olmasligimni oldindan aytgan bo‘lsam-da, takliflar kelishda davom etdi."],
      ["Bu yaklaşım, farklı ihtiyaçları olan kullanıcılar için daha esnek bir çözüm sunuyor.", "Bu yondashuv turli ehtiyojlarga ega foydalanuvchilar uchun moslashuvchanroq yechim taklif qiladi."]
    ],
    C1: [
      ["Bu iddianın ikna edici olabilmesi için daha kapsamlı kanıtlarla desteklenmesi gerekir.", "Bu da’vo ishontirishi uchun uni yanada keng qamrovli dalillar bilan asoslash kerak."],
      ["Kararın sonuçları, ilk bakışta sanıldığından çok daha geniş bir kesimi etkileyebilir.", "Qaror oqibatlari, dastlab ko‘ringanidan ancha kengroq qatlamga ta’sir qilishi mumkin."],
      ["Veriler dikkatle incelendiğinde, iki değişken arasında doğrudan bir bağ olmadığı anlaşılıyor.", "Ma’lumotlar sinchiklab ko‘rilganda, ikki o‘zgaruvchi o‘rtasida bevosita bog‘liqlik yo‘qligi ayon bo‘ladi."],
      ["Bu düzenleme yürürlüğe girmeden önce ilgili tarafların görüşleri alınmalıdır.", "Ushbu qoida kuchga kirishidan oldin tegishli tomonlarning fikrlari olinishi kerak."],
      ["İlk izlenimin aksine, araştırmanın sonuçları oldukça sınırlı bir örnekleme dayanıyor.", "Dastlabki taassurotdan farqli ravishda, tadqiqot natijalari ancha cheklangan tanlanmaga asoslangan."]
    ],
    C2: [
      ["Ne var ki, bu çıkarımın dayandığı varsayımlar sorgulanmadan kabul edilemez.", "Biroq bu xulosa tayanadigan taxminlarni shubha ostiga olmasdan qabul qilib bo‘lmaydi."],
      ["Konuşmacı, eleştirileri savuşturmak yerine onları tartışmanın merkezine yerleştirdi.", "Notiq tanqidlarni chetlab o‘tish o‘rniga, ularni muhokamaning markaziga olib chiqdi."],
      ["İşin püf noktası, hız kazanırken denetim mekanizmalarını devre dışı bırakmamaktır.", "Eng nozik jihati — tezlikni oshirayotib, nazorat mexanizmlarini chetlab o‘tmaslik."],
      ["Bu ayrım, uzman olmayan bir gözlemcinin kolayca gözünden kaçabilir.", "Bu farq mutaxassis bo‘lmagan kuzatuvchining ko‘zidan osonlikcha chetda qolishi mumkin."],
      ["Geriye dönüp bakıldığında, küçük görünen bu değişiklik belirleyici bir dönüm noktası olmuş.", "Orqaga qaralganda, arzimas ko‘ringan bu o‘zgarish hal qiluvchi burilish nuqtasi bo‘lgan ekan."]
    ]
  },
  ru: {
    A2: [
      ["Обычно я покупаю продукты после работы.", "Odatda ishdan keyin oziq-ovqat xarid qilaman."],
      ["В эти выходные мы поедем к родственникам.", "Bu dam olish kunlari qarindoshlarimiznikiga boramiz."],
      ["Можно примерить эту куртку на размер больше?", "Bu kurtkani bir o‘lcham kattasiga kiyib ko‘rsam bo‘ladimi?"],
      ["Я ещё не закончил домашнее задание.", "Uy vazifamni hali tugatmadim."],
      ["Аптека находится напротив остановки.", "Dorixona bekatning ro‘parasida joylashgan."]
    ],
    B1: [
      ["Когда ты написал мне, я как раз собирался тебе позвонить.", "Sen menga yozganingda, men aynan senga qo‘ng‘iroq qilmoqchi edim."],
      ["Если погода останется хорошей, мы пообедаем на улице.", "Havo yaxshi bo‘lib tursa, tushlikni tashqarida qilamiz."],
      ["Не могли бы вы объяснить, что вы имеете в виду под гибким графиком?", "Moslashuvchan ish jadvali deganda nimani nazarda tutayotganingizni tushuntirib bera olasizmi?"],
      ["Я живу в этом районе с самого детства.", "Bolaligimdan beri shu tumanda yashayman."],
      ["Хотя поезд опоздал, мы приехали до начала встречи.", "Poyezd kechikkan bo‘lsa-da, uchrashuv boshlanishidan oldin yetib keldik."]
    ],
    B2: [
      ["Предложение выглядит перспективным, однако нужно учесть долгосрочные расходы.", "Taklif istiqbolli ko‘rinadi, biroq uzoq muddatli xarajatlarni hisobga olish kerak."],
      ["Я бы присоединился к обсуждению, если бы знал, что оно открыто для всех.", "Muhokama hamma uchun ochiq ekanini bilganimda, unga qo‘shilgan bo‘lardim."],
      ["Можем ли мы отложить запуск, пока не решим оставшиеся проблемы?", "Qolgan muammolarni hal qilmagunimizcha ishga tushirishni kechiktirsak bo‘ladimi?"],
      ["Важнее всего понять, подтверждают ли доказательства этот вывод.", "Eng muhimi, dalillar ushbu xulosani tasdiqlashini aniqlash."],
      ["Несмотря на первоначальную неопределённость, она быстро освоилась в новой роли.", "Dastlabki noaniqliklarga qaramay, u yangi vazifaga tez moslashdi."]
    ],
    C1: [
      ["Если бы мы заранее предвидели спрос, то расширили бы услугу раньше.", "Talabni oldindan ko‘ra olganimizda, xizmatni ertaroq kengaytirgan bo‘lardik."],
      ["В докладе проводится различие между корреляцией и причинно-следственной связью.", "Ma’ruzada korrelyatsiya va sabab-oqibat bog‘liqligi o‘rtasida farq ko‘rsatiladi."],
      ["Задержка оказалась не временной неудачей, а выявила слабые места в планировании.", "Kechikish vaqtinchalik muvaffaqiyatsizlik bo‘lib qolmay, rejalashtirishdagi zaif jihatlarni ochdi."],
      ["Я не склонен поддерживать меру, последствия которой до сих пор неясны.", "Oqibatlari hanuz noaniq bo‘lgan chorani qo‘llab-quvvatlashga moyil emasman."],
      ["Выводы комиссии следует рассматривать с учётом ряда методологических ограничений.", "Komissiya xulosalarini bir qator uslubiy cheklovlarni hisobga olgan holda ko‘rib chiqish lozim."]
    ],
    C2: [
      ["Едва начался доклад, как сработала пожарная сигнализация.", "Ma’ruza boshlanishi bilanoq yong‘in signalizatsiyasi ishga tushdi."],
      ["Её доводы убедительны, в частности потому, что она признаёт их ограничения.", "Uning dalillari ishontiradi, xususan, u ularning cheklovlarini tan olgani uchun."],
      ["Не вмешайся они вовремя, спор мог бы перерасти в серьёзный конфликт.", "Ular o‘z vaqtida aralashmaganida, bahs jiddiy nizoga aylanib ketishi mumkin edi."],
      ["Он умеет излагать сложные мысли простым и понятным языком.", "U murakkab fikrlarni sodda va tushunarli tilda bayon qila oladi."],
      ["Разница настолько тонкая, что её могут не заметить даже опытные наблюдатели.", "Farq shu qadar nozikki, uni hatto tajribali kuzatuvchilar ham sezmay qolishi mumkin."]
    ]
  },
  ko: {
    A2: [
      ["저는 보통 집에서 아침을 먹어요.", "Men odatda nonushtani uyda qilaman."],
      ["이번 주말에 친구들을 만나러 갈 거예요.", "Bu hafta oxirida do‘stlarim bilan uchrashgani boraman."],
      ["이 옷을 한 치수 큰 것으로 입어 봐도 될까요?", "Bu kiyimni bir o‘lcham kattasini kiyib ko‘rsam bo‘ladimi?"],
      ["아직 숙제를 다 끝내지 못했어요.", "Uy vazifamni hali to‘liq tugatmadim."],
      ["약국은 지하철역 맞은편에 있어요.", "Dorixona metro bekatining ro‘parasida."]
    ],
    B1: [
      ["네가 메시지를 보냈을 때 마침 너에게 전화하려고 했어.", "Sen xabar yuborganingda, aynan senga qo‘ng‘iroq qilmoqchi edim."],
      ["날씨가 계속 좋으면 밖에서 점심을 먹을 거예요.", "Havo yaxshi bo‘lib tursa, tushlikni tashqarida qilamiz."],
      ["‘유연 근무 시간’이 무슨 뜻인지 설명해 주실 수 있나요?", "“Moslashuvchan ish vaqti” nimani anglatishini tushuntirib bera olasizmi?"],
      ["저는 어렸을 때부터 이 동네에서 살았어요.", "Bolaligimdan beri shu mahallada yashayman."],
      ["기차가 늦었지만 회의가 시작되기 전에 도착했어요.", "Poyezd kechikkan bo‘lsa-da, yig‘ilish boshlanishidan oldin yetib keldim."]
    ],
    B2: [
      ["제안은 유망하지만 장기적인 비용도 고려해야 합니다.", "Taklif istiqbolli, ammo uzoq muddatli xarajatlarni ham hisobga olishimiz kerak."],
      ["모두에게 공개된 토론인 줄 알았다면 저도 참여했을 거예요.", "Muhokama hamma uchun ochiqligini bilganimda, men ham qatnashgan bo‘lardim."],
      ["남은 문제가 해결될 때까지 출시를 미룰 수 있을까요?", "Qolgan muammolar hal bo‘lguncha ishga tushirishni kechiktirsak bo‘ladimi?"],
      ["가장 중요한 것은 근거가 이 결론을 뒷받침하는지 여부입니다.", "Eng muhimi, dalillar bu xulosani qo‘llab-quvvatlaydimi-yo‘qmi."],
      ["처음에는 불확실했지만 그녀는 새 역할에 빠르게 적응했습니다.", "Dastlab noaniqlik bo‘lganiga qaramay, u yangi vazifaga tez moslashdi."]
    ],
    C1: [
      ["수요를 미리 예상했더라면 서비스를 더 일찍 확장했을 것입니다.", "Talabni oldindan taxmin qilganimizda, xizmatni ertaroq kengaytirgan bo‘lardik."],
      ["보고서는 상관관계와 인과관계를 구분합니다.", "Hisobot korrelyatsiya va sabab-oqibat munosabatini farqlaydi."],
      ["이번 지연은 일시적인 차질에 그치지 않고 계획의 취약점을 드러냈습니다.", "Bu kechikish vaqtinchalik to‘siq bo‘lib qolmay, rejaning zaif tomonlarini ochib berdi."],
      ["결과가 아직 불분명한 조치를 지지하는 데에는 신중할 수밖에 없습니다.", "Oqibatlari hanuz noaniq chorani qo‘llab-quvvatlashda ehtiyot bo‘lishga majburman."],
      ["위원회의 조사 결과는 몇 가지 방법론적 한계를 고려해 해석해야 합니다.", "Qo‘mita xulosalarini ayrim uslubiy cheklovlarni hisobga olib talqin qilish lozim."]
    ],
    C2: [
      ["기조연설이 시작되자마자 화재 경보가 울렸습니다.", "Asosiy ma’ruza boshlanishi bilanoq yong‘in signalizatsiyasi chalindi."],
      ["그녀의 주장은 스스로의 한계를 인정한다는 점에서 더욱 설득력이 있습니다.", "Uning fikri o‘z cheklovlarini tan olgani jihatidan yanada ishonarli."],
      ["적시에 개입하지 않았더라면 분쟁이 더 심각해졌을지도 모릅니다.", "O‘z vaqtida aralashilmaganida, nizo yanada jiddiylashib ketishi mumkin edi."],
      ["그는 복잡한 생각을 쉬운 말로 풀어내는 데 능숙합니다.", "U murakkab fikrlarni sodda so‘zlar bilan tushuntirishga usta."],
      ["그 차이는 너무 미묘해서 숙련된 관찰자조차 놓칠 수 있습니다.", "Farq shu qadar nozikki, hatto tajribali kuzatuvchi ham payqamay qolishi mumkin."]
    ]
  },
  zh: {
    A2: [
      ["我通常坐公交车去上班。", "Men odatda ishga avtobusda boraman."],
      ["这个周末我们打算去看亲戚。", "Bu hafta oxirida qarindoshlarimizni ko‘rgani borishni rejalashtiryapmiz."],
      ["我可以试试大一号的吗？", "Bir o‘lcham kattasini kiyib ko‘rsam bo‘ladimi?"],
      ["我还没做完作业。", "Uy vazifamni hali tugatmadim."],
      ["药店在车站对面。", "Dorixona bekatning ro‘parasida."]
    ],
    B1: [
      ["你给我发消息的时候，我正准备给你打电话。", "Sen menga xabar yuborganingda, men senga qo‘ng‘iroq qilmoqchi edim."],
      ["如果天气一直这么好，我们就在外面吃午饭。", "Havo shunday yaxshi bo‘lib tursa, tushlikni tashqarida qilamiz."],
      ["你能解释一下“弹性工作时间”是什么意思吗？", "“Moslashuvchan ish vaqti” nimani anglatishini tushuntira olasanmi?"],
      ["我从小就住在这个街区。", "Bolaligimdan beri shu mahallada yashayman."],
      ["虽然火车晚点了，我们还是在会议开始前赶到了。", "Poyezd kechikkan bo‘lsa-da, yig‘ilish boshlanishidan oldin yetib oldik."]
    ],
    B2: [
      ["这个提议很有前景，但我们也应该考虑长期成本。", "Bu taklif istiqbolli, lekin uzoq muddatli xarajatlarni ham hisobga olishimiz kerak."],
      ["如果我知道讨论对所有人开放，我也会参加。", "Muhokama hamma uchun ochiqligini bilganimda, men ham qatnashgan bo‘lardim."],
      ["我们能不能等剩下的问题解决后再上线？", "Qolgan muammolar hal bo‘lgach, ishga tushirsak bo‘ladimi?"],
      ["最重要的是证据是否支持这个结论。", "Eng muhimi, dalillar bu xulosani tasdiqlaydimi-yo‘qmi."],
      ["尽管一开始有些不确定，她很快适应了新的职位。", "Dastlab noaniqlik bo‘lganiga qaramay, u yangi lavozimga tez moslashdi."]
    ],
    C1: [
      ["如果我们事先预料到需求，就会更早扩大服务范围。", "Talabni oldindan taxmin qilganimizda, xizmat ko‘lamini ertaroq kengaytirgan bo‘lardik."],
      ["报告区分了相关性与因果关系。", "Hisobot o‘zaro bog‘liqlik va sabab-oqibat munosabatini farqlaydi."],
      ["这次延误并非暂时的挫折，而是暴露了规划中的薄弱环节。", "Bu kechikish vaqtinchalik muvaffaqiyatsizlik emas, rejalashtirishdagi zaif jihatlarni ochdi."],
      ["对于后果尚不明确的措施，我不愿轻易表示支持。", "Oqibatlari hali aniq bo‘lmagan chorani qo‘llab-quvvatlashga shoshilmayman."],
      ["应结合若干方法论上的局限来解读委员会的调查结果。", "Qo‘mita xulosalarini bir nechta uslubiy cheklovlarni hisobga olgan holda talqin qilish kerak."]
    ],
    C2: [
      ["主旨演讲刚一开始，火警警报就响了。", "Asosiy ma’ruza boshlanishi bilanoq yong‘in signalizatsiyasi chalindi."],
      ["她的论证之所以有说服力，尤其在于她承认了自身的局限。", "Uning dalillashi, ayniqsa o‘z cheklovlarini tan olgani uchun, ishontiradi."],
      ["若非及时介入，这场争端或许早已升级。", "O‘z vaqtida aralashilmaganida, bu nizo allaqachon keskinlashgan bo‘lardi."],
      ["他很擅长把复杂的想法用浅显的语言表达出来。", "U murakkab fikrlarni sodda tilda ifodalashga juda usta."],
      ["这种差异微妙到连经验丰富的观察者也可能忽略。", "Bu farq shu qadar nozikki, hatto tajribali kuzatuvchilar ham e’tibordan chetda qoldirishi mumkin."]
    ]
  }
};

const viewNames = { home: "Bosh sahifa", lessons: "Gaplar bilan dars", videos: "Videolar", quiz: "Test", cert: "Sertifikat" };
const learningStoragePrefix = "lingua-learning-v1-";
const authAccountsKey = "lingua-local-accounts-v1";
const authSessionKey = "lingua-local-session-v1";
const adminContentKey = "lingua-admin-content-v1";
const authIterations = 120000;
let storageKey = "lingua-learning-v1";
let data = loadData();
let adminContent = loadAdminContent();
let authMode = "login";
let currentView = "home";
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let quizQuestions = [];
let toastTimer;

let currentAccountEmail = "";

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    const levels = {};
    Object.keys(languages).forEach(language => {
      levels[language] = saved.levels && cefrLevels.includes(saved.levels[language]) ? saved.levels[language] : "A1";
    });
    return {
      language: languages[saved.language] ? saved.language : "en",
      levels: levels,
      name: typeof saved.name === "string" ? saved.name : "O‘quvchi",
      lessons: saved.lessons && typeof saved.lessons === "object" ? saved.lessons : {},
      bestScores: saved.bestScores && typeof saved.bestScores === "object" ? saved.bestScores : {},
      usage: saved.usage && typeof saved.usage === "object" ? saved.usage : {},
      days: Array.isArray(saved.days) ? saved.days : []
    };
  } catch (error) {
    const levels = {};
    Object.keys(languages).forEach(language => { levels[language] = "A1"; });
    return { language: "en", levels: levels, name: "O‘quvchi", lessons: {}, bestScores: {}, usage: {}, days: [] };
  }
}

function emptyAdminContent() {
  const questions = {};
  const videos = {};
  Object.keys(languages).forEach(language => {
    questions[language] = [];
    videos[language] = [];
  });
  return { questions: questions, videos: videos };
}

function isYouTubeVideoUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return false;
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    if (host === "youtu.be") return url.pathname.length > 1;
    if (host !== "youtube.com" && host !== "m.youtube.com") return false;
    return Boolean(
      (url.pathname === "/watch" && url.searchParams.get("v")) ||
      /^\/(embed|shorts)\/[^/]+/.test(url.pathname)
    );
  } catch (error) {
    return false;
  }
}

function loadAdminContent() {
  const content = emptyAdminContent();
  try {
    const saved = JSON.parse(localStorage.getItem(adminContentKey) || "{}");
    Object.keys(languages).forEach(language => {
      const questions = saved.questions && saved.questions[language];
      if (Array.isArray(questions)) {
        content.questions[language] = questions.filter(item =>
          item && typeof item.id === "string" && typeof item.question === "string" &&
          Array.isArray(item.answers) && item.answers.length === 3 &&
          item.answers.every(answer => typeof answer === "string") &&
          Number.isInteger(item.correct) && item.correct >= 0 && item.correct < 3
        ).map(item => Object.assign({}, item, {
          level: cefrLevels.includes(item.level) ? item.level : "A1"
        }));
      }
      const videos = saved.videos && saved.videos[language];
      if (Array.isArray(videos)) {
        content.videos[language] = videos.filter(item =>
          item && typeof item.id === "string" && typeof item.title === "string" &&
          typeof item.url === "string" && isYouTubeVideoUrl(item.url)
        ).map(item => Object.assign({}, item, {
          level: cefrLevels.includes(item.level) ? item.level : "A1"
        }));
      }
    });
  } catch (error) {
    console.warn("Lingua: admin kontentini yuklab bo‘lmadi.", error);
  }
  return content;
}

function saveAdminContent() {
  try {
    localStorage.setItem(adminContentKey, JSON.stringify(adminContent));
    return true;
  } catch (error) {
    console.error("Lingua: admin kontentini saqlab bo‘lmadi.", error);
    showToast("Kontent saqlanmadi. Brauzer xotirasini tekshiring.");
    return false;
  }
}

// Сохраняет локально для мгновенной работы И отправляет весь прогресс в Supabase
function saveData() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(data));
  } catch (error) {
    console.warn("Lingua: lokal saqlash xatosi", error);
  }

  if (currentAccountEmail) {
    supabaseRequest(
      "lingua_accounts",
      "PATCH",
      {
        name: data.name,
        progress_data: data,
        updated_at: new Date().toISOString()
      },
      `?email=eq.${encodeURIComponent(currentAccountEmail)}`
    ).catch(err => console.warn("Supabase sinxronizatsiya xatosi:", err));
  }
}

function showAuthMessage(message, success) {
  const element = document.getElementById("auth-message");
  element.textContent = message;
  element.classList.toggle("success", Boolean(success));
}

function setAuthMode(mode) {
  authMode = mode;
  const registering = mode === "register";
  document.getElementById("login-tab").classList.toggle("active", !registering);
  document.getElementById("login-tab").setAttribute("aria-selected", String(!registering));
  document.getElementById("register-tab").classList.toggle("active", registering);
  document.getElementById("register-tab").setAttribute("aria-selected", String(registering));
  document.getElementById("name-field").hidden = !registering;
  document.getElementById("confirm-field").hidden = !registering;
  document.getElementById("auth-name").required = registering;
  document.getElementById("auth-confirm").required = registering;
  document.getElementById("auth-password").autocomplete = registering ? "new-password" : "current-password";
  document.getElementById("auth-title").textContent = registering ? "Hisob yarating" : "Xush kelibsiz!";
  document.getElementById("auth-subtitle").textContent = registering
    ? "O‘rganishni boshlash uchun ma’lumotlaringizni kiriting."
    : "Hisobingizga kiring va o‘rganishni davom ettiring.";
  document.getElementById("auth-submit").textContent = registering ? "Ro‘yxatdan o‘tish" : "Kirish";
  document.getElementById("auth-name").value = "";
  document.getElementById("auth-confirm").value = "";
  showAuthMessage("", false);
}

function createSalt() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(password, saltHex) {
  const salt = new Uint8Array(saltHex.match(/.{2}/g).map(value => parseInt(value, 16)));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({
    name: "PBKDF2",
    salt: salt,
    iterations: authIterations,
    hash: "SHA-256"
  }, key, 256);
  return Array.from(new Uint8Array(bits), byte => byte.toString(16).padStart(2, "0")).join("");
}

function hashesMatch(left, right) {
  if (typeof left !== "string" || typeof right !== "string" || left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  return difference === 0;
}

function openAccount(account) {
  currentAccountEmail = account.email;
  storageKey = learningStoragePrefix + encodeURIComponent(account.email);

  if (account.progress_data && typeof account.progress_data === "object" && Object.keys(account.progress_data).length > 0) {
    localStorage.setItem(storageKey, JSON.stringify(account.progress_data));
  }

  data = loadData();
  data.name = account.name;
  saveData();
  document.getElementById("app-shell").classList.add("authenticated");
  document.getElementById("auth-screen").hidden = true;
  render();
}

async function restoreLocalSession() {
  try {
    const email = localStorage.getItem(authSessionKey);
    if (!email) return;
    const rows = await supabaseRequest("lingua_accounts", "GET", null, `?email=eq.${encodeURIComponent(email)}`);
    if (Array.isArray(rows) && rows.length > 0) {
      openAccount(rows[0]);
    } else {
      localStorage.removeItem(authSessionKey);
    }
  } catch (error) {
    console.error("Lingua: Supabase sessiyani tiklab bo‘lmadi.", error);
  }
}

async function submitAuth(event) {
  event.preventDefault();
  showAuthMessage("", false);
  const submit = document.getElementById("auth-submit");
  const email = document.getElementById("auth-email").value.trim().toLowerCase();
  const password = document.getElementById("auth-password").value;
  const name = document.getElementById("auth-name").value.trim();
  submit.disabled = true;
  try {
    const existing = await supabaseRequest("lingua_accounts", "GET", null, `?email=eq.${encodeURIComponent(email)}`);
    let account;

    if (authMode === "register") {
      if (name.length < 2) {
        showAuthMessage("Ismingizni kamida 2 ta harf bilan kiriting.", false);
        return;
      }
      if (password.length < 8) {
        showAuthMessage("Parol kamida 8 ta belgidan iborat bo‘lsin.", false);
        return;
      }
      if (password !== document.getElementById("auth-confirm").value) {
        showAuthMessage("Kiritilgan parollar bir-biriga mos emas.", false);
        return;
      }
      if (Array.isArray(existing) && existing.length > 0) {
        showAuthMessage("Bu email bilan akkaunt mavjud. Kirish bo‘limidan foydalaning.", false);
        return;
      }
      const salt = createSalt();
      const passwordHash = await hashPassword(password, salt);
      const created = await supabaseRequest("lingua_accounts", "POST", {
        email: email,
        name: name,
        salt: salt,
        password_hash: passwordHash,
        progress_data: {}
      });
      if (!Array.isArray(created) || created.length === 0) {
        throw new Error(created?.message || "Supabase yaratish xatosi");
      }
      account = created[0];
    } else {
      account = Array.isArray(existing) ? existing[0] : null;
      if (!account || !hashesMatch(await hashPassword(password, account.salt), account.password_hash)) {
        showAuthMessage("Email yoki parol noto‘g‘ri.", false);
        return;
      }
    }
    localStorage.setItem(authSessionKey, account.email);
    openAccount(account);
  } catch (error) {
    console.error("Lingua: Supabase auth xatosi:", error);
    showAuthMessage("Server bilan bog‘lanib bo‘lmadi. Internetni tekshiring.", false);
  } finally {
    submit.disabled = false;
  }
}

function signOut() {
  currentAccountEmail = "";
  localStorage.removeItem(authSessionKey);
  document.getElementById("app-shell").classList.remove("authenticated");
  document.getElementById("auth-screen").hidden = false;
  document.getElementById("auth-form").reset();
  setAuthMode("login");
}


function currentLevel() {
  const level = data.levels && data.levels[data.language];
  return cefrLevels.includes(level) ? level : "A1";
}
function buildLevelQuiz(sentences) {
  return sentences.map((sentence, index) => {
    const distractors = sentences.filter((item, itemIndex) => itemIndex !== index).slice(0, 2).map(item => item[1]);
    return [`“${sentence[0]}” gapining tarjimasi qaysi?`, [sentence[1]].concat(distractors), 0];
  });
}
function currentLanguage() {
  const language = languages[data.language];
  const level = currentLevel();
  if (level === "A1") return language;
  const sentences = levelContent[data.language][level];
  return Object.assign({}, language, { sentences: sentences, quiz: buildLevelQuiz(sentences) });
}
function learningProgressKey() {
  return data.language + (currentLevel() === "A1" ? "" : "-" + currentLevel());
}
function monthlyScoreKey() {
  return data.language + (currentLevel() === "A1" ? "" : "-" + currentLevel()) + "-" + monthKey();
}
function todayKey() {
  const date = new Date();
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}
function monthKey() { return todayKey().slice(0, 7); }
function langState() {
  const key = learningProgressKey();
  if (!data.lessons[key]) data.lessons[key] = { completed: [], days: {} };
  const state = data.lessons[key];
  if (!Array.isArray(state.completed)) state.completed = [];
  if (!state.days || typeof state.days !== "object") state.days = {};
  return state;
}
function recordStudy() {
  const state = langState();
  state.days[todayKey()] = true;
  if (!data.days.includes(todayKey())) data.days.push(todayKey());
  saveData();
}
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function openAdminModal() {
  renderAdminItems();
  document.getElementById("admin-modal").hidden = false;
  document.getElementById("admin-close").focus();
}
function closeAdminModal() {
  document.getElementById("admin-modal").hidden = true;
  document.getElementById("admin-open").focus();
}
function renderAdminItems() {
  const entries = [];
  Object.keys(languages).forEach(language => {
    adminContent.questions[language].forEach(item => {
      entries.push(`<div class="admin-item"><span class="admin-item-title">Test · ${escapeHTML(languages[language].name)} · ${escapeHTML(item.level)} · ${escapeHTML(item.question)}</span><button class="admin-item-delete" type="button" data-admin-type="question" data-admin-id="${escapeHTML(item.id)}">O‘chirish</button></div>`);
    });
    adminContent.videos[language].forEach(item => {
      entries.push(`<div class="admin-item"><span class="admin-item-title">Video · ${escapeHTML(languages[language].name)} · ${escapeHTML(item.level)} · ${escapeHTML(item.title)}</span><button class="admin-item-delete" type="button" data-admin-type="video" data-admin-id="${escapeHTML(item.id)}">O‘chirish</button></div>`);
    });
  });
  document.getElementById("admin-items-list").innerHTML = entries.length
    ? entries.join("")
    : '<p class="empty-note">Hali admin kontenti qo‘shilmagan.</p>';
}
function updateView(view) {
  currentView = view;
  document.querySelectorAll(".view").forEach(el => el.classList.toggle("active", el.id === view + "-view"));
  document.querySelectorAll(".nav button").forEach(button => button.classList.toggle("active", button.dataset.view === view));
  document.getElementById("crumb").textContent = viewNames[view];
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (view === "quiz") startQuiz();
  if (view === "cert") renderCertificate();
}
function render() {
  const lang = currentLanguage();
  const today = todayKey();
  const state = langState();
  document.getElementById("language").value = data.language;
  document.getElementById("level").value = currentLevel();
  document.getElementById("profile-name").textContent = data.name;
  document.getElementById("greeting-name").textContent = data.name;
  document.getElementById("avatar").textContent = (data.name.trim()[0] || "O").toUpperCase();
  document.getElementById("hero-flag").textContent = lang.flag;
  document.getElementById("hero-language").textContent = lang.name;
  document.getElementById("hero-level").textContent = currentLevel();
  document.getElementById("home-phrase").textContent = lang.sentences[0][0];
  document.getElementById("home-translation").textContent = lang.sentences[0][1];
  const todayCount = state.days[today] ? Math.min(5, Number(state.days[today + "-count"] || 1)) : 0;
  document.getElementById("today-count").textContent = todayCount;
  document.getElementById("daily-progress").style.width = Math.min(100, todayCount * 20) + "%";
  document.getElementById("goal-percent").textContent = Math.min(100, todayCount * 20) + "%";
  document.getElementById("total-count").textContent = state.completed.length;
  document.getElementById("ai-minutes").textContent = (data.usage[data.language] || 0) + " marta";
  document.getElementById("streak-count").textContent = calculateStreak(state.days) + " kun";
  document.getElementById("home-lesson-title").textContent = (data.language === "en" ? "Tanishuv va salomlashish" : lang.name + "da tanishuv va salomlashish") + " · " + currentLevel();
  document.getElementById("ai-note").hidden = true;
  renderLessons();
  renderVideos();
  renderCertificate();
  if (currentView === "quiz") renderQuestion();
}
function calculateStreak(days) {
  let count = 0;
  const date = new Date();
  while (true) {
    const key = [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
    if (!days[key]) break;
    count += 1;
    date.setDate(date.getDate() - 1);
  }
  return count;
}
function renderLessons() {
  const list = document.getElementById("sentence-list");
  const lang = currentLanguage();
  const state = langState();
  list.innerHTML = lang.sentences.map((sentence, index) => {
    const done = Boolean(state.days[monthKey() + "-lesson-" + index]);
    return `<article class="card sentence-item">
      <div class="phrase-top"><div><span class="phrase-label">GAP ${index + 1} · ${done ? "BAJARILDI ✓" : "YANGI IBORA"}</span><div class="phrase-original">${escapeHTML(sentence[0])}</div><p class="phrase-translation">${escapeHTML(sentence[1])}</p></div>
      <button class="sound-button speak-button" data-index="${index}" aria-label="Gapni eshitish">🔊</button></div>
      <div class="phrase-actions"><button class="${done ? "outline-button" : "primary-button"} complete-lesson" data-index="${index}" ${done ? "disabled" : ""}>${done ? "Bajarildi ✓" : "Darsni tugatdim"}</button><button class="outline-button speak-button" data-index="${index}">Tinglash</button></div>
    </article>`;
  }).join("");
}
function renderVideos() {
  const lang = currentLanguage();
  const level = currentLevel();
  const topics = lang.video;
  const icons = ["👋", "🧳", "☕", "🎧"];
  const builtInVideos = topics.map((topic, index) => {
    const query = encodeURIComponent(topic + " " + lang.native + " " + level);
    return `<article class="card video-card"><div class="video-art" aria-hidden="true">${icons[index]}</div><div class="video-info"><h3>${escapeHTML(topic)}</h3><p>${lang.name} · ${level}</p><a class="outline-button" href="https://www.youtube.com/results?search_query=${query}" target="_blank" rel="noopener noreferrer">YouTube’da ko‘rish ↗</a></div></article>`;
  }).join("");
  const addedVideos = adminContent.videos[data.language].filter(video => video.level === level).map(video =>
    `<article class="card video-card"><div class="video-art" aria-hidden="true">▶️</div><div class="video-info"><h3>${escapeHTML(video.title)}</h3><p>${lang.name} · ${level} · Dars videosi</p><a class="outline-button" href="${escapeHTML(video.url)}" target="_blank" rel="noopener noreferrer">YouTube’da ko‘rish ↗</a></div></article>`
  ).join("");
  document.getElementById("video-grid").innerHTML = builtInVideos + addedVideos;
}
function renderCertificate() {
  const lang = currentLanguage();
  const cert = lang.cert;
  const state = langState();
  const monthLessons = state.completed.filter(index => state.days[monthKey() + "-lesson-" + index]);
  const monthCount = monthLessons.length;
  const score = data.bestScores[monthlyScoreKey()] || 0;
  const unlocked = monthCount >= 5 && score >= 80;
  document.getElementById("lesson-progress").textContent = monthCount;
  document.getElementById("lesson-progress-bar").style.width = Math.min(100, monthCount * 20) + "%";
  document.getElementById("best-score").textContent = score ? score + "%" : "Hali topshirilmagan";
  document.getElementById("cert-status").textContent = unlocked
    ? "Tabriklaymiz! Oylik sertifikatingiz tayyor."
    : "Sertifikat uchun " + Math.max(0, 5 - monthCount) + " ta dars va kamida 80% test natijasi kerak.";
  document.getElementById("cert-title").textContent = cert[0];
  document.getElementById("cert-intro").textContent = cert[1];
  document.getElementById("cert-body").textContent = cert[2];
  document.getElementById("cert-language").textContent = cert[4] + " · " + currentLevel();
  document.getElementById("cert-date").textContent = cert[3] + ": " + new Date().toLocaleDateString(data.language === "zh" ? "zh-CN" : data.language === "ko" ? "ko-KR" : data.language === "ru" ? "ru-RU" : data.language === "tr" ? "tr-TR" : "en-GB", { year: "numeric", month: "long", day: "numeric" });
  document.getElementById("print-certificate").disabled = !unlocked;
  document.getElementById("student-name").value = data.name;
}
function markLesson(index) {
  const state = langState();
  if (state.days[monthKey() + "-lesson-" + index]) return;
  if (!state.completed.includes(index)) state.completed.push(index);
  recordStudy();
  state.days[monthKey() + "-lesson-" + index] = true;
  state.days[todayKey() + "-count"] = Math.min(5, Number(state.days[todayKey() + "-count"] || 0) + 1);
  saveData();
  render();
  showToast("Dars bajarildi — ajoyib! 🎉");
}
function speak(index) {
  if (!("speechSynthesis" in window)) {
    showToast("Bu brauzer ovoz chiqarib o‘qishni qo‘llab-quvvatlamaydi.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(currentLanguage().sentences[index][0]);
  utterance.lang = currentLanguage().voice;
  window.speechSynthesis.speak(utterance);
}
function startQuiz() {
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;
  const addedQuestions = adminContent.questions[data.language].filter(question => question.level === currentLevel()).map(question =>
    [question.question, question.answers, question.correct]
  );
  quizQuestions = currentLanguage().quiz.concat(addedQuestions).map(question => {
    const answers = question[1].map((text, index) => ({ text: text, correct: index === question[2] }));
    for (let index = answers.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [answers[index], answers[swapIndex]] = [answers[swapIndex], answers[index]];
    }
    return [question[0], answers.map(answer => answer.text), answers.findIndex(answer => answer.correct)];
  });
  document.getElementById("quiz-next").hidden = true;
  renderQuestion();
}
function renderQuestion() {
  const questions = quizQuestions;
  if (quizIndex >= questions.length) {
    const score = Math.round(quizScore / questions.length * 100);
    const scoreKey = monthlyScoreKey();
    data.bestScores[scoreKey] = Math.max(data.bestScores[scoreKey] || 0, score);
    saveData();
    document.getElementById("question-count").textContent = "Test yakunlandi";
    document.getElementById("quiz-score").textContent = "Natija: " + score + "%";
    document.getElementById("quiz-progress").style.width = "100%";
    document.getElementById("quiz-question").textContent = score >= 80 ? "Ajoyib natija! 🎉 Sertifikat maqsadingizga yaqinlashdingiz." : "Yaxshi urinish! Gaplarni takrorlab, testni yana topshiring.";
    document.getElementById("answer-list").innerHTML = "";
    document.getElementById("quiz-feedback").textContent = score >= 80 ? "Testdan " + score + "% oldingiz." : "Sertifikat uchun kamida 80% kerak. Qayta urinib ko‘ring!";
    const next = document.getElementById("quiz-next");
    next.textContent = "Testni qayta topshirish ↻";
    next.hidden = false;
    next.dataset.restart = "true";
    renderCertificate();
    return;
  }
  const question = questions[quizIndex];
  document.getElementById("question-count").textContent = "Savol " + (quizIndex + 1) + " / " + questions.length;
  document.getElementById("quiz-score").textContent = "To‘g‘ri: " + quizScore;
  document.getElementById("quiz-progress").style.width = (quizIndex / questions.length * 100) + "%";
  document.getElementById("quiz-question").textContent = question[0];
  document.getElementById("quiz-feedback").textContent = "";
  document.getElementById("quiz-next").hidden = true;
  document.getElementById("quiz-next").dataset.restart = "false";
  quizAnswered = false;
  document.getElementById("answer-list").innerHTML = question[1].map((answer, index) => `<button class="answer-option" data-answer="${index}">${escapeHTML(answer)}</button>`).join("");
}
function answerQuestion(index) {
  if (quizAnswered) return;
  quizAnswered = true;
  const correct = quizQuestions[quizIndex][2];
  const buttons = Array.from(document.querySelectorAll(".answer-option"));
  buttons.forEach((button, buttonIndex) => {
    if (buttonIndex === correct) button.classList.add("correct");
    else if (buttonIndex === index) button.classList.add("incorrect");
    button.disabled = true;
  });
  if (index === correct) {
    quizScore += 1;
    document.getElementById("quiz-feedback").textContent = "To‘g‘ri javob! Barakalla. ✓";
  } else {
    document.getElementById("quiz-feedback").textContent = "Bu safar xato. To‘g‘ri javob yashil rangda ko‘rsatildi.";
  }
  document.getElementById("quiz-score").textContent = "To‘g‘ri: " + quizScore;
  recordStudy();
  const next = document.getElementById("quiz-next");
  next.hidden = false;
  next.textContent = quizIndex === quizQuestions.length - 1 ? "Natijani ko‘rish →" : "Keyingi savol →";
}

document.getElementById("admin-open").addEventListener("click", openAdminModal);
document.getElementById("admin-close").addEventListener("click", closeAdminModal);
document.getElementById("admin-modal").addEventListener("click", event => {
  if (event.target.id === "admin-modal") closeAdminModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !document.getElementById("admin-modal").hidden) closeAdminModal();
});
document.getElementById("admin-question-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const fields = new FormData(form);
  const language = fields.get("language");
  const level = fields.get("level");
  const question = String(fields.get("question")).trim();
  const answers = [fields.get("answer1"), fields.get("answer2"), fields.get("answer3")].map(answer => String(answer).trim());
  if (!languages[language] || !cefrLevels.includes(level) || !question || answers.some(answer => !answer)) {
    showToast("Til, daraja, savol va uchta javobni to‘liq kiriting.");
    return;
  }
  const previous = adminContent;
  const questions = Object.assign({}, adminContent.questions);
  questions[language] = questions[language].concat({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    level: level,
    question: question,
    answers: answers,
    correct: Number(fields.get("correct"))
  });
  adminContent = { questions: questions, videos: adminContent.videos };
  if (!saveAdminContent()) {
    adminContent = previous;
    return;
  }
  form.reset();
  renderAdminItems();
  showToast("Test savoli qo‘shildi.");
});
document.getElementById("admin-video-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const fields = new FormData(form);
  const language = fields.get("language");
  const level = fields.get("level");
  const title = String(fields.get("title")).trim();
  const url = String(fields.get("url")).trim();
  if (!languages[language] || !cefrLevels.includes(level) || !title || !isYouTubeVideoUrl(url)) {
    showToast("Til, daraja va nomni kiriting, YouTube video havolasidan foydalaning.");
    return;
  }
  const previous = adminContent;
  const videos = Object.assign({}, adminContent.videos);
  videos[language] = videos[language].concat({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    level: level,
    title: title,
    url: url
  });
  adminContent = { questions: adminContent.questions, videos: videos };
  if (!saveAdminContent()) {
    adminContent = previous;
    return;
  }
  form.reset();
  renderAdminItems();
  renderVideos();
  showToast("Dars videosi qo‘shildi.");
});
document.getElementById("admin-items-list").addEventListener("click", event => {
  const button = event.target.closest("[data-admin-type]");
  if (!button) return;
  const previous = adminContent;
  const questions = Object.assign({}, adminContent.questions);
  const videos = Object.assign({}, adminContent.videos);
  const collection = button.dataset.adminType === "question" ? questions : videos;
  Object.keys(languages).forEach(language => {
    collection[language] = collection[language].filter(item => item.id !== button.dataset.adminId);
  });
  adminContent = { questions: questions, videos: videos };
  if (!saveAdminContent()) {
    adminContent = previous;
    return;
  }
  renderAdminItems();
  renderVideos();
  showToast("Kontent o‘chirildi.");
});

let leftPageDuringQuiz = false;
document.addEventListener("visibilitychange", () => {
  if (document.hidden && currentView === "quiz" && quizQuestions.length && quizIndex < quizQuestions.length) {
    leftPageDuringQuiz = true;
  } else if (!document.hidden && leftPageDuringQuiz) {
    leftPageDuringQuiz = false;
    showToast("Sahifadan chiqish aniqlandi. ChatGPT ishlatilganini aniqlab bo‘lmaydi.");
  }
});

document.querySelectorAll(".nav button").forEach(button => button.addEventListener("click", () => updateView(button.dataset.view)));
document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => updateView(button.dataset.go)));
document.getElementById("language").addEventListener("change", event => {
  data.language = event.target.value;
  saveData();
  render();
  if (currentView === "quiz") startQuiz();
});
document.getElementById("level").addEventListener("change", event => {
  data.levels[data.language] = event.target.value;
  saveData();
  render();
  if (currentView === "quiz") startQuiz();
});
document.getElementById("home-speak").addEventListener("click", () => speak(0));
document.getElementById("home-learn").addEventListener("click", () => {
  const state = langState();
  const next = currentLanguage().sentences.findIndex((sentence, index) => !state.days[monthKey() + "-lesson-" + index]);
  if (next === -1) showToast("Bu oy uchun barcha darslar bajarildi. Zo‘r!");
  else markLesson(next);
});
document.getElementById("sentence-list").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const index = Number(button.dataset.index);
  if (button.classList.contains("speak-button")) speak(index);
  if (button.classList.contains("complete-lesson")) markLesson(index);
});
document.getElementById("ai-coach").addEventListener("click", () => {
  const lang = currentLanguage();
  const note = document.getElementById("ai-note");
  note.innerHTML = "<strong>AI murabbiy · demo:</strong> “" + escapeHTML(lang.sentences[0][0]) + "” — " + escapeHTML(lang.sentences[0][1]) + " Gapni tinglang va ovoz chiqarib takrorlang. Bu izoh avtomatik demo, tashqi AI xizmatiga ulanmagan.";
  note.hidden = false;
  data.usage[data.language] = (data.usage[data.language] || 0) + 1;
  recordStudy();
  render();
  document.getElementById("ai-note").hidden = false;
  showToast("Mashq faolligi ushbu qurilmada qayd etildi.");
});
document.getElementById("answer-list").addEventListener("click", event => {
  const button = event.target.closest(".answer-option");
  if (button) answerQuestion(Number(button.dataset.answer));
});
document.getElementById("quiz-next").addEventListener("click", event => {
  if (event.currentTarget.dataset.restart === "true") startQuiz();
  else { quizIndex += 1; renderQuestion(); }
});
document.getElementById("student-name").addEventListener("input", event => {
  data.name = event.target.value;
  document.getElementById("profile-name").textContent = data.name || "O‘quvchi";
  document.getElementById("greeting-name").textContent = data.name || "O‘quvchi";
  document.getElementById("avatar").textContent = (data.name.trim()[0] || "O").toUpperCase();
  saveData();
  try {
    const email = localStorage.getItem(authSessionKey);
    const accounts = readLocalAccounts();
    const account = accounts.find(item => item.email === email);
    if (account) {
      account.name = data.name || "O‘quvchi";
      writeLocalAccounts(accounts);
    }
  } catch (error) {
    console.error("Lingua: akkaunt nomini yangilab bo‘lmadi.", error);
    showToast("Ism akkauntga saqlanmadi.");
  }
});
document.getElementById("print-certificate").addEventListener("click", () => window.print());
document.getElementById("login-tab").addEventListener("click", () => setAuthMode("login"));
document.getElementById("register-tab").addEventListener("click", () => setAuthMode("register"));
document.getElementById("auth-form").addEventListener("submit", submitAuth);
document.getElementById("logout-button").addEventListener("click", signOut);
document.getElementById("toggle-password").addEventListener("click", event => {
  const input = document.getElementById("auth-password");
  input.type = input.type === "password" ? "text" : "password";
  event.currentTarget.textContent = input.type === "password" ? "Ko‘rsatish" : "Yashirish";
});
document.getElementById("toggle-confirm").addEventListener("click", event => {
  const input = document.getElementById("auth-confirm");
  input.type = input.type === "password" ? "text" : "password";
  event.currentTarget.textContent = input.type === "password" ? "Ko‘rsatish" : "Yashirish";
});
render();
restoreLocalSession();


/* ============================================================
   LANDING ⇄ AUTH ⇄ APP o‘tishlari
   ============================================================ */
(function () {
  const landing = document.getElementById('landing');
  const authScreen = document.getElementById('auth-screen');
  const appShell = document.getElementById('app-shell');

  function showLanding() {
    landing.hidden = false;
    authScreen.hidden = true;
    document.body.classList.add('on-landing');
    window.scrollTo(0, 0);
  }
  function showAuth(mode) {
    landing.hidden = true;
    authScreen.hidden = false;
    document.body.classList.remove('on-landing');
    if (mode) setAuthMode(mode);
    window.scrollTo(0, 0);
    const email = document.getElementById('auth-email');
    if (email) email.focus({ preventScroll: true });
  }

  // Landingdagi barcha "Bepul boshlash / Kirish / Platformaga o‘tish" tugmalari
  document.querySelectorAll('[data-open-auth]').forEach((el) => {
    el.addEventListener('click', (e) => { e.preventDefault(); showAuth('register'); });
  });
  // "Kirish" (nav) — login oynasini ochadi
  const navLogin = document.querySelector('#landing nav [data-open-auth]');
  if (navLogin) navLogin.addEventListener('click', (e) => { e.stopImmediatePropagation(); showAuth('login'); }, true);

  document.getElementById('auth-back').addEventListener('click', showLanding);

  // Kirgandan keyin landing yashirinadi (openAccount ichidan keyin kuzatamiz)
  new MutationObserver(() => {
    if (appShell.classList.contains('authenticated')) {
      landing.hidden = true;
      document.body.classList.remove('on-landing');
    } else if (authScreen.hidden && landing.hidden) {
      showLanding(); // chiqib ketganda — landingga qaytadi
    }
  }).observe(appShell, { attributes: true, attributeFilter: ['class'] });

  // Avval kirgan foydalanuvchi bo‘lsa, landing ko‘rinmasin
  try {
    if (localStorage.getItem(authSessionKey)) {
      landing.hidden = true;
      document.body.classList.remove('on-landing');
    }
  } catch (e) {}

  // Pufakchalar
  const box = document.getElementById('bubbles');
  for (let i = 0; i < 12; i++) {
    const d = document.createElement('div');
    const s = 20 + Math.random() * 70;
    d.className = 'b';
    d.style.cssText =
      `width:${s}px;height:${s}px;left:${Math.random() * 100}%;` +
      `animation-duration:${8 + Math.random() * 12}s;animation-delay:-${Math.random() * 14}s`;
    box.appendChild(d);
  }

  // Scroll qilganda elementlar paydo bo‘lishi
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('#landing .rev').forEach((el) => io.observe(el));
})();
