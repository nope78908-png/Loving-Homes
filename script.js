const App = {
    lang: 'ar',
    translations: {},
    theme: 'light',
    zoom: 100,
    minZoom: 50,
    maxZoom: 200,
    zoomStep: 10,
    isChatOpen: false,
    isLoading: true,
    searchHistory: [],
    reviews: [
        { name: 'أحمد محمد', text: 'خدمة ممتازة وكلبي كان سعيد جداً', stars: 5 },
        { name: 'سارة علي', text: 'أفضل منتجع للكلاب أنصح به الجميع', stars: 5 },
        { name: 'خالد عمر', text: 'فريق محترف وخدمة متميزة', stars: 4 }
    ],
    sitePages: [
        { title: 'الرئيسية', url: 'index.html', keywords: '首页 الرئيسية home' },
        { title: 'عن الشركة', url: 'about.html', keywords: 'من نحن شركة history' },
        { title: 'الخدمات', url: 'services.html', keywords: 'خدمة حلاقة عناية grooming' },
        { title: 'الباقات', url: 'packages.html', keywords: 'سعر package pricing' },
        { title: 'المرافق', url: 'facilities.html', keywords: 'مرافق غرف facilities' },
        { title: 'الصور والفيديو', url: 'gallery.html', keywords: 'صور video gallery' },
        { title: 'النصائح', url: 'blog.html', keywords: 'مقالات نصائح blog' },
        { title: 'الأسئلة الشائعة', url: 'faq.html', keywords: 'أسئلة faq questions' },
        { title: 'تواصل معنا', url: 'contact.html', keywords: 'اتصال contact' },
        { title: 'احجز الآن', url: 'booking.html', keywords: 'حجز booking reserve' }
    ]
};

