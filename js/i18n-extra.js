/* =========================================================================
 * i18n-extra.js — 名片「正文」的多语言对照（第二层词典）
 *
 * 为什么用中英双语索引：在线版页面里这些字是英文原文（config 里写的是英文），
 * 单文件版是把中文烘焙进 HTML 的。同一份数据必须两种来源都能命中，
 * 所以每条都同时登记 en 与 zh 两个 key，运行时先查这里，再查 i18n.js。
 * ========================================================================= */
(function () {
  var ITEMS = [
    {
      en: 'Sales Team',
      zh: '销售团队',
      es: 'Equipo de Ventas',
      fr: 'Équipe Commerciale',
      de: 'Vertriebsteam',
      pt: 'Equipe de Vendas',
      ru: 'Отдел продаж',
      ar: 'فريق المبيعات',
      ja: '営業チーム',
      hi: 'सेल्स टीम'
    },
    {
      en: 'International Sales · Precision Machining',
      zh: '国际销售 · 精密加工',
      es: 'Ventas Internacionales · Mecanizado de Precisión',
      fr: 'Ventes Internationales · Usinage de Précision',
      de: 'Internationaler Vertrieb · Präzisionsfertigung',
      pt: 'Vendas Internacionais · Usinagem de Precisão',
      ru: 'Международные продажи · Точная обработка',
      ar: 'المبيعات الدولية · التصنيع الدقيق',
      ja: '国際営業 · 精密加工',
      hi: 'अंतरराष्ट्रीय बिक्री · सटीक मशीनिंग'
    },
    {
      en: 'CNC · Turning · Milling',
      zh: '数控 · 车削 · 铣削',
      es: 'CNC · Torneado · Fresado',
      fr: 'CNC · Tournage · Fraisage',
      de: 'CNC · Drehen · Fräsen',
      pt: 'CNC · Torneamento · Fresamento',
      ru: 'ЧПУ · Точение · Фрезеровка',
      ar: 'CNC · خراطة · تفريز',
      ja: 'CNC · 旋盤 · フライス',
      hi: 'CNC · टर्निंग · मिलिंग'
    },
    {
      en: 'PRECISION MACHINING',
      zh: '精密零件加工',
      es: 'MECANIZADO DE PRECISIÓN',
      fr: 'USINAGE DE PRÉCISION',
      de: 'PRÄZISIONSFERTIGUNG',
      pt: 'USINAGEM DE PRECISÃO',
      ru: 'ТОЧНАЯ ОБРАБОТКА',
      ar: 'تصنيع دقيق',
      ja: '精密加工',
      hi: 'सटीक मशीनिंग'
    },
    {
      en: 'Dossier',
      zh: '公司档案',
      es: 'Ficha',
      de: 'Firmenprofil',
      pt: 'Ficha',
      ru: 'Профиль',
      ar: 'الملف',
      ja: '会社案内',
      hi: 'प्रोफ़ाइल'
    },
    {
      en: 'Luoyang Joybuy Intelligent Equipment Co., Ltd. is a trading-and-manufacturing exporter in Luoyang, Henan, specialising in custom precision parts. Process R&D, precision machining, quality inspection and worldwide export run in-house.',
      zh: '洛阳九贝智能装备有限公司位于河南洛阳，是工贸一体的出口导向型企业，专业从事精密零件定制加工；工艺研发、精密制造、质量检验与全球出口服务均由自有团队完成。',
      es: 'Luoyang Joybuy Intelligent Equipment Co., Ltd. es una exportadora de comercio y fabricación en Luoyang, Henan, especializada en piezas de precisión a medida. I+D de procesos, mecanizado, control de calidad y exportación se realizan en casa.',
      fr: 'Luoyang Joybuy Intelligent Equipment Co., Ltd. est une entreprise exportatrice de négoce et de fabrication à Luoyang, Henan, spécialisée dans les pièces de précision sur mesure. R&D procédés, usinage, contrôle qualité et export sont assurés en interne.',
      de: 'Luoyang Joybuy Intelligent Equipment Co., Ltd. ist ein exportorientiertes Handels- und Fertigungsunternehmen in Luoyang, Henan, spezialisiert auf kundenspezifische Präzisionsteile. Prozessentwicklung, Fertigung, Qualitätsprüfung und Export erfolgen im Haus.',
      pt: 'A Luoyang Joybuy Intelligent Equipment Co., Ltd. é uma exportadora de comércio e fabricação em Luoyang, Henan, especializada em peças de precisão sob medida. P&D de processos, usinagem, controlo de qualidade e exportação são internos.',
      ru: 'Luoyang Joybuy Intelligent Equipment Co., Ltd. — экспортно-производственная компания в Лояне (Хэнань), специализируется на прецизионных деталях по чертежам. Разработка технологии, обработка, контроль качества и экспорт — внутри компании.',
      ar: 'شركة Luoyang Joybuy Intelligent Equipment Co., Ltd. مُصدِّرة تجارية وصناعية في لويانغ، خنان، متخصصة في قطع الدقة حسب الطلب. تطوير العمليات والتصنيع الدقيق وفحص الجودة والتصدير تتم داخليًا.',
      ja: '洛陽九貝智能装備有限公司は河南省洛陽市の貿易・製造一体型の輸出企業で、精密部品の受託加工を専門としています。工程開発、精密加工、品質検査、海外輸出まで自社で対応します。',
      hi: 'Luoyang Joybuy Intelligent Equipment Co., Ltd. लुओयांग, हेनान में स्थित व्यापार एवं निर्माण आधारित निर्यातक है, जो कस्टम सटीक पुर्जों में विशेषज्ञ है। प्रक्रिया अनुसंधान, सटीक मशीनिंग, गुणवत्ता जाँच और वैश्विक निर्यात सब इन-हाउस होता है।'
    },
    {
      en: 'No.1 Hedong Group, Peilou Community, Hanguan Subdistrict, Xin\'an County, Luoyang, Henan',
      zh: '河南省洛阳市新安县汉关街道牌楼社区河东组 1 号',
      es: 'N.º 1, Grupo Hedong, comunidad de Peilou, subdistrito de Hanguan, condado de Xin\'an, Luoyang, Henan',
      fr: 'N° 1, groupe Hedong, communauté de Peilou, sous-district de Hanguan, comté de Xin\'an, Luoyang, Henan',
      de: 'Nr. 1, Hedong-Gruppe, Gemeinde Peilou, Unterbezirk Hanguan, Kreis Xin\'an, Luoyang, Henan',
      pt: 'N.º 1, Grupo Hedong, comunidade de Peilou, subdistrito de Hanguan, condado de Xin\'an, Luoyang, Henan',
      ru: '№ 1, группа Hedong, община Пэйлоу, район Ханьгуань, уезд Синьань, Лоян, Хэнань',
      ar: 'رقم 1، مجموعة هيدونغ، مجتمع بييلو، حي هانغوان، مقاطعة شينآن، لويانغ، خنان',
      ja: '河南省洛陽市新安県漢関街道牌楼社区河東組1号',
      hi: 'नं. 1, हेडोंग ग्रुप, पेइलौ समुदाय, हानगुआन उपजिला, शिनआन काउंटी, लुओयांग, हेनान'
    },
    {
      en: 'Integrated trade & manufacturing · R&D, QA and export team',
      zh: '工贸一体 · 研发 / 质检 / 出口团队',
      es: 'Comercio y fabricación integrados · equipo de I+D, calidad y exportación',
      fr: 'Négoce et fabrication intégrés · équipe R&D, qualité et export',
      de: 'Handel und Fertigung vereint · Team für Entwicklung, QS und Export',
      pt: 'Comércio e fabricação integrados · equipe de P&D, qualidade e exportação',
      ru: 'Торговля и производство вместе · команда разработки, ОТК и экспорта',
      ar: 'تجارة وتصنيع متكاملان · فريق للتطوير والجودة والتصدير',
      ja: '貿易・製造一体 · 開発／品質／輸出チーム',
      hi: 'व्यापार एवं निर्माण एकीकृत · आरएंडडी, गुणवत्ता और निर्यात टीम'
    },
    {
      en: 'Turning · Milling · Drilling · Boring · Grinding + finishing',
      zh: '车削 · 铣削 · 钻孔 · 镗孔 · 磨削 + 表面处理',
      es: 'Torneado · Fresado · Taladrado · Mandrinado · Rectificado + acabados',
      fr: 'Tournage · Fraisage · Perçage · Alésage · Rectification + finitions',
      de: 'Drehen · Fräsen · Bohren · Ausspindeln · Schleifen + Oberflächen',
      pt: 'Torneamento · Fresamento · Furação · Mandrilamento · Retífica + acabamentos',
      ru: 'Точение · Фрезеровка · Сверление · Расточка · Шлифовка + отделка',
      ar: 'خراطة · تفريز · ثقب · تجويف · تجليخ + معالجة سطحية',
      ja: '旋盤 · フライス · 穴あけ · 中ぐり · 研削 + 表面処理',
      hi: 'टर्निंग · मिलिंग · ड्रिलिंग · बोरिंग · ग्राइंडिंग + सरफेस फिनिशिंग'
    },
    {
      en: 'ISO 9001 quality management system',
      zh: 'ISO 9001 质量管理体系',
      es: 'ISO 9001 · sistema de gestión de calidad',
      fr: 'ISO 9001 · système de management de la qualité',
      de: 'ISO 9001 · Qualitätsmanagementsystem',
      pt: 'ISO 9001 · sistema de gestão da qualidade',
      ru: 'ISO 9001 · система менеджмента качества',
      ar: 'ISO 9001 · نظام إدارة الجودة',
      ja: 'ISO 9001 · 品質マネジメントシステム',
      hi: 'ISO 9001 · गुणवत्ता प्रबंधन प्रणाली'
    },
    {
      en: '12 years in international trade & export',
      zh: '12 年国际贸易与出口经验',
      es: '12 años en comercio internacional y exportación',
      fr: '12 ans de commerce international et d\'export',
      de: '12 Jahre internationaler Handel und Export',
      pt: '12 anos em comércio internacional e exportação',
      ru: '12 лет в международной торговле и экспорте',
      ar: '12 عامًا في التجارة الدولية والتصدير',
      ja: '国際貿易・輸出 12 年の実績',
      hi: 'अंतरराष्ट्रीय व्यापार और निर्यात में 12 वर्ष'
    },
    {
      en: 'Product Info',
      zh: '产品信息',
      es: 'Información de producto',
      fr: 'Informations produit',
      de: 'Produktinfo',
      pt: 'Informações do produto',
      ru: 'О продукции',
      ar: 'معلومات المنتج',
      ja: '製品情報',
      hi: 'उत्पाद जानकारी'
    },
    {
      en: 'Aluminium · Titanium · Stainless steel · Tool steel · Copper',
      zh: '铝合金 · 钛合金 · 不锈钢 · 工具钢 · 铜',
      es: 'Aluminio · Titanio · Acero inoxidable · Acero de herramienta · Cobre',
      fr: 'Aluminium · Titane · Inox · Acier à outils · Cuivre',
      de: 'Aluminium · Titan · Edelstahl · Werkzeugstahl · Kupfer',
      pt: 'Alumínio · Titânio · Aço inox · Aço ferramenta · Cobre',
      ru: 'Алюминий · Титан · Нержавеющая сталь · Инструментальная сталь · Медь',
      ar: 'ألومنيوم · تيتانيوم · فولاذ مقاوم للصدأ · فولاذ أدوات · نحاس',
      ja: 'アルミ · チタン · ステンレス · 工具鋼 · 銅',
      hi: 'एल्युमिनियम · टाइटेनियम · स्टेनलेस स्टील · टूल स्टील · तांबा'
    },
    {
      en: 'Build-to-print · DFM review · OEM / ODM',
      zh: '按图加工 · DFM 优化 · OEM / ODM',
      es: 'Fabricación según plano · revisión DFM · OEM / ODM',
      fr: 'Fabrication sur plan · revue DFM · OEM / ODM',
      de: 'Fertigung nach Zeichnung · DFM-Prüfung · OEM / ODM',
      pt: 'Fabricação sob desenho · revisão DFM · OEM / ODM',
      ru: 'Изготовление по чертежу · DFM-анализ · OEM / ODM',
      ar: 'تصنيع حسب الرسم · مراجعة DFM · OEM / ODM',
      ja: '図面加工 · DFM レビュー · OEM / ODM',
      hi: 'ड्रॉइंग के अनुसार निर्माण · DFM समीक्षा · OEM / ODM'
    },
    {
      en: 'Prototype → pilot run → mass production',
      zh: '原型 → 小批试产 → 批量交付',
      es: 'Prototipo → lote piloto → producción en serie',
      fr: 'Prototype → série pilote → production de masse',
      de: 'Prototyp → Vorserie → Serienfertigung',
      pt: 'Protótipo → lote piloto → produção em série',
      ru: 'Прототип → опытная партия → серия',
      ar: 'نموذج أولي → دفعة تجريبية → إنتاج كمي',
      ja: '試作 → 小ロット試産 → 量産',
      hi: 'प्रोटोटाइप → पायलट बैच → बड़े पैमाने पर उत्पादन'
    },
    {
      en: 'CNC machined · Milled · Turned · Automation parts',
      zh: 'CNC 加工件 · 铣削件 · 车削件 · 自动化设备件',
      es: 'Mecanizado CNC · Fresado · Torneado · Piezas para automatización',
      fr: 'Usiné CNC · Fraisé · Tourné · Pièces d\'automatisation',
      de: 'CNC-bearbeitet · Gefräst · Gedreht · Automatisierungsteile',
      pt: 'Usinado CNC · Fresado · Torneado · Peças para automação',
      ru: 'ЧПУ · Фрезеровка · Точение · Детали автоматизации',
      ar: 'مشغول CNC · مفروز · مخروط · قطع أتمتة',
      ja: 'CNC加工 · フライス · 旋盤 · 自動化設備部品',
      hi: 'CNC मशीन्ड · मिल्ड · टर्न्ड · ऑटोमेशन पुर्जे'
    },
    {
      en: 'Drawing review · Customs docs · Traceability · Compliance',
      zh: '图纸审核 · 清关文件 · 溯源注册 · 合规出口',
      es: 'Revisión de planos · Documentos aduaneros · Trazabilidad · Cumplimiento',
      fr: 'Revue de plans · Documents douaniers · Traçabilité · Conformité',
      de: 'Zeichnungsprüfung · Zolldokumente · Rückverfolgbarkeit · Konformität',
      pt: 'Revisão de desenhos · Documentos aduaneiros · Rastreabilidade · Conformidade',
      ru: 'Проверка чертежей · Таможенные документы · Прослеживаемость · Соответствие',
      ar: 'مراجعة الرسومات · مستندات جمركية · تتبع · امتثال',
      ja: '図面審査 · 通関書類 · トレーサビリティ · コンプライアンス',
      hi: 'ड्रॉइंग समीक्षा · सीमा शुल्क दस्तावेज़ · ट्रेसबिलिटी · अनुपालन'
    },
    {
      en: 'Capability',
      zh: '供应能力',
      es: 'Capacidad',
      fr: 'Capacités',
      de: 'Fertigkeiten',
      pt: 'Capacidade',
      ru: 'Возможности',
      ar: 'القدرات',
      ja: '対応範囲',
      hi: 'क्षमता'
    },
    {
      en: 'Build-to-print with FAI and full inspection reports; sandblasting, anodising, zinc plating and powder coating handled in one place.',
      zh: '按图定制，提供首件检验（FAI）与全检报告；喷砂、阳极氧化、镀锌、粉末涂层一站式完成。',
      es: 'Fabricación según plano con FAI e informes de inspección; chorreado, anodizado, cincado y pintura en polvo en un solo lugar.',
      fr: 'Fabrication sur plan avec FAI et rapports de contrôle ; sablage, anodisation, zingage et poudre époxy au même endroit.',
      de: 'Fertigung nach Zeichnung mit FAI und Prüfberichten; Sandstrahlen, Eloxieren, Verzinken und Pulverbeschichten aus einer Hand.',
      pt: 'Fabricação sob desenho com FAI e relatórios de inspeção; jateamento, anodização, zincagem e pintura a pó no mesmo lugar.',
      ru: 'Изготовление по чертежу с FAI и протоколами контроля; пескоструй, анодирование, цинкование и порошковая окраска в одном месте.',
      ar: 'تصنيع حسب الرسم مع تقرير FAI وفحص كامل؛ السفع الرملي والأنودة والجلفنة والطلاء بالمسحوق في مكان واحد.',
      ja: '図面加工、FAI と全数検査報告に対応。サンドブラスト、アルマイト、亜鉛めっき、粉体塗装まで一括で対応します。',
      hi: 'ड्रॉइंग के अनुसार निर्माण, FAI और पूर्ण निरीक्षण रिपोर्ट के साथ; सैंडब्लास्टिंग, एनोडाइज़िंग, ज़िंक प्लेटिंग और पाउडर कोटिंग एक ही स्थान पर।'
    },
    {
      en: 'Years exporting',
      zh: '年出口经验',
      es: 'Años exportando',
      fr: 'Années d\'export',
      de: 'Exportjahre',
      pt: 'Anos exportando',
      ru: 'Лет экспорта',
      ar: 'سنوات التصدير',
      ja: '輸出年数',
      hi: 'निर्यात वर्ष'
    },
    {
      en: 'Export markets',
      zh: '出口国家',
      es: 'Mercados de exportación',
      fr: 'Marchés d\'export',
      de: 'Exportmärkte',
      pt: 'Mercados de exportação',
      ru: 'Рынки экспорта',
      ar: 'أسواق التصدير',
      ja: '輸出国・地域',
      hi: 'निर्यात बाज़ार'
    },
    {
      en: 'Quality system',
      zh: '质量体系',
      es: 'Sistema de calidad',
      fr: 'Système qualité',
      de: 'Qualitätssystem',
      pt: 'Sistema de qualidade',
      ru: 'Система качества',
      ar: 'نظام الجودة',
      ja: '品質システム',
      hi: 'गुणवत्ता प्रणाली'
    },
    {
      en: 'Send Drawings. Get DFM Feedback & Quote.',
      zh: '发图纸，拿 DFM 反馈与报价',
      es: 'Envíe planos. Reciba DFM y cotización.',
      fr: 'Envoyez vos plans. Recevez un avis DFM et un devis.',
      de: 'Zeichnung senden. DFM-Feedback und Angebot erhalten.',
      pt: 'Envie desenhos. Receba DFM e cotação.',
      ru: 'Пришлите чертежи — получите DFM-заключение и цену.',
      ar: 'أرسل الرسومات واحصل على ملاحظات DFM وعرض سعر.',
      ja: '図面を送れば、DFM 評価と見積をご返信します。',
      hi: 'ड्रॉइंग भेजें, DFM फ़ीडबैक और कोटेशन पाएं।'
    },
    {
      en: 'Tell us material, tolerance and quantity — we come back with manufacturability notes, process plan and lead time. Prototype, pilot run and mass production all covered.',
      zh: '告诉我们材料、公差与数量，我们会回可制造性建议、工艺方案与交期；原型、小批试产与批量生产均可承接。',
      es: 'Indique material, tolerancia y cantidad: respondemos con notas de fabricabilidad, plan de proceso y plazo. Prototipo, lote piloto y serie cubiertos.',
      fr: 'Indiquez matière, tolérance et quantité : nous répondons avec des notes de fabricabilité, un plan de process et un délai. Prototype, série pilote et masse.',
      de: 'Nennen Sie Werkstoff, Toleranz und Menge — Sie erhalten Fertigbarkeitshinweise, Prozessplan und Lieferzeit. Prototyp, Vorserie und Serie abgedeckt.',
      pt: 'Informe material, tolerância e quantidade — respondemos com notas de fabricabilidade, plano de processo e prazo. Protótipo, lote piloto e série.',
      ru: 'Укажите материал, допуск и количество — пришлём замечания по технологичности, план обработки и срок. Прототип, опытная партия и серия.',
      ar: 'أرسل المادة والتفاوت والكمية — نرد بملاحظات قابلية التصنيع وخطة العملية ومدة التسليم. نماذج ودفعة تجريبية وإنتاج كمي.',
      ja: '材質・公差・数量をお知らせください。製造性の指摘、工程案、納期をご返信します。試作・小ロット・量産まで対応。',
      hi: 'सामग्री, टॉलरेंस और मात्रा बताएं — हम निर्माण-योग्यता टिप्पणी, प्रक्रिया योजना और लीड टाइम भेजेंगे। प्रोटोटाइप, पायलट और बड़े पैमाने — सभी।'
    },
    {
      en: 'Quote reply',
      zh: '报价响应',
      es: 'Respuesta de cotización',
      fr: 'Réponse au devis',
      de: 'Angebotsantwort',
      pt: 'Resposta de cotação',
      ru: 'Ответ на запрос',
      ar: 'رد العرض',
      ja: '見積回答',
      hi: 'कोटेशन प्रतिक्रिया'
    },
    {
      en: 'Countries served',
      zh: '出口国家',
      es: 'Países atendidos',
      fr: 'Pays servis',
      de: 'Belieferte Länder',
      pt: 'Países atendidos',
      ru: 'Стран обслуживаем',
      ar: 'دولة مخدومة',
      ja: '対応国・地域',
      hi: 'सेवा देश'
    },
    {
      en: 'Quality system',
      zh: '质量体系',
      es: 'Sistema de calidad',
      fr: 'Système qualité',
      de: 'Qualitätssystem',
      pt: 'Sistema de qualidade',
      ru: 'Система качества',
      ar: 'نظام الجودة',
      ja: '品質システム',
      hi: 'गुणवत्ता प्रणाली'
    },
    {
      en: 'CONTACT DETAILS',
      zh: '联系方式'
    },
    {
      en: 'SCAN TO SAVE · vCard',
      zh: '扫码保存联系人 · Scan to add'
    },
    {
      en: 'WhatsApp me',
      zh: 'WhatsApp 联系'
    },
    {
      en: 'Email',
      zh: '邮件'
    },
    {
      en: 'Online showroom',
      zh: '在线展厅'
    },
    {
      en: 'Not filled in yet',
      zh: '未补充，暂不可点'
    },
    {
      en: 'Luoyang, Henan, China',
      zh: '中国 河南 洛阳'
    },
    {
      en: 'ALUMINIUM',
      zh: '铝合金',
      es: 'Aluminio',
      fr: 'Aluminium',
      de: 'Aluminium',
      pt: 'Alumínio',
      ru: 'Алюминий',
      ar: 'ألومنيوم',
      ja: 'アルミ',
      hi: 'एल्युमिनियम'
    },
    {
      en: 'TITANIUM',
      zh: '钛合金',
      es: 'Titanio',
      fr: 'Titane',
      de: 'Titan',
      pt: 'Titânio',
      ru: 'Титан',
      ar: 'تيتانيوم',
      ja: 'チタン',
      hi: 'टाइटेनियम'
    },
    {
      en: 'STAINLESS',
      zh: '不锈钢',
      es: 'Inoxidable',
      fr: 'Inox',
      de: 'Edelstahl',
      pt: 'Inox',
      ru: 'Нерж. сталь',
      ar: 'ستانلس',
      ja: 'ステンレス',
      hi: 'स्टेनलेस'
    },
    {
      en: 'TOOL STEEL',
      zh: '工具钢',
      es: 'Acero herramienta',
      fr: 'Acier à outils',
      de: 'Werkzeugstahl',
      pt: 'Aço ferramenta',
      ru: 'Инстр. сталь',
      ar: 'فولاذ أدوات',
      ja: '工具鋼',
      hi: 'टूल स्टील'
    },
    {
      en: 'COPPER',
      zh: '铜',
      es: 'Cobre',
      fr: 'Cuivre',
      de: 'Kupfer',
      pt: 'Cobre',
      ru: 'Медь',
      ar: 'نحاس',
      ja: '銅',
      hi: 'तांबा'
    },
    {
      en: 'POM',
      zh: 'POM'
    },
    {
      en: 'PEEK',
      zh: 'PEEK'
    },
    {
      en: 'NYLON',
      zh: '尼龙',
      es: 'Nailon',
      fr: 'Nylon',
      de: 'Nylon',
      pt: 'Nylon',
      ru: 'Нейлон',
      ar: 'نايلون',
      ja: 'ナイロン',
      hi: 'नायलॉन'
    },
    {
      en: 'TURNING',
      zh: '车削',
      es: 'Torneado',
      fr: 'Tournage',
      de: 'Drehen',
      pt: 'Torneamento',
      ru: 'Точение',
      ar: 'خراطة',
      ja: '旋盤',
      hi: 'टर्निंग'
    },
    {
      en: 'MILLING',
      zh: '铣削',
      es: 'Fresado',
      fr: 'Fraisage',
      de: 'Fräsen',
      pt: 'Fresamento',
      ru: 'Фрезеровка',
      ar: 'تفريز',
      ja: 'フライス',
      hi: 'मिलिंग'
    },
    {
      en: 'DRILLING',
      zh: '钻孔',
      es: 'Taladrado',
      fr: 'Perçage',
      de: 'Bohren',
      pt: 'Furação',
      ru: 'Сверление',
      ar: 'ثقب',
      ja: '穴あけ',
      hi: 'ड्रिलिंग'
    },
    {
      en: 'GRINDING',
      zh: '磨削',
      es: 'Rectificado',
      fr: 'Rectification',
      de: 'Schleifen',
      pt: 'Retífica',
      ru: 'Шлифовка',
      ar: 'تجليخ',
      ja: '研削',
      hi: 'ग्राइंडिंग'
    },
    {
      en: 'ISO 9001 CERTIFIED',
      zh: 'ISO 9001 CERTIFIED'
    },
    {
      en: '12 YRS EXPORT',
      zh: '12 YRS EXPORT'
    },
    {
      en: 'DFM REVIEW',
      zh: 'DFM REVIEW'
    },
    {
      en: '80+ COUNTRIES',
      zh: '80+ COUNTRIES'
    },
    {
      en: 'Entity', zh: '主体',
      es: 'Entidad', fr: 'Entité', de: 'Rechtsträger', pt: 'Entidade',
      ru: 'Юрлицо', ar: 'الكيان', ja: '法人', hi: 'इकाई'
    },
    {
      en: 'Core processes', zh: '大精密工艺',
      es: 'Procesos clave', fr: 'Procédés clés', de: 'Kernverfahren', pt: 'Processos-chave',
      ru: 'Основные операции', ar: 'العمليات الأساسية', ja: '主要工程', hi: 'मुख्य प्रक्रियाएँ'
    },
    {
      en: 'First-article inspection', zh: '首件检验',
      es: 'Inspección de primera pieza', fr: 'Contrôle de la première pièce',
      de: 'Erstmusterprüfung', pt: 'Inspeção da primeira peça',
      ru: 'Контроль первой детали', ar: 'فحص أول قطعة', ja: '初品検査', hi: 'प्रथम-नमूना निरीक्षण'
    },
    {
      en: 'Custom production', zh: '定制生产',
      es: 'Producción a medida', fr: 'Production sur mesure', de: 'Kundenfertigung',
      pt: 'Produção sob medida', ru: 'Изготовление под заказ',
      ar: 'إنتاج حسب الطلب', ja: '受託生産', hi: 'कस्टम उत्पादन'
    },
    {
      en: 'This card is protected',
      zh: '这是一个受保护的电子名片',
      es: 'Esta tarjeta está protegida',
      fr: 'Cette carte est protégée',
      de: 'Diese Karte ist geschützt',
      pt: 'Este cartão está protegido',
      ru: 'Эта карточка защищена',
      ar: 'هذه البطاقة محمية',
      ja: 'この名刺は保護されています',
      hi: 'यह कार्ड सुरक्षित है'
    },
    {
      en: 'Enter the access password',
      zh: '请输入访问密码',
      es: 'Introduzca la contraseña de acceso',
      fr: 'Saisissez le mot de passe d\'accès',
      de: 'Zugangspasswort eingeben',
      pt: 'Introduza a palavra-passe de acesso',
      ru: 'Введите пароль доступа',
      ar: 'أدخل كلمة مرور الوصول',
      ja: 'アクセスパスワードを入力',
      hi: 'एक्सेस पासवर्ड दर्ज करें'
    },
    {
      en: 'Access password',
      zh: '访问密码',
      es: 'Contraseña de acceso',
      fr: 'Mot de passe d\'accès',
      de: 'Zugangspasswort',
      pt: 'Palavra-passe de acesso',
      ru: 'Пароль доступа',
      ar: 'كلمة مرور الوصول',
      ja: 'アクセスパスワード',
      hi: 'एक्सेस पासवर्ड'
    },
    {
      en: 'Unlock',
      zh: '解锁查看',
      es: 'Desbloquear',
      fr: 'Déverrouiller',
      de: 'Entsperren',
      pt: 'Desbloquear',
      ru: 'Открыть',
      ar: 'فتح',
      ja: 'ロック解除',
      hi: 'अनलॉक करें'
    },
    {
      en: 'Please enter the password',
      zh: '请输入密码',
      es: 'Introduzca la contraseña',
      fr: 'Veuillez saisir le mot de passe',
      de: 'Bitte Passwort eingeben',
      pt: 'Introduza a palavra-passe',
      ru: 'Введите пароль',
      ar: 'يرجى إدخال كلمة المرور',
      ja: 'パスワードを入力してください',
      hi: 'कृपया पासवर्ड दर्ज करें'
    },
    {
      en: 'Incorrect password, please try again',
      zh: '密码不正确，请重试',
      es: 'Contraseña incorrecta, inténtelo de nuevo',
      fr: 'Mot de passe incorrect, réessayez',
      de: 'Falsches Passwort, bitte erneut versuchen',
      pt: 'Palavra-passe incorreta, tente novamente',
      ru: 'Неверный пароль, попробуйте снова',
      ar: 'كلمة المرور غير صحيحة، حاول مرة أخرى',
      ja: 'パスワードが違います。もう一度お試しください',
      hi: 'पासवर्ड गलत है, कृपया पुनः प्रयास करें'
    },
    {
      en: 'Unlocked for this tab only',
      zh: '已解锁，本页仅在当前标签页有效',
      es: 'Desbloqueado solo en esta pestaña',
      fr: 'Déverrouillé pour cet onglet uniquement',
      de: 'Nur für diesen Tab entsperrt',
      pt: 'Desbloqueado apenas neste separador',
      ru: 'Открыто только в этой вкладке',
      ar: 'تم الفتح لهذا التبويب فقط',
      ja: 'このタブでのみ解除されました',
      hi: 'केवल इस टैब के लिए अनलॉक'
    },
    {
      en: 'No password hash configured — add config.lock.hash first',
      zh: '未配置密码哈希，请先写入 config.lock.hash',
      es: 'No hay hash de contraseña configurado — añada config.lock.hash',
      fr: 'Aucun hash de mot de passe configuré — ajoutez config.lock.hash',
      de: 'Kein Passwort-Hash konfiguriert — bitte config.lock.hash setzen',
      pt: 'Nenhum hash de palavra-passe configurado — adicione config.lock.hash',
      ru: 'Хеш пароля не задан — укажите config.lock.hash',
      ar: 'لا يوجد تجزئة لكلمة المرور — أضف config.lock.hash',
      ja: 'パスワードハッシュ未設定 — config.lock.hash を設定してください',
      hi: 'पासवर्ड हैश सेट नहीं है — config.lock.hash जोड़ें'
    },
    {
      en: 'PROTECTED CARD',
      zh: '受保护名片',
      es: 'TARJETA PROTEGIDA',
      fr: 'CARTE PROTÉGÉE',
      de: 'GESCHÜTZTE KARTE',
      pt: 'CARTÃO PROTEGIDO',
      ru: 'ЗАЩИЩЁННАЯ КАРТОЧКА',
      ar: 'بطاقة محمية',
      ja: '保護された名刺',
      hi: 'सुरक्षित कार्ड'
    },
    {
      en: 'JOYBUY sales team', zh: 'JOYBUY 销售团队头像',
      es: 'Equipo de ventas de JOYBUY', fr: 'Équipe commerciale JOYBUY',
      de: 'JOYBUY Vertriebsteam', pt: 'Equipe de vendas JOYBUY',
      ru: 'Отдел продаж JOYBUY', ar: 'فريق مبيعات JOYBUY',
      ja: 'JOYBUY 営業チーム', hi: 'JOYBUY सेल्स टीम'
    }
  ];

  var LANGS = ['en', 'zh', 'es', 'fr', 'de', 'pt', 'ru', 'ar', 'ja', 'hi'];
  var extra = {};

  LANGS.forEach(function (code) {
    var map = {};
    ITEMS.forEach(function (item) {
      var target = item[code];
      if (!target) return;
      if (item.en && item.en !== target) map[item.en] = target;
      if (item.zh && item.zh !== target) map[item.zh] = target;
    });
    extra[code] = map;
  });

  /* 「发现新版本 · 点击更新」的英文原文与中文原文不一致，单独补一条 */
  extra.en['发现新版本 · 点击更新'] = 'New version — tap to update';
  extra.es['发现新版本 · 点击更新'] = 'Nueva versión — pulse para actualizar';
  extra.fr['发现新版本 · 点击更新'] = 'Nouvelle version — toucher pour mettre à jour';
  extra.de['发现新版本 · 点击更新'] = 'Neue Version — zum Aktualisieren tippen';
  extra.pt['发现新版本 · 点击更新'] = 'Nova versão — toque para atualizar';
  extra.ru['发现新版本 · 点击更新'] = 'Доступна новая версия';
  extra.ar['发现新版本 · 点击更新'] = 'إصدار جديد — اضغط للتحديث';
  extra.ja['发现新版本 · 点击更新'] = '新しいバージョンがあります';
  extra.hi['发现新版本 · 点击更新'] = 'नया संस्करण — अपडेट के लिए दबाएँ';

  window.I18N.extra = extra;
})();
