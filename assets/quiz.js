(() => {
  const questions = [
    {
      q: 'IATA ile ICAO havalimanı kodu arasındaki temel fark hangisidir?',
      options: ['IATA 3 karakterli, ICAO 4 harfli konum göstergesidir', 'IATA ülke kodudur, ICAO şehir kodudur', 'İkisi tamamen aynıdır', 'ICAO yalnızca bilette kullanılır'],
      answer: 0,
      note: 'Yolcu tarafında IATA kodları daha görünürdür; ICAO location indicator operasyon ve uçuş planlamasında kullanılır.'
    },
    {
      q: '“Stolen blank document” hangi sahtecilik başlığına girer?',
      options: ['Belgenin gerçek boş formunun ele geçirilip yetkisiz doldurulması', 'Sadece fotoğrafın çizilmesi', 'Geçerli pasaportun süresinin dolması', 'Biniş kartının kaybolması'],
      answer: 0,
      note: 'Eğitim çizelgesindeki sahtecilik türleri arasında counterfeit, altered, stolen-blank ve impostor bulunuyor.'
    },
    {
      q: 'Bir belge kontrolünde ilk bakılması gereken en temel şeylerden biri hangisidir?',
      options: ['Belgenin türü, düzenleyen ülke ve geçerlilik durumu', 'Yolcunun kıyafet rengi', 'Valizin markası', 'Koltuk numarası'],
      answer: 0,
      note: 'Kontrol belge ve seyahat gereklilikleri üzerinden yapılmalı; ilgisiz kişisel özellikler karar ölçütü değildir.'
    },
    {
      q: 'Mülteci seyahat belgesi için hangi yaklaşım doğrudur?',
      options: ['Pasaportla aynı kabul edilip hiçbir kontrol yapılmaz', 'Belgenin kendisi ve rota için vize/transit koşulları ayrıca doğrulanır', 'Her ülkede otomatik vizesiz giriş sağlar', 'Sadece deniz yolculuğunda geçerlidir'],
      answer: 1,
      note: 'Seyahat belgesinin varlığı, her varış veya transit ülkesi için otomatik giriş hakkı anlamına gelmez.'
    },
    {
      q: 'Schengen kısa kalış hesaplamasında temel ifade hangisidir?',
      options: ['30 gün / 90 gün', '90 gün / herhangi bir 180 günlük dönem', '180 gün / bir takvim yılı', 'Sınırsız kalış'],
      answer: 1,
      note: 'Kısa kalış kuralı genel olarak 90 gün / herhangi bir 180 günlük dönem mantığıyla değerlendirilir; kişinin statüsü ve belgesi ayrıca kontrol edilir.'
    },
    {
      q: '2026 itibarıyla Schengen dış sınırlarında kısa süreli non-EU yolcular için önemli dijital sistem hangisidir?',
      options: ['EES', 'PNR sadece', 'ISO 3166', 'DGR'],
      answer: 0,
      note: 'Entry/Exit System (EES) 2026 itibarıyla Schengen dış sınırlarında elektronik giriş/çıkış kayıtlarının merkezinde.'
    },
    {
      q: 'UK seyahatinde güncel kontrol mantığı için hangisi en güvenli yaklaşımdır?',
      options: ['Herkesin aynı belgeye ihtiyacı olduğunu varsaymak', 'Milliyet, seyahat amacı, transit şekli ve dijital izin/visa durumunu güncel resmî kaynaktan kontrol etmek', 'Sadece biniş kartına bakmak', 'Pasaport rengine göre karar vermek'],
      answer: 1,
      note: 'UK gereklilikleri milliyet ve seyahat senaryosuna göre değişir; ETA, vize veya mevcut göçmenlik statüsü gibi unsurlar güncel olarak kontrol edilmelidir.'
    },
    {
      q: 'Boarding card üzerinde operasyonel olarak hangi bilgi seti beklenir?',
      options: ['Uçuş, tarih, rota, gate/seat gibi uçuşa ait bilgiler', 'Sadece yolcunun doğum yeri', 'Sadece pasaport seri numarası', 'Vize güvenlik özellikleri'],
      answer: 0,
      note: 'Biniş kartı uçuş ve boarding işlemi için gereken temel verileri taşır; pasaport veya vizenin yerine geçmez.'
    },
    {
      q: 'Impostor vakası en iyi nasıl tanımlanır?',
      options: ['Belge gerçek olabilir fakat kullanan kişi belgenin gerçek sahibi değildir', 'Belge mutlaka tamamen sahte basılmıştır', 'Yolcu aktarmalı uçmaktadır', 'Bilet değiştirilmiştir'],
      answer: 0,
      note: 'Impostor kontrolünde belge güvenliği kadar holder-document eşleşmesi de önemlidir.'
    },
    {
      q: 'Kanada için seyahat belgesi gereklilikleri neden tek satırlık bir kurala indirgenmemelidir?',
      options: ['Gereklilikler vatandaşlık, ulaşım şekli ve belgeye göre değişebilir', 'Kanada hiçbir belge istemez', 'Sadece havayolu karar verir', 'IATA kodu yeterlidir'],
      answer: 0,
      note: 'Kanada giriş gereklilikleri vatandaşlık, seyahat şekli ve mevcut belgelere göre vize veya eTA gibi farklı sonuçlar doğurabilir.'
    }
,
    {
      q: 'Türkiye’nin başkenti hangisidir?',
      options: ['İstanbul', 'Ankara', 'İzmir', 'Bursa'],
      answer: 1,
      note: 'Türkiye’nin başkenti Ankara’dır. Haritada ülkeye dokunduğunda başkent katmanında da görebilirsin.'
    },
    {
      q: 'Avustralya’nın başkenti hangisidir?',
      options: ['Sydney', 'Melbourne', 'Canberra', 'Perth'],
      answer: 2,
      note: 'En büyük ve en bilinen şehir Sydney olsa da Avustralya’nın başkenti Canberra’dır.'
    },
    {
      q: 'Brezilya’nın başkenti hangisidir?',
      options: ['Rio de Janeiro', 'São Paulo', 'Brasília', 'Salvador'],
      answer: 2,
      note: 'Brezilya’nın başkenti Brasília’dır; São Paulo ülkenin en büyük kentidir.'
    },
    {
      q: 'Bolivya için doğru başkent eşleşmesi hangisidir?',
      options: ['Sucre anayasal başkenttir; La Paz hükümet merkezidir', 'La Paz tek resmî başkenttir', 'Santa Cruz anayasal başkenttir', 'Sucre yalnızca turistik merkezdir'],
      answer: 0,
      note: 'Bolivya özel bir örnektir: Sucre anayasal başkent, La Paz ise hükümet merkezidir.'
    },
    {
      q: 'Güney Afrika’nın başkent düzeni için hangisi doğrudur?',
      options: ['Tek başkent Johannesburg’dur', 'Devlet işlevleri Pretoria, Cape Town ve Bloemfontein arasında paylaşılır', 'Tek başkent Cape Town’dur', 'Başkent Durban’dır'],
      answer: 1,
      note: 'Pretoria idari, Cape Town yasama, Bloemfontein yargı başkentidir; Anayasa Mahkemesi Johannesburg’dadır.'
    },
    {
      q: '2026 itibarıyla Ekvator Ginesi’nin yeni başkenti hangisidir?',
      options: ['Malabo', 'Bata', 'Ciudad de la Paz', 'Mongomo'],
      answer: 2,
      note: 'Ciudad de la Paz, 2 Ocak 2026 tarihli düzenlemeyle ülkenin başkenti ilan edildi.'
    }
  ];

  const root = document.getElementById('quizApp');
  if (!root) return;
  let index = 0;
  let score = 0;
  let answered = false;

  const bestKey = 'aeroatlas.quiz.best.v2';
  const readBest = () => {
    try {
      const value = Number(localStorage.getItem(bestKey) || 0);
      return Number.isFinite(value) ? value : 0;
    } catch (_) {
      return 0;
    }
  };
  const saveBest = value => {
    try { localStorage.setItem(bestKey, String(value)); }
    catch (_) {}
  };
  const best = readBest();
  const bestEl = document.querySelector('[data-best-score]');
  if (bestEl) bestEl.textContent = `${best}/${questions.length}`;

  function render() {
    const item = questions[index];
    answered = false;
    root.innerHTML = `
      <div class="quiz-progress"><span>Soru ${index + 1} / ${questions.length}</span><strong>${score} doğru</strong></div>
      <div class="progress-track" style="margin-top:10px"><span style="width:${(index/questions.length)*100}%"></span></div>
      <h2 class="quiz-question">${item.q}</h2>
      <div class="quiz-options">
        ${item.options.map((text,i)=>`<button class="quiz-option" data-option="${i}"><span>${String.fromCharCode(65+i)}</span>${text}</button>`).join('')}
      </div>
      <div id="quizFeedback" class="quiz-feedback">Bir seçenek seç.</div>
      <button id="quizNext" class="quiz-next" hidden>${index === questions.length - 1 ? 'Sonucu gör' : 'Sonraki soru →'}</button>
    `;
    root.querySelectorAll('[data-option]').forEach(btn => btn.addEventListener('click', () => choose(Number(btn.dataset.option))));
    root.querySelector('#quizNext').addEventListener('click', next);
  }

  function choose(choice) {
    if (answered) return;
    answered = true;
    const item = questions[index];
    if (choice === item.answer) score++;
    root.querySelectorAll('[data-option]').forEach((btn,i) => {
      btn.disabled = true;
      if (i === item.answer) btn.classList.add('correct');
      else if (i === choice) btn.classList.add('wrong');
    });
    root.querySelector('#quizFeedback').textContent = item.note;
    root.querySelector('#quizNext').hidden = false;
  }

  function next() {
    if (index < questions.length - 1) {
      index++;
      render();
      return;
    }
    const previousBest = readBest();
    if (score > previousBest) saveBest(score);
    root.innerHTML = `
      <div class="quiz-progress"><span>Quiz tamamlandı</span><strong>${score}/${questions.length}</strong></div>
      <div class="progress-track" style="margin-top:10px"><span style="width:100%"></span></div>
      <h2 class="quiz-question">${score >= 8 ? 'Harika gidiyorsun. 🍓' : score >= 6 ? 'İyi tekrar. ✦' : 'Bir tur daha çalışalım.'}</h2>
      <div class="quiz-feedback">Bu quiz programdaki pasaport, bilet, sahtecilik, Schengen, UK ve Kanada başlıklarını dünya başkentleriyle karıştırıyor.</div>
      <button id="quizRestart" class="quiz-next">Tekrar çöz</button>
    `;
    root.querySelector('#quizRestart').addEventListener('click', () => { index=0; score=0; render(); });
    if (bestEl) bestEl.textContent = `${Math.max(score, previousBest)}/${questions.length}`;
  }
  render();
})();