const translations = {
    ar: {
        'home': 'الرئيسية',
        'about': 'عن الشركة',
        'services': 'الخدمات',
        'packages': 'الباقات',
        'facilities': 'المرافق',
        'gallery': 'الصور والفيديو',
        'blog': 'النصائح',
        'faq': 'الأسئلة الشائعة',
        'contact': 'تواصل معنا',
        'booking': 'احجز الآن',
        'search': 'بحث...',
        'loading': 'جاري التحميل...',
        'submit': 'إرسال',
        'cancel': 'إلغاء',
        'save': 'حفظ',
        'close': 'إغلاق',
        'yes': 'نعم',
        'no': 'لا',
        'back': 'السابق',
        'next': 'التالي',
        'done': 'تم',
        'error': 'خطأ',
        'success': 'نجاح',
        'welcome': 'مرحباً بكم في منتجع رويال باو',
        'welcome_en': 'Welcome to Royal Paws Resort',
        'best_destination': 'أفضل وجهة فاخرة لرعاية كلبك العزيز',
        'best_destination_en': 'The finest luxury destination for your beloved dog',
        'tagline': 'صالة حلاقة ومنتجع • رعاية كاملة • حب وعناية',
        'tagline_en': 'Grooming Spa • Full Care • Love & Attention',
        'explore_packages': 'استكشف باقاتنا',
        'book_now': 'احجز الآن',
        'why_choose_us': 'لماذا تختارنا',
        'why_choose_us_en': 'Why Choose Us',
        'luxury_stay': 'إقامة فاخرة',
        'luxury_stay_desc': 'غرف مزودة بتدفئة وتبريد تحت الأرضية وتلفزيون',
        'delivery_service': 'خدمة التوصيل',
        'delivery_service_desc': 'نقل الكلاب من وإلى المكان مجاناً',
        'vet_care': 'رعاية بيطرية',
        'vet_care_desc': 'خدمات بيطرية متاحة على مدار 24 ساعة',
        'safe_pastures': 'مراعي آمنة',
        'safe_pastures_desc': 'مراعي خارجية آمنة ومساحات خضراء كبيرة',
        'grooming_salon': 'صالة حلاقة',
        'grooming_salon_desc': 'خدمات حلاقة وتنظيف احترافية متنوعة',
        'daily_activities': 'أنشطة يومية',
        'daily_activities_desc': 'تمشية وأنشطة رياضية متنوعة يومياً',
        'photo_gallery': 'معرض الصور',
        'photo_gallery_en': 'Photo Gallery',
        'view_more': 'شاهد المزيد',
        'dog_age_calculator': 'آلة حاسبة عمر الكلاب',
        'dog_age_calculator_en': 'Dog Age Calculator',
        'enter_dog_age': 'أدخل عمر الكلب (بالسنوات)',
        'calculate': 'احسب',
        'human_age': 'العمر البشري',
        'human_age_en': 'Human Age',
        'years': 'سنة',
        'years_en': 'years',
        'puppy_tips': 'جروك يحتاج لتطعيمات متعددة ومراقبة مستمرة',
        'adult_tips': 'كلبك في أفضل سنواته - استمر في التمارين المنتظمة',
        'senior_tips': 'كلبك من كبار السن - احرص على الفحوصات الدورية',
        'customer_reviews': 'آراء عملائنا',
        'customer_reviews_en': 'Customer Reviews',
        'write_review': 'اكتب تقييماً',
        'book_now_cta': 'احجز الآن واستمتع بخدمة متميزة',
        'book_now_cta_en': 'Book Now & Enjoy Premium Service',
        'care_message': 'نحن هنا لرعاية كلبك العزيز كأنه فرد من العائلة',
        'care_message_en': 'We are here to care for your beloved dog as part of the family',
        'quick_links': 'روابط سريعة',
        'our_services': 'خدماتنا',
        'grooming_spa': 'صالة حلاقة ومنتجع',
        'luxury_rooms': 'غرف إقامة فاخرة',
        'delivery': 'خدمة التوصيل',
        'vet_24': 'رعاية بيطرية 24 ساعة',
        'contact_us': 'تواصل معنا',
        'phone': 'الهاتف',
        'email': 'البريد الإلكتروني',
        'location': 'الموقع',
        'city': 'المدينة - المنطقة الجديدة',
        'all_rights': 'جميع الحقوق محفوظة',
        'about_title': 'عن منتجع رويال باو',
        'about_title_en': 'About Royal Paws Resort',
        'about_subtitle': 'نقدم أفضل رعاية ممكنة لكلبك العزيز',
        'about_subtitle_en': 'We provide the best care for your beloved dog',
        'who_we_are': 'من نحن',
        'who_we_are_en': 'Who We Are',
        'welcome_about': 'مرحباً بكم في منتجع رويال باو صالة الحلاقة والمنتجع الفاخر للكلاب',
        'welcome_about_en': 'Welcome to Royal Paws Resort - The Luxury Grooming Spa for Dogs',
        'about_desc1': 'نقدم خدمات رعاية شاملة ومتميزة لكلبك العزيز في بيئة آمنة ومريحة يقع المنتجع في موقع مميز يضمن الراحة والاهتمام بالحيوانات الأليفة',
        'about_desc1_en': 'We provide comprehensive and distinguished care services for your beloved dog in a safe and comfortable environment. The resort is located in a prime location ensuring comfort and pet care.',
        'about_desc2': 'فريقنا مكون من متخصصين في رعاية الحيوانات الأليفة مع خبرة طويلة في هذا المجال نلتزم بتقديم أفضل مستويات العناية لكل كلب',
        'about_desc2_en': 'Our team consists of pet care specialists with long experience in this field. We are committed to providing the best levels of care for every dog.',
        'years_exp': 'خبرة سنوات',
        'specialized_doctors': 'أطباء متخصصون',
        'care_love': 'رعاية واهتمام',
        'premium_service': 'خدمة مميزة',
        'vision_mission': 'رؤيتنا ورسالتنا',
        'vision_mission_en': 'Our Vision & Mission',
        'our_vision': 'رؤيتنا',
        'our_vision_en': 'Our Vision',
        'vision_text': 'أن نكون الوجهة الأولى في مجال رعاية الكلاب وصالونات الحلاقة من خلال توفير بيئة آمنة ومريحة للحيوانات الأليفة',
        'vision_text_en': 'To be the premier destination for dog care and grooming salons by providing a safe and comfortable environment for pets.',
        'our_mission': 'رسالتنا',
        'our_mission_en': 'Our Mission',
        'mission_text': 'تقديم أفضل خدمات العناية والجمال للكلاب مع الاهتمام بصحتها النفسية والجسدية نؤمن أن كل كلب يستحق الحب والرعاية الكاملة',
        'mission_text_en': 'Providing the best care and beauty services for dogs while caring for their psychological and physical health. We believe every dog deserves love and full care.',
        'why_we_love': 'لماذا نحب ما نقوم به',
        'why_we_love_en': 'Why We Love What We Do',
        'family_message': 'كلبك ليس مجرد حيوان أليف بل هو جزء من العائلة لذلك نتعامل مع كل كلب وكأنه كلبنا الخاص ونوفر له أفضل رعاية ممكنة',
        'family_message_en': 'Your pet is not just a pet but part of the family, so we treat every dog as if it were our own dog and provide the best possible care.',
        'main_services': 'خدماتنا الرئيسية',
        'main_services_en': 'Our Main Services',
        'grooming_service': 'صالة الحلاقة',
        'grooming_service_desc': 'خدمات احترافية للتنظيف والتجميل',
        'accommodation': 'الإقامة',
        'accommodation_desc': 'غرف مزودة بتدفئة وتبريد وتلفزيون',
        'walking': 'التمشية',
        'walking_desc': 'مسيرات يومية في مراعي وغابات آمنة',
        'playing': 'اللعب',
        'playing_desc': 'مساحات عشب خاصة وحظائر داخلية',
        'vet_care_service': 'الرعاية البيطرية',
        'vet_care_service_desc': 'خدمات متاحة على مدار 24 ساعة',
        'delivery_service': 'خدمة التوصيل',
        'delivery_service_desc': 'نقل الكلاب من وإلى المكان',
        'our_team': 'فريقنا',
        'our_team_en': 'Our Team',
        'vet_doctors': 'أطباء بيطريون مؤهلون بخبرة عالية',
        'professional_groomers': 'مصففون محترفون للكلاب',
        'dog_trainers': 'مدربون متخصصون في سلوك الكلاب',
        'pet_experts': 'خبراء في رعاية الحيوانات الأليفة',
        'team_message': 'فريقنا يحب الحيوانات ويعمل بشغف لتقديم أفضل مستوى من الرعاية لكل كلب',
        'team_message_en': 'Our team loves animals and works passionately to provide the best level of care for every dog.',
        'contact_title': 'تواصل معنا',
        'contact_title_en': 'Contact Us',
        'contact_subtitle': 'نحن هنا لمساعدتك',
        'contact_subtitle_en': 'We are here to help you',
        'send_message': 'إرسال رسالة',
        'send_message_en': 'Send Message',
        'your_name': 'الاسم الكامل',
        'your_name_en': 'Full Name',
        'your_email': 'البريد الإلكتروني',
        'your_email_en': 'Email Address',
        'your_phone': 'رقم الهاتف',
        'your_phone_en': 'Phone Number',
        'message': 'الرسالة',
        'message_en': 'Message',
        'send': 'إرسال',
        'services_title': 'خدماتنا',
        'services_title_en': 'Our Services',
        'services_subtitle': 'نقدم أفضل الخدمات لكلبك',
        'services_subtitle_en': 'We provide the best services for your dog',
        'packages_title': 'باقاتنا',
        'packages_title_en': 'Our Packages',
        'packages_subtitle': 'اختر ما يناسب كلبك',
        'packages_subtitle_en': 'Choose what suits your dog',
        'premium_package': 'الباقة المميزة',
        'classic_package': 'الباقة الكلاسيكية',
        'daily_package': 'باقة اليوم',
        'best': 'الأفضل',
        'popular': 'شائعة',
        'daily': 'daily',
        'days': 'أيام',
        'days_en': 'days',
        'full_grooming': 'حلاقة كاملة',
        'basic_grooming': 'حلاقة أساسية',
        'light_grooming': 'حلاقة خفيفة',
        'daily_walk': 'تمشية يومية',
        'walks': 'تمشية',
        'meals': 'وجبات',
        'meals_en': 'meals',
        'monitoring': 'مراقبة 24 ساعة',
        'two_meals': 'وجبتان',
        'book_now_btn': 'احجز الآن',
        'faq_title': 'الأسئلة الشائعة',
        'faq_title_en': 'Frequently Asked Questions',
        'faq_subtitle': 'إجابات على أكثر الأسئلة شيوعاً حول خدمات منتجع رويال باو',
        'faq_subtitle_en': 'Answers to the most common questions about Royal Paws Resort services',
        'q1': 'ما هي الخدمات التي تقدمونها',
        'q1_en': 'What services do you offer?',
        'a1': 'نقدم مجموعة شاملة من الخدمات تشمل: صالة حلاقة احترافية للكلاب، خدمات الإقامة في غرف فاخرة، التمشية في مراعٍ آمنة، رعاية بيطرية على مدار 24 ساعة، خدمة التوصيل من وإلى المنتجع.',
        'a1_en': 'We offer a comprehensive range of services including: Professional grooming salon for dogs, luxury accommodation services, walking in safe pastures, 24-hour veterinary care, pickup and delivery service.',
        'q2': 'هل تقدمون خدمة التوصيل',
        'q2_en': 'Do you offer delivery service?',
        'a2': 'نعم، نقدم خدمة توصيل الكلاب من وإلى المنتجع ضمن نطاق محدد. وقد يتم ترتيب خدمة النقل لمسافات أطول مقابل رسوم إضافية.',
        'a2_en': 'Yes, we offer dog pickup and delivery service within a limited area. Longer distance transport can be arranged for additional fees.',
        'q3': 'ما هي ساعات العمل',
        'q3_en': 'What are your working hours?',
        'a3': 'نحن نعمل على مدار 24 ساعة طوال أيام الأسبوع. ويمكنكم الحجز في أي وقت.',
        'a3_en': 'We operate 24 hours a day, 7 days a week. You can book at any time.',
        'q4': 'هل الغرف مزودة بتدفئة وتبريد',
        'q4_en': 'Are the rooms equipped with heating and cooling?',
        'a4': 'نعم، جميع الغرف مجهزة بنظام تدفئة وتبريد تحت الأرضية بالإضافة إلى تلفزيون لضمان راحة الكلاب أثناء الإقامة.',
        'a4_en': 'Yes, all rooms are equipped with underfloor heating and cooling system, plus a TV to ensure comfort for dogs during their stay.',
        'q5': 'هل تتوفر رعاية بيطرية',
        'q5_en': 'Is veterinary care available?',
        'a5': 'نعم، تتوفر خدمات بيطرية على مدار 24 ساعة. ويشرف على الكلاب فريق من الأطباء البيطريين المتخصصين.',
        'a5_en': 'Yes, veterinary services are available 24 hours a day. A team of specialized veterinarians oversees the dogs.',
        'q6': 'ما هي الباقات المتاحة',
        'q6_en': 'What packages are available?',
        'a6': 'نقدم ثلاث باقات رئيسية: الباقة المميزة، الباقة الكلاسيكية، باقة اليوم.',
        'a6_en': 'We offer three main packages: Premium Package, Classic Package, and Daily Package.',
        'q7': 'هل يمكنني تخصيص باقة',
        'q7_en': 'Can I customize a package?',
        'a7': 'نعم، يمكن توفير باقات مخصصة حسب احتياجات الكلب أو مدة الإقامة. يرجى التواصل معنا لمعرفة التفاصيل.',
        'a7_en': 'Yes, customized packages can be provided based on dog needs or stay duration. Please contact us for details.',
        'q8': 'كيف يمكنني حجز موعد',
        'q8_en': 'How can I book an appointment?',
        'a8': 'يمكنكم الحجز من خلال: ملء نموذج التواصل في الموقع، الاتصال بنا مباشرة عبر الهاتف، أو زيارة المنتجع.',
        'a8_en': 'You can book by: Filling out the contact form on the website, calling us directly, or visiting the resort.',
        'q9': 'ما هي سياسة الإلغاء',
        'q9_en': 'What is the cancellation policy?',
        'a9': 'يمكن إلغاء الحجز قبل 24 ساعة من الموعد دون أي رسوم. وقد يتم فرض رسوم في حال الإلغاء قبل أقل من 24 ساعة.',
        'a9_en': 'You can cancel 24 hours before the appointment without any fees. Fees may apply for cancellation less than 24 hours before.',
        'q10': 'هل تقبلون جميع سلالات الكلاب',
        'q10_en': 'Do you accept all dog breeds?',
        'a10': 'نعم، نرحب بجميع السلالات والأحجام. وقد تم تجهيز المرافق لاستقبال الكلاب الصغيرة والكبيرة.',
        'a10_en': 'Yes, we welcome all breeds and sizes. The facilities are equipped to accommodate small and large dogs.',
        'q11': 'هل توفرون تحديثات عن كلبي أثناء الإقامة',
        'q11_en': 'Do you provide updates about my dog during stay?',
        'a11': 'نعم، في الباقة المميزة نوفر صوراً وتحديثات يومية عن الكلاب. ويمكن طلب تحديثات إضافية عند الحاجة.',
        'a11_en': 'Yes, in the Premium Package we provide daily photos and updates about the dogs. Additional updates can be requested when needed.',
        'q12': 'ما الذي يجب إحضاره عند الحضور',
        'q12_en': 'What should I bring when I come?',
        'a12': 'ينصح بإحضار: وثائق التطعيمات، طعام الكلب المفضل إن وجد، ألعاب أو أغراض مريحة للكلب، أي أدوية يحتاجها الكلب.',
        'a12_en': 'Recommended to bring: Vaccination documents, dog\'s favorite food if any, comfortable toys or items for the dog, any medications the dog needs.',
        'faq_not_found': 'لم تجد إجابة لسؤالك',
        'faq_not_found_en': 'Didn\'t find an answer to your question?',
        'contact_for_help': 'لا تتردد في التواصل معنا وسنكون سعداء بالإجابة عن جميع استفساراتك',
        'contact_for_help_en': 'Feel free to contact us and we will be happy to answer all your inquiries',
        'booking_title': 'احجز الآن',
        'booking_title_en': 'Book Now',
        'booking_subtitle': 'احجز موعداً لكلبك بسهولة وأمان',
        'booking_subtitle_en': 'Book an appointment for your dog easily and safely',
        'step1': 'اختر الخدمة',
        'step1_en': 'Select Service',
        'step2': 'اختر التاريخ والوقت',
        'step2_en': 'Select Date & Time',
        'step3': 'معلوماتك',
        'step3_en': 'Your Info',
        'step4': 'تأكيد الحجز',
        'step4_en': 'Confirm Booking',
        'service_type': 'نوع الخدمة *',
        'service_type_en': 'Service Type *',
        'select_service': 'اختر الخدمة',
        'select_service_en': 'Select Service',
        'grooming': 'صالة الحلاقة',
        'stay': 'إقامة كاملة',
        'daycare': 'نادي الكلاب اليومي',
        'training': 'تدريب',
        'vet': 'رعاية بيريبية',
        'preferred_package': 'الباقة المفضلة',
        'preferred_package_en': 'Preferred Package',
        'select_package': 'اختر الباقة',
        'select_package_en': 'Select Package',
        'premium_500': 'الباقة المميزة - 500 ريال',
        'classic_350': 'الباقة الكلاسيكية - 350 ريال',
        'daily_150': 'باقة اليوم - 150 ريال',
        'dog_type': 'نوع الكلب',
        'dog_type_en': 'Dog Type',
        'small': 'صغير (أقل من 10 كجم)',
        'medium': 'متوسط (10-25 كجم)',
        'large': 'كبير (أكثر من 25 كجم)',
        'date': 'التاريخ *',
        'date_en': 'Date *',
        'time': 'الوقت *',
        'time_en': 'Time *',
        'select_time': 'اختر الوقت',
        'select_time_en': 'Select Time',
        'duration': 'مدة الإقامة (أيام)',
        'duration_en': 'Duration (days)',
        'days_count': 'عدد الأيام',
        'pickup_service': 'أحتاج خدمة التوصيل',
        'pickup_service_en': 'I need pickup service',
        'full_name': 'الاسم الكامل *',
        'full_name_en': 'Full Name *',
        'enter_name': 'أدخل اسمك',
        'phone_number': 'رقم الهاتف *',
        'phone_number_en': 'Phone Number *',
        'enter_phone': 'أدخل رقم هاتفك',
        'email_opt': 'البريد الإلكتروني',
        'email_opt_en': 'Email (optional)',
        'enter_email': 'أدخل بريدك الإلكتروني',
        'dog_name': 'اسم الكلب',
        'dog_name_en': 'Dog Name',
        'dog_name_placeholder': 'اسم الكلب',
        'special_notes': 'ملاحظات خاصة',
        'special_notes_en': 'Special Notes',
        'notes_placeholder': 'أي ملاحظات خاصة بكلبك أو احتياجات خاصة',
        'booking_summary': 'ملخص الحجز:',
        'booking_summary_en': 'Booking Summary:',
        'service': 'الخدمة',
        'service_en': 'Service',
        'name': 'الاسم',
        'name_en': 'Name',
        'agree_terms': 'أوافق على الشروط والأحكام',
        'agree_terms_en': 'I agree to the terms and conditions',
        'confirm_booking': 'تأكيد الحجز',
        'facilities_title': 'المرافق',
        'facilities_title_en': 'Facilities',
        'facilities_subtitle': 'تعرف على مرافقنا المتميزة',
        'facilities_subtitle_en': 'Discover our excellent facilities',
        'blog_title': 'النصائح',
        'blog_title_en': 'Tips',
        'blog_subtitle': 'نصائح للعناية بكلبك',
        'blog_subtitle_en': 'Tips for caring for your dog',
        'chat': 'الدردشة',
        'chat_en': 'Chat',
        'chat_welcome': 'مرحباً! كيف يمكننا مساعدتك؟',
        'chat_welcome_en': 'Hello! How can we help you?',
        'type_message': 'اكتب رسالتك...',
        'type_message_en': 'Type your message...',
        'how_book': 'كيف أحجز؟',
        'prices': 'الأسعار',
        'contact_us': 'التواصل',
        'zoom_in': 'تكبير',
        'zoom_out': 'تصغير',
        'reset': 'إعادة الضبط',
        'dark_mode': 'تبديل المظهر',
        'light_mode': 'الوضع الفاتح',
        'dark_mode_btn': 'الوضع الداكن',
        'working_hours': 'Working hours 24/7',
        'dog_age_placeholder': 'عمر الكلب',
        'dog_age_placeholder_en': 'Dog age',
    },
    en: {
        'home': 'Home',
        'about': 'About',
        'services': 'Services',
        'packages': 'Packages',
        'facilities': 'Facilities',
        'gallery': 'Gallery',
        'blog': 'Blog',
        'faq': 'FAQ',
        'contact': 'Contact',
        'booking': 'Book Now',

        // عام
        'search': 'Search...',
        'loading': 'Loading...',
        'submit': 'Submit',
        'cancel': 'Cancel',
        'save': 'Save',
        'close': 'Close',
        'yes': 'Yes',
        'no': 'No',
        'back': 'Back',
        'next': 'Next',
        'done': 'Done',
        'error': 'Error',
        'success': 'Success',

        // الصفحة الرئيسية
        'welcome': 'Welcome to Royal Paws Resort',
        'welcome_en': 'Welcome to Royal Paws Resort',
        'best_destination': 'The finest luxury destination for your beloved dog',
        'best_destination_en': 'The finest luxury destination for your beloved dog',
        'tagline': 'Grooming Spa • Full Care • Love & Attention',
        'tagline_en': 'Grooming Spa • Full Care • Love & Attention',
        'explore_packages': 'Explore Packages',
        'book_now': 'Book Now',

        // المميزات
        'why_choose_us': 'Why Choose Us',
        'why_choose_us_en': 'Why Choose Us',
        'luxury_stay': 'Luxury Stay',
        'luxury_stay_desc': 'Rooms equipped with underfloor heating and TV',
        'delivery_service': 'Delivery Service',
        'delivery_service_desc': 'Free dog transport to and from location',
        'vet_care': 'Veterinary Care',
        'vet_care_desc': '24/7 veterinary services available',
        'safe_pastures': 'Safe Pastures',
        'safe_pastures_desc': 'Safe outdoor pastures and large green spaces',
        'grooming_salon': 'Grooming Salon',
        'grooming_salon_desc': 'Various professional grooming and cleaning services',
        'daily_activities': 'Daily Activities',
        'daily_activities_desc': 'Daily walks and various sports activities',

        // معرض الصور
        'photo_gallery': 'Photo Gallery',
        'photo_gallery_en': 'Photo Gallery',
        'view_more': 'View More',

        // آلة حاسبة عمر الكلاب
        'dog_age_calculator': 'Dog Age Calculator',
        'dog_age_calculator_en': 'Dog Age Calculator',
        'enter_dog_age': 'Enter dog age (years)',
        'calculate': 'Calculate',
        'human_age': 'Human Age',
        'human_age_en': 'Human Age',
        'years': 'years',
        'years_en': 'years',
        'puppy_tips': 'Your puppy needs multiple vaccinations and constant monitoring',
        'adult_tips': 'Your dog is in its prime years - continue regular exercise',
        'senior_tips': 'Your dog is a senior - keep up with regular checkups',

        // آراء العملاء
        'customer_reviews': 'Customer Reviews',
        'customer_reviews_en': 'Customer Reviews',
        'write_review': 'Write a Review',

        // CTA
        'book_now_cta': 'Book Now & Enjoy Premium Service',
        'book_now_cta_en': 'Book Now & Enjoy Premium Service',
        'care_message': 'We are here to care for your beloved dog as part of the family',
        'care_message_en': 'We are here to care for your beloved dog as part of the family',

        // الفوتر
        'quick_links': 'Quick Links',
        'our_services': 'Our Services',
        'grooming_spa': 'Grooming Spa',
        'luxury_rooms': 'Luxury Rooms',
        'delivery': 'Delivery Service',
        'vet_24': '24/7 Veterinary Care',
        'contact_us': 'Contact Us',
        'phone': 'Phone',
        'email': 'Email',
        'location': 'Location',
        'city': 'City - New Area',
        'all_rights': 'All Rights Reserved',

        // صفحة عن الشركة
        'about_title': 'About Royal Paws Resort',
        'about_title_en': 'About Royal Paws Resort',
        'about_subtitle': 'We provide the best care for your beloved dog',
        'about_subtitle_en': 'We provide the best care for your beloved dog',
        'who_we_are': 'Who We Are',
        'who_we_are_en': 'Who We Are',
        'welcome_about': 'Welcome to Royal Paws Resort - The Luxury Grooming Spa for Dogs',
        'welcome_about_en': 'Welcome to Royal Paws Resort - The Luxury Grooming Spa for Dogs',
        'about_desc1': 'We provide comprehensive and distinguished care services for your beloved dog in a safe and comfortable environment. The resort is located in a prime location ensuring comfort and pet care.',
        'about_desc1_en': 'We provide comprehensive and distinguished care services for your beloved dog in a safe and comfortable environment. The resort is located in a prime location ensuring comfort and pet care.',
        'about_desc2': 'Our team consists of pet care specialists with long experience in this field. We are committed to providing the best levels of care for every dog.',
        'about_desc2_en': 'Our team consists of pet care specialists with long experience in this field. We are committed to providing the best levels of care for every dog.',
        'years_exp': 'Years Experience',
        'specialized_doctors': 'Specialized Doctors',
        'care_love': 'Care & Love',
        'premium_service': 'Premium Service',

        // الرؤية والرسالة
        'vision_mission': 'Our Vision & Mission',
        'vision_mission_en': 'Our Vision & Mission',
        'our_vision': 'Our Vision',
        'our_vision_en': 'Our Vision',
        'vision_text': 'To be the premier destination for dog care and grooming salons by providing a safe and comfortable environment for pets.',
        'vision_text_en': 'To be the premier destination for dog care and grooming salons by providing a safe and comfortable environment for pets.',
        'our_mission': 'Our Mission',
        'our_mission_en': 'Our Mission',
        'mission_text': 'Providing the best care and beauty services for dogs while caring for their psychological and physical health. We believe every dog deserves love and full care.',
        'mission_text_en': 'Providing the best care and beauty services for dogs while caring for their psychological and physical health. We believe every dog deserves love and full care.',
        'why_we_love': 'Why We Love What We Do',
        'why_we_love_en': 'Why We Love What We Do',
        'family_message': 'Your pet is not just a pet but part of the family, so we treat every dog as if it were our own dog and provide the best possible care.',
        'family_message_en': 'Your pet is not just a pet but part of the family, so we treat every dog as if it were our own dog and provide the best possible care.',

        // الخدمات الرئيسية
        'main_services': 'Our Main Services',
        'main_services_en': 'Our Main Services',
        'grooming_service': 'Grooming Salon',
        'grooming_service_desc': 'Professional cleaning and grooming services',
        'accommodation': 'Accommodation',
        'accommodation_desc': 'Rooms with heating, cooling and TV',
        'walking': 'Walking',
        'walking_desc': 'Daily walks in safe pastures and forests',
        'playing': 'Playing',
        'playing_desc': 'Private grass areas and indoor kennels',
        'vet_care_service': 'Veterinary Care',
        'vet_care_service_desc': '24/7 available services',
        'delivery_service': 'Delivery Service',
        'delivery_service_desc': 'Dog transport to and from location',

        // الفريق
        'our_team': 'Our Team',
        'our_team_en': 'Our Team',
        'vet_doctors': 'Qualified veterinarians with high experience',
        'professional_groomers': 'Professional dog groomers',
        'dog_trainers': 'Specialized dog behavior trainers',
        'pet_experts': 'Pet care experts',
        'team_message': 'Our team loves animals and works passionately to provide the best level of care for every dog.',
        'team_message_en': 'Our team loves animals and works passionately to provide the best level of care for every dog.',

        // تواصل معنا
        'contact_title': 'Contact Us',
        'contact_title_en': 'Contact Us',
        'contact_subtitle': 'We are here to help you',
        'contact_subtitle_en': 'We are here to help you',
        'send_message': 'Send Message',
        'send_message_en': 'Send Message',
        'your_name': 'Full Name',
        'your_name_en': 'Full Name',
        'your_email': 'Email',
        'your_email_en': 'Email',
        'your_phone': 'Phone Number',
        'your_phone_en': 'Phone Number',
        'message': 'Message',
        'message_en': 'Message',
        'send': 'Send',

        // الخدمات
        'services_title': 'Our Services',
        'services_title_en': 'Our Services',
        'services_subtitle': 'We provide the best services for your dog',
        'services_subtitle_en': 'We provide the best services for your dog',

        // الباقات
        'packages_title': 'Our Packages',
        'packages_title_en': 'Our Packages',
        'packages_subtitle': 'Choose what suits your dog',
        'packages_subtitle_en': 'Choose what suits your dog',
        'premium_package': 'Premium Package',
        'classic_package': 'Classic Package',
        'daily_package': 'Daily Package',
        'best': 'Best',
        'popular': 'Popular',
        'daily': 'Daily',
        'days': 'days',
        'days_en': 'days',
        'full_grooming': 'Full Grooming',
        'basic_grooming': 'Basic Grooming',
        'light_grooming': 'Light Grooming',
        'daily_walk': 'Daily Walk',
        'walks': 'Walks',
        'meals': 'Meals',
        'meals_en': 'meals',
        'monitoring': '24/7 Monitoring',
        'two_meals': '2 Meals',
        'book_now_btn': 'Book Now',

        // الأسئلة الشائعة
        'faq_title': 'Frequently Asked Questions',
        'faq_title_en': 'Frequently Asked Questions',
        'faq_subtitle': 'Answers to the most common questions about Royal Paws Resort services',
        'faq_subtitle_en': 'Answers to the most common questions about Royal Paws Resort services',

        'q1': 'What services do you offer?',
        'q1_en': 'What services do you offer?',
        'a1': 'We offer a comprehensive range of services including: Professional grooming salon for dogs, luxury accommodation services, walking in safe pastures, 24-hour veterinary care, pickup and delivery service.',
        'a1_en': 'We offer a comprehensive range of services including: Professional grooming salon for dogs, luxury accommodation services, walking in safe pastures, 24-hour veterinary care, pickup and delivery service.',

        'q2': 'Do you offer delivery service?',
        'q2_en': 'Do you offer delivery service?',
        'a2': 'Yes, we offer dog pickup and delivery service within a limited area. Longer distance transport can be arranged for additional fees.',
        'a2_en': 'Yes, we offer dog pickup and delivery service within a limited area. Longer distance transport can be arranged for additional fees.',

        'q3': 'What are your working hours?',
        'q3_en': 'What are your working hours?',
        'a3': 'We operate 24 hours a day, 7 days a week. You can book at any time.',
        'a3_en': 'We operate 24 hours a day, 7 days a week. You can book at any time.',

        'q4': 'Are the rooms equipped with heating and cooling?',
        'q4_en': 'Are the rooms equipped with heating and cooling?',
        'a4': 'Yes, all rooms are equipped with underfloor heating and cooling system, plus a TV to ensure comfort for dogs during their stay.',
        'a4_en': 'Yes, all rooms are equipped with underfloor heating and cooling system, plus a TV to ensure comfort for dogs during their stay.',

        'q5': 'Is veterinary care available?',
        'q5_en': 'Is veterinary care available?',
        'a5': 'Yes, veterinary services are available 24 hours a day. A team of specialized veterinarians oversees the dogs.',
        'a5_en': 'Yes, veterinary services are available 24 hours a day. A team of specialized veterinarians oversees the dogs.',

        'q6': 'What packages are available?',
        'q6_en': 'What packages are available?',
        'a6': 'We offer three main packages: Premium Package, Classic Package, and Daily Package.',
        'a6_en': 'We offer three main packages: Premium Package, Classic Package, and Daily Package.',

        'q7': 'Can I customize a package?',
        'q7_en': 'Can I customize a package?',
        'a7': 'Yes, customized packages can be provided based on dog needs or stay duration. Please contact us for details.',
        'a7_en': 'Yes, customized packages can be provided based on dog needs or stay duration. Please contact us for details.',

        'q8': 'How can I book an appointment?',
        'q8_en': 'How can I book an appointment?',
        'a8': 'You can book by: Filling out the contact form on the website, calling us directly, or visiting the resort.',
        'a8_en': 'You can book by: Filling out the contact form on the website, calling us directly, or visiting the resort.',

        'q9': 'What is the cancellation policy?',
        'q9_en': 'What is the cancellation policy?',
        'a9': 'You can cancel 24 hours before the appointment without any fees. Fees may apply for cancellation less than 24 hours before.',
        'a9_en': 'You can cancel 24 hours before the appointment without any fees. Fees may apply for cancellation less than 24 hours before.',

        'q10': 'Do you accept all dog breeds?',
        'q10_en': 'Do you accept all dog breeds?',
        'a10': 'Yes, we welcome all breeds and sizes. The facilities are equipped to accommodate small and large dogs.',
        'a10_en': 'Yes, we welcome all breeds and sizes. The facilities are equipped to accommodate small and large dogs.',

        'q11': 'Do you provide updates about my dog during stay?',
        'q11_en': 'Do you provide updates about my dog during stay?',
        'a11': 'Yes, in the Premium Package we provide daily photos and updates about the dogs. Additional updates can be requested when needed.',
        'a11_en': 'Yes, in the Premium Package we provide daily photos and updates about the dogs. Additional updates can be requested when needed.',

        'q12': 'What should I bring when I come?',
        'q12_en': 'What should I bring when I come?',
        'a12': 'Recommended to bring: Vaccination documents, dog\'s favorite food if any, comfortable toys or items for the dog, any medications the dog needs.',
        'a12_en': 'Recommended to bring: Vaccination documents, dog\'s favorite food if any, comfortable toys or items for the dog, any medications the dog needs.',

        'faq_not_found': 'Didn\'t find an answer to your question?',
        'faq_not_found_en': 'Didn\'t find an answer to your question?',
        'contact_for_help': 'Feel free to contact us and we will be happy to answer all your inquiries',
        'contact_for_help_en': 'Feel free to contact us and we will be happy to answer all your inquiries',

        // صفحة الحجز
        'booking_title': 'Book Now',
        'booking_title_en': 'Book Now',
        'booking_subtitle': 'Book an appointment for your dog easily and safely',
        'booking_subtitle_en': 'Book an appointment for your dog easily and safely',
        'step1': 'Select Service',
        'step1_en': 'Select Service',
        'step2': 'Select Date & Time',
        'step2_en': 'Select Date & Time',
        'step3': 'Your Info',
        'step3_en': 'Your Info',
        'step4': 'Confirm Booking',
        'step4_en': 'Confirm Booking',

        'service_type': 'Service Type *',
        'service_type_en': 'Service Type *',
        'select_service': 'Select Service',
        'select_service_en': 'Select Service',
        'grooming': 'Grooming Salon',
        'stay': 'Full Stay',
        'daycare': 'Dog Daycare',
        'training': 'Training',
        'vet': 'Veterinary Care',

        'preferred_package': 'Preferred Package',
        'preferred_package_en': 'Preferred Package',
        'select_package': 'Select Package',
        'select_package_en': 'Select Package',
        'premium_500': 'Premium Package - 500 SAR',
        'classic_350': 'Classic Package - 350 SAR',
        'daily_150': 'Daily Package - 150 SAR',

        'dog_type': 'Dog Type',
        'dog_type_en': 'Dog Type',
        'small': 'Small (under 10 kg)',
        'medium': 'Medium (10-25 kg)',
        'large': 'Large (over 25 kg)',

        'date': 'Date *',
        'date_en': 'Date *',
        'time': 'Time *',
        'time_en': 'Time *',
        'select_time': 'Select Time',
        'select_time_en': 'Select Time',
        'duration': 'Duration (days)',
        'duration_en': 'Duration (days)',
        'days_count': 'Number of Days',
        'pickup_service': 'I need pickup service',
        'pickup_service_en': 'I need pickup service',

        'full_name': 'Full Name *',
        'full_name_en': 'Full Name *',
        'enter_name': 'Enter your name',
        'phone_number': 'Phone Number *',
        'phone_number_en': 'Phone Number *',
        'enter_phone': 'Enter your phone number',
        'email_opt': 'Email',
        'email_opt_en': 'Email',
        'enter_email': 'Enter your email',
        'dog_name': 'Dog Name',
        'dog_name_en': 'Dog Name',
        'dog_name_placeholder': 'Dog name',
        'special_notes': 'Special Notes',
        'special_notes_en': 'Special Notes',
        'notes_placeholder': 'Any special notes about your dog or special needs',

        'booking_summary': 'Booking Summary:',
        'booking_summary_en': 'Booking Summary:',
        'service': 'Service',
        'service_en': 'Service',
        'name': 'Name',
        'name_en': 'Name',

        'agree_terms': 'I agree to the terms and conditions',
        'agree_terms_en': 'I agree to the terms and conditions',
        'confirm_booking': 'Confirm Booking',

        // المرافق
        'facilities_title': 'Facilities',
        'facilities_title_en': 'Facilities',
        'facilities_subtitle': 'Discover our excellent facilities',
        'facilities_subtitle_en': 'Discover our excellent facilities',

        // المدونة
        'blog_title': 'Tips',
        'blog_title_en': 'Tips',
        'blog_subtitle': 'Tips for caring for your dog',
        'blog_subtitle_en': 'Tips for caring for your dog',

        // الدردشة
        'chat': 'Chat',
        'chat_en': 'Chat',
        'chat_welcome': 'Hello! How can we help you?',
        'chat_welcome_en': 'Hello! How can we help you?',
        'type_message': 'Type your message...',
        'type_message_en': 'Type your message...',
        'how_book': 'How to book?',
        'prices': 'Prices',
        'contact_us': 'Contact',

        // عناصر التحكم
        'zoom_in': 'Zoom In',
        'zoom_out': 'Zoom Out',
        'reset': 'Reset',
        'dark_mode': 'Toggle Theme',
        'light_mode': 'Light Mode',
        'dark_mode_btn': 'Dark Mode',

        // النصوص الإضافية
        'working_hours': 'Working hours 24/7',
        'dog_age_placeholder': 'Dog age',
        'dog_age_placeholder_en': 'Dog age',
    }
};

