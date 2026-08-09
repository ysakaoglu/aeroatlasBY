(() => {
  const modeConfig = {
    core: { label: 'Kurs çekirdeği', result: 'Belge, bölge, sistem ve görev sınırı karışık tekrar edildi.' },
    profiler: { label: 'Profiler', result: 'Soru tekniği, bağlam, tarafsız risk değerlendirmesi ve eskalasyon tekrar edildi.' },
    checkin: { label: 'Check-in / Gişe', result: 'Yolcu kabulü, kod kullanımı, belge kontrolü ve canlı doğrulama tekrar edildi.' },
    border: { label: 'Pasaport / Sınır', result: 'Kimlik, belge gerçekliği, yetkili sistem ve ikincil inceleme tekrar edildi.' },
    culture: { label: 'Genel kültür', result: 'Bu sonuç isteğe bağlı coğrafya skorudur; mesleki skordan ayrıdır.' }
  };

  const questions = [
    {
      modes: ['core','checkin'],
      q: 'IATA ile ICAO havalimanı kodu arasındaki temel fark hangisidir?',
      options: ['IATA çoğunlukla 3 karakterli yolcu/ticari konum kodu; ICAO 4 harfli operasyonel konum göstergesidir', 'IATA ülke kodudur, ICAO şehir kodudur', 'İkisi tamamen aynıdır', 'ICAO yalnızca bilette kullanılır'],
      answer: 0,
      note: 'Yolcu tarafında IATA kodları daha görünürdür; ICAO location indicator operasyon ve uçuş planlamasında kullanılır.'
    },
    {
      modes: ['core','profiler','checkin','border'],
      q: '“Stolen blank document” hangi sahtecilik başlığına girer?',
      options: ['Gerçek boş belge formunun ele geçirilip yetkisiz kişiselleştirilmesi', 'Sadece fotoğrafın çizilmesi', 'Geçerli pasaportun süresinin dolması', 'Biniş kartının kaybolması'],
      answer: 0,
      note: 'Stolen-blank, resmî boş formun yetkisiz kişiselleştirilmesidir; counterfeit ve altered belgeden ayrılır.'
    },
    {
      modes: ['core','profiler','checkin','border'],
      q: 'Bir belge kontrolünde ilk bakılması gereken temel bilgilerden biri hangisidir?',
      options: ['Belgenin türü, düzenleyen ülke/otorite ve geçerlilik durumu', 'Yolcunun kıyafet rengi', 'Valizin markası', 'Koltuk numarası'],
      answer: 0,
      note: 'Kontrol belge, kimlik ve seyahat gereklilikleri üzerinden yapılır; ilgisiz kişisel özellikler karar ölçütü değildir.'
    },
    {
      modes: ['core','checkin','border'],
      q: 'Mülteci seyahat belgesi için hangi yaklaşım doğrudur?',
      options: ['Pasaportla aynı kabul edilip hiçbir ek kontrol yapılmaz', 'Belgenin kendisi ve rota için vize/transit koşulları ayrıca doğrulanır', 'Her ülkede otomatik vizesiz giriş sağlar', 'Sadece deniz yolculuğunda geçerlidir'],
      answer: 1,
      note: 'Bir seyahat belgesinin varlığı, her varış veya transit ülkesi için otomatik giriş hakkı anlamına gelmez.'
    },
    {
      modes: ['core','checkin','border'],
      q: 'Schengen kısa kalış hesabının genel çerçevesi hangisidir?',
      options: ['30 gün / 90 gün', 'Herhangi bir 180 günlük dönemde en fazla 90 gün', '180 gün / bir takvim yılı', 'Her belge için sınırsız kalış'],
      answer: 1,
      note: 'Genel 90/180 çerçevesi bilinir; kişinin statüsü, belge ve güncel mevzuat sonucu ayrıca belirler.'
    },
    {
      modes: ['core','border'],
      q: 'Schengen dış sınırlarında 10 Nisan 2026’dan beri tamamen operasyonel olan dijital giriş/çıkış sistemi hangisidir?',
      options: ['EES', 'ISO 3166', 'DGR', 'MCT'],
      answer: 0,
      note: 'Entry/Exit System (EES), kapsamındaki kısa süreli üçüncü ülke yolcularının giriş/çıkış kayıtlarını dijitalleştirir.'
    },
    {
      modes: ['core','checkin','border'],
      q: 'Birleşik Krallık seyahatinde en güvenli kontrol yaklaşımı hangisidir?',
      options: ['Herkesin aynı belgeye ihtiyacı olduğunu varsaymak', 'Milliyet, amaç, transit biçimi ve ETA/vize/statüyü güncel yetkili kaynaktan kontrol etmek', 'Yalnız biniş kartına bakmak', 'Pasaport rengine göre karar vermek'],
      answer: 1,
      note: 'UK gereklilikleri yolcu ve seyahat senaryosuna göre değişir; güncel yetkili sonuç kullanılmalıdır.'
    },
    {
      modes: ['core','checkin'],
      q: 'Boarding card üzerinde operasyonel olarak hangi bilgi seti beklenir?',
      options: ['Uçuş, tarih, rota ve gate/seat gibi uçuş bilgileri', 'Sadece doğum yeri', 'Sadece pasaport seri numarası', 'Vize güvenlik özellikleri'],
      answer: 0,
      note: 'Biniş kartı uçuş ve boarding verisini taşır; pasaport veya vizenin yerine geçmez.'
    },
    {
      modes: ['core','profiler','checkin','border'],
      q: 'Impostor vakası en iyi nasıl tanımlanır?',
      options: ['Belge gerçek olabilir fakat kullanan kişi gerçek sahibi değildir', 'Belge mutlaka tamamen sahte basılmıştır', 'Yolcu aktarmalı uçmaktadır', 'Bilet değiştirilmiştir'],
      answer: 0,
      note: 'Impostor kontrolünde belgenin güvenliği kadar kişi–belge eşleşmesi de önemlidir.'
    },
    {
      modes: ['core','checkin','border'],
      q: 'Kanada için seyahat belgesi gereklilikleri neden tek satırlık kurala indirgenmemelidir?',
      options: ['Gereklilikler vatandaşlık, ulaşım şekli ve belgeye göre değişebilir', 'Kanada hiçbir belge istemez', 'Sadece havayolu karar verir', 'IATA kodu yeterlidir'],
      answer: 0,
      note: 'Vize/eTA ve transit gereklilikleri yolcunun statüsü ile seyahat biçimine göre farklılaşabilir.'
    },
    {
      modes: ['core','checkin'],
      q: 'Bir Timatic sorgusunda sonucu doğru süzmek için hangi bilgi seti kritiktir?',
      options: ['Yolcunun milliyeti/belgesi, varış noktası ve varsa transfer-transit noktaları', 'Yalnız koltuk numarası', 'Sadece havalimanının ICAO kodu', 'Valizin ağırlığı'],
      answer: 0,
      note: 'SHGM Yolcu Hizmetleri rehberi de milliyet, destinasyon ve transfer/transit noktalarının Timatic’e girilmesini açıklar.'
    },
    {
      modes: ['core','profiler','checkin','border'],
      q: 'Havayolu belge kontrolü ile pasaport/sınır kontrolü arasındaki doğru görev ayrımı hangisidir?',
      options: ['Havayolu taşıma için belge yeterliliğini kontrol eder; devlet otoritesi giriş/çıkış ve kabul kararını verir', 'İki rol tamamen aynıdır', 'Havayolu her zaman ülkeye giriş kararı verir', 'Pasaport görevlisi yalnız bagaj etiketi basar'],
      answer: 0,
      note: 'Taşıyıcı ile devlet sınır otoritesinin sorumluluk ve uzmanlık düzeyi farklıdır.'
    },
    {
      modes: ['core','profiler'],
      q: 'Profiler/interviewer için güvenilir risk değerlendirmesi neye dayanmalıdır?',
      options: ['Onaylı protokol, çoklu nesnel gösterge ve belge/rota/anlatı bağlamına', 'Yalnız milliyete', 'Tek bir beden hareketine', 'Başkent bilgisindeki tek hataya'],
      answer: 0,
      note: 'Tek işaret kesin sonuç değildir; risk değerlendirmesi protokollü, bağlamsal ve ayrımcı olmayan biçimde yapılır.'
    },
    {
      modes: ['profiler'],
      q: 'Tarafsız bir profiler görüşmesinde en uygun başlangıç hangisidir?',
      options: ['Açık ve nötr bir soruyla yolcunun seyahat anlatısını almak', 'Suçlayıcı bir varsayımla başlamak', 'Cevabı sorunun içinde söylemek', 'Sadece göz temasına bakmak'],
      answer: 0,
      note: 'Açık ve nötr sorular bilgi toplar; belirsiz noktalar yönlendirmeyen takip sorularıyla netleştirilir.'
    },
    {
      modes: ['profiler'],
      q: 'Yolcunun göz teması kurmaması tek başına ne anlama gelir?',
      options: ['Tek başına güvenilir bir yalan veya tehdit kanıtı değildir', 'Kesin olarak sahte belge kullandığını', 'Kesin olarak uçuşa alınmaması gerektiğini', 'Otomatik watchlist eşleşmesini'],
      answer: 0,
      note: 'Davranış kültür, stres, sağlık ve kişisel farklılıklardan etkilenebilir; tek davranışla hüküm verilmez.'
    },
    {
      modes: ['profiler'],
      q: 'Görüşmede açıklanamayan ciddi bir tutarsızlık sürerse doğru sonraki adım nedir?',
      options: ['Kurum SOP’sine göre nesnel kaydedip yetkili ek kontrole/amirine yönlendirmek', 'Kişisel kanaatle nihai sınır kararı vermek', 'Sosyal medyada paylaşmak', 'Hiç kayıt bırakmadan tartışmak'],
      answer: 0,
      note: 'Profiler görev sınırında kalır; gerekli bilgiyi korur, kaydeder ve onaylı eskalasyon zincirini izler.'
    },
    {
      modes: ['core','profiler','checkin','border'],
      q: 'Ayrımcı olmayan değerlendirme için hangi ilke doğrudur?',
      options: ['Milliyet, etnik köken, ırk, cinsiyet veya din tek başına risk sonucu üretmemelidir', 'Pasaport rengi risk puanıdır', 'Her ülkeye aynı otomatik şüphe uygulanır', 'Davranış dışında hiçbir veri kullanılmaz'],
      answer: 0,
      note: 'ICAO, davranış tespitinin onaylı yöntemlerle ve ayrımcılık yapılmadan yürütülmesini vurgular.'
    },
    {
      modes: ['core','checkin'],
      q: 'Check-in görevlisi havalimanı kodlarını hangi sırayla çalışmalıdır?',
      options: ['Görev istasyonu, çalışılan havayolu ağı, sık transfer hub’ları ve çok havalimanlı şehirler önce', 'Dünyadaki tüm kodlar alfabetik olarak önce', 'Yalnız ICAO kodları', 'Başkentleri bilmeden hiçbir kod öğrenmemek'],
      answer: 0,
      note: 'Operasyonel ağdaki sık kodların akıcı bilinmesi hız kazandırır; nadir kodlar yetkili referanstan aranır.'
    },
    {
      modes: ['core','checkin'],
      q: 'Pasaport süresi, transit vize ve sağlık şartı için neden hafızaya güvenilmemelidir?',
      options: ['Kurallar sık değişebildiği ve yolcu/rota ayrıntılarına göre sonuç farklılaşabildiği için', 'IATA kodları dört harfli olduğu için', 'Boarding kartı yeterli olduğu için', 'Her ülke aynı kuralı uyguladığı için'],
      answer: 0,
      note: 'Timatic verisi gerçek zamanlı güncellenir; dinamik şartlar işlem anında yeniden doğrulanır.'
    },
    {
      modes: ['checkin'],
      q: 'Bilet satış/rezervasyon gişesinde check-in’e göre hangi alan daha geniş ağırlık kazanır?',
      options: ['GDS, ücret kuralları, rota kurma, IATA coğrafyası ve popüler destinasyonlar', 'Adli belge incelemesi', 'Sınırda nihai kabul kararı', 'Hava trafik kontrolü'],
      answer: 0,
      note: 'Satış/rezervasyon rolü rota ve fiyatlama nedeniyle daha geniş seyahat coğrafyası kullanır; yine referans sistemlerinden yararlanır.'
    },
    {
      modes: ['checkin'],
      q: 'DCS/CRS bilgisi check-in rolünde ne için kullanılır?',
      options: ['Rezervasyon/yolcu kabulü, koltuk, bagaj, bağlantı ve boarding işlemleri için', 'Pasaport çipine sertifika üretmek için', 'Sınır mevzuatı çıkarmak için', 'Hava trafik talimatı vermek için'],
      answer: 0,
      note: 'IATA Passenger Ground Services müfredatı CRS/DCS, check-in, bagaj ve boarding işlevlerini rolün çekirdeğinde sayar.'
    },
    {
      modes: ['checkin'],
      q: 'Özel yolcu veya operasyon aksaklığında doğru yaklaşım hangisidir?',
      options: ['DCS ve kurum prosedürünü uygulayıp yolcuya açık bilgi vermek ve gerektiğinde amire eskale etmek', 'Kuralı doğaçlamak', 'Belge kontrolünü atlamak', 'Her yolcuyu aynı senaryoya zorlamak'],
      answer: 0,
      note: 'Yolcu hizmetleri; özel ihtiyaç, aksaklık yönetimi, güvenlik ve müşteri iletişimini birlikte yürütür.'
    },
    {
      modes: ['border'],
      q: 'ICAO’nun ön hat sınır görevlisi belge eğitimindeki çekirdek hangisidir?',
      options: ['Belgenin temel unsurları, sahtecilik türleri, manuel/görsel kontrol ve elektronik okuyucu', 'Tüm dünya başkentleri', 'Her havalimanının IATA kodu', 'Uçak tiplerinin performansı'],
      answer: 0,
      note: 'ICAO eğitim hedefleri belgeyi etkin inceleme ve sahteciliği görsel, manuel ve elektronik yöntemlerle tespit etmeye odaklanır.'
    },
    {
      modes: ['border'],
      q: 'Pasaport kontrolünde teknoloji ve veri tabanlarının rolü nedir?',
      options: ['Kimlik/belge doğrulaması ile risk değerlendirmesini destekler; görevli sonucu yetkili prosedürle yorumlar', 'Bütün kararları bağlamdan bağımsız verir', 'Sadece havalimanı kodu gösterir', 'Belge incelemesini gereksiz kılar'],
      answer: 0,
      note: 'Okuyucu, e-pasaport doğrulaması ve yetkili veri tabanları daha doğru karar sağlar; insan değerlendirmesi ve prosedür devam eder.'
    },
    {
      modes: ['border'],
      q: 'Birincil incelemede kimlik veya risk şüphesi giderilemezse ne yapılabilir?',
      options: ['Yetkili prosedürle ikincil inceleme, ek görüşme, adli belge incelemesi veya ek biyometrik karşılaştırma', 'Başkent sorusu sorup otomatik ret', 'Havayoluna nihai devlet kararını devretmek', 'Belgeyi kontrol etmeden geçiş vermek'],
      answer: 0,
      note: 'ICAO Border Control Management rehberi, şüphede ikincil inceleme araçlarını ve görüşmeyi tamamlayıcı süreç olarak ele alır.'
    },
    {
      modes: ['checkin','border'],
      q: 'Havayolu personelinden sınır görevlisiyle aynı sahte belge uzmanlığı beklenir mi?',
      options: ['Hayır; taşıyıcı temel belge kontrolü yapar, sınır/liaison görevlisinin uzmanlığı ve yetkisi daha geniştir', 'Evet, roller tamamen aynıdır', 'Havayolu daha geniş devlet yetkisine sahiptir', 'Hiçbir rol belgeyi kontrol etmez'],
      answer: 0,
      note: 'IATA/Control Authorities Working Group rehberi bu uzmanlık ve sorumluluk ayrımını açıkça belirtir.'
    },
    {
      modes: ['culture'],
      q: 'Türkiye’nin başkenti hangisidir?',
      options: ['İstanbul', 'Ankara', 'İzmir', 'Bursa'],
      answer: 1,
      note: 'Türkiye’nin başkenti Ankara’dır.'
    },
    {
      modes: ['culture'],
      q: 'Avustralya’nın başkenti hangisidir?',
      options: ['Sydney', 'Melbourne', 'Canberra', 'Perth'],
      answer: 2,
      note: 'Avustralya’nın başkenti Canberra’dır; Sydney en bilinen büyük şehirlerden biridir.'
    },
    {
      modes: ['culture'],
      q: 'Brezilya’nın başkenti hangisidir?',
      options: ['Rio de Janeiro', 'São Paulo', 'Brasília', 'Salvador'],
      answer: 2,
      note: 'Brezilya’nın başkenti Brasília’dır.'
    },
    {
      modes: ['culture'],
      q: 'Bolivya için doğru eşleşme hangisidir?',
      options: ['Sucre anayasal başkenttir; La Paz hükümet merkezidir', 'La Paz tek resmî başkenttir', 'Santa Cruz anayasal başkenttir', 'Sucre yalnız turistik merkezdir'],
      answer: 0,
      note: 'Bolivya’da Sucre anayasal başkent, La Paz hükümet merkezidir.'
    },
    {
      modes: ['culture'],
      q: 'Güney Afrika’nın başkent düzeni için hangisi doğrudur?',
      options: ['Tek başkent Johannesburg’dur', 'Devlet işlevleri Pretoria, Cape Town ve Bloemfontein arasında paylaşılır', 'Tek başkent Cape Town’dur', 'Başkent Durban’dır'],
      answer: 1,
      note: 'İdari, yasama ve yargı işlevleri üç şehir arasında paylaşılır.'
    },
    {
      modes: ['culture'],
      q: 'Sitedeki “249” sayısı neyi ifade eder?',
      options: ['ISO 3166-1 kapsamındaki ülke, bağımlı alan ve özel coğrafi alan kayıtlarını', 'Dünyadaki egemen devletlerin resmî sayısını', 'Ezberlenmesi zorunlu ülke sayısını', 'Schengen üyesi sayısını'],
      answer: 0,
      note: 'ISO 3166-1 yalnız egemen devletleri değil, bağımlı ve özel alanları da kodlar; 249 bir mesleki müfredat sayısı değildir.'
    },
    {
      modes: ['culture'],
      q: 'Başkent ve genel coğrafya mesleki çalışmada en doğru nasıl kullanılır?',
      options: ['Rota ve seyahat anlatısına bağlam kazandıran yardımcı bilgi olarak', 'Tek başına güvenlik veya giriş kararı vermek için', 'Tüm vize şartlarının yerine', 'Pasaport çipi doğrulaması yerine'],
      answer: 0,
      note: 'Coğrafya bağlam kurmayı hızlandırır; belge, sistem ve yetkili prosedürün yerini tutmaz.'
    }
  ];

  const root = document.getElementById('quizApp');
  const modeButtons = [...document.querySelectorAll('[data-quiz-mode]')];
  const bestEl = document.querySelector('[data-best-score]');
  const bestModeEl = document.querySelector('[data-best-mode]');
  if (!root || !modeButtons.length) return;

  let mode = 'core';
  let activeQuestions = [];
  let index = 0;
  let score = 0;
  let answered = false;

  const storageKey = currentMode => `aeroatlas.quiz.best.v3.${currentMode}`;
  const readBest = currentMode => {
    try {
      const value = Number(localStorage.getItem(storageKey(currentMode)) || 0);
      return Number.isFinite(value) ? value : 0;
    } catch (_) {
      return 0;
    }
  };
  const saveBest = (currentMode, value) => {
    try { localStorage.setItem(storageKey(currentMode), String(value)); }
    catch (_) {}
  };

  function updateModeUi() {
    modeButtons.forEach(button => {
      const active = button.dataset.quizMode === mode;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (bestEl) bestEl.textContent = `${readBest(mode)}/${activeQuestions.length}`;
    if (bestModeEl) bestModeEl.textContent = `${modeConfig[mode].label} modunda`;
  }

  function setMode(nextMode) {
    if (!modeConfig[nextMode]) return;
    mode = nextMode;
    activeQuestions = questions.filter(question => question.modes.includes(mode));
    index = 0;
    score = 0;
    answered = false;
    updateModeUi();
    render();
  }

  function render() {
    const item = activeQuestions[index];
    answered = false;
    root.innerHTML = `
      <div class="quiz-mode-kicker">${modeConfig[mode].label} · ${activeQuestions.length} soru</div>
      <div class="quiz-progress"><span>Soru ${index + 1} / ${activeQuestions.length}</span><strong>${score} doğru</strong></div>
      <div class="progress-track" style="margin-top:10px"><span style="width:${(index / activeQuestions.length) * 100}%"></span></div>
      <h2 class="quiz-question">${item.q}</h2>
      <div class="quiz-options">
        ${item.options.map((option, optionIndex) => `<button class="quiz-option" type="button" data-option="${optionIndex}"><span>${String.fromCharCode(65 + optionIndex)}</span>${option}</button>`).join('')}
      </div>
      <div id="quizFeedback" class="quiz-feedback" aria-live="polite">Bir seçenek seç.</div>
      <button id="quizNext" class="quiz-next" type="button" hidden>${index === activeQuestions.length - 1 ? 'Sonucu gör' : 'Sonraki soru →'}</button>
    `;
    root.querySelectorAll('[data-option]').forEach(button => button.addEventListener('click', () => choose(Number(button.dataset.option))));
    root.querySelector('#quizNext')?.addEventListener('click', next);
  }

  function choose(choice) {
    if (answered) return;
    answered = true;
    const item = activeQuestions[index];
    if (choice === item.answer) score++;
    root.querySelectorAll('[data-option]').forEach((button, optionIndex) => {
      button.disabled = true;
      if (optionIndex === item.answer) button.classList.add('correct');
      else if (optionIndex === choice) button.classList.add('wrong');
    });
    root.querySelector('#quizFeedback').textContent = item.note;
    root.querySelector('#quizNext').hidden = false;
  }

  function next() {
    if (index < activeQuestions.length - 1) {
      index++;
      render();
      return;
    }
    const previousBest = readBest(mode);
    if (score > previousBest) saveBest(mode, score);
    const percent = Math.round((score / activeQuestions.length) * 100);
    const heading = percent >= 85 ? 'Güçlü sonuç. ✦' : percent >= 70 ? 'İyi; yanlışlara bir tur daha.' : 'Temeli yeniden gözden geçir.';
    root.innerHTML = `
      <div class="quiz-mode-kicker">${modeConfig[mode].label}</div>
      <div class="quiz-progress"><span>Quiz tamamlandı</span><strong>${score}/${activeQuestions.length} · %${percent}</strong></div>
      <div class="progress-track" style="margin-top:10px"><span style="width:100%"></span></div>
      <h2 class="quiz-question">${heading}</h2>
      <div class="quiz-feedback">${modeConfig[mode].result}</div>
      <button id="quizRestart" class="quiz-next" type="button">Aynı modu tekrar çöz</button>
    `;
    root.querySelector('#quizRestart')?.addEventListener('click', () => {
      index = 0;
      score = 0;
      render();
    });
    if (bestEl) bestEl.textContent = `${Math.max(score, previousBest)}/${activeQuestions.length}`;
  }

  modeButtons.forEach(button => button.addEventListener('click', () => setMode(button.dataset.quizMode)));
  setMode(mode);
})();
