/* بيانات تجريبية — منصة مستر كريم (Demo data) */
window.MH = (function () {
  const teacher = {
    name: 'مستر كريم منصور',
    en: 'Mr. Karim Mansour',
    title: 'مدرس اللغة الإنجليزية — إعدادي وثانوي',
    years: 12,
    initials: 'K',
    color: 'linear-gradient(145deg,#2E7BD6,#15437E)',
    bio: '12 سنة في تدريس الإنجليزي للمرحلتين الإعدادية والثانوية. الشرح بالعربي، والتدريب على أسئلة الامتحان من أول درس، وواجب بيتصحح قبل الحصة اللي بعدها.'
  };

  const cats = [
    { id: 'prep1', name: 'أولى إعدادي', icon: 'cap', grade: true },
    { id: 'prep2', name: 'تانية إعدادي', icon: 'cap', grade: true },
    { id: 'prep3', name: 'تالتة إعدادي', icon: 'cap', grade: true },
    { id: 'sec1', name: 'أولى ثانوي', icon: 'cap', grade: true },
    { id: 'grammar', name: 'قواعد Grammar', icon: 'code' },
    { id: 'vocab', name: 'مفردات Vocabulary', icon: 'book' },
    { id: 'speaking', name: 'محادثة Speaking', icon: 'volume' },
    { id: 'revision', name: 'مراجعة الامتحان', icon: 'trophy' }
  ];

  const grad = {
    a: 'linear-gradient(140deg,#1E5AA8,#0E2E56)',
    b: 'linear-gradient(140deg,#2E7BD6,#15437E)',
    c: 'linear-gradient(140deg,#0E7C6B,#08453C)',
    d: 'linear-gradient(140deg,#6A4B9A,#2C2251)',
    e: 'linear-gradient(140deg,#B8642A,#6E2F12)',
    f: 'linear-gradient(140deg,#1F6F7A,#0C3840)',
    g: 'linear-gradient(140deg,#4B5E8A,#1E2740)',
    h: 'linear-gradient(140deg,#8A2F4C,#431226)'
  };

  function L(title, dur, type, free) { return { title: title, dur: dur, type: type || 'video', free: !!free }; }
  function S(title, items) { return { title: title, lessons: items }; }

  const courses = [
    {
      id: 'e1', cat: 'prep1', title: 'إنجليزي أولى إعدادي — الترم الأول',
      hours: 9.5, rating: 4.8, ratings: 164, students: 920,
      badge: '', badgeStyle: '', cover: 'a', icon: 'cap',
      summary: 'منهج أولى إعدادي كامل بالشرح والتدريب: كل وحدة بشرح القاعدة، كلمات الوحدة، تدريبات على أسئلة الامتحان، وكويز في آخر الوحدة. مناسب لو الطالب داخل إعدادي لأول مرة أو محتاج يأسس من الأول.',
      learn: [
        'يفهم قواعد كل وحدة ويطبقها في تدريبات',
        'يحفظ كلمات الوحدة ويستخدمها في جمل',
        'يحل سؤال القراءة والاستيعاب بسرعة',
        'يكتب فقرة بسيطة من ٤٠ كلمة',
        'يتعامل مع أسئلة الامتحان من غير رهبة'
      ],
      requirements: ['كتاب المدرسة أو المذكرة معاك', 'دفتر للملاحظات', '٢٠ دقيقة يومياً كفاية للبداية'],
      sections: [
        S('Unit 1 — Present Simple', [
          L('شرح القاعدة من الأول', '11:20', 'video', true),
          L('كلمات الوحدة وطريقة نطقها', '9:40'),
          L('تدريبات على الوحدة', '13:10'),
          L('كويز الوحدة 1', '8 أسئلة', 'quiz')
        ]),
        S('Unit 2 — Present Continuous', [
          L('الفرق بين البسيط والمستمر', '12:05'),
          L('أخطاء الطلبة الشائعة', '8:30'),
          L('تدريبات الوزارة', '14:50'),
          L('كويز الوحدة 2', '8 أسئلة', 'quiz')
        ]),
        S('Unit 3 — Reading & Vocabulary', [
          L('نص الوحدة وشرح الكلمات', '15:00'),
          L('إزاي تحل سؤال القراءة', '11:45'),
          L('كويز مفردات الوحدة 3', '10 أسئلة', 'quiz')
        ]),
        S('Unit 4 — Writing', [
          L('كتابة فقرة عن نفسك', '12:15'),
          L('الروابط البسيطة', '9:00')
        ]),
        S('امتحان الشهر', [
          L('مراجعة شاملة قبل الامتحان', '17:20'),
          L('الامتحان النهائي', '10 أسئلة', 'quiz')
        ])
      ],
      notes: [
        { title: 'ملخص قواعد أولى إعدادي', size: 'PDF · 1.1 ميجا', type: 'doc', lesson: 'الدرس 2' },
        { title: 'كلمات الوحدات 1-4', size: 'PDF · 780 كيلو', type: 'doc', lesson: 'الدرس 3' },
        { title: 'تدريبات إضافية', size: 'PDF · 640 كيلو', type: 'file', lesson: 'الدرس 5' }
      ],
      reviews: [
        { name: 'أم مريم', initials: 'أم', color: '#1E5AA8', stars: 5, when: 'من أسبوعين', text: 'مريم كانت بتخاف من الإنجليزي، دلوقتي بتعمل الواجب لوحدها قبل الحصة. الشرح بالعربي وبسيط.' },
        { name: 'يوسف ع.', initials: 'يع', color: '#0E7C6B', stars: 5, when: 'من شهر', text: 'أول مرة أفهم الفرق بين المضارع البسيط والمستمر.' }
      ]
    },
    {
      id: 'e2', cat: 'prep2', title: 'إنجليزي تانية إعدادي — الترم الأول',
      hours: 11, rating: 4.9, ratings: 231, students: 1480,
      badge: 'الأكثر اشتراكاً', badgeStyle: 'gold', cover: 'b', icon: 'cap',
      summary: 'الترم الأول كامل لتانية إعدادي: ٥ وحدات بشرح مبسط، تدريبات على أسئلة الوزارة، وواجب بيتصحح بعد كل وحدة. الكورس مرتب بنفس ترتيب المنهج في المدرسة.',
      learn: [
        'Present Perfect والفرق بينه وبين Past Simple',
        'كلمات since / for / ago / yet / already',
        'مهارة القراءة والاستيعاب مع نص الوحدة',
        'كتابة فقرة عن رحلة أو ذكرى',
        'حل نموذج امتحان كامل بالدرجة'
      ],
      requirements: ['منهج تانية إعدادي — الترم الأول', 'دفتر للواجب', 'متابعة ولي الأمر لو الطالب صغير'],
      sections: [
        S('Unit 1 — Present Perfect', [
          L('شرح القاعدة + أمثلة', '12:40', 'video', true),
          L('أخطاء شائعة في الوحدة', '9:15'),
          L('تدريبات على الوحدة', '14:20'),
          L('كويز الوحدة 1', '8 أسئلة', 'quiz')
        ]),
        S('Unit 2 — Past Simple vs Present Perfect', [
          L('الفرق بين الزمنين', '11:30'),
          L('الكلمات الدالة: since / for / ago', '10:10'),
          L('حل تدريبات الوزارة', '16:40'),
          L('كويز الوحدة 2', '8 أسئلة', 'quiz')
        ]),
        S('Unit 3 — Reading & Vocabulary', [
          L('نص الوحدة وشرح الكلمات', '15:00'),
          L('مهارات حل سؤال القراءة', '12:20'),
          L('كويز مفردات الوحدة 3', '10 أسئلة', 'quiz')
        ]),
        S('Unit 4 — Writing', [
          L('كتابة فقرة عن رحلة', '13:45'),
          L('الروابط وتنظيم الفقرة', '10:30')
        ]),
        S('امتحان الشهر', [
          L('مراجعة شاملة قبل الامتحان', '18:00'),
          L('الامتحان النهائي', '10 أسئلة', 'quiz')
        ])
      ],
      notes: [
        { title: 'ملخص الوحدة 1 و2', size: 'PDF · 1.3 ميجا', type: 'doc', lesson: 'الدرس 2' },
        { title: 'بنك أسئلة على Present Perfect', size: 'PDF · 900 كيلو', type: 'file', lesson: 'الدرس 3' },
        { title: 'نموذج امتحان الشهر', size: 'PDF · 520 كيلو', type: 'doc', lesson: 'الدرس 18' }
      ],
      reviews: [
        { name: 'أحمد ط.', initials: 'أط', color: '#2E7BD6', stars: 5, when: 'من أسبوع', text: 'الواجب بيتصحح فعلاً وبيقولي غلطي فين، ده اللي فرق معايا.' },
        { name: 'سارة م.', initials: 'سم', color: '#8A2F4C', stars: 5, when: 'من ٣ أسابيع', text: 'الشرح مرتب ومفيش حشو، والكويز بعد كل وحدة بيخليني أراجع.' },
        { name: 'مستر وليد', initials: 'مو', color: '#6A4B9A', stars: 5, when: 'من شهر', text: 'أنا ولي أمر، بتابع تقدم ابني من لوحة الحساب بسهولة.' }
      ]
    },
    {
      id: 'e3', cat: 'prep3', title: 'إنجليزي تالتة إعدادي — الترم الأول',
      hours: 12, rating: 4.9, ratings: 298, students: 1960,
      badge: 'الأكثر طلباً', badgeStyle: '', cover: 'c', icon: 'trophy',
      summary: 'سنة الإعدادية محتاجة تدريب أكتر من شرح. الكورس فيه شرح كل وحدة + بنك أسئلة على شكل الامتحان + مراجعة نهائية، والواجب بيتصحح بدرجة زي الامتحان.',
      learn: [
        'Passive و Reported Speech بأسهل طريقة',
        'قواعد الترم الأول كاملة مع تدريب',
        'حل قطعة فهم واستخراج معاني الكلمات',
        'كتابة براجراف بدرجة كاملة',
        'إدارة وقت الامتحان'
      ],
      requirements: ['منهج تالتة إعدادي — الترم الأول', 'دفتر خارجي للتدريب'],
      sections: [
        S('Unit 1 — Passive Voice', [
          L('شرح المبني للمجهول', '14:10', 'video', true),
          L('تحويل الجمل خطوة بخطوة', '12:30'),
          L('تدريبات على الوحدة', '16:00'),
          L('كويز الوحدة 1', '8 أسئلة', 'quiz')
        ]),
        S('Unit 2 — Reported Speech', [
          L('الكلام المنقول', '13:20'),
          L('تغيير الأزمنة والضمائر', '11:15'),
          L('كويز الوحدة 2', '8 أسئلة', 'quiz')
        ]),
        S('Unit 3 — Conditionals & Wishes', [
          L('If 1 و If 2', '12:50'),
          L('I wish / If only', '10:40'),
          L('كويز الوحدة 3', '8 أسئلة', 'quiz')
        ]),
        S('Unit 4 — Reading & Writing', [
          L('قطعة فهم + استخراج معاني', '15:30'),
          L('البراجراف بدرجة كاملة', '13:00')
        ]),
        S('مراجعة نهائية', [
          L('مراجعة القواعد كلها في ساعة', '58:00'),
          L('نموذج امتحان بالوقت', '20:00'),
          L('الامتحان النهائي', '10 أسئلة', 'quiz')
        ])
      ],
      notes: [
        { title: 'بنك أسئلة الإعدادية', size: 'PDF · 2.4 ميجا', type: 'doc', lesson: 'الدرس 4' },
        { title: 'ملخص القواعد في صفحتين', size: 'PDF · 640 كيلو', type: 'doc', lesson: 'الدرس 15' },
        { title: '٣ نماذج امتحانات', size: 'PDF · 1.8 ميجا', type: 'file', lesson: 'الدرس 16' }
      ],
      reviews: [
        { name: 'محمود ع.', initials: 'مع', color: '#1E5AA8', stars: 5, when: 'من أسبوعين', text: 'المراجعة النهائية لوحدها تسوى الكورس. دخلت الامتحان وأنا فاهم مش حافظ.' },
        { name: 'نور هـ.', initials: 'نه', color: '#6A4B9A', stars: 4, when: 'من شهر', text: 'الشرح ممتاز، بس كنت عايز تمارين أكتر على Reported Speech.' }
      ]
    },
    {
      id: 'e4', cat: 'sec1', title: 'إنجليزي أولى ثانوي — الترم الأول',
      hours: 10.5, rating: 4.7, ratings: 112, students: 640,
      badge: '', badgeStyle: '', cover: 'g', icon: 'cap',
      summary: 'أولى ثانوي مستوى أعلى وقطع قراءة أطول. الكورس بيبني مهارات التحليل مع قواعد الترم، وكل وحدة بآخرها كويز وواجب بيتصحح.',
      learn: [
        'Present Perfect Continuous و Past Perfect',
        'قواعد الوحدات كاملة مع تدريب',
        'تحليل قطعة قراءة أطول',
        'كتابة مقال قصير منظم',
        'مفردات أكاديمية للثانوي'
      ],
      requirements: ['منهج أولى ثانوي — الترم الأول', 'قاموس أو تطبيق كلمات'],
      sections: [
        S('Unit 1 — Perfect Tenses', [
          L('Present Perfect Continuous', '13:30', 'video', true),
          L('Past Perfect والفرق بينهم', '12:10'),
          L('كويز الوحدة 1', '8 أسئلة', 'quiz')
        ]),
        S('Unit 2 — Reported Speech', [
          L('القاعدة والتحويل', '14:00'),
          L('تدريبات على أسئلة الثانوي', '15:20'),
          L('كويز الوحدة 2', '8 أسئلة', 'quiz')
        ]),
        S('Unit 3 — Reading Skills', [
          L('قطعة الوحدة وتحليلها', '16:40'),
          L('استنتاج معنى الكلمة من السياق', '11:50'),
          L('كويز مفردات', '10 أسئلة', 'quiz')
        ]),
        S('Unit 4 — Writing an Essay', [
          L('هيكل المقال القصير', '13:15'),
          L('مثال مقال كامل', '14:30')
        ]),
        S('امتحان الشهر', [
          L('مراجعة قبل الامتحان', '19:00'),
          L('الامتحان النهائي', '10 أسئلة', 'quiz')
        ])
      ],
      notes: [
        { title: 'ملخص قواعد أولى ثانوي', size: 'PDF · 1.4 ميجا', type: 'doc', lesson: 'الدرس 2' },
        { title: 'قائمة مفردات أكاديمية', size: 'PDF · 720 كيلو', type: 'doc', lesson: 'الدرس 7' }
      ],
      reviews: [
        { name: 'مروان ص.', initials: 'مص', color: '#4B5E8A', stars: 5, when: 'من ٣ أسابيع', text: 'أول مرة أحس إن الثانوي مش صعب، الشرح مقسم صح.' }
      ]
    },
    {
      id: 'e5', cat: 'grammar', title: 'Grammar من الصفر — القواعد كاملة',
      hours: 8, rating: 4.9, ratings: 341, students: 2380,
      badge: 'الأعلى تقييماً', badgeStyle: 'gold', cover: 'd', icon: 'code',
      summary: 'كورس مهارات مستقل عن المنهج: كل قاعدة في اللغة من أول Verb to be لحد Passive، بشرح عربي بسيط وأمثلة إنجليزي، مع تدريب بعد كل قاعدة.',
      learn: [
        'كل الأزمنة وامتى تستخدم كل واحد',
        'حروف الجر والـ articles من غير حفظ',
        'بناء السؤال والنفي صح',
        'الأفعال الشاذة وطريقة استخدامها',
        'تصحيح أشهر ٢٠ غلطة عند الطلبة'
      ],
      requirements: ['مفيش متطلبات — يبدأ من أول قاعدة'],
      sections: [
        S('الأساسيات', [
          L('Verb to be', '10:20', 'video', true),
          L('الضمائر والملكية', '11:00'),
          L('Articles: a / an / the', '12:40'),
          L('كويز الأساسيات', '8 أسئلة', 'quiz')
        ]),
        S('الأزمنة', [
          L('Present Simple & Continuous', '15:10'),
          L('Past Simple & Past Continuous', '16:20'),
          L('Perfect Tenses', '18:30'),
          L('كويز الأزمنة', '10 أسئلة', 'quiz')
        ]),
        S('الأسئلة والنفي', [
          L('بناء السؤال', '12:00'),
          L('Question tags', '10:30'),
          L('كويز', '8 أسئلة', 'quiz')
        ]),
        S('المبني للمجهول والشرط', [
          L('Passive بكل الأزمنة', '17:15'),
          L('Conditionals', '15:40')
        ])
      ],
      notes: [
        { title: 'ملخص القواعد كامل', size: 'PDF · 2.1 ميجا', type: 'doc', lesson: 'الدرس 1' },
        { title: 'جدول الأفعال الشاذة', size: 'PDF · 480 كيلو', type: 'doc', lesson: 'الدرس 6' }
      ],
      reviews: [
        { name: 'كريم ف.', initials: 'كف', color: '#6A4B9A', stars: 5, when: 'من أسبوع', text: 'كنت بحل بالإحساس، دلوقتي بعرف ليه الإجابة صح.' },
        { name: 'هبة ر.', initials: 'هر', color: '#1F6F7A', stars: 5, when: 'من شهر', text: 'شريته لبنتي في تالتة إعدادي وفرق معاها جداً.' }
      ]
    },
    {
      id: 'e6', cat: 'vocab', title: 'Vocabulary Builder — ٦٠٠ كلمة',
      hours: 6, rating: 4.7, ratings: 186, students: 1120,
      badge: '', badgeStyle: '', cover: 'f', icon: 'book',
      summary: '٦٠٠ كلمة مقسمة على ١٢ مجموعة، كل مجموعة بكلماتها ونطقها وأمثلة، وكويز يثبت الكلمات. الكلمات مختارة من مناهج الإعدادي والثانوي.',
      learn: [
        '٦٠٠ كلمة شائعة في المناهج والامتحانات',
        'نطق الكلمات صح',
        'استخدام الكلمة في جملة',
        'مرادفات وأضداد أهم الكلمات',
        'طريقة مراجعة تمنع النسيان'
      ],
      requirements: ['دفتر كلمات أو تطبيق ملاحظات'],
      sections: [
        S('المجموعة 1 — كلمات يومية', [
          L('٥٠ كلمة + النطق', '14:00', 'video', true),
          L('كويز المجموعة 1', '10 أسئلة', 'quiz')
        ]),
        S('المجموعة 2 — كلمات المدرسة', [
          L('٥٠ كلمة + أمثلة', '13:20'),
          L('كويز المجموعة 2', '10 أسئلة', 'quiz')
        ]),
        S('المجموعة 3 — كلمات السفر', [
          L('٥٠ كلمة + أمثلة', '12:40'),
          L('كويز المجموعة 3', '10 أسئلة', 'quiz')
        ]),
        S('المراجعة النهائية', [
          L('مراجعة الكلمات الصعبة', '16:00'),
          L('كويز شامل', '10 أسئلة', 'quiz')
        ])
      ],
      notes: [
        { title: 'قائمة الـ ٦٠٠ كلمة', size: 'PDF · 1.6 ميجا', type: 'doc', lesson: 'الدرس 1' },
        { title: 'فلاش كاردس للطباعة', size: 'PDF · 900 كيلو', type: 'file', lesson: 'الدرس 2' }
      ],
      reviews: [
        { name: 'رنا م.', initials: 'رم', color: '#1F6F7A', stars: 5, when: 'من ١٠ أيام', text: 'الكويز بعد كل مجموعة هو اللي خلاني أحفظ فعلاً.' }
      ]
    },
    {
      id: 'e7', cat: 'speaking', title: 'Speaking — محادثة ونطق',
      hours: 5.5, rating: 4.6, ratings: 88, students: 520,
      badge: '', badgeStyle: '', cover: 'h', icon: 'volume',
      summary: 'كورس مهارة المحادثة: مواقف يومية، نطق الأصوات الصعبة، وجُمل جاهزة تستخدمها في الكلام. مناسب لأي طالب عنده مشكلة إنه يفهم بس مش يقدر يتكلم.',
      learn: [
        'نطق الأصوات الصعبة في الإنجليزي',
        'جُمل جاهزة لكل موقف',
        'تعريف نفسك والكلام عن يومك',
        'أسئلة المقابلات البسيطة',
        'التخلص من الرهبة وقت الكلام'
      ],
      requirements: ['سماعة أو سبيكر', '١٥ دقيقة تمارين نطق يومياً'],
      sections: [
        S('النطق', [
          L('الأصوات الصعبة', '11:30', 'video', true),
          L('تمارين نطق معايا', '12:00'),
          L('كويز المحادثة 1', '8 أسئلة', 'quiz')
        ]),
        S('مواقف يومية', [
          L('في المطعم', '10:40'),
          L('في السفر والمطار', '11:20'),
          L('كويز المحادثة 2', '8 أسئلة', 'quiz')
        ]),
        S('الكلام عن نفسك', [
          L('تعريف نفسك', '9:30'),
          L('الكلام عن يومك ومدرستك', '10:10'),
          L('كويز المحادثة 3', '8 أسئلة', 'quiz')
        ])
      ],
      notes: [
        { title: 'قائمة جُمل المواقف', size: 'PDF · 620 كيلو', type: 'doc', lesson: 'الدرس 3' }
      ],
      reviews: [
        { name: 'عمر ح.', initials: 'عح', color: '#8A2F4C', stars: 5, when: 'من شهر', text: 'تمارين النطق هي الفرق الحقيقي، بقيت أتكلم بثقة أكتر.' }
      ]
    },
    {
      id: 'e8', cat: 'revision', title: 'مراجعة ليلة الامتحان — تالتة إعدادي',
      hours: 4, rating: 4.8, ratings: 204, students: 1340,
      badge: 'جديد', badgeStyle: 'dark', cover: 'a', icon: 'spark',
      summary: 'مراجعة مكثفة قبل الامتحان: القواعد كلها، أهم الكلمات، ونماذج امتحانات بالحل. مناسبة للأسبوع اللي قبل الامتحان.',
      learn: [
        'مراجعة كل قواعد الترم في ساعة',
        'أهم ٢٠٠ كلمة متوقعة في الامتحان',
        'حل ٣ نماذج امتحانات بالوقت',
        'أخطاء بتضيع درجات كتير',
        'خطة مراجعة آخر أسبوع'
      ],
      requirements: ['منهج تالتة إعدادي كامل', 'ورقة وقلم للتدريب'],
      sections: [
        S('القواعد في ساعة', [
          L('مراجعة القواعد كاملة', '58:00', 'video', true),
          L('كويز القواعد', '10 أسئلة', 'quiz')
        ]),
        S('الكلمات المتوقعة', [
          L('أهم ٢٠٠ كلمة', '22:00'),
          L('كويز الكلمات', '10 أسئلة', 'quiz')
        ]),
        S('نماذج الامتحانات', [
          L('نموذج 1 بالحل', '25:00'),
          L('نموذج 2 بالحل', '24:00'),
          L('الامتحان النهائي', '10 أسئلة', 'quiz')
        ])
      ],
      notes: [
        { title: 'ملخص المراجعة', size: 'PDF · 1.2 ميجا', type: 'doc', lesson: 'الدرس 1' },
        { title: '٣ نماذج امتحانات', size: 'PDF · 2.0 ميجا', type: 'file', lesson: 'الدرس 4' }
      ],
      reviews: [
        { name: 'إسلام ص.', initials: 'إص', color: '#1E5AA8', stars: 5, when: 'من ٣ أسابيع', text: 'راجعته في يومين قبل الامتحان وفرق معايا في الدرجة.' }
      ]
    }
  ];

  /* بنك أسئلة لكل كورس — النجاح من 60% */
  const quizzes = {
    e1: [
      { q: 'Choose: She ____ to school every day.', a: ['goes', 'go', 'going', 'gone'], correct: 0 },
      { q: 'Choose: ____ you like tea?', a: ['Does', 'Do', 'Are', 'Is'], correct: 1 },
      { q: 'The plural of "child" is ____.', a: ['childs', 'childes', 'children', 'childrens'], correct: 2 },
      { q: 'Choose the preposition: I get up ____ 7 o\'clock.', a: ['in', 'on', 'at', 'for'], correct: 2 },
      { q: 'Which word is a verb?', a: ['happy', 'quickly', 'table', 'write'], correct: 3 },
      { q: 'Choose: He ____ playing football now.', a: ['is', 'are', 'am', 'be'], correct: 0 }
    ],
    e2: [
      { q: 'Choose: She ____ her homework already.', a: ['finished', 'has finished', 'finish', 'is finishing'], correct: 1 },
      { q: 'Choose: I have lived here ____ 2019.', a: ['for', 'since', 'ago', 'from'], correct: 1 },
      { q: 'Choose: We ____ to Alexandria last summer.', a: ['have gone', 'went', 'go', 'have been going'], correct: 1 },
      { q: 'Choose: He hasn\'t arrived ____.', a: ['already', 'just', 'yet', 'since'], correct: 2 },
      { q: 'Choose: If it ____, we will stay at home.', a: ['will rain', 'rains', 'rained', 'raining'], correct: 1 },
      { q: 'Choose: I have ____ finished my homework, so I can go out.', a: ['yet', 'just', 'since', 'ago'], correct: 1 }
    ],
    e3: [
      { q: 'Passive: The book ____ by many students.', a: ['reads', 'is read', 'reading', 'is reading'], correct: 1 },
      { q: 'Reported: He said, "I am tired." → He said that he ____ tired.', a: ['is', 'was', 'were', 'be'], correct: 1 },
      { q: 'Choose: I wish I ____ more time.', a: ['have', 'had', 'has', 'having'], correct: 1 },
      { q: 'Choose: ____ he studies hard, he won\'t pass.', a: ['Unless', 'If', 'Although', 'Because'], correct: 0 },
      { q: 'The comparative of "good" is ____.', a: ['gooder', 'best', 'better', 'more good'], correct: 2 },
      { q: 'Passive: They built the school in 1990. → The school ____ in 1990.', a: ['built', 'was built', 'is built', 'has built'], correct: 1 }
    ],
    e4: [
      { q: 'Choose: By the time we arrived, the film ____.', a: ['started', 'had started', 'has started', 'starts'], correct: 1 },
      { q: 'Choose: She suggested ____ a taxi.', a: ['taking', 'to take', 'take', 'took'], correct: 0 },
      { q: 'Choose: It\'s the first time I ____ such a film.', a: ['saw', 'have seen', 'see', 'had seen'], correct: 1 },
      { q: 'Choose: He is used to ____ early.', a: ['get up', 'getting up', 'got up', 'gets up'], correct: 1 },
      { q: 'Question tag: You don\'t like coffee, ____?', a: ['do you', 'don\'t you', 'are you', 'isn\'t it'], correct: 0 },
      { q: 'Choose: She has been studying English ____ five years.', a: ['since', 'for', 'ago', 'during'], correct: 1 }
    ],
    e5: [
      { q: 'The -ing form of "run" is ____.', a: ['runing', 'running', 'runnig', 'runs'], correct: 1 },
      { q: 'Choose the article: I saw ____ elephant.', a: ['a', 'an', 'the', 'no article'], correct: 1 },
      { q: 'Which sentence is correct?', a: ['He doesn\'t has a car.', 'He don\'t have a car.', 'He doesn\'t have a car.', 'He not have a car.'], correct: 2 },
      { q: 'The past of "teach" is ____.', a: ['teached', 'taught', 'teacht', 'teaching'], correct: 1 },
      { q: 'Choose: There ____ some milk in the fridge.', a: ['is', 'are', 'be', 'been'], correct: 0 },
      { q: 'Choose: She ____ TV when I called her.', a: ['watches', 'was watching', 'has watched', 'watch'], correct: 1 }
    ],
    e6: [
      { q: 'The opposite of "expensive" is ____.', a: ['cheap', 'rich', 'costly', 'wide'], correct: 0 },
      { q: '"Borrow" means ____.', a: ['take and return later', 'give forever', 'buy', 'sell'], correct: 0 },
      { q: 'Which word means "very tired"?', a: ['excited', 'exhausted', 'eager', 'elegant'], correct: 1 },
      { q: 'Complete: make a ____ (قرار)', a: ['decide', 'decision', 'decisive', 'decidedly'], correct: 1 },
      { q: '"Look after" means ____.', a: ['take care of', 'search for', 'look at', 'wait for'], correct: 0 },
      { q: 'Which word means "to say sorry"?', a: ['apologise', 'appear', 'apply', 'arrange'], correct: 0 }
    ],
    e7: [
      { q: 'Which is the polite way to ask for help?', a: ['Help me now.', 'Could you help me, please?', 'You must help.', 'Give me help.'], correct: 1 },
      { q: 'How do you respond to "Thank you"?', a: ['Thank you too.', 'You\'re welcome.', 'Yes, please.', 'I\'m sorry.'], correct: 1 },
      { q: 'When you meet someone for the first time you say ____.', a: ['Nice meet you.', 'Nice to meet you.', 'Nice for meet you.', 'Nice you meet.'], correct: 1 },
      { q: 'The best reply to "How are you?" is ____.', a: ['I\'m 15 years.', 'Yes, I am.', 'I\'m fine, thanks.', 'It\'s fine.'], correct: 2 },
      { q: 'In a restaurant, at the end you say ____.', a: ['Give me money.', 'Could I have the bill, please?', 'I want finish.', 'Where is bill?'], correct: 1 },
      { q: 'Which word is pronounced with a silent "k"?', a: ['kite', 'know', 'keep', 'kind'], correct: 1 }
    ],
    e8: [
      { q: 'Choose: He has been working here ____ five years.', a: ['since', 'for', 'ago', 'during'], correct: 1 },
      { q: 'Reported: "Where do you live?" → He asked me where I ____.', a: ['live', 'lived', 'living', 'do live'], correct: 1 },
      { q: 'Choose: Neither Ali nor his brothers ____ coming.', a: ['is', 'are', 'was', 'be'], correct: 1 },
      { q: 'Choose: If I ____ you, I would apologise.', a: ['am', 'were', 'was', 'be'], correct: 1 },
      { q: 'Passive: Someone stole my bag. → My bag ____.', a: ['stole', 'was stolen', 'is stolen', 'has stolen'], correct: 1 },
      { q: 'Choose: She is the ____ student in the class.', a: ['clever', 'cleverer', 'cleverest', 'most cleverer'], correct: 2 }
    ]
  };

  /* واجبات تجريبية لكورس تانية إعدادي */
  const homework = [
    { id: 'h1', course: 'e2', title: 'واجب Unit 1 — Present Perfect', due: '10 ديسمبر', items: '٢٠ سؤال اختيار من متعدد', status: 'done', grade: '18 / 20', feedback: 'ممتاز، راجع بس السؤال 7 (استخدام since مع نقطة زمن).' },
    { id: 'h2', course: 'e2', title: 'كتابة فقرة عن رحلة (١٠٠ كلمة)', due: '12 ديسمبر', items: 'فقرة إنجليزي + صورتين لو تحب', status: 'late' },
    { id: 'h3', course: 'e2', title: 'واجب Unit 2 — Past Simple vs Present Perfect', due: '14 ديسمبر', items: 'حل صفحة 24 في كتاب التدريبات', status: 'pending' },
    { id: 'h4', course: 'e2', title: 'كويز مفردات الوحدة 3', due: '16 ديسمبر', items: '١٠ أسئلة اختيار من متعدد', status: 'pending' }
  ];

  const plans = [
    { id: 'month', name: 'اشتراك شهري', price: 149, per: 'شهر', hot: false, ribbon: '',
      items: ['كل الكورسات مفتوحة', 'فيديو + ملفات وملخصات', 'كويز وامتحان بعد كل وحدة', 'واجب بيتصحح بالدرجة', 'إلغاء في أي وقت'] },
    { id: 'term', name: 'اشتراك الترم', price: 499, per: '٤ شهور', hot: true, ribbon: 'الأكثر توفيراً',
      items: ['كل مزايا الشهري', 'توفير ٩٩ جنيه عن الدفع الشهري', 'متابعة ولي الأمر شهرياً', 'أولوية في مراجعات الامتحان'] }
  ];

  const steps = [
    { ic: 'cap', t: 'اختار صفك', d: 'افتح كورس الصف بتاعك وشوف الوحدات والدروس.' },
    { ic: 'credit', t: 'فعّل الاشتراك', d: 'كود اشتراك من المستر أو دفع شهري — من غير بطاقة بنكية.' },
    { ic: 'clipboard', t: 'ابدأ الدرس والواجب', d: 'اتفرج على الدرس، اكتب ملاحظاتك، سلّم الواجب واستنى التصحيح.' }
  ];

  return { teacher: teacher, cats: cats, grad: grad, courses: courses, quizzes: quizzes, homework: homework, plans: plans, steps: steps };
})();