// ========================================
// دالة تبديل اللغة الشاملة
// ========================================
function toggleLanguage() {
    App.lang = App.lang === 'ar' ? 'en' : 'ar';

    // تطبيق اللغة على جسم الصفحة
    initLanguage();

    // ترجمة جميع العناصر
    translatePage();

    // حفظ الإعدادات
    saveSettings();

    // إظهار إشعار
    showNotification(App.lang === 'ar' ? 'تم التبديل للعربية' : 'Switched to English', 'success');
}

// ========================================
// ترجمة جميع عناصر الصفحة
// ========================================
function translatePage() {
    const lang = App.lang;
    const dict = translations[lang];

    // 1. ترجمة النصوص باستخدام data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            el.textContent = dict[key];
        }
    });

    // 2. ترجمة العناصر باستخدام data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key]) {
            el.placeholder = dict[key];
        }
    });

    // 3. ترجمة عنوان الصفحة
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (dict[key]) {
            el.title = dict[key];
        }
    });

    // 4. ترجمة nav links
    const navLinks = document.querySelectorAll('.main-nav a');
    const navKeys = ['home', 'about', 'services', 'packages', 'facilities', 'gallery', 'blog', 'faq', 'contact', 'booking'];
    navLinks.forEach((link, index) => {
        if (navKeys[index] && dict[navKeys[index]]) {
            // لا نغير رابط الحجز لأنه يحتوي على زر
            if (!link.classList.contains('btn')) {
                link.textContent = dict[navKeys[index]];
            }
        }
    });

    // 5. ترجمة الفوتر
    const footerLinks = document.querySelectorAll('.footer-section ul li a');
    const footerKeys = ['about', 'services', 'packages', 'contact'];
    footerLinks.forEach((link, index) => {
        if (footerKeys[index] && dict[footerKeys[index]]) {
            link.textContent = dict[footerKeys[index]];
        }
    });

    // 6. ترجمة العناوين الرئيسية
    const pageHeader = document.querySelector('.page-header h1');
    if (pageHeader) {
        const page = document.body.id || 'unknown';
        const key = page + '_title';
        const subtitleKey = page + '_subtitle';
        if (dict[key]) pageHeader.textContent = dict[key];
    }

    // 7. ترجمة عناصر المحتوى الشائعة
    translateCommonElements(dict);

    // 8. تحديث direction للغة
    document.body.classList.remove('rtl', 'ltr');
    document.body.classList.add(lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
}

