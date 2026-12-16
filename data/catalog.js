/* ==========================================================================
   FARDA POTTERY — Curated Collections, Art Pieces & Studio Catalog
   برای افزودن کالکشن جدید یا جایگزینی تصاویر واقعی خودتان، کافی است مسیر
   تصاویر در پوشه assets/images/ و متن‌های این فایل را ویرایش کنید.
   ========================================================================== */

window.FARDA_DATA = {
  brand: {
    nameEn: 'FARDA POTTERY',
    nameFa: 'فردا پاتری',
    subtitleFa: 'کارگاه سفالگری و اشیای حجمی معاصر',
    cityFa: 'تهران، ایران',
    instagram: '@farda.pottery',
    whatsapp: '+98 912 000 0000',
    email: 'studio@fardapottery.ir',
    studioAddressFa: 'تهران، خیابان فرشته، کوچه سرو، پلاک ۱۴ — بازدید با هماهنگی قبلی',
    manifestoFa:
      'خاک، حافظه‌ی فشرده‌ی زمین است. در فردا، هر شیء با صبر چرخ، ردّ انگشتان و دمای ۱۲۴۰ درجه‌ی کوره شکل می‌گیرد تا در سکوتِ خانه، حضوری زنده و مانا داشته باشد.',
    hero: {
      eyebrowEn: 'CONTEMPORARY CERAMIC ATELIER — TEHRAN',
      titleEn: 'FARDA POTTERY',
      titleFa: 'اشیای خاموشِ خاک و آتش',
      leadFa:
        'مجموعه‌ای از ظروف و حجم‌های سرامیکی دست‌ساز که هرکدام با داستان، بافت و شناسنامه‌ی منحصربه‌فرد خود متولد می‌شوند.',
      image: 'assets/images/hero-monolith.jpg',
      featuredCollectionSlug: 'ash-and-monolith'
    },
    atelier: {
      image: 'assets/images/atelier-hands.jpg',
      eyebrowEn: 'THE ATELIER & PROCESS',
      titleFa: 'از خاک خام تا حضورِ ماندگار در فضا',
      quoteFa:
        '«ما به دنبال تقارن ماشینی نیستیم؛ زیبایی در همان لرزش ظریف دست بر لبه ظرف و ردّ غیرقابل تکرار آتش روی لعاب است.»',
      paragraphsFa: [
        'استودیو سفالگری فردا از میل به کُند کردنِ ریتم روزمره و بازگشت به لمس مواد صادقانه شکل گرفت. تمامی آثار این کارگاه به‌صورت دستی — با چرخ سفالگری یا تکنیک‌های شکل‌دهی آزاد — از خاک‌های استون‌ور شاموت‌دار و غنی از آهن ساخته می‌شوند.',
        'هر کالکشن مانند یک فصل روایی است؛ از آزمون‌وخطای لعاب‌های معدنی خاکستر و اخرا تا ثبت دمای کوره و شماره‌گذاری دستی زیر هر اثر. هیچ دو قطعه‌ای دقیقاً یکسان نیستند، چرا که آتش همیشه آخرین امضا را پای کار می‌زند.'
      ],
      steps: [
        { num: '۰۱', titleEn: 'CLAY BODY', titleFa: 'گزینش و ورز خاک', descFa: 'ترکیب خاک استون‌ور شاموت‌دار و رس طبیعی با بافت سنگی و استحکام بالا' },
        { num: '۰۲', titleEn: 'HAND FORMING', titleFa: 'چرخ‌کاری و شکل‌دهی آزاد', descFa: 'تراش و فرم‌دهی آرام با حفظ ردّ دست، انحناهای طبیعی و دیواره‌های ارگانیک' },
        { num: '۰۳', titleEn: 'MINERAL GLAZE', titleFa: 'لعاب‌زنی معدنی', descFa: 'استفاده از لعاب‌های مات خاکستر، اکسید آهن و لعاب‌های ایمن خوراکی' },
        { num: '۰۴', titleEn: 'HIGH FIRING', titleFa: 'پخت در ۱۲۴۰ درجه', descFa: 'پخت دو مرحله‌ای در دمای بالا برای ماندگاری، ضدآب بودن و بافت لمس‌پذیر' }
      ]
    }
  },

  categories: [
    { id: 'vases', titleFa: 'گلدان‌ها و حجم‌ها', titleEn: 'VASES & VESSELS', cover: 'assets/images/col-earth-basalt.jpg', countNote: 'تک‌نسخه و حجمی' },
    { id: 'bowls', titleFa: 'کاسه‌ها و پایه‌دارها', titleEn: 'BOWLS & PEDESTALS', cover: 'assets/images/col-ash-pedestal.jpg', countNote: 'فرم‌های معماری' },
    { id: 'mugs', titleFa: 'ماگ و آیین چای', titleEn: 'MUGS & TEA RITUAL', cover: 'assets/images/col-morning-mugs.jpg', countNote: 'کاربردیِ روزمره' },
    { id: 'tableware', titleFa: 'ظروف سرو و میز', titleEn: 'TABLEWARE', cover: 'assets/images/col-table-platter.jpg', countNote: 'لعاب ایمن خوراکی' }
  ],

  shippingMethods: [
    {
      id: 'post-safe',
      titleFa: 'ارسال پستی ویژه (بسته‌بندی دو لایه ضدضربه — سراسر ایران)',
      etaFa: '۳ تا ۵ روز کاری',
      price: 220000,
      freeAbove: 10000000
    },
    {
      id: 'tehran-courier',
      titleFa: 'پیک اختصاصی استودیو فردا (تهران)',
      etaFa: '۱ تا ۲ روز کاری با هماهنگی زمان تحویل',
      price: 180000,
      freeAbove: 12000000
    },
    {
      id: 'studio-pickup',
      titleFa: 'تحویل حضوری از کارگاه فردا (تهران)',
      etaFa: 'آماده تحویل ۲۴ ساعت پس از ثبت سفارش',
      price: 0,
      freeAbove: 0
    }
  ],

  discountCodes: {
    FARDA10: { percent: 10, labelFa: 'کد خوش‌آمدگویی استودیو فردا (۱۰٪)' },
    ATELIER15: { percent: 15, labelFa: 'کد ویژه کلکسیونرها (۱۵٪)' }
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
        'الهام‌گرفته از سکوت صخره‌های خاکستری در سپیده‌دم و ردّ ملایم خاکستر در کوره. این مجموعه بر تقابلِ وزن و معلق‌بودن تمرکز دارد؛ کاسه‌ها و گلدان‌هایی که روی پایه‌های استوانه‌ای محکم ایستاده‌اند تا همچون مجسمه‌های کوچک معماری در فضا تنفس کنند.',
      storyExtendedFa: [
        'کالکشن «خاکستر و سنگ» حاصل شش ماه آزمون بر روی نسبت شاموت درشت و لعاب‌های ماتِ بدون براقیت است. هدف ما ساختن سطوحی بود که هنگام لمس، یادآور سنگ تراش‌خورده و گچ خام باشند اما از نظر کاربردی کاملاً مقاوم و ضدآب بمانند.',
        'هر قطعه در این مجموعه ابتدا در دو بخش جداگانه روی چرخ شکل می‌گیرد و پس از رسیدن به حالت چرمی، با دقت به یکدیگر پیوند می‌خورد. در دمای ۱۲۴۰ درجه، ذرات آهن درون خاک به سطح لعاب نفوذ می‌کنند و لکه‌های بسیار ظریف و غیرقابل پیش‌بینی می‌سازند.'
      ],
      clayFa: 'استون‌ور شاموت‌دار خاکستری',
      glazeFa: 'لعاب مات خاکستر و سنگ‌آهک',
      firingTempFa: '۱۲۴۰ درجه سانتی‌گراد',
      yearFa: '۱۴۰۵ — مجموعه جاری',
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
      subtitleFa: 'ماگ‌ها، فنجان‌ها و ظروف آیین چای و قهوه صبحگاهی',
      storyFa:
        'برای پنج دقیقه‌ی آرامش پیش از شروع شلوغی شهر؛ زمانی که گرمای فنجان از میان لعاب شیریِ نیمه‌مات به کف دست می‌رسد. لبه‌های بدون لعابِ این مجموعه، رنگ گرم خاک برشته را عریان نگه می‌دارند تا تماس لب و انگشت با اصالت گل حفظ شود.',
      storyExtendedFa: [
        '«سحرِ خاکی» با نگاهی صمیمی به اشیای روزمره طراحی شده است؛ اشیایی که هر روز صبح لمسشان می‌کنیم. دسته‌های ماگ‌ها به‌صورت دستی کشیده شده‌اند تا وزن ظرف در دست متعادل و دلپذیر باشد.',
        'لعاب شیریِ دست‌ساز این کالکشن در ضخامت‌های متفاوت رفتارهای گوناگونی نشان می‌دهد: جایی که نازک‌تر است، رنگ گرمِ اُخرایی خاک زیرین از پشت آن می‌درخشد و خطی زنده در امتداد لبه می‌سازد.'
      ],
      clayFa: 'استون‌ور نقطه‌دار کرم و آهن‌دار',
      glazeFa: 'لعاب شیری نیمه‌مات با لبه خام',
      firingTempFa: '۱۲۲۰ درجه سانتی‌گراد',
      yearFa: '۱۴۰۵ — تولید محدود کارگاهی',
      editionNoteFa: 'دست‌ساز روی چرخ — مناسب استفاده روزمره',
      coverImage: 'assets/images/col-morning-mugs.jpg',
      secondaryImage: 'assets/images/col-morning-espresso.jpg',
      tags: ['دست‌ساز', 'ایمن خوراکی', 'آیین چای و قهوه']
    },
    {
      slug: 'earth-memory',
      number: '03',
      numberFa: '۰۳',
      titleFa: 'حافظه خاک',
      titleEn: 'EARTH MEMORY',
      subtitleFa: 'گلدان‌های حجمی، اکسیدهای تیره و پیوندِ خاک و گیاه',
      storyFa:
        '«خاک، حافظه‌ی فشرده‌ی زمین است.» در این مجموعه، فرم‌ها از نظم هندسی فاصله می‌گیرند و با تکنیک شکل‌دهی آزاد با دست (Hand-built) جان می‌گیرند. ترکیب اکسیدهای قهوه‌ای سوخته، اخرای خام و گل استخوانی، هر گلدان را به یک اثر تندیس‌وار مستقل تبدیل می‌کند.',
      storyExtendedFa: [
        'در «حافظه خاک» هیچ قالبی در کار نیست. هر گلدان طی چند روز، لایه‌به‌لایه با تکنیک فیتیله و پینچ ساخته می‌شود تا ریتم طبیعی انگشتان روی بدنه باقی بماند.',
        'برخی قطعات این مجموعه برای میزبانی از یک شاخه خشک یا گیاه مینیمال طراحی شده‌اند و برخی دیگر — همچون حجم بازالت و سنگ — به‌تنهایی بر روی کنسول یا کتابخانه، نقطه‌ی تمرکز فضا هستند.'
      ],
      clayFa: 'رس آهن‌دار تیره و خاک اخرایی',
      glazeFa: 'اکسید منگنز، اخرا و لعاب معدنی مات',
      firingTempFa: '۱۲۳۰ درجه سانتی‌گراد',
      yearFa: '۱۴۰۵ — آرشیو گالری',
      editionNoteFa: 'تک‌نسخه با شناسنامه امضاشده',
      coverImage: 'assets/images/col-earth-basalt.jpg',
      secondaryImage: 'assets/images/col-earth-ochre.jpg',
      tags: ['تک‌نسخه', 'شکل‌دهی آزاد', 'حجم دکوراتیو']
    },
    {
      slug: 'quiet-table',
      number: '04',
      numberFa: '۰۴',
      titleFa: 'سفره خاموش',
      titleEn: 'QUIET TABLE',
      subtitleFa: 'کاسه‌های تودرتو، دیس‌های ارگانیک و ظروف سرو معاصر',
      storyFa:
        'ظروفی برای کُند کردن زمان بر سر میز و شریک شدنِ غذا در فضایی بی‌تکلف. خطوط نرم، عمق‌های حساب‌شده و طیف رنگ‌های ماسه‌ای، خاکی و ذغالی، پس‌زمینه‌ای آرام برای رنگ طبیعی خوراک و میوه می‌سازند.',
      storyExtendedFa: [
        'مجموعه «سفره خاموش» برای میزبانانی طراحی شده که زیبایی را در سادگی و بافت می‌جویند. تمامی لعاب‌های این مجموعه عاری از سرب و کاملاً ایمن برای تماس با غذا و شست‌وشوی مداوم هستند.',
        'از دیس‌های بیضی شکل‌دهی‌شده با دست گرفته تا کاسه‌های تودرتویی که در سه طیف خاک کنار هم می‌نشینند، این مجموعه هم به‌صورت تکی و هم به‌صورت ست سفارشی برای منازل و کافه‌رستوران‌ها قابل سفارش است.'
      ],
      clayFa: 'استون‌ور ترکیبی ماسه‌ای و ذغالی',
      glazeFa: 'لعاب ساتن مات ایمن خوراکی',
      firingTempFa: '۱۲۴۰ درجه سانتی‌گراد',
      yearFa: '۱۴۰۵ — قابل سفارش در ست',
      editionNoteFa: 'موجود و قابل شخصی‌سازی برای تعداد بالا',
      coverImage: 'assets/images/col-table-nested.jpg',
      secondaryImage: 'assets/images/col-table-charcoal.jpg',
      tags: ['دست‌ساز', 'قابل شخصی‌سازی', 'ظروف سرو']
    }
  ],

  pieces: [
    // --- Collection 01: Ash & Monolith ---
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
      availabilityLabelFa: 'آماده ارسال',
      stock: 1,
      leadTimeFa: 'ارسال طی ۴۸ ساعت',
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
      foodSafeFa: 'مناسب میوه، سرو خشک و چیدمان دکوراتیو',
      shortNoteFa: 'تک‌نسخه — پایه استوانه‌ای یکپارچه با بافت سنگی',
      storyFa:
        'این کاسه‌ی پایه‌دار با الهام از ستون‌های کوتاه سنگی و توازنِ جرم بر سطح، در دو مرحله روی چرخ ساخته و سپس به هم متصل شده است. سطح خارجی آن بافتِ زبر و زنده‌ی خاک شاموت‌دار را حفظ کرده و در فضای نشیمن یا روی میز غذاخوری، حضوری آرام و تندیس‌وار ایجاد می‌کند.',
      careFa:
        'برای حفظ بافت مات و معدنی لعاب، با دستمال نمدار یا آب ولرم و اسفنج نرم به‌صورت دستی شسته شود. از قرار دادن در ماشین ظرفشویی و شوک حرارتی ناگهانی خودداری کنید.',
      images: [
        { src: 'assets/images/col-ash-pedestal.jpg', alt: 'کاسه پایه‌دار مونولیت — نمای اصلی استودیو', focus: 'center center' },
        { src: 'assets/images/hero-monolith.jpg', alt: 'کاسه پایه‌دار مونولیت در ترکیب مجموعه خاکستر و سنگ', focus: '65% 65%' }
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
      availabilityLabelFa: 'آماده ارسال',
      stock: 1,
      leadTimeFa: 'ارسال طی ۴۸ ساعت',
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
      foodSafeFa: 'ضدآب در بخش داخلی — مناسب گل تازه و شاخه خشک',
      shortNoteFa: 'تک‌نسخه شماره‌گذاری‌شده — شکل‌دهی آزاد با دست',
      storyFa:
        'فرمی برگرفته از سنگ‌های فرسایش‌یافته در باد. دیواره‌ی ضخیم و بافت خشن آتشفشانی در بیرون با لعاب کاملاً ضدآب در درون همراه شده است تا هم به‌عنوان یک حجم مستقل گالری و هم میزبان شاخه‌های طبیعی بدرخشد.',
      careFa:
        'بخش درونی را می‌توان به‌راحتی با آب ولرم شست. برای پاک‌سازی گردوغبار از سطح بافت‌دار بیرونی، از برس نرم یا دستمال خشک استفاده شود.',
      images: [
        { src: 'assets/images/col-ash-vessel.jpg', alt: 'گلدان تندیس‌وار خاکستر — نمای تمام‌قد', focus: 'center center' },
        { src: 'assets/images/hero-monolith.jpg', alt: 'بافت خاکستر در نورپردازی گالری', focus: '35% 55%' }
      ]
    },
    {
      id: 'fp-03',
      sku: 'FP-03',
      collectionSlug: 'ash-and-monolith',
      titleFa: 'ست سه تکه معماری مونولیت',
      titleEn: 'MONOLITH ARCHITECTURAL TRIO',
      category: 'bowls',
      categoryLabelFa: 'کاسه‌ها و پایه‌دارها',
      price: 14900000,
      availability: 'made-to-order',
      availabilityLabelFa: 'ساخت به سفارش',
      stock: 3,
      leadTimeFa: 'آماده‌سازی و پخت طی ۱۴ تا ۱۸ روز کاری',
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
      shortNoteFa: 'نسخه محدود — امکان تنظیم ابعاد برای پروژه‌های دکوراسیون',
      storyFa:
        'سه‌گانه‌ای هماهنگ در ارتفاع‌های متفاوت که بر اساس ریتم سایه‌روشن طراحی شده است. کنار هم چیدن این سه حجم روی کنسول یا جزیره آشپزخانه، منظره‌ای آرام و مجسمه‌گونه در فضا می‌آفریند.',
      careFa:
        'شست‌وشوی ملایم دستی با آب ولرم. هر سه قطعه در جعبه‌ی چوبی-مقوایی اختصاصی با شناسنامه مجموعه ارسال می‌شوند.',
      images: [
        { src: 'assets/images/hero-monolith.jpg', alt: 'ست سه تکه معماری مونولیت', focus: 'center center' },
        { src: 'assets/images/col-ash-pedestal.jpg', alt: 'جزئیات بافت کاسه پایه‌دار', focus: 'center center' }
      ]
    },

    // --- Collection 02: Still Morning ---
    {
      id: 'fp-04',
      sku: 'FP-04',
      collectionSlug: 'still-morning',
      titleFa: 'ماگ دست‌ساز سحر (جفت)',
      titleEn: 'STILL MORNING MUG PAIR',
      category: 'mugs',
      categoryLabelFa: 'ماگ و آیین چای',
      price: 2650000,
      availability: 'ready',
      availabilityLabelFa: 'آماده ارسال',
      stock: 4,
      leadTimeFa: 'ارسال طی ۴۸ ساعت',
      isOneOfAKind: false,
      isLimited: false,
      isHandmade: true,
      isCustomizable: true,
      glazeFilter: 'cream-speckle',
      glazeLabelFa: 'لعاب شیری نقطه‌دار با لبه خام',
      clayFa: 'استون‌ور کرم با دانه‌های آهن طبیعی',
      firingTempFa: '۱۲۲۰ درجه سانتی‌گراد',
      dimensionsFa: 'ارتفاع ۹.۵ سانتی‌متر × قطر ۸.۵ سانتی‌متر (حجم ۳۲۰ میلی‌لیتر)',
      weightFa: '۳۴۰ گرم (هر عدد)',
      foodSafeFa: 'کاملاً ایمن خوراکی، عاری از سرب و مقاوم به نوشیدنی داغ',
      shortNoteFa: 'دست‌ساز روی چرخ — لبه‌ی برشته‌ی خاک خام',
      storyFa:
        'طراحی‌شده برای نوشیدنی‌های آرامِ صبحگاهی. انحنای ملایم بدنه و دسته‌ی پهن دست‌کشیده باعث می‌شود ماگ به‌نرمی در کف دست بنشیند و گرمای قهوه یا دمنوش را بدون داغ‌کردن انگشتان منتقل کند.',
      careFa:
        'مناسب شست‌وشوی روزمره با دست و قابل شست‌وشو در ماشین ظرفشویی (طبقه بالا). برای دوام بیشتر بافت لعاب، شست‌وشوی دستی توصیه می‌شود.',
      images: [
        { src: 'assets/images/col-morning-mugs.jpg', alt: 'جفت ماگ دست‌ساز سحر', focus: 'center center' },
        { src: 'assets/images/col-morning-espresso.jpg', alt: 'بافت لعاب شیری و خاک خام در مجموعه سحر خاکی', focus: 'center center' }
      ]
    },
    {
      id: 'fp-05',
      sku: 'FP-05',
      collectionSlug: 'still-morning',
      titleFa: 'ست فنجان اسپرسو و نعلبکی خاکی',
      titleEn: 'RAW RIM ESPRESSO SET',
      category: 'mugs',
      categoryLabelFa: 'ماگ و آیین چای',
      price: 2950000,
      availability: 'ready',
      availabilityLabelFa: 'آماده ارسال',
      stock: 3,
      leadTimeFa: 'ارسال طی ۴۸ ساعت',
      isOneOfAKind: false,
      isLimited: true,
      isHandmade: true,
      isCustomizable: true,
      glazeFilter: 'cream-speckle',
      glazeLabelFa: 'لعاب جو‌دوسر مات با پایه بدون لعاب',
      clayFa: 'استون‌ور نقطه‌دار طبیعی',
      firingTempFa: '۱۲۲۰ درجه سانتی‌گراد',
      dimensionsFa: 'فنجان: ۶ × ۶.۵ سانتی‌متر (۹۰ میلی‌لیتر) | نعلبکی: ۱۳ سانتی‌متر',
      weightFa: '۵۲۰ گرم (ست دو نفره)',
      foodSafeFa: 'ایمن خوراکی — حفظ عالی دمای اسپرسو',
      shortNoteFa: 'نسخه محدود کارگاهی — شامل ۲ فنجان و ۲ نعلبکی ارگانیک',
      storyFa:
        'نعلبکی‌های این ست با لبه‌های آزاد و کمی نامتقارن شکل گرفته‌اند تا حس دست‌ساز بودن در هر جزئیات لمس شود. ضخامت دیواره‌ی فنجان به‌گونه‌ای تنظیم شده که کرمای اسپرسو و گرمای آن را طولانی‌تر نگه دارد.',
      careFa:
        'پس از مصرف با آب گرم شسته شود. لکه‌های احتمالی قهوه روی لعاب روشن با اندکی جوش‌شیرین و اسفنج نرم به‌آسانی برطرف می‌شود.',
      images: [
        { src: 'assets/images/col-morning-espresso.jpg', alt: 'ست فنجان اسپرسو و نعلبکی خاکی', focus: 'center center' },
        { src: 'assets/images/col-morning-mugs.jpg', alt: 'مجموعه سحر خاکی در نور صبحگاه', focus: 'center center' }
      ]
    },
    {
      id: 'fp-06',
      sku: 'FP-06',
      collectionSlug: 'still-morning',
      titleFa: 'قوری و پیاله چای مراسمی',
      titleEn: 'RITUAL STONEWARE TEAPOT',
      category: 'mugs',
      categoryLabelFa: 'ماگ و آیین چای',
      price: 5900000,
      availability: 'ready',
      availabilityLabelFa: 'آماده ارسال',
      stock: 1,
      leadTimeFa: 'ارسال طی ۴۸ ساعت',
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
      foodSafeFa: 'دارای صافی سرامیکی داخلی دست‌ساز — ایمن خوراکی',
      shortNoteFa: 'تک‌نسخه — با صافی داخلی سوراخ‌کاری‌شده با دست',
      storyFa:
        'الهام‌گرفته از آیین آرام دم‌کشیدن چای. لوله‌ی قوری با دقت مهندسی شده تا جریان چای بدون چکه قطع شود و بافت تیره‌ی اکسید آهن در تقابل با رنگ طلایی چای دم‌کشیده، تجربه‌ای حسی و آرام می‌آفریند.',
      careFa:
        'بدون شوینده‌های قوی و صرفاً با آب داغ شسته شود تا رایحه‌ی چای طبیعی در بافت درونی حفظ بماند. روی شعله مستقیم قرار نگیرد.',
      images: [
        { src: 'assets/images/col-morning-teapot.jpg', alt: 'قوری و پیاله چای مراسمی', focus: 'center center' },
        { src: 'assets/images/atelier-hands.jpg', alt: 'فرآیند چرخ‌کاری دستی در کارگاه فردا', focus: 'center center' }
      ]
    },

    // --- Collection 03: Earth Memory ---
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
      availabilityLabelFa: 'آماده ارسال',
      stock: 1,
      leadTimeFa: 'ارسال طی ۴۸ ساعت',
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
      foodSafeFa: 'اثر حجمی دکوراتیو — قابل استفاده با یا بدون قطعه سنگی فوقانی',
      shortNoteFa: 'تک‌نسخه گالری — دو قطعه مجزا با قابلیت استفاده به‌عنوان گلدان',
      storyFa:
        'گفت‌وگویی میان نظم استوانه‌ی تیره و بی‌نظمیِ شاعرانه‌ی سنگ خام. بخش بالایی به‌صورت آزاد از خاک شاموت‌دار شکل داده شده و مانند درپوشی تندیس‌وار روی گلدان می‌نشیند؛ با برداشتن آن، استوانه به گلدانی مینیمال بدل می‌شود.',
      careFa:
        'با دستمال خشک یا کمی نمدار تمیز شود. هر دو قطعه همراه با شناسنامه امضاشده‌ی اثر ارسال می‌گردند.',
      images: [
        { src: 'assets/images/col-earth-basalt.jpg', alt: 'حجم و گلدان سنگ و بازالت', focus: 'center center' },
        { src: 'assets/images/col-earth-branch.jpg', alt: 'نمای مکمل مجموعه حافظه خاک', focus: 'center center' }
      ]
    },
    {
      id: 'fp-08',
      sku: 'FP-08',
      collectionSlug: 'earth-memory',
      titleFa: 'گلدان دوگوشه گلِ اخرا',
      titleEn: 'OCHRE AMPHORA VASE',
      category: 'vases',
      categoryLabelFa: 'گلدان‌ها و حجم‌ها',
      price: 6100000,
      availability: 'ready',
      availabilityLabelFa: 'آماده ارسال',
      stock: 1,
      leadTimeFa: 'ارسال طی ۴۸ ساعت',
      isOneOfAKind: true,
      isLimited: true,
      isHandmade: true,
      isCustomizable: false,
      glazeFilter: 'raw-ochre',
      glazeLabelFa: 'پتینه معدنی اخرا و سفال خام',
      clayFa: 'خاک رس سرخ و اخرای طبیعی',
      firingTempFa: '۱۱۸۰ درجه سانتی‌گراد',
      dimensionsFa: 'ارتفاع ۲۹ سانتی‌متر × عرض ۱۸ سانتی‌متر',
      weightFa: '۱٬۵۲۰ گرم',
      foodSafeFa: 'لعاب ضدآب داخلی — مناسب شاخه‌های خشک و گل تازه',
      shortNoteFa: 'تک‌نسخه — بازخوانی معاصر فرم‌های باستانی سفال ایران',
      storyFa:
        'یادآور سبوها و آمفوراهای کهن فلات ایران، اما با زبانی پالایش‌شده و معاصر. دو دسته‌ی ظریف با دست بر شانه‌ی گلدان نشانده شده و سطح بیرونی با لایه‌ی نازک اکسید اخرا پتینه‌کاری شده تا گرمای خاکِ آفتاب‌خورده را به فضا بیاورد.',
      careFa:
        'بخش بیرونی فاقد لعاب براق است؛ تنها با دستمال نرم تمیز شود و از تماس مواد شوینده اسیدی با بدنه پرهیز گردد.',
      images: [
        { src: 'assets/images/col-earth-ochre.jpg', alt: 'گلدان دوگوشه گل اخرا', focus: 'center center' },
        { src: 'assets/images/col-earth-basalt.jpg', alt: 'مجموعه حافظه خاک', focus: 'center center' }
      ]
    },
    {
      id: 'fp-09',
      sku: 'FP-09',
      collectionSlug: 'earth-memory',
      titleFa: 'گلدان ارگانیک دست‌سازِ شاخه',
      titleEn: 'ORGANIC PINCHED BRANCH VASE',
      category: 'vases',
      categoryLabelFa: 'گلدان‌ها و حجم‌ها',
      price: 4750000,
      availability: 'ready',
      availabilityLabelFa: 'آماده ارسال',
      stock: 1,
      leadTimeFa: 'ارسال طی ۴۸ ساعت',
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
      foodSafeFa: 'کاملاً ضدآب — مناسب تک‌شاخه گیاه و گل خشک',
      shortNoteFa: 'تک‌نسخه — ساخته‌شده تماماً با تکنیک پینچ و ردّ دست',
      storyFa:
        'دهانه‌ی نامتقارن و دیواره‌ی نرم این گلدان بدون کمک چرخ سفالگری و تنها با فشار آرام انگشتان شکل گرفته است. لعاب استخوانی نیمه‌مات در نقاطی اندکی شره کرده تا مسیر گرما در کوره مانند نقاشیِ خاموش روی بدنه ثبت شود.',
      careFa:
        'شست‌وشو با آب ولرم و دستمال نرم. مناسب قرارگیری در نور طبیعی کنار پنجره یا روی میز کار.',
      images: [
        { src: 'assets/images/col-earth-branch.jpg', alt: 'گلدان ارگانیک دست‌ساز شاخه', focus: 'center center' },
        { src: 'assets/images/col-earth-ochre.jpg', alt: 'جزئیات فرم‌های ارگانیک مجموعه حافظه خاک', focus: 'center center' }
      ]
    },

    // --- Collection 04: Quiet Table ---
    {
      id: 'fp-10',
      sku: 'FP-10',
      collectionSlug: 'quiet-table',
      titleFa: 'ست سه عددی کاسه‌های تودرتوِ خاک',
      titleEn: 'NESTED EARTH BOWLS (SET OF 3)',
      category: 'bowls',
      categoryLabelFa: 'کاسه‌ها و پایه‌دارها',
      price: 4900000,
      availability: 'ready',
      availabilityLabelFa: 'آماده ارسال',
      stock: 3,
      leadTimeFa: 'ارسال طی ۴۸ ساعت',
      isOneOfAKind: false,
      isLimited: true,
      isHandmade: true,
      isCustomizable: true,
      glazeFilter: 'raw-ochre',
      glazeLabelFa: 'سه‌گانه لعاب ماسه‌ای، برشته و اسپرسو مات',
      clayFa: 'استون‌ور خشن با رنگدانه‌های معدنی',
      firingTempFa: '۱۲۴۰ درجه سانتی‌گراد',
      dimensionsFa: 'قطرها: ۱۲، ۱۶ و ۲۱ سانتی‌متر',
      weightFa: 'مجموعاً ۱٬۴۲۰ گرم',
      foodSafeFa: 'کاملاً ایمن خوراکی — مناسب سرو سالاد، پیش‌غذا و میوه',
      shortNoteFa: 'ست ۳ عددی تودرتو — پالت طبیعی زمین',
      storyFa:
        'سه کاسه که دقیقاً در آغوش هم جای می‌گیرند؛ از کوچک‌ترین کاسه با رنگ ماسه‌ای روشن تا بزرگ‌ترین کاسه در طیف قهوه‌ای-اسپرسوی عمیق. هنگام چیدمان کنار هم روی قفسه باز، مانند یک ترکیب‌بندی نقاشانه از لایه‌های زمین دیده می‌شوند.',
      careFa:
        'قابل شست‌وشوی دستی و ماشین ظرفشویی. به دلیل بافت مات لعاب، استفاده از قاشق چوبی یا سرامیکی از ایجاد خط قاشق فلزی جلوگیری می‌کند.',
      images: [
        { src: 'assets/images/col-table-nested.jpg', alt: 'ست سه عددی کاسه‌های تودرتو خاک', focus: 'center center' },
        { src: 'assets/images/col-table-platter.jpg', alt: 'هماهنگی بافت مجموعه سفره خاموش', focus: 'center center' }
      ]
    },
    {
      id: 'fp-11',
      sku: 'FP-11',
      collectionSlug: 'quiet-table',
      titleFa: 'دیس بیضی ارگانیک ماسه‌ای',
      titleEn: 'ORGANIC SAND OVAL PLATTER',
      category: 'tableware',
      categoryLabelFa: 'ظروف سرو و میز',
      price: 3850000,
      availability: 'made-to-order',
      availabilityLabelFa: 'ساخت به سفارش',
      stock: 5,
      leadTimeFa: 'آماده‌سازی طی ۱۰ تا ۱۲ روز کاری',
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
      shortNoteFa: 'شکل‌دهی آزاد با اسلب — قابل سفارش در ست‌های ۴ و ۶ نفره',
      storyFa:
        'دیسی پهن و کم‌عمق که با پهن‌کردن ورقه‌ی خاک و بلندکردن نرم لبه‌ها با دست ساخته شده است. رنگ گرم ماسه‌ایِ آن نور میز را منعکس می‌کند و برای دورهمی‌های صمیمی و چیدمان‌های مینیمال طراحی شده است.',
      careFa:
        'شست‌وشو با آب ولرم و مایع ظرفشویی ملایم. قابل استفاده در فر تا ۱۸۰ درجه با گرم‌شدن تدریجی.',
      images: [
        { src: 'assets/images/col-table-platter.jpg', alt: 'دیس بیضی ارگانیک ماسه‌ای', focus: 'center center' },
        { src: 'assets/images/col-table-nested.jpg', alt: 'ترکیب دیس با کاسه‌های سفره خاموش', focus: 'center center' }
      ]
    },
    {
      id: 'fp-12',
      sku: 'FP-12',
      collectionSlug: 'quiet-table',
      titleFa: 'ست کاسه و بشقاب سرو ذغالی',
      titleEn: 'CHARCOAL MATTE SERVING DUO',
      category: 'tableware',
      categoryLabelFa: 'ظروف سرو و میز',
      price: 4300000,
      availability: 'ready',
      availabilityLabelFa: 'آماده ارسال',
      stock: 2,
      leadTimeFa: 'ارسال طی ۴۸ ساعت',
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
      shortNoteFa: 'نسخه محدود — کنتراست چشم‌نواز برای سرو غذاهای تازه',
      storyFa:
        'کنتراست رنگ ذغالیِ عمیق در برابر سبزیجات تازه و رنگ‌های طبیعی غذا، نقطه آغاز طراحی این جفت بود. بافت مخملیِ لعاب ساتن مات نه نور تند برمی‌گرداند و نه اثر انگشت را به خود می‌گیرد.',
      careFa:
        'مناسب شست‌وشوی دستی با اسفنج نرم. برای حفظ جلوه‌ی مخملی تیره، از سیم ظرفشویی و شوینده‌های ساینده استفاده نکنید.',
      images: [
        { src: 'assets/images/col-table-charcoal.jpg', alt: 'ست کاسه و بشقاب سرو ذغالی', focus: 'center center' },
        { src: 'assets/images/col-table-nested.jpg', alt: 'مجموعه ظروف سرو سفره خاموش', focus: 'center center' }
      ]
    }
  ]
};
