// script.js

// الحصول على الفورم والرسالة
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // منع الإرسال الافتراضي

    // جلب القيم من الحقول
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();

    // التحقق من أن كل الحقول معبّية
    if (!name || !email || !phone || !message) {
        formMessage.textContent = "Please fill in all fields!";
        formMessage.className = "error";
        return;
    }

    // التحقق من أن الهاتف يحتوي أرقام فقط
    if (isNaN(phone)) {
        formMessage.textContent = "Phone number must contain only digits!";
        formMessage.className = "error";
        return;
    }

    // إذا كل شيء صحيح
    formMessage.textContent = "Your message has been sent successfully!";
    formMessage.className = "success";

    // مسح الحقول بعد الإرسال
    form.reset();
    // ===============================
    // Contact Form Validation
    // ===============================

    const form = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (form) {

        form.addEventListener("submit", function(e) {

            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !phone || !message) {

                formMessage.textContent = "Please fill in all fields!";
                formMessage.style.color = "red";
                return;

            }

            if (isNaN(phone)) {

                formMessage.textContent = "Phone number must contain only digits!";
                formMessage.style.color = "red";
                return;

            }

            formMessage.textContent = "Your message has been sent successfully!";
            formMessage.style.color = "green";

            form.reset();

        });

    }


    // ===============================
    // Language Translation
    // ===============================

    let currentLang = "en";

    function toggleLanguage() {

        if (currentLang === "en") {
            currentLang = "ar";
        } else {
            currentLang = "en";
        }

        translatePage();

    }


    function translatePage() {

        const translations = {

            en: {

                "site-title": "Loving Homes",

                "nav-home": "Home",
                "nav-about": "About",
                "nav-packages": "Packages",
                "nav-facilities": "Facilities",
                "nav-contact": "Contact",

                "hero-title": "Luxury Care for Your Dog",
                "hero-text": "Safe and loving environment for your beloved pets",

                "services-title": "Our Services",

                "service1-title": "Hero Dog Care",
                "service1-text": "Personalized care for your dog's needs",

                "service2-title": "Daycare",
                "service2-text": "Fun and safe playtime with friends",

                "service3-title": "Grooming",
                "service3-text": "Professional grooming to keep your dog healthy",

                "video-title": "Our Dog Hotel",

                "about-title": "About Loving Homes",

                "footer-text": "© 2025 Loving Homes"

            },

            ar: {

                "site-title": "منازل محبة",

                "nav-home": "الرئيسية",
                "nav-about": "من نحن",
                "nav-packages": "الباقات",
                "nav-facilities": "المرافق",
                "nav-contact": "اتصل بنا",

                "hero-title": "رعاية فاخرة لكلبك",
                "hero-text": "بيئة آمنة ومليئة بالحب لحيوانك الأليف",

                "services-title": "خدماتنا",

                "service1-title": "رعاية الكلاب",
                "service1-text": "رعاية خاصة تلبي احتياجات كلبك",

                "service2-title": "الحضانة اليومية",
                "service2-text": "وقت لعب ممتع وآمن مع أصدقاء جدد",

                "service3-title": "العناية والتنظيف",
                "service3-text": "خدمات تنظيف احترافية للحفاظ على صحة كلبك",

                "video-title": "فندق الكلاب لدينا",

                "about-title": "عن Loving Homes",

                "footer-text": "جميع الحقوق محفوظة 2025"

            }

        };
        // تكبير وتصغير الخط

        let fontSize = 16;

        function increaseFont() {

            fontSize += 2;

            document.body.style.fontSize = fontSize + "px";

        }

        function decreaseFont() {

            fontSize -= 2;

            document.body.style.fontSize = fontSize + "px";

        }



        // تحويل النص إلى صوت

        function speakText() {

            const text = document.body.innerText;

            const speech = new SpeechSynthesisUtterance(text);

            speech.lang = "en-US";

            window.speechSynthesis.speak(speech);

        }



        // إيقاف الصوت

        function stopSpeech() {

            window.speechSynthesis.cancel();

        }

        for (const key in translations[currentLang]) {

            const element = document.getElementById(key);

            if (element) {
                element.textContent = translations[currentLang][key];
            }

        }

    }
});