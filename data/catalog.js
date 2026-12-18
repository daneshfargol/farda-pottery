/* ==========================================================================
   FARDA STUDIO — Curated Chapters, Objects & Archive Data
   برای افزودن مجموعه جدید یا جایگزینی تصاویر واقعی، مسیر عکس‌ها در پوشه
   assets/images/ و متن‌های این فایل را ویرایش کنید.
   ========================================================================== */

window.FARDA_DATA = {
  brand: {
    nameEn: 'FARDA STUDIO',
    atelierEn: 'FARDA STUDIO',
    nameFa: 'فردا استودیو',
    subtitleFa: 'استودیو سرامیک و اشیاء حجمی معاصر',
    cityFa: 'تهران، ایران',
    instagram: '@farda.studio',
    whatsapp: '+98 912 000 0000',
    email: 'studio@fardastudio.ir',
    studioAddressFa: 'تهران، خیابان فرشته، کوچه سرو، پلاک ۱۴ — ملاقات با وقت قبلی',
    manifestoFa:
      'خاک، حافظه‌ی فشرده‌ی زمین است. در فردا استودیو، هر شیء در تقاطع سکوت دست و داغِ ۱۲۴۰ درجه‌ی کوره شکل می‌گیرد؛ نه برای پُر کردن فضا، که برای ساختن مکثی ماندگار در آن.',
    hero: {
      eyebrowEn: 'FARDA STUDIO — TEHRAN',
      titleEn: 'FARDA STUDIO',
      titleFa: 'حجم‌های خاموش؛ مابین خاک، سایه و آتش',
      leadFa:
        'اشیاء دست‌ساخته‌ای در مرز میان کارکرد و تندیس؛ هر قطعه با ردّ انگشت، دمای کوره و شناسنامه‌ی یگانه‌ی خود متولد می‌شود.',
      image: 'assets/images/hero-monolith.jpg',
      featuredCollectionSlug: 'ash-and-monolith'
    },
    atelier: {
      image: 'assets/images/atelier-hands.jpg',
      eyebrowEn: 'STUDIO STATEMENT — FARDA',
      titleFa: 'فردا استودیو؛ زیستن در مکثِ ماده',
      quoteFa:
        '«زیبایی در تقارن سردِ ماشین نیست؛ در همان لرزش بی‌تکرار دست بر لبه‌ی ظرف و داغِ خاموش آتش بر پوسته‌ی لعاب است.»',
      paragraphsFa: [
        'فردا استودیو از میل به کُند کردنِ شتاب روزمره و بازگشت به صراحتِ مواد طبیعی شکل گرفت. تمامی اشیاء این استودیو به‌صورت دستی — بر چرخ سفالگری یا با شکل‌دهی آزاد — از خاک‌های استون‌ور شاموت‌دار و غنی از اکسید آهن ساخته می‌شوند.',
        'هر مجموعه همچون یک فصل مستقل است؛ حاصل ماه‌ها پژوهش بر کیمیای لعاب‌های معدنی، خاکستر و اخرا و ثبت دقیق رفتار آتش در کوره. هیچ دو قطعه‌ای عینِ هم نیستند، چرا که کوره همواره آخرین امضا را پای شیء می‌گذارد.'
      ],
      steps: [
        { num: '۰۱', titleEn: 'CLAY ARCHITECTURE', titleFa: 'کالبد خاک', descFa: 'گزینش و ورز خاک استون‌ور شاموت‌دار و رس طبیعی با بافت سنگی و جرم متراکم' },
        { num: '۰۲', titleEn: 'TACTILE FORMING', titleFa: 'مکثِ دست', descFa: 'چرخ‌کاری و تراش آهسته با حفظ ردّ انگشتان، انحناهای آزاد و لبه‌های زنده' },
        { num: '۰۳', titleEn: 'MINERAL ALCHEMY', titleFa: 'کیمیای لعاب', descFa: 'آزمون لعاب‌های مات خاکستر، اکسید منگنز و پوشش‌های معدنی ایمن خوراکی' },
        { num: '۰۴', titleEn: '1240°C FIRING', titleFa: 'امضای آتش', descFa: 'پخت دو مرحله‌ای در دمای بالا برای ماندگاری، نفوذناپذیری و بافت بی‌تکرار' }
      ]
    }
  },

  categories: [
    { id: 'vases', titleFa: 'گلدان‌ها و حجم‌ها', titleEn: 'VESSELS & MONOLITHS', cover: 'assets/images/col-earth-basalt.jpg', countNote: 'تندیس‌وار و تک‌نسخه' },
    { id: 'bowls', titleFa: 'کاسه‌ها و پایه‌دارها', titleEn: 'FOOTED & BOWLS', cover: 'assets/images/col-ash-pedestal.jpg', countNote: 'توازن جرم و فضا' },
    { id: 'mugs', titleFa: 'آیین نوشیدن', titleEn: 'TEA & COFFEE RITUAL', cover: 'assets/images/col-morning-mugs.jpg', countNote: 'مناسبتِ مکث روزمره' },
    { id: 'tableware', titleFa: 'سفره و سرو', titleEn: 'TABLE ARCHITECTURE', cover: 'assets/images/col-table-platter.jpg', countNote: 'لعاب معدنی خوراکی' }
  ],

  shippingMethods: [
    {
      id: 'post-safe',
      titleFa: 'بسته‌بندی گالری و ارسال پستی ایمن (سراسر ایران)',
      etaFa: '۳ تا ۵ روز کاری',
      price: 220000,
      freeAbove: 10000000
    },
    {
      id: 'tehran-courier',
      titleFa: 'تحویل اختصاصی فردا استودیو (تهران)',
      etaFa: '۱ تا ۲ روز کاری با هماهنگی زمان تحویل',
      price: 180000,
      freeAbove: 12000000
    },
    {
      id: 'studio-pickup',
      titleFa: 'ملاقات و تحویل حضوری در فردا استودیو (تهران)',
      etaFa: 'آماده تحویل ۲۴ ساعت پس از ثبت نهایی',
      price: 0,
      freeAbove: 0
    }
  ],

  discountCodes: {
    FARDA10: { percent: 10, labelFa: 'کد همراهان فردا استودیو (۱۰٪)' },
    STUDIO15: { percent: 15, labelFa: 'کد ویژه کلکسیونرها (۱۵٪)' }
  },

  collections: [
    {
      slug: 'ash-and-monolith',
      number: '01',
      numberFa: '۰۱',
      titleFa: 'خاکستر و سنگ',
      titleEn: 'ASH & MONOLITH',
      subtitleFa: 'فرم‌های معماری و پایه‌دار با بافت سنگ‌آهک و خاکستر کوره',
      storyFa:
        'تأملی بر سکوت صخره‌های خاکستری در گرگ‌ومیش سپیده‌دم و ته‌نشینیِ خاکستر در کوره. این فصل بر تقابلِ جرم و تعلیق استوار است؛ کاسه‌ها و حجم‌هایی که بر پایه‌های استوانه‌ای قاطع ایستاده‌اند تا همچون مجسمه‌های معماری در فضا تنفس کنند.',
      storyExtendedFa: [
        'فصل «خاکستر و سنگ» حاصل شش ماه آزمون پیوسته بر نسبت شاموت درشت و لعاب‌های تمام‌مات بدون براقیت است. دغدغه‌ی استودیو خلق سطوحی بود که در لمس، یادآور سنگ تراش‌خورده و گچ خام باشند اما از نظر کارکرد کاملاً مقاوم و ضدآب بمانند.',
        'هر شیء در این مجموعه نخست در دو بخش جداگانه روی چرخ شکل می‌گیرد و در مرحله‌ی چرمی با ظرافت پیوند می‌خورد. در دمای ۱۲۴۰ درجه، ذرات آهن درون خاک به سطح لعاب سر می‌کشند و لکه‌هایی یگانه و غیرقابل تکرار بر جای می‌گذارند.'
      ],
      clayFa: 'استون‌ور شاموت‌دار خاکستری',
      glazeFa: 'لعاب مات خاکستر و سنگ‌آهک',
      firingTempFa: '۱۲۴۰ درجه سانتی‌گراد',
      yearFa: 'فصل ۰۱ — ۱۴۰۵',
      editionNoteFa: 'نسخه‌های شماره‌گذاری‌شده و تک‌نسخه',
      coverImage: 'assets/images/col-ash-vessel.jpg',
      secondaryImage: 'assets/images/col-ash-pedestal.jpg',
      tags: ['تک‌نسخه', 'فرم معماری', 'لعاب مات']
    },
    {
      slug: 'still-morning',
      number: '02',
      numberFa: '۰۲',
      titleFa: 'سحرِ خاکی',
      titleEn: 'STILL MORNING',
      subtitleFa: 'ماگ‌ها، فنجان‌ها و اشیاء آیین چای و قهوه‌ی بامداد',
      storyFa:
        'برای سکوت پنج‌دقیقه‌ای پیش از هیاهوی شهر؛ لحظه‌ای که گرمای نوشیدنی از پسِ لعاب شیریِ نیمه‌مات به کف دست می‌نشیند. لبه‌های برهنه‌ی این فصل، رنگ برشته‌ی خاک خام را عریان نگه داشته‌اند تا تماس لب با اصالت گل گسسته نشود.',
      storyExtendedFa: [
        '«سحرِ خاکی» بازاندیشیِ استودیو در اشیایی است که هر بامداد بی‌واسطه لمسشان می‌کنیم. دسته‌های ماگ‌ها با دست کشیده شده‌اند تا تعادل وزن ظرف در دست بی‌تکلف و دقیق باشد.',
        'لعاب شیریِ دست‌ساخته‌ی این مجموعه در ضخامت‌های متفاوت رفتارهای گوناگونی نشان می‌دهد؛ هرجا که لایه نازک‌تر است، ته‌رنگ گرم و اخرایی خاک زیرین از پشت آن آشکار می‌شود.'
      ],
      clayFa: 'استون‌ور نقطه‌دار کرم و آهن‌دار',
      glazeFa: 'لعاب شیری نیمه‌مات با لبه خام',
      firingTempFa: '۱۲۲۰ درجه سانتی‌گراد',
      yearFa: 'فصل ۰۲ — ۱۴۰۵',
      editionNoteFa: 'تیراژ محدود استودیو — کارکردی و روزمره',
      coverImage: 'assets/images/col-morning-mugs.jpg',
      secondaryImage: 'assets/images/col-morning-espresso.jpg',
      tags: ['دست‌ساخته', 'ایمن خوراکی', 'آیین نوشیدن']
    },
    {
      slug: 'earth-memory',
      number: '03',
      numberFa: '۰۳',
      titleFa: 'حافظه خاک',
      titleEn: 'EARTH MEMORY',
      subtitleFa: 'گلدان‌های حجمی، اکسیدهای سوخته و پیوندِ خاک و گیاه',
      storyFa:
        '«خاک، حافظه‌ی فشرده‌ی زمین است.» در این فصل، فرم‌ها از هندسه‌ی منضبط فاصله می‌گیرند و با شکل‌دهی آزاد با دست (Hand-built) جان می‌یابند. همنشینی اکسیدهای قهوه‌ای سوخته، اخرای خام و گل استخوانی، هر گلدان را به حضوری تندیس‌وار بدل می‌کند.',
      storyExtendedFa: [
        'در «حافظه خاک» هیچ قالبی حضور ندارد. هر حجم طی چند روز، لایه‌به‌لایه با تکنیک فیتیله و پینچ ساخته می‌شود تا ریتم طبیعی انگشتان بر بدنه ثبت شود.',
        'برخی از اشیاء این فصل میزبان تک‌شاخه‌ای خشک‌اند و برخی دیگر — همچون حجم بازالت و سنگ — به‌تنهایی بر کنسول یا قفسه، کانون سکوتِ فضا می‌شوند.'
      ],
      clayFa: 'رس آهن‌دار تیره و خاک اخرایی',
      glazeFa: 'اکسید منگنز، اخرا و لعاب معدنی مات',
      firingTempFa: '۱۲۳۰ درجه سانتی‌گراد',
      yearFa: 'فصل ۰۳ — ۱۴۰۵',
      editionNoteFa: 'تک‌نسخه با شناسنامه‌ی امضاشده',
      coverImage: 'assets/images/col-earth-basalt.jpg',
      secondaryImage: 'assets/images/col-earth-ochre.jpg',
      tags: ['تک‌نسخه', 'شکل‌دهی آزاد', 'حجم تندیس‌وار']
    },
    {
      slug: 'quiet-table',
      number: '04',
      numberFa: '۰۴',
      titleFa: 'سفره خاموش',
      titleEn: 'QUIET TABLE',
      subtitleFa: 'کاسه‌های تودرتو، دیس‌های ارگانیک و معماری میز معاصر',
      storyFa:
        'اشیایی برای کُند کردنِ زمان بر سر میز و شریک شدن خوراک در فضایی پیراسته. خطوط آرام، عمق‌های سنجیده و طیف رنگ‌های ماسه‌ای، برشته و ذغالی، پس‌زمینه‌ای خاموش برای رنگ طبیعی خوراک و میوه می‌سازند.',
      storyExtendedFa: [
        'فصل «سفره خاموش» برای میزهایی شکل گرفته که وقار را در سادگی و صراحت بافت می‌جویند. تمامی لعاب‌های این مجموعه عاری از سرب و کاملاً ایمن برای تماس مستقیم با غذا هستند.',
        'از دیس‌های بیضیِ اسلب‌ساخته تا کاسه‌های تودرتویی که در سه طیف خاک در هم می‌نشینند، این فصل هم به‌صورت منفرد و هم در چیدمان‌های سفارشی برای معماران و فضاهای منتخب قابل سفارش است.'
      ],
      clayFa: 'استون‌ور ترکیبی ماسه‌ای و ذغالی',
      glazeFa: 'لعاب ساتن مات ایمن خوراکی',
      firingTempFa: '۱۲۴۰ درجه سانتی‌گراد',
      yearFa: 'فصل ۰۴ — ۱۴۰۵',
      editionNoteFa: 'موجود و قابل سفارش در چیدمان‌های اختصاصی',
      coverImage: 'assets/images/col-table-nested.jpg',
      secondaryImage: 'assets/images/col-table-charcoal.jpg',
      tags: ['دست‌ساخته', 'ساخت به سفارش', 'معماری میز']
    }
  ],

  pieces: [
    // --- Chapter 01: Ash & Monolith ---
    {
      id: 'fp-01',
      sku: 'FP-01',
      collectionSlug: 'ash-and-monolith',
      titleFa: 'کاسه پایه‌دار مونولیت',
      titleEn: 'MONOLITH FOOTED BOWL',
      category: 'bowls',
      categoryLabelFa: 'کاسه‌ها و پایه‌دارها',
      price: 5400000,
      availability: 'ready',
      availabilityLabelFa: 'آماده تحویل',
      stock: 1,
      leadTimeFa: 'تحویل از آرشیو استودیو طی ۴۸ ساعت',
      isOneOfAKind: true,
      isLimited: false,
      isHandmade: true,
      isCustomizable: false,
      glazeFilter: 'ash-matte',
      glazeLabelFa: 'لعاب مات خاکستر و سنگ‌آهک',
      clayFa: 'استون‌ور شاموت‌دار خاکستری',
      firingTempFa: '۱۲۴۰ درجه سانتی‌گراد',
      dimensionsFa: 'ارتفاع ۱۷ سانتی‌متر × قطر ۲۶ سانتی‌متر',
      weightFa: '۱٬۴۵۰ گرم',
      foodSafeFa: 'مناسب میوه، سرو خشک و چیدمان معماری',
      shortNoteFa: 'تک‌نسخه — پایه استوانه‌ای یکپارچه با پوسته‌ی سنگی',
      storyFa:
        'این کاسه‌ی پایه‌دار با تأمل بر ستون‌های کوتاه سنگی و توازنِ جرم بر سطح، در دو مرحله بر چرخ شکل گرفته و سپس پیوند خورده است. پوسته‌ی بیرونی آن زبریِ صادقانه‌ی خاک شاموت‌دار را حفظ کرده و بر میز یا کنسول، حضوری تندیس‌وار می‌سازد.',
      careFa:
        'برای حفظ بافت مات و معدنی لعاب، با دستمال نمدار یا آب ولرم و اسفنج نرم به‌صورت دستی شسته شود. از قرار دادن در ماشین ظرفشویی و شوک حرارتی ناگهانی پرهیز نمایید.',
      images: [
        { src: 'assets/images/col-ash-pedestal.jpg', alt: 'کاسه پایه‌دار مونولیت — نمای اصلی استودیو', focus: 'center center' },
        { src: 'assets/images/hero-monolith.jpg', alt: 'کاسه پایه‌دار مونولیت در ترکیب فصل خاکستر و سنگ', focus: '65% 65%' }
      ]
    },
    {
      id: 'fp-02',
      sku: 'FP-02',
      collectionSlug: 'ash-and-monolith',
      titleFa: 'گلدان تندیس‌وار خاکستر',
      titleEn: 'ASH MONOLITH VESSEL',
      category: 'vases',
      categoryLabelFa: 'گلدان‌ها و حجم‌ها',
      price: 6800000,
      availability: 'ready',
      availabilityLabelFa: 'آماده تحویل',
      stock: 1,
      leadTimeFa: 'تحویل از آرشیو استودیو طی ۴۸ ساعت',
      isOneOfAKind: true,
      isLimited: true,
      isHandmade: true,
      isCustomizable: false,
      glazeFilter: 'ash-matte',
      glazeLabelFa: 'لعاب آتشفشانی خاکستر مات',
      clayFa: 'استون‌ور بازالتی درشت‌دانه',
      firingTempFa: '۱۲۴۰ درجه سانتی‌گراد',
      dimensionsFa: 'ارتفاع ۳۱ سانتی‌متر × قطر ۱۷ سانتی‌متر',
      weightFa: '۲٬۱۰۰ گرم',
      foodSafeFa: 'ضدآب در بخش درونی — مناسب گل تازه و شاخه‌ی خشک',
      shortNoteFa: 'تک‌نسخه شماره‌گذاری‌شده — شکل‌دهی آزاد با دست',
      storyFa:
        'حجمی برگرفته از سنگ‌های فرسایش‌یافته در باد. دیواره‌ی ضخیم و بافت آتشفشانی در بیرون با لعابی کاملاً نفوذناپذیر در درون همراه شده است تا هم به‌عنوان یک تندیس مستقل و هم میزبان شاخه‌های طبیعی بایستد.',
      careFa:
        'درون گلدان به‌آسانی با آب ولرم شسته می‌شود. برای زدودن غبار از سطح بافت‌دار بیرونی، از برس نرم یا دستمال خشک بهره ببرید.',
      images: [
        { src: 'assets/images/col-ash-vessel.jpg', alt: 'گلدان تندیس‌وار خاکستر — نمای تمام‌قد', focus: 'center center' },
        { src: 'assets/images/hero-monolith.jpg', alt: 'بافت خاکستر در نورپردازی گالری', focus: '35% 55%' }
      ]
    },
    {
      id: 'fp-03',
      sku: 'FP-03',
      collectionSlug: 'ash-and-monolith',
      titleFa: 'سه‌گانه‌ی معماری مونولیت',
      titleEn: 'MONOLITH ARCHITECTURAL TRIO',
      category: 'bowls',
      categoryLabelFa: 'کاسه‌ها و پایه‌دارها',
      price: 14900000,
      availability: 'made-to-order',
      availabilityLabelFa: 'ساخت به سفارش',
      stock: 3,
      leadTimeFa: 'شکل‌دهی و پخت اختصاصی طی ۱۴ تا ۱۸ روز کاری',
      isOneOfAKind: false,
      isLimited: true,
      isHandmade: true,
      isCustomizable: true,
      glazeFilter: 'ash-matte',
      glazeLabelFa: 'لعاب مات سنگ‌آهک و خاکستر',
      clayFa: 'استون‌ور خاکستری شاموت‌دار',
      firingTempFa: '۱۲۴۰ درجه سانتی‌گراد',
      dimensionsFa: 'ارتفاع‌ها: ۱۲، ۱۹ و ۲۴ سانتی‌متر',
      weightFa: 'مجموعاً ۳٬۸۰۰ گرم',
      foodSafeFa: 'مناسب چیدمان میز، گالری و فضاهای معماری',
      shortNoteFa: 'تیراژ محدود — قابل تنظیم در مقیاس پروژه‌های معماری',
      storyFa:
        'سه‌گانه‌ای هم‌نفس در ارتفاع‌های متفاوت که بر پایه‌ی ریتم سایه‌روشن طراحی شده است. کنار هم نشستن این سه حجم بر کنسول یا جزیره‌ی فضا، منظره‌ای خاموش و معماری می‌آفریند.',
      careFa:
        'شست‌وشوی ملایم دستی با آب ولرم. هر سه قطعه در جعبه‌ی اختصاصی استودیو همراه با شناسنامه‌ی مجموعه عرضه می‌شوند.',
      images: [
        { src: 'assets/images/hero-monolith.jpg', alt: 'سه‌گانه‌ی معماری مونولیت', focus: 'center center' },
        { src: 'assets/images/col-ash-pedestal.jpg', alt: 'جزئیات بافت کاسه پایه‌دار', focus: 'center center' }
      ]
    },

    // --- Chapter 02: Still Morning ---
    {
      id: 'fp-04',
      sku: 'FP-04',
      collectionSlug: 'still-morning',
      titleFa: 'جفت ماگ دست‌ساخته‌ی سحر',
      titleEn: 'STILL MORNING MUG PAIR',
      category: 'mugs',
      categoryLabelFa: 'آیین نوشیدن',
      price: 2650000,
      availability: 'ready',
      availabilityLabelFa: 'آماده تحویل',
      stock: 4,
      leadTimeFa: 'تحویل از آرشیو استودیو طی ۴۸ ساعت',
      isOneOfAKind: false,
      isLimited: false,
      isHandmade: true,
      isCustomizable: true,
      glazeFilter: 'cream-speckle',
      glazeLabelFa: 'لعاب شیری نقطه‌دار با لبه‌ی خام',
      clayFa: 'استون‌ور کرم با دانه‌های آهن طبیعی',
      firingTempFa: '۱۲۲۰ درجه سانتی‌گراد',
      dimensionsFa: 'ارتفاع ۹.۵ سانتی‌متر × قطر ۸.۵ سانتی‌متر (حجم ۳۲۰ میلی‌لیتر)',
      weightFa: '۳۴۰ گرم (هر عدد)',
      foodSafeFa: 'ایمن خوراکی، عاری از سرب و مقاوم به نوشیدنی داغ',
      shortNoteFa: 'چرخ‌کاری دستی — لبه‌ی برشته‌ی خاک خام',
      storyFa:
        'شکل‌گرفته برای مکث بامداد. انحنای ملایم بدنه و دسته‌ی دست‌کشیده باعث می‌شود ماگ به‌نرمی در کف دست بنشیند و گرمای قهوه یا دمنوش را بی‌شتاب منتقل کند.',
      careFa:
        'مناسب شست‌وشوی روزمره با دست. برای حفظ بافت زنده و لبه‌ی خام، شست‌وشوی دستی با آب ولرم توصیه می‌شود.',
      images: [
        { src: 'assets/images/col-morning-mugs.jpg', alt: 'جفت ماگ دست‌ساخته‌ی سحر', focus: 'center center' },
        { src: 'assets/images/col-morning-espresso.jpg', alt: 'بافت لعاب شیری و خاک خام در فصل سحر خاکی', focus: 'center center' }
      ]
    },
    {
      id: 'fp-05',
      sku: 'FP-05',
      collectionSlug: 'still-morning',
      titleFa: 'ست فنجان اسپرسو و نعلبکی خام',
      titleEn: 'RAW RIM ESPRESSO SET',
      category: 'mugs',
      categoryLabelFa: 'آیین نوشیدن',
      price: 2950000,
      availability: 'ready',
      availabilityLabelFa: 'آماده تحویل',
      stock: 3,
      leadTimeFa: 'تحویل از آرشیو استودیو طی ۴۸ ساعت',
      isOneOfAKind: false,
      isLimited: true,
      isHandmade: true,
      isCustomizable: true,
      glazeFilter: 'cream-speckle',
      glazeLabelFa: 'لعاب جو‌دوسر مات با پایه‌ی بی‌لعاب',
      clayFa: 'استون‌ور نقطه‌دار طبیعی',
      firingTempFa: '۱۲۲۰ درجه سانتی‌گراد',
      dimensionsFa: 'فنجان: ۶ × ۶.۵ سانتی‌متر (۹۰ میلی‌لیتر) | نعلبکی: ۱۳ سانتی‌متر',
      weightFa: '۵۲۰ گرم (چیدمان دو نفره)',
      foodSafeFa: 'ایمن خوراکی — حفظ پایدار دمای اسپرسو',
      shortNoteFa: 'تیراژ محدود استودیو — شامل ۲ فنجان و ۲ نعلبکی ارگانیک',
      storyFa:
        'نعلبکی‌های این ست با لبه‌های آزاد و کمی نامتقارن شکل گرفته‌اند تا حضور دست در هر جزئیات ملموس بماند. ضخامت دیواره‌ی فنجان گرمای اسپرسو را طولانی‌تر نگاه می‌دارد.',
      careFa:
        'پس از مصرف با آب گرم شسته شود. لکه‌های احتمالی قهوه بر لعاب روشن با اندکی جوش‌شیرین و اسفنج نرم به‌سادگی زدوده می‌شود.',
      images: [
        { src: 'assets/images/col-morning-espresso.jpg', alt: 'ست فنجان اسپرسو و نعلبکی خام', focus: 'center center' },
        { src: 'assets/images/col-morning-mugs.jpg', alt: 'فصل سحر خاکی در نور بامداد', focus: 'center center' }
      ]
    },
    {
      id: 'fp-06',
      sku: 'FP-06',
      collectionSlug: 'still-morning',
      titleFa: 'قوری و پیاله‌ی آیین چای',
      titleEn: 'RITUAL STONEWARE TEAPOT',
      category: 'mugs',
      categoryLabelFa: 'آیین نوشیدن',
      price: 5900000,
      availability: 'ready',
      availabilityLabelFa: 'آماده تحویل',
      stock: 1,
      leadTimeFa: 'تحویل از آرشیو استودیو طی ۴۸ ساعت',
      isOneOfAKind: true,
      isLimited: true,
      isHandmade: true,
      isCustomizable: false,
      glazeFilter: 'dark-oxide',
      glazeLabelFa: 'لعاب اکسید قهوه‌ای-ذغالی مات',
      clayFa: 'استون‌ور آهن‌دار تیره',
      firingTempFa: '۱۲۴۰ درجه سانتی‌گراد',
      dimensionsFa: 'قوری: حجم ۴۸۰ میلی‌لیتر | پیاله: ارتفاع ۶.۵ سانتی‌متر',
      weightFa: '۷۸۰ گرم',
      foodSafeFa: 'دارای صافی سرامیکی درونی دست‌ساخته — ایمن خوراکی',
      shortNoteFa: 'تک‌نسخه — با صافی درونی سوراخ‌کاری‌شده با دست',
      storyFa:
        'برآمده از آیین آرام دم‌کشیدن چای. لوله‌ی قوری با دقت تراش خورده تا جریان چای بدون چکه قطع شود و بافت تیره‌ی اکسید آهن در کنار رنگ کهربایی چای، مکثی حسی می‌آفریند.',
      careFa:
        'بی‌شوینده‌های قوی و صرفاً با آب داغ شسته شود تا رایحه‌ی طبیعی چای در بافت درونی حفظ شود. بر شعله‌ی مستقیم قرار نگیرد.',
      images: [
        { src: 'assets/images/col-morning-teapot.jpg', alt: 'قوری و پیاله‌ی آیین چای', focus: 'center center' },
        { src: 'assets/images/atelier-hands.jpg', alt: 'مکث دست بر چرخ در فردا استودیو', focus: 'center center' }
      ]
    },

    // --- Chapter 03: Earth Memory ---
    {
      id: 'fp-07',
      sku: 'FP-07',
      collectionSlug: 'earth-memory',
      titleFa: 'حجم و گلدان سنگ و بازالت',
      titleEn: 'BASALT & STONE SCULPTURAL VESSEL',
      category: 'vases',
      categoryLabelFa: 'گلدان‌ها و حجم‌ها',
      price: 8200000,
      availability: 'ready',
      availabilityLabelFa: 'آماده تحویل',
      stock: 1,
      leadTimeFa: 'تحویل از آرشیو استودیو طی ۴۸ ساعت',
      isOneOfAKind: true,
      isLimited: false,
      isHandmade: true,
      isCustomizable: false,
      glazeFilter: 'dark-oxide',
      glazeLabelFa: 'اکسید مات قهوه‌ای تیره و سنگ خام',
      clayFa: 'رس تیره آهن‌دار و شاموت طبیعی',
      firingTempFa: '۱۲۳۰ درجه سانتی‌گراد',
      dimensionsFa: 'ارتفاع ۲۵ سانتی‌متر × قطر ۱۱.۵ سانتی‌متر',
      weightFa: '۱٬۶۸۰ گرم',
      foodSafeFa: 'حجم تندیس‌وار — قابل استفاده با یا بدون قطعه‌ی سنگی فوقانی',
      shortNoteFa: 'تک‌نسخه‌ی گالری — دو قطعه‌ی مجزا با قابلیت استفاده به‌عنوان گلدان',
      storyFa:
        'گفت‌وگویی میان انضباط استوانه‌ی تیره و بی‌نظمیِ شاعرانه‌ی سنگ خام. قطعه‌ی فوقانی به‌صورت آزاد از خاک شاموت‌دار شکل گرفته و همچون درپوشی تندیس‌وار بر دهانه می‌نشیند؛ با برداشتن آن، استوانه به گلدانی مینیمال بدل می‌گردد.',
      careFa:
        'با دستمال خشک یا اندکی نمدار تمیز شود. هر دو قطعه همراه با شناسنامه‌ی امضاشده‌ی استودیو تحویل می‌شوند.',
      images: [
        { src: 'assets/images/col-earth-basalt.jpg', alt: 'حجم و گلدان سنگ و بازالت', focus: 'center center' },
        { src: 'assets/images/col-earth-branch.jpg', alt: 'نمای مکمل فصل حافظه خاک', focus: 'center center' }
      ]
    },
    {
      id: 'fp-08',
      sku: 'FP-08',
      collectionSlug: 'earth-memory',
      titleFa: 'آمفورای دوگوشه‌ی گلِ اخرا',
      titleEn: 'OCHRE AMPHORA VASE',
      category: 'vases',
      categoryLabelFa: 'گلدان‌ها و حجم‌ها',
      price: 6100000,
      availability: 'ready',
      availabilityLabelFa: 'آماده تحویل',
      stock: 1,
      leadTimeFa: 'تحویل از آرشیو استودیو طی ۴۸ ساعت',
      isOneOfAKind: true,
      isLimited: true,
      isHandmade: true,
      isCustomizable: false,
      glazeFilter: 'raw-ochre',
      glazeLabelFa: 'پتینه‌ی معدنی اخرا و سفال خام',
      clayFa: 'خاک رس سرخ و اخرای طبیعی',
      firingTempFa: '۱۱۸۰ درجه سانتی‌گراد',
      dimensionsFa: 'ارتفاع ۲۹ سانتی‌متر × عرض ۱۸ سانتی‌متر',
      weightFa: '۱٬۵۲۰ گرم',
      foodSafeFa: 'لعاب ضدآب درونی — مناسب شاخه‌های خشک و گل تازه',
      shortNoteFa: 'تک‌نسخه — بازخوانی معاصر فرم‌های کهن فلات ایران',
      storyFa:
        'پژواکی از سبوها و آمفوراهای باستانی فلات ایران با زبانی پالایش‌شده و معاصر. دو دسته‌ی ظریف با دست بر شانه‌ی حجم نشانده شده و پوسته‌ی بیرونی با لایه‌ی نازک اکسید اخرا پتینه‌کاری شده است.',
      careFa:
        'پوسته‌ی بیرونی فاقد لعاب براق است؛ تنها با دستمال نرم تمیز شود و از تماس مواد شوینده‌ی اسیدی با بدنه پرهیز گردد.',
      images: [
        { src: 'assets/images/col-earth-ochre.jpg', alt: 'آمفورای دوگوشه‌ی گل اخرا', focus: 'center center' },
        { src: 'assets/images/col-earth-basalt.jpg', alt: 'فصل حافظه خاک', focus: 'center center' }
      ]
    },
    {
      id: 'fp-09',
      sku: 'FP-09',
      collectionSlug: 'earth-memory',
      titleFa: 'گلدان پینچِ ارگانیک شاخه',
      titleEn: 'ORGANIC PINCHED BRANCH VASE',
      category: 'vases',
      categoryLabelFa: 'گلدان‌ها و حجم‌ها',
      price: 4750000,
      availability: 'ready',
      availabilityLabelFa: 'آماده تحویل',
      stock: 1,
      leadTimeFa: 'تحویل از آرشیو استودیو طی ۴۸ ساعت',
      isOneOfAKind: true,
      isLimited: false,
      isHandmade: true,
      isCustomizable: false,
      glazeFilter: 'cream-speckle',
      glazeLabelFa: 'لعاب استخوانی مات با ریزش طبیعی',
      clayFa: 'استون‌ور استخوانی سفید',
      firingTempFa: '۱۲۳۰ درجه سانتی‌گراد',
      dimensionsFa: 'ارتفاع ۲۲ سانتی‌متر × قطر ۱۴ سانتی‌متر',
      weightFa: '۱٬۰۵۰ گرم',
      foodSafeFa: 'کاملاً ضدآب — مناسب تک‌شاخه‌ی گیاه و گل خشک',
      shortNoteFa: 'تک‌نسخه — شکل‌گرفته تماماً با تکنیک پینچ و فشار دست',
      storyFa:
        'دهانه‌ی نامتقارن و دیواره‌ی زنده این گلدان بی‌کمک چرخ و تنها با فشار آرام انگشتان پدید آمده است. لعاب استخوانی نیمه‌مات در نقاطی شره کرده تا مسیر حرارت در کوره همچون نقاشی خاموش روی بدنه ثبت گردد.',
      careFa:
        'شست‌وشو با آب ولرم و دستمال نرم. ایده‌آل برای قرارگیری در نور طبیعی کنار پنجره یا میز کار.',
      images: [
        { src: 'assets/images/col-earth-branch.jpg', alt: 'گلدان پینچ ارگانیک شاخه', focus: 'center center' },
        { src: 'assets/images/col-earth-ochre.jpg', alt: 'جزئیات فرم‌های ارگانیک فصل حافظه خاک', focus: 'center center' }
      ]
    },

    // --- Chapter 04: Quiet Table ---
    {
      id: 'fp-10',
      sku: 'FP-10',
      collectionSlug: 'quiet-table',
      titleFa: 'سه‌گانه‌ی کاسه‌های تودرتوِ خاک',
      titleEn: 'NESTED EARTH BOWLS (SET OF 3)',
      category: 'bowls',
      categoryLabelFa: 'کاسه‌ها و پایه‌دارها',
      price: 4900000,
      availability: 'ready',
      availabilityLabelFa: 'آماده تحویل',
      stock: 3,
      leadTimeFa: 'تحویل از آرشیو استودیو طی ۴۸ ساعت',
      isOneOfAKind: false,
      isLimited: true,
      isHandmade: true,
      isCustomizable: true,
      glazeFilter: 'raw-ochre',
      glazeLabelFa: 'سه‌گانه‌ی لعاب ماسه‌ای، برشته و اسپرسو مات',
      clayFa: 'استون‌ور خشن با رنگدانه‌های معدنی',
      firingTempFa: '۱۲۴۰ درجه سانتی‌گراد',
      dimensionsFa: 'قطرها: ۱۲، ۱۶ و ۲۱ سانتی‌متر',
      weightFa: 'مجموعاً ۱٬۴۲۰ گرم',
      foodSafeFa: 'ایمن خوراکی — مناسب سرو سالاد، پیش‌غذا و میوه',
      shortNoteFa: 'چیدمان ۳ عددی تودرتو — طیف طبیعی لایه‌های زمین',
      storyFa:
        'سه کاسه که دقیقاً در آغوش هم می‌نشینند؛ از کوچک‌ترین کاسه در طیف ماسه‌ای تا بزرگ‌ترین کاسه در رنگ قهوه‌ای-اسپرسوی عمیق. در چیدمان قفسه‌ی باز همچون ترکیب‌بندیِ آرام از لایه‌های خاک دیده می‌شوند.',
      careFa:
        'مناسب شست‌وشوی دستی با اسفنج نرم. به دلیل بافت مات لعاب، استفاده از قاشق چوبی یا سرامیکی از ایجاد خط قاشق فلزی پیشگیری می‌کند.',
      images: [
        { src: 'assets/images/col-table-nested.jpg', alt: 'سه‌گانه‌ی کاسه‌های تودرتو خاک', focus: 'center center' },
        { src: 'assets/images/col-table-platter.jpg', alt: 'هماهنگی بافت فصل سفره خاموش', focus: 'center center' }
      ]
    },
    {
      id: 'fp-11',
      sku: 'FP-11',
      collectionSlug: 'quiet-table',
      titleFa: 'دیس بیضی ارگانیک ماسه‌ای',
      titleEn: 'ORGANIC SAND OVAL PLATTER',
      category: 'tableware',
      categoryLabelFa: 'سفره و سرو',
      price: 3850000,
      availability: 'made-to-order',
      availabilityLabelFa: 'ساخت به سفارش',
      stock: 5,
      leadTimeFa: 'شکل‌دهی و پخت اختصاصی طی ۱۰ تا ۱۲ روز کاری',
      isOneOfAKind: false,
      isLimited: false,
      isHandmade: true,
      isCustomizable: true,
      glazeFilter: 'raw-ochre',
      glazeLabelFa: 'لعاب ساتن مات صورتی-ماسه‌ای خام',
      clayFa: 'استون‌ور کرم-نخودی طبیعی',
      firingTempFa: '۱۲۴۰ درجه سانتی‌گراد',
      dimensionsFa: 'طول ۳۴ سانتی‌متر × عرض ۲۲ سانتی‌متر × ارتفاع ۳.۵ سانتی‌متر',
      weightFa: '۹۸۰ گرم',
      foodSafeFa: 'ایمن خوراکی — مناسب سرو نان، پنیر، میوه و غذای اصلی',
      shortNoteFa: 'شکل‌دهی آزاد با اسلب — قابل سفارش در چیدمان‌های ۴ و ۶ نفره',
      storyFa:
        'دیسی پهن و کم‌عمق که با پهن‌کردن ورقه‌ی خاک و بالا آوردن نرم لبه‌ها با دست پدید آمده است. ته‌رنگ گرم ماسه‌ای آن نور میز را آرام بازمی‌تاباند و برای ضیافت‌های بی‌تکلف شکل گرفته است.',
      careFa:
        'شست‌وشو با آب ولرم و مایع ملایم. قابل استفاده در فر تا ۱۸۰ درجه با گرم‌شدن تدریجی.',
      images: [
        { src: 'assets/images/col-table-platter.jpg', alt: 'دیس بیضی ارگانیک ماسه‌ای', focus: 'center center' },
        { src: 'assets/images/col-table-nested.jpg', alt: 'ترکیب دیس با کاسه‌های سفره خاموش', focus: 'center center' }
      ]
    },
    {
      id: 'fp-12',
      sku: 'FP-12',
      collectionSlug: 'quiet-table',
      titleFa: 'دوگانه‌ی سرو ذغالی مات',
      titleEn: 'CHARCOAL MATTE SERVING DUO',
      category: 'tableware',
      categoryLabelFa: 'سفره و سرو',
      price: 4300000,
      availability: 'ready',
      availabilityLabelFa: 'آماده تحویل',
      stock: 2,
      leadTimeFa: 'تحویل از آرشیو استودیو طی ۴۸ ساعت',
      isOneOfAKind: false,
      isLimited: true,
      isHandmade: true,
      isCustomizable: true,
      glazeFilter: 'dark-oxide',
      glazeLabelFa: 'لعاب ذغالی ساتن مات',
      clayFa: 'استون‌ور تیره با اکسید منگنز',
      firingTempFa: '۱۲۴۰ درجه سانتی‌گراد',
      dimensionsFa: 'کاسه: قطر ۲۳ × ارتفاع ۹ سانتی‌متر | بشقاب تخت: قطر ۲۷ سانتی‌متر',
      weightFa: '۱٬۵۵۰ گرم',
      foodSafeFa: 'ایمن خوراکی — مقاوم به لک و مناسب سرو سالاد و پاستا',
      shortNoteFa: 'تیراژ محدود — کنتراست عمیق در برابر رنگ طبیعی خوراک',
      storyFa:
        'کنتراست رنگ ذغالیِ عمیق در برابر تازگی سبزیجات و رنگ‌های طبیعی خوراک، نقطه‌ی آغاز این دوگانه بود. پوسته‌ی مخملی لعاب ساتن مات نه نور تند برمی‌گرداند و نه ردّ انگشت را نگه می‌دارد.',
      careFa:
        'مناسب شست‌وشوی دستی با اسفنج نرم. برای حفظ جلوه‌ی مخملی تیره، از سیم ظرفشویی و شوینده‌های ساینده پرهیز نمایید.',
      images: [
        { src: 'assets/images/col-table-charcoal.jpg', alt: 'دوگانه‌ی سرو ذغالی مات', focus: 'center center' },
        { src: 'assets/images/col-table-nested.jpg', alt: 'فصل سفره خاموش', focus: 'center center' }
      ]
    }
  ]
};