// ========================================
// ترجمة العناصر الشائعة
// ========================================
function translateCommonElements(dict) {
    // ترجمة أزرار الزوم
    const zoomInBtn = document.getElementById('zoomInBtn');
    const zoomOutBtn = document.getElementById('zoomOutBtn');
    const resetZoomBtn = document.getElementById('resetZoomBtn');
    if (zoomInBtn) zoomInBtn.title = dict['zoom_in'];
    if (zoomOutBtn) zoomOutBtn.title = dict['zoom_out'];
    if (resetZoomBtn) resetZoomBtn.title = dict['reset'];

    // ترجمة زر المظهر
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.title = App.theme === 'dark' ? dict['light_mode'] : dict['dark_mode_btn'];
    }

    // ترجمة صندوق البحث
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.placeholder = dict['search'];
    }

    // ترجمة chat
    const chatHeader = document.querySelector('.chat-header span');
    if (chatHeader) chatHeader.textContent = dict['chat'];

    const chatInput = document.querySelector('.chat-input input');
    if (chatInput) chatInput.placeholder = dict['type_message'];

    const chatWelcome = document.querySelector('.chat-messages p');
    if (chatWelcome) chatWelcome.textContent = dict['chat_welcome'];

    // ترجمة quick questions
    const quickBtns = document.querySelectorAll('.quick-question');
    if (quickBtns[0]) quickBtns[0].textContent = dict['how_book'];
    if (quickBtns[1]) quickBtns[1].textContent = dict['prices'];
    if (quickBtns[2]) quickBtns[2].textContent = dict['contact_us'];

    // ترجمة آلة حاسبة عمر الكلاب
    const calcWidget = document.querySelector('.calculator-widget h3');
    if (calcWidget && calcWidget.textContent.includes('آلة') || calcWidget.textContent.includes('Calculator')) {
        calcWidget.textContent = dict['dog_age_calculator'];
    }

    const dogAgeInput = document.getElementById('dogAge');
    if (dogAgeInput) dogAgeInput.placeholder = dict['enter_dog_age'];

    const calcBtn = document.querySelector('.calculator-widget .btn');
    if (calcBtn) calcBtn.textContent = dict['calculate'];

    // ترجمة قسم المميزات
    const featuresTitle = document.querySelector('.features h2');
    if (featuresTitle) featuresTitle.textContent = dict['why_choose_us'];

    // ترجمة_feature cards
    const featureCards = document.querySelectorAll('.feature-card h3');
    const featureKeys = ['luxury_stay', 'delivery_service', 'vet_care', 'safe_pastures', 'grooming_salon', 'daily_activities'];
    const featureDescs = document.querySelectorAll('.feature-card p');
    const featureDescKeys = ['luxury_stay_desc', 'delivery_service_desc', 'vet_care_desc', 'safe_pastures_desc', 'grooming_salon_desc', 'daily_activities_desc'];

    featureCards.forEach((card, i) => {
        if (featureKeys[i]) card.textContent = dict[featureKeys[i]];
    });
    featureDescs.forEach((desc, i) => {
        if (featureDescKeys[i]) desc.textContent = dict[featureDescKeys[i]];
    });

    // ترجمة معرض الصور
    const galleryTitle = document.querySelector('.gallery-preview h2');
    if (galleryTitle) galleryTitle.textContent = dict['photo_gallery'];

    const galleryMoreBtn = document.querySelector('.gallery-preview .btn');
    if (galleryMoreBtn) galleryMoreBtn.textContent = dict['view_more'];

    // ترجمة آراء العملاء
    const reviewsTitle = document.querySelector('.reviews-section h2');
    if (reviewsTitle) reviewsTitle.textContent = dict['customer_reviews'];

    // ترجمة CTA
    const ctaTitle = document.querySelector('.cta-section h2');
    if (ctaTitle) ctaTitle.textContent = dict['book_now_cta'];

    const ctaText = document.querySelector('.cta-section > .container > p');
    if (ctaText) ctaText.textContent = dict['care_message'];

    // ترجمة الفوتر
    const footerSections = document.querySelectorAll('.footer-section h3');
    if (footerSections[1]) footerSections[1].textContent = dict['quick_links'];
    if (footerSections[2]) footerSections[2].textContent = dict['our_services'];
    if (footerSections[3]) footerSections[3].textContent = dict['contact_us'];

    // ترجمة قائمة الخدمات في الفوتر
    const footerServices = document.querySelectorAll('.footer-section:nth-child(3) ul li');
    const footerServiceKeys = ['grooming_spa', 'luxury_rooms', 'delivery', 'vet_24'];
    footerServices.forEach((li, i) => {
        if (footerServiceKeys[i]) {
            const iconMatch = li.textContent.match(/^[^\s]+/);
            const icon = iconMatch ? iconMatch[0] : '';
            li.textContent = icon + ' ' + dict[footerServiceKeys[i]];
        }
    });

    // ترجمة معلومات الاتصال
    const contactInfo = document.querySelectorAll('.footer-section:nth-child(4) p');
    if (contactInfo[0]) contactInfo[0].textContent = '📞 ' + dict['phone'] + ' 0123456789';
    if (contactInfo[1]) contactInfo[1].textContent = '📧 info@royalpaws.com';
    if (contactInfo[2]) contactInfo[2].textContent = '📍 ' + dict['city'];

    // ترجمة저작권
    const copyright = document.querySelector('.footer-bottom p');
    if (copyright) copyright.textContent = dict['all_rights'] + ' © 2024 ' + (dict['luxury_stay'].includes('Luxury') ? 'Royal Paws Resort' : 'منتجع رويال باو');

    // ترجمة hero section
    const heroH2 = document.querySelector('.hero-content h2');
    const heroP = document.querySelector('.hero-content > p');
    const heroTagline = document.querySelector('.hero-content .tagline');
    const heroBtns = document.querySelectorAll('.hero-buttons .btn');

    if (heroH2) heroH2.textContent = dict['welcome_en'];
    if (heroP) heroP.textContent = dict['best_destination_en'];
    if (heroTagline) heroTagline.textContent = dict['tagline_en'];
    if (heroBtns[0]) heroBtns[0].textContent = dict['explore_packages'];
    if (heroBtns[1]) heroBtns[1].textContent = dict['book_now'];
}

