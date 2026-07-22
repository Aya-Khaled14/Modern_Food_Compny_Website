document.addEventListener('DOMContentLoaded', () => {
    // --- Language Toggle ---
    const langToggle = document.getElementById('lang-toggle');
    const translations = {
        en: {
            topEmail: "Email: quality.modernfood@gmail.com",
            topTel: "Tel: +20 109 895 2662 – +20 122 266 7057",
            topFacebook: "Facebook",
            topLinkedIn: "LinkedIn",
            navHome: "Home",
            navAbout: "About",
            navProducts: "Products",
            navProcess: "Process",
            navQuality: "Quality",
            navContact: "Contact Us",
            heroBadge: "Established in 2014",
            heroTitle: "Premium Egyptian Exporter of <span class=\"gradient-text\">IQF Frozen Fruits & Vegetables</span>",
            heroDesc: "Over 10 years of excellence in delivering nature's finest to European and International markets. Committed to quality, compliance, and long-term partnerships.",
            heroExplore: "Explore Products",
            heroContact: "To Contact Us",
            aboutTitle: "About Our Company",
            aboutLead: "Modern for Food Industry is a premier Egyptian exporter specializing in high-quality IQF frozen fruits and vegetables.",
            aboutText: "Established in 2014, we operate from our advanced facility in El Salheya El Gedida – Second Industrial Zone, Egypt. With a decade of expertise, we have solidified our presence in European and international markets by consistently delivering superior products that meet global standards.",
            feature1: "10+ Years Export Experience",
            feature2: "Focus on Food Safety & Quality",
            feature3: "Strategic Location for Logistics",
            productsTitle: "Our Products",
            productsSubtitle: "100% Natural • GMO-Free • No Additives",
            tabFruits: "Frozen Fruits",
            tabVeg: "Frozen Vegetables",
            fruit1: "Strawberry",
            fruit1Desc: "Frozen Strawberry (IQF):<br>• Supplied whole with calyx (raw with green leaf).<br>• Supplied whole without calyx.<br>• Can also be cut according to customer requirements.",
            fruit2: "Mango",
            fruit2Desc: "Frozen Mango (IQF):<br>• Slices<br>• Dices<br>• Whole",
            fruit3: "Dates",
            fruit3Desc: "Nutrient-rich dates, processed with care to maintain texture and sweetness.",
            fruit4: "Fig",
            fruit4Desc: "Delicate and sweet frozen figs, available whole or halved.",
            fruit5: "Pomegranate",
            fruit5Desc: "Jewel-like pomegranate arils, ready for industrial or retail use.",
            fruit6: "Melon",
            fruit6Desc: "Frozen Melon (IQF):<br>• Slices<br>• Dices (Customized Length & Width).<br>• All forms can be customized according to client technical specifications.",
            veg1: "Green Beans",
            veg1Desc: "Cut and whole green beans, blanched and frozen to preserve vibrant color and crunch.",
            veg2: "Peas",
            veg2Desc: "Sweet garden peas, sorted and frozen immediately after harvest.",
            processTitle: "Production Workflow",
            processSubtitle: "From Farm to Freezer with Precision",
            step1: "Raw Material",
            step1Desc: "Rigorous selection of fresh produce from trusted farms.",
            step2: "Washing & Sorting",
            step2Desc: "Multi-stage washing and optical sorting for purity.",
            step3: "IQF Freezing",
            step3Desc: "Rapid freezing technology to lock in nutrients and texture.",
            step4: "Inspection & Packing",
            step4Desc: "Final quality checks before hygienic packaging.",
            step5: "Storage",
            step5Desc: "Maintained at -18°C in state-of-the-art cold stores.",
            qualityTitle: "Quality & Food Safety",
            qualityDesc: "We adhere to the strictest international standards to ensure safe, premium products for our partners.",
            qa1: "100% Egyptian Product",
            qa1Desc: "Premium quality produce sourced directly from fertile Egyptian farms.",
            qa2: "Lab Testing",
            qa2Desc: "Regular testing for pesticides, heavy metals, and microbiology.",
            qa3: "Cold Chain",
            qa3Desc: "Full temperature control during storage and transport.",
            qa4: "Pure Product",
            qa4Desc: "No allergens, additives, or preservatives.",
            logisticsTitle: "Packaging & Logistics",
            log1: "Food-grade PE bags (various sizes)",
            log2: "EURO Pallet Loading",
            log3: "Refrigerated Transport (-22°C to -24°C)",
            log4: "Reliable Export Logistics",
            pkgTitle: "Packaging Options",
            pkgDesc: "We offer a wide range of flexible packaging solutions to meet different market needs:",
            pkgSizes: "• 2.5 kg • 5 kg • 10 kg",
            pkgCustom: "• Customized packaging sizes available upon request",
            pkgNote: "All packaging is food-grade and suitable for export standards.",
            stat1: "Global Reach",
            stat1Desc: "Serving importers, distributors, and food processors across Europe and international markets.",
            stat2: "Trusted Partner",
            stat2Desc: "Over 10 years of building reliable long-term business relationships.",
            stat3: "Trial Shipments",
            stat3Desc: "Flexible options available to validate our consistent quality.",
            contactTitle: "To Contact Us",
            contactDesc: "Partner with us for premium IQF solutions. Contact our export team today.",
            addrTitle: "Facility Address",
            addr: "El Salheya El Gedida – Second Industrial Zone, Egypt",
            emailTitle: "Email Us",
            phoneTitle: "Call Us",
            formName: "Name",
            formEmail: "Email",
            formSubject: "Subject",
            formMsg: "Message",
            formSubmit: "Send Message",
            footerBrand: "Modern for Food Industry",
            footerTagline: "Premium IQF Frozen Fruits & Vegetables",
            footerCopyright: "&copy; 2024 Modern for Food Industry. All Rights Reserved.",
            backToTop: "Back to Top",
            heroStorage: "-18°C Storage",
            optGeneral: "General Inquiry",
            optQuote: "Request Quote",
            optPartner: "Partnership Proposal"
        },
        ar: {
            topEmail: "البريد: quality.modernfood@gmail.com",
            topTel: "هاتف: +20 109 895 2662 – +20 122 266 7057",
            topFacebook: "فيسبوك",
            topLinkedIn: "لينكد إن",
            navHome: "الرئيسية",
            navAbout: "من نحن",
            navProducts: "منتجاتنا",
            navProcess: "عملياتنا",
            navQuality: "الجودة",
            navContact: "اتصل بنا",
            heroBadge: "تأسست عام 2014",
            heroTitle: "مُصدر مصري رائد لـ <span class=\"gradient-text\">الفواكه والخضروات المجمدة (IQF)</span>",
            heroDesc: "أكثر من 10 سنوات من التميز في تقديم أجود ما تجود به الطبيعة للأسواق الأوروبية والعالمية. ملتزمون بالجودة والامتثال والشراكات طويلة الأمد.",
            heroExplore: "استكشف المنتجات",
            heroContact: "للتواصل معنا",
            aboutTitle: "عن شركتنا",
            aboutLead: "مودرن للصناعات الغذائية هي مُصدر مصري رائد متخصص في الفواكه والخضروات المجمدة عالية الجودة بنظام التجميد السريع الفردي (IQF).",
            aboutText: "تأسست في عام 2014، ونعمل من منشأتنا المتطورة في الصالحية الجديدة - المنطقة الصناعية الثانية، مصر. مع عقد من الخبرة، عززنا تواجدنا في الأسواق الأوروبية والدولية من خلال تقديم منتجات فائقة تلبي المعايير العالمية.",
            feature1: "أكثر من 10 سنوات خبرة تصدير",
            feature2: "التركيز على سلامة الغذاء والجودة",
            feature3: "موقع استراتيجي للخدمات اللوجستية",
            productsTitle: "منتجاتنا",
            productsSubtitle: "طبيعية 100% • خالية من الكائنات المعدلة وراثياً • بدون إضافات",
            tabFruits: "الفواكه المجمدة",
            tabVeg: "الخضروات المجمدة",
            fruit1: "فراولة",
            fruit1Desc: "الفراولة المجمدة (IQF):<br>• توريد كاملة بورقتها الخضراء (Raw with Calyx).<br>• توريد كاملة بدون ورق بعد إزالة الجزء الأخضر.<br>• تقطيع حسب طلب العميل.",
            fruit2: "مانجو",
            fruit2Desc: "المانجو المجمدة (IQF):<br>• شرائح (Slices)<br>• مكعبات (Dices)<br>• حب كامل (Whole)",
            fruit3: "بلح",
            fruit3Desc: "تمور غنية بالعناصر الغذائية، تتم معالجتها بعناية للحفاظ على القوام والحلاوة.",
            fruit4: "تين",
            fruit4Desc: "تين مجمد رقيق وحلو، متاح كامل أو أنصاف.",
            fruit5: "رمان",
            fruit5Desc: "حبيبات الرمان الشبيهة بالجواهر، جاهزة للاستخدام الصناعي أو التجزئة.",
            fruit6: "شمام",
            fruit6Desc: "الشمام / الشهد المجمد (IQF):<br>• شرائح (Slices)<br>• مكعبات بأبعاد محددة حسب الطلب.<br>• جميع أشكال التجهيز تتم وفقاً لمواصفات العميل الفنية.",
            veg1: "فاصوليا خضراء",
            veg1Desc: "فاصوليا خضراء مقطعة وكاملة، مسلوقة ومجمدة للحفاظ على اللون الزاهي والقرمشة.",
            veg2: "بسلة",
            veg2Desc: "بسلة خضراء حلوة، مفروزة ومجمدة فور الحصاد.",
            processTitle: "سير العمل في الإنتاج",
            processSubtitle: "من المزرعة إلى الفريزر بدقة متناهية",
            step1: "المواد الخام",
            step1Desc: "اختيار دقيق للمحاصيل الطازجة من مزارع موثوقة.",
            step2: "الغسيل والفرز",
            step2Desc: "غسيل متعدد المراحل وفرز بصري لضمان النقاء.",
            step3: "تجميد IQF",
            step3Desc: "تقنية التجميد السريع للحفاظ على العناصر الغذائية والقوام.",
            step4: "الفحص والتعبئة",
            step4Desc: "فحوصات الجودة النهائية قبل التعبئة الصحية.",
            step5: "التخزين",
            step5Desc: "يتم الحفاظ عليها في درجة حرارة -18 درجة مئوية في مخازن تبريد متطورة.",
            qualityTitle: "الجودة وسلامة الغذاء",
            qualityDesc: "نلتزم بأدق المعايير الدولية لضمان منتجات آمنة وفاخرة لشركائنا.",
            qa1: "منتج مصري 100%",
            qa1Desc: "أجود المحاصيل الطازجة المعبأة مباشرة من المزارع المصرية الخصبة.",
            qa2: "الاختبارات المعملية",
            qa2Desc: "اختبارات منتظمة للمبيدات والمعادن الثقيلة والميكروبيولوجيا.",
            qa3: "سلسلة التبريد",
            qa3Desc: "تحكم كامل في درجة الحرارة أثناء التخزين والنقل.",
            qa4: "منتج نقي",
            qa4Desc: "خالٍ من مسببات الحساسية أو الإضافات أو المواد الحافظة.",
            logisticsTitle: "التعبئة واللوجستيات",
            log1: "أكياس PE صالحة للأغذية (أحجام مختلفة)",
            log2: "تحميل باليتات EURO",
            log3: "نقل مبرد (-22 درجة إلى -24 درجة مئوية)",
            log4: "خدمات لوجستية للتصدير موثوقة",
            pkgTitle: "خيارات التعبئة والتغليف",
            pkgDesc: "نقدم العديد من خيارات التعبئة المرنة لتناسب احتياجات العملاء المختلفة:",
            pkgSizes: "• 2.5 كجم • 5 كجم • 10 كجم",
            pkgCustom: "• كما يمكن توفير أحجام خاصة حسب طلب العميل",
            pkgNote: "جميع العبوات تتم باستخدام مواد تعبئة غذائية عالية الجودة ومناسبة للتصدير.",
            stat1: "انتشار عالمي",
            stat1Desc: "نخدم المستوردين والموزعين ومعالجي الأغذية في جميع أنحاء أوروبا والأسواق الدولية.",
            stat2: "شريك موثوق",
            stat2Desc: "أكثر من 10 سنوات من بناء علاقات عمل موثوقة طويلة الأمد.",
            stat3: "شحنات تجريبية",
            stat3Desc: "خيارات مرنة متاحة للتحقق من جودتنا المتسقة.",
            contactTitle: "للتواصل معنا",
            contactDesc: "شاركنا للحصول على حلول IQF فاخرة. اتصل بفريق التصدير لدينا اليوم.",
            addrTitle: "عنوان المنشأة",
            addr: "الصالحية الجديدة - المنطقة الصناعية الثانية، مصر",
            emailTitle: "راسلنا",
            phoneTitle: "اتصل بنا",
            formName: "الاسم",
            formEmail: "البريد الإلكتروني",
            formSubject: "الموضوع",
            formMsg: "الرسالة",
            formSubmit: "إرسال الرسالة",
            footerBrand: "مودرن للصناعات الغذائية",
            footerTagline: "فواكه وخضروات مجمدة IQF فاخرة",
            footerCopyright: "&copy; 2024 مودرن للصناعات الغذائية. جميع الحقوق محفوظة.",
            backToTop: "العودة للأعلى",
            heroStorage: "تخزين -18 درجة مئوية",
            optGeneral: "استفسار عام",
            optQuote: "طلب سعر",
            optPartner: "اقتراح شراكة"
        }
    };

    let currentLang = localStorage.getItem('language') || 'en';
    updateLanguage(currentLang);

    langToggle.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ar' : 'en';
        updateLanguage(currentLang);
        localStorage.setItem('language', currentLang);
    });

    function updateLanguage(lang) {
        document.documentElement.setAttribute('lang', lang);
        document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        langToggle.textContent = lang === 'en' ? 'العربية' : 'English';

        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = translations[lang][key];
                } else if (el.tagName === 'SELECT') {
                    // Options are handled by their own data-i18n attributes
                } else {
                    el.innerHTML = translations[lang][key];
                }
            }
        });
    }


    // --- Dark Mode Toggle ---
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const icon = themeToggle.querySelector('i');

    // Check for saved preference or system default
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        updateIcon(savedTheme);
    } else {
        // Default to light
        htmlElement.setAttribute('data-theme', 'light');
        updateIcon('light');
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateIcon(newTheme);
    });

    function updateIcon(theme) {
        if (theme === 'dark') {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }


    // --- Mobile Navigation ---
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const isOpen = navLinks.classList.contains('active');
            mobileToggle.querySelector('i').classList = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            if (mobileToggle) mobileToggle.querySelector('i').classList = 'fa-solid fa-bars';
        });
    });


    // --- Product Tabs ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    const productGrids = document.querySelectorAll('.products-grid');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active to clicked button
            btn.classList.add('active');

            // Hide all grids
            productGrids.forEach(grid => grid.classList.remove('active'));
            // Show target grid
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });


    // --- Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-bottom, .fade-in');
    revealElements.forEach(el => observer.observe(el));


    // --- Header Scroll Effect ---
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
            header.style.height = '70px'; // Shrink slightly
            header.style.top = '0'; // Move to very top on scroll
        } else {
            header.style.boxShadow = 'none';
            header.style.height = 'var(--header-height)';
            header.style.top = 'var(--top-bar-height)'; // Return to below top bar
        }
    });

    // --- Smooth Scroll Offset Correction ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                let offsetPosition;
                if (targetId === '#header') {
                    offsetPosition = 0; // Back to top should go to 0
                } else {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    offsetPosition = elementPosition + window.pageYOffset - headerHeight;
                }

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // --- Contact Form Handler ---
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            // Construction of email is handled by Formspree usually, 
            // but for simplicity we kept the success message here.

            formStatus.className = 'success';
            formStatus.textContent = currentLang === 'en' ? 'Thank you for your message!' : 'شكراً لرسالتك!';

            // This is just UI, the actual submission would go to Formspree if configured in HTML
            // We'll let the HTML form submit if action is present, but here we prevent default for demo

            setTimeout(() => {
                contactForm.reset();
                formStatus.className = '';
                formStatus.textContent = '';
            }, 3000);
        });
    }
});