// ========================================
// تهيئة الصفحة
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    // تحميل الإعدادات
    loadSettings();

    // تهيئة المظهر
    initTheme();

    // تهيئة اللغة
    initLanguage();

    // تهيئة البحث
    initSearch();

    // تigenous البحث
    initSearch();

    // تهيئة الدردشة
    initChat();

    // تهيئة الآلة الحاسبة
    initCalculator();

    // تهيئة نظام التعليقات
    initReviews();

    // تهيئة FAQ
    initFAQ();

    // تهيئة Lightbox
    initLightbox();

    // تهيئة Scroll Animations
    initScrollAnimations();

    // تهيئة Particles
    initParticles();

    // إخفاء Loader
    // hideLoader(); // تعطيل مؤقتاً

    // تسجيل Service Worker
    registerServiceWorker();
});

// ========================================
// إعدادات تحميل/حفظ
// ========================================
function loadSettings() {
    // تحميل المظهر
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        App.theme = savedTheme;
    }

    // تحميل اللغة
    const savedLang = localStorage.getItem('lang');
    if (savedLang) {
        App.lang = savedLang;
    }

    // تحميل مستوى التكبير
    const savedZoom = localStorage.getItem('zoom');
    if (savedZoom) {
        App.zoom = parseInt(savedZoom);
    }

    // تحميل سجل البحث
    const savedSearch = localStorage.getItem('searchHistory');
    if (savedSearch) {
        App.searchHistory = JSON.parse(savedSearch);
    }
}

function saveSettings() {
    localStorage.setItem('theme', App.theme);
    localStorage.setItem('lang', App.lang);
    localStorage.setItem('zoom', App.zoom);
    localStorage.setItem('searchHistory', JSON.stringify(App.searchHistory));
}

// ========================================
// المظهر (فاتح/داكن)
// ========================================
function initTheme() {
    // تطبيق المظهر المحفوظ
    if (App.theme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
    }

    // تحديث أيقونة الزر
    updateThemeButton();
}

function toggleTheme() {
    App.theme = App.theme === 'light' ? 'dark' : 'light';

    if (App.theme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
    } else {
        document.body.removeAttribute('data-theme');
    }

    updateThemeButton();
    saveSettings();
}

function updateThemeButton() {
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
        themeBtn.innerHTML = App.theme === 'dark' ? '☀️' : '🌙';
        themeBtn.setAttribute('title', App.theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن');
    }
}

// ========================================
// اللغة
// ========================================
function initLanguage() {
    // تطبيق اللغة المحفوظة
    if (App.lang === 'en') {
        document.body.classList.remove('rtl');
        document.body.classList.add('ltr');
        document.documentElement.lang = 'en';
        document.documentElement.dir = 'ltr';
    } else {
        document.body.classList.remove('ltr');
        document.body.classList.add('rtl');
        document.documentElement.lang = 'ar';
        document.documentElement.dir = 'rtl';
    }

    // تحديث زر اللغة
    updateLangButton();

    // ترجمة الصفحة حسب اللغة المحفوظة
    translatePage();
}

function updateLangButton() {
    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
        langBtn.textContent = App.lang === 'ar' ? 'EN' : 'ع';
    }
}

function t(key) {
    return translations[App.lang][key] || translations['ar'][key] || key;
}

// ========================================
// البحث
// ========================================
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    if (searchInput) {
        // حدث الكتابة
        searchInput.addEventListener('input', debounce(function(e) {
            performSearch(e.target.value);
        }, 300));

        // حدث الضغط على Enter
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch(e.target.value);
            }
        });

        // البحث الصوتي
        const voiceBtn = document.getElementById('voiceSearch');
        if (voiceBtn) {
            voiceBtn.addEventListener('click', startVoiceSearch);
        }
    }

    // إغلاق النتائج عند الضغط خارج
    document.addEventListener('click', function(e) {
        if (searchResults && !e.target.closest('.search-box')) {
            searchResults.classList.remove('active');
        }
    });
}

function performSearch(query) {
    const searchResults = document.getElementById('searchResults');

    if (!query || query.length < 2) {
        if (searchResults) {
            searchResults.classList.remove('active');
        }
        return;
    }

    // البحث في الصفحات
    const results = App.sitePages.filter(page => {
        const searchStr = (page.title + ' ' + page.keywords).toLowerCase();
        return searchStr.includes(query.toLowerCase());
    });

    // عرض النتائج
    if (results.length > 0 && searchResults) {
        searchResults.innerHTML = results.map(page => `
            <div class="search-result-item" onclick="goToPage('${page.url}')">
                <h4>${page.title}</h4>
                <span class="page-tag">${page.url}</span>
            </div>
        `).join('');

        searchResults.classList.add('active');
    } else if (searchResults) {
        searchResults.innerHTML = `
            <div class="search-result-item">
                <p>${t('search_no_results')}</p>
            </div>
        `;
        searchResults.classList.add('active');
    }

    // حفظ في السجل
    if (query.length > 2 && !App.searchHistory.includes(query)) {
        App.searchHistory.unshift(query);
        if (App.searchHistory.length > 10) {
            App.searchHistory.pop();
        }
        saveSettings();
    }
}

function goToPage(url) {
    window.location.href = url;
}

// ========================================
// البحث الصوتي
// ========================================
function startVoiceSearch() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        recognition.lang = App.lang === 'ar' ? 'ar-SA' : 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.start();

        recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            const searchInput = document.getElementById('searchInput');
            if (searchInput) {
                searchInput.value = transcript;
                performSearch(transcript);
            }
        };

        recognition.onerror = function(event) {
            console.error('Voice recognition error:', event.error);
            showNotification('حدث خطأ في التعرف على الصوت', 'error');
        };
    } else {
        showNotification('البحث الصوتي غير مدعوم في هذا المتصفح', 'error');
    }
}

// ========================================
// الدردشة
// ========================================
function initChat() {
    const chatToggle = document.getElementById('chatToggle');
    const chatBox = document.getElementById('chatBox');

    if (chatToggle && chatBox) {
        chatToggle.addEventListener('click', function() {
            App.isChatOpen = !App.isChatOpen;
            chatBox.classList.toggle('active', App.isChatOpen);
        });

        // أسئلة سريعة
        const quickQuestions = document.querySelectorAll('.quick-question');
        quickQuestions.forEach(btn => {
            btn.addEventListener('click', function() {
                const message = this.textContent;
                addChatMessage(message, 'user');
                setTimeout(() => {
                    getAutoReply(message);
                }, 500);
            });
        });
    }
}

function toggleChat() {
    const chatBox = document.getElementById('chatBox');
    if (chatBox) {
        App.isChatOpen = !App.isChatOpen;
        chatBox.classList.toggle('active', App.isChatOpen);
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatMessageInput');
    if (input && input.value.trim()) {
        const message = input.value.trim();
        addChatMessage(message, 'user');
        input.value = '';

        setTimeout(() => {
            getAutoReply(message);
        }, 500);
    }
}

function addChatMessage(text, sender) {
    const messagesContainer = document.getElementById('chatMessages');
    if (messagesContainer) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${sender}`;
        messageDiv.textContent = text;
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
}

function getAutoReply(message) {
    const replies = {
        'hello': App.lang === 'ar' ? 'مرحباً! كيف يمكنني مساعدتك؟' : 'Hello! How can I help you?',
        'booking': App.lang === 'ar' ? 'لحجز موعد، يرجى الانتقال لصفحة الحجز' : 'To book an appointment, please go to the booking page',
        'price': App.lang === 'ar' ? 'تختلف الأسعار حسب الباقة المختارة' : 'Prices vary depending on the package selected',
        'contact': App.lang === 'ar' ? 'يمكنكم الاتصال بنا على 0123456789' : 'You can contact us at 0123456789'
    };

    const lowerMessage = message.toLowerCase();
    let reply = App.lang === 'ar' ? 'شكراً لتواصلكم! سنرد عليك قريباً' : 'Thank you for contacting us! We will reply soon';

    for (const key in replies) {
        if (lowerMessage.includes(key)) {
            reply = replies[key];
            break;
        }
    }

    addChatMessage(reply, 'bot');
}

// ========================================
// آلة حاسبة عمر الكلاب
// ========================================
function initCalculator() {
    const calcBtn = document.getElementById('calculateAge');
    if (calcBtn) {
        calcBtn.addEventListener('click', calculateDogAge);
    }
}

function calculateDogAge() {
    const ageInput = document.getElementById('dogAge');
    const resultDiv = document.getElementById('calcResult');

    if (!ageInput || !resultDiv) return;

    const dogAge = parseFloat(ageInput.value);

    if (isNaN(dogAge) || dogAge < 0 || dogAge > 30) {
        showNotification('الرجاء إدخال عمر صحيح', 'error');
        return;
    }

    // حساب العمر البشري (تقريب)
    let humanAge;
    if (dogAge <= 2) {
        humanAge = dogAge * 12;
    } else {
        humanAge = 24 + (dogAge - 2) * 4;
    }

    // نصائح حسب العمر
    let tips = '';
    if (dogAge < 1) {
        tips = App.lang === 'ar' ?
            'جروك يحتاج لتطعيمات متعددة ومراقبة مستمرة' :
            'Your puppy needs multiple vaccinations and constant monitoring';
    } else if (dogAge < 7) {
        tips = App.lang === 'ar' ?
            'كلبك في أفضل سنواته - استمر في التمارين المنتظمة' :
            'Your dog is in its prime years - continue regular exercise';
    } else {
        tips = App.lang === 'ar' ?
            'كلبك من كبار السن - احرص على الفحوصات الدورية' :
            'Your dog is a senior - keep up with regular checkups';
    }

    resultDiv.innerHTML = `
        <h4>${t('human_age')}: ${humanAge} ${App.lang === 'ar' ? 'سنة' : 'years'}</h4>
        <p>${tips}</p>
    `;
    resultDiv.classList.add('show');
}

// ========================================
// نظام التعليقات
// ========================================
function initReviews() {
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', submitReview);
    }

    // عرض التعليقات المحفوظة
    displayReviews();
}

function submitReview(e) {
    e.preventDefault();

    const nameInput = document.getElementById('reviewerName');
    const textInput = document.getElementById('reviewText');
    const starsInput = document.querySelector('input[name="stars"]:checked');

    if (!nameInput || !textInput) return;

    const review = {
        name: nameInput.value,
        text: textInput.value,
        stars: starsInput ? parseInt(starsInput.value) : 5
    };

    // إضافة التعليق
    App.reviews.unshift(review);

    // عرض التعليق
    displayReviews();

    // إعادة النموذج
    reviewForm.reset();

    showNotification(t('review_success'), 'success');
}

function displayReviews() {
    const reviewsContainer = document.getElementById('reviewsContainer');
    if (!reviewsContainer) return;

    reviewsContainer.innerHTML = App.reviews.map(review => `
        <div class="review-card scroll-animate">
            <div class="review-stars">${'⭐'.repeat(review.stars)}</div>
            <p class="review-text">"${review.text}"</p>
            <p class="reviewer-name">- ${review.name}</p>
        </div>
    `).join('');
}

// ========================================
// FAQ
// ========================================
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const item = this.parentElement;
            item.classList.toggle('active');
        });
    });
}

// ========================================
// Lightbox
// ========================================
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const galleryImages = document.querySelectorAll('.gallery-grid img');

    galleryImages.forEach(img => {
        img.addEventListener('click', function() {
            if (lightbox) {
                const lightboxImg = lightbox.querySelector('img');
                if (lightboxImg) {
                    lightboxImg.src = this.src;
                    lightbox.classList.add('active');
                }
            }
        });
    });

    if (lightbox) {
        lightbox.addEventListener('click', function() {
            this.classList.remove('active');
        });
    }
}

// ========================================
// Scroll Animations
// ========================================
function initScrollAnimations() {
    const elements = document.querySelectorAll('.scroll-animate');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));
}

// ========================================
// Particles Background
// ========================================
function initParticles() {
    const container = document.getElementById('particles-js');
    if (!container) return;

    // إنشاء جزيئات بسيطة
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        createParticle(container);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    // خصائص عشوائية
    const size = Math.random() * 10 + 5;
    const x = Math.random() * 100;
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 10;

    particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x}%;
        animation: float ${duration}s linear ${delay}s infinite;
    `;

    container.appendChild(particle);
}

// إضافة أنماط الجزيئات
const particleStyles = document.createElement('style');
particleStyles.textContent = `
    .particle {
        position: absolute;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        pointer-events: none;
    }
    
    @keyframes float {
        0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(720deg);
            opacity: 0;
        }
    }
    
    [data-theme="dark"] .particle {
        background: rgba(255, 255, 255, 0.1);
    }
`;
document.head.appendChild(particleStyles);

// ========================================
// نظام الحجز
// ========================================
function initBooking() {
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', submitBooking);
    }
}

function submitBooking(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    // التحقق من البيانات
    if (!data.service || !data.date || !data.name || !data.phone) {
        showNotification('الرجاء ملء جميع الحقول المطلوبة', 'error');
        return;
    }

    // محاكاة إرسال البيانات
    console.log('Booking data:', data);

    showNotification(t('booking_confirmed'), 'success');

    // إعادة النموذج
    e.target.reset();
}

function nextBookingStep(step) {
    const steps = document.querySelectorAll('.booking-step-content');
    const stepIndicators = document.querySelectorAll('.booking-steps .step');

    // التحقق من الخطوة الحالية
    const currentStep = document.querySelector('.booking-step-content.active');
    if (currentStep && step > 1) {
        const inputs = currentStep.querySelectorAll('input[required], select[required]');
        let valid = true;
        inputs.forEach(input => {
            if (!input.value) valid = false;
        });

        if (!valid) {
            showNotification('الرجاء إكمال البيانات المطلوبة', 'error');
            return;
        }
    }

    // عرض الخطوة المطلوبة
    steps.forEach((s, index) => {
        s.classList.toggle('active', index + 1 === step);
    });

    // تحديث المؤشرات
    stepIndicators.forEach((s, index) => {
        s.classList.remove('active', 'completed');
        if (index + 1 < step) s.classList.add('completed');
        if (index + 1 === step) s.classList.add('active');
    });
}

// ========================================
// الإشعارات
// ========================================
function showNotification(message, type = 'success') {
    let toast = document.getElementById('notificationToast');

    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'notificationToast';
        toast.className = 'notification-toast';
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.className = `notification-toast ${type} show`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ========================================
// Utility Functions
// ========================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function hideLoader() {
    const loader = document.querySelector('.page-loader');
    if (loader) {
        loader.style.opacity = '0';
        loader.style.display = 'none';
    }
}

// ========================================
// Zoom Functions
// ========================================
function zoomIn() {
    if (App.zoom < App.maxZoom) {
        App.zoom += App.zoomStep;
        applyZoom();
    }
}

function zoomOut() {
    if (App.zoom > App.minZoom) {
        App.zoom -= App.zoomStep;
        applyZoom();
    }
}

function resetZoom() {
    App.zoom = 100;
    applyZoom();
}

function applyZoom() {
    document.documentElement.style.fontSize = (App.zoom / 100) * 16 + 'px';
    localStorage.setItem('zoom', App.zoom);

    const zoomInBtn = document.getElementById('zoomInBtn');
    const zoomOutBtn = document.getElementById('zoomOutBtn');

    if (zoomInBtn) zoomInBtn.disabled = App.zoom >= App.maxZoom;
    if (zoomOutBtn) zoomOutBtn.disabled = App.zoom <= App.minZoom;
}

// ========================================
// Mobile Menu
// ========================================
function toggleMobileMenu() {
    const nav = document.querySelector('.main-nav');
    if (nav) {
        nav.classList.toggle('active');
    }
}

// ========================================
// Scroll to Top
// ========================================
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// إظهار زر الرجوع للأعلى عند التمرير
window.addEventListener('scroll', function() {
    const scrollBtn = document.querySelector('.scroll-top');
    if (scrollBtn) {
        if (window.scrollY > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    }
});

// ========================================
// Service Worker (PWA)
// ========================================
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('Service Worker registered'))
            .catch(err => console.log('Service Worker registration failed:', err));
    }
}

// ========================================
// Notification Permission
// ========================================
function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                new Notification('منتجع رويال باو', {
                    body: 'شكراً لك! ستستقبل إشعارات منا الآن',
                    icon: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=50'
                });
            }
        });
    }
}

// ========================================
// WhatsApp Integration
// ========================================
function openWhatsApp() {
    const phone = '0123456789';
    const message = App.lang === 'ar' ?
        'مرحباً، أرغب في الاستفسار عن خدماتكم' :
        'Hello, I would like to inquire about your services';

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
}

// ========================================
// Contact Form
// ========================================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(this);
            const data = Object.fromEntries(formData);

            console.log('Contact form data:', data);

            showNotification('شكراً لك! سنتواصل معك قريباً', 'success');
            this.reset();
        });
    }
}

// ========================================
// Initialize additional features
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    initBooking();
    initContactForm();

    // استعادة مستوى التكبير
    const savedZoom = localStorage.getItem('zoom');
    if (savedZoom) {
        App.zoom = parseInt(savedZoom);
        applyZoom();
    }
});