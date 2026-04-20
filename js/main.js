// بيانات وهمية للفعاليات (سيتم استبدالها بقاعدة بيانات حقيقية في التطبيق النهائي)
const Details_Events = [{
        id: 1,
        title: "جرب تخصصك قبل أن تختاره",
        date: " 2026-03-01",
        time: " 11:00",
        location: " منصة SVU – قاعة المحاكاة ثلاثية الأبعاد",
        category: " أسبوع المحاكاة الوظيفية",
        image: "img/المحاكاة الوظيفية.jpg",
        description: "تجربة تفاعلية عبر الواقع الافتراضي حيث يحاكي الطالب يومًا في حياة مهندس برمجيات، محلل بيانات، أو مصمم تجارب مستخدم، مع مهام حقيقية وتقييم فوري.",
        featured: true
    },
    {
        id: 2,
        title: "اختراق أخلاقي لحماية وطنك الرقمي",
        date: "2026-03-15",
        time: "20:00",
        location: "معامل SVU الرقمية عبر VPN آمن",
        category: "ماراثون الأمن السيبراني",
        image: "img/الأمن السيبراني.jpg",
        description: "تحدي يستمر 36 ساعة لاكتشاف الثغرات الأمنية في أنظمة محاكاة حكومية وتعليمية، بمشاركة فرق من جامعات سورية متعددة. بإشراف خبراء أمن سيبراني.",
        featured: true
    },
    {
        id: 3,
        title: " اصنع مستقبلك في عالم افتراضي",
        date: "2026-04-22",
        time: "15:00 ",
        location: " منصة SVU الميتافيرس – عبر متصفح الويب",
        category: "معرض مشاريع التخرج التفاعلي",
        image: "img/مشاريع التخرج.jpg",
        description: "معرض يقام بالكامل داخل بيئة ميتافيرس حيث يعرض الخريجون مشاريعهم في صالات تفاعلية، ويمكن للزوار (شركات، مستثمرين، عائلات) التجول باستخدام شخصيات رمزية (أفاتار).",
        featured: true
    },
    {
        id: 4,
        title: "اصطاد الخطأ قبل أن يفوتك الوقت",
        date: "2026-01-20",
        time: "18:00",
        location: "منصة SVU للبرمجة التفاعلية",
        category: "ماراثون إصلاح الأخطاء البرمجية",
        image: "img/إصلاح الأخطاء.jpg",
        description: "تحدٍ فردي أو جماعي مدته 4 ساعات، يُعرض فيه على المشاركين كود برمجي (بلغات متعددة مثل C++، Python، JavaScript) يحتوي على 10 أخطاء متعمدة. الفائز من يكتشف ويصلح أكبر عدد من الأخطاء بأسرع وقت ودقة.",
        featured: true
    },
     {
        id: 5,
        title: "AskSVU – بوت يجيب عن كل استفساراتك",
        date: "2026-2-17",
        time: "15:00",
        location: "منصة SVU للمشاريع – مع واجهة اختبار مباشرة",
        category: "مسابقة تطوير بوت للخدمات الطلابية",
        image: "img/تطوير بوت.jpg",
        description: "مسابقة فردية أو زوجية لبناء روبوت محادثة (Chatbot) يعتمد على نموذج لغة مفتوح المصدر (مثل LLaMA أو Gemini API) ومخصص للإجابة عن أسئلة الطلاب المتكررة: التسجيل، المواد، جداول الامتحانات، الدعم الفني. يُقيّم البوت بمعايير: دقة الإجابة، سرعة الاستجابة، وطبيعة المحادثة الطبيعية.",
        featured: true
    },
     {
        id: 6,
        title: " اجعل الكود يعمل بأسرع زمن. ",
        date: "2026-4-25",
        time: "17:00 ",
        location: "منصة SVU للاختبارات الأدائية ",
        category: "تحدّي تحسين الخوارزميات",
        image: "img/تحسين الخوارزميات.jpg",
        description: "مسابقة فردية تُعطى فيها مسألة حسابية واحدة (مثل ترتيب أعداد ضخمة أو إيجاد أقصر مسار في شبكة)، ومطلوب كتابة حل بلغة Python أو C++، ولكن التركيز على أداء الخوارزمية (أقل تعقيد زمني ومكاني). تُختبر الحلول على بيانات ضخمة، وتُعرض رسوم بيانية لزمن التنفيذ. الفائز من يقدم أسرع حل صحيح.",
        featured: false
    },
    {
        id: 7,
        title: "تحدي - CEH Sim ",
        date: "2026-5-1",
        time: "18:00",
        location: " معمل SVU للاختراق الأخلاقي – بيئة افتراضية آمنة (CEH v12)",
        category: " تحدي الاختراق الأخلاقي",
        image: "img/الاختراق الأخلاقي.jpg",
        description: "تحدي عملي فردي أو زوجي، يعتمد على منهجية CEH الرسمية. يُعطى المشاركون بيئة محاكاة لشبكة شركة (خوادم، محطات عمل، جدران نارية) وعليهم تنفيذ مهام اختراق أخلاقي محددة: مسح الثغرات، استغلال نقاط الضعف، وتقديم تقرير احتواء. التقييم من قبل خبراء أمن سيبراني معتمدين.",
        featured: false
    },
];

// دالة لعرض الفعاليات البارزة
function FUN_Display() {
    const featuredEventsContainer = document.getElementById('featuredEvents');
    const featuredEvents = Details_Events.filter(event => event.featured);

    featuredEventsContainer.innerHTML = '';

    featuredEvents.forEach(event => {
        const eventCard = `
            <div class="col-md-4 mb-4">
                <div class="card h-100 event-card" data-id="${event.id}">
                    <img src="${event.image}" class="card-img-top" alt="${event.title}">
                    <div class="card-body">
                        <span class="badge bg-primary navbar mb-2">${event.category}</span>
                        <h5 class="card-title">${event.title}</h5>
                        <p class="card-text">${event.description.substring(0, 100)}...</p>
                    </div>
                    <div class="card-footer bg-transparent">
                        <small class="text-muted"><i class="far fa-calendar-alt me-1"></i> ${event.date} | <i class="far fa-clock me-1"></i> ${event.time}</small>
                        <br>
                        <small class="text-muted"><i class="fas fa-map-marker-alt me-1"></i> ${event.location}</small>
                    </div>
                </div>
            </div>
        `;
        featuredEventsContainer.innerHTML += eventCard;
    });

    // إضافة حدث النقر لفتح صفحة التفاصيل
    document.querySelectorAll('.event-card').forEach(card => {
        card.addEventListener('click', () => {
            const eventId = card.getAttribute('data-id');
            window.location.href = `event.html?id=${eventId}`;
        });
    });
}

// دالة لعرض أحدث الفعاليات
function FUN_L() {
    const latestEventsContainer = document.getElementById('latestEvents');
    // نعرض فقط الفعاليات غير البارزة
    const latestEvents = Details_Events.filter(event => !event.featured);

    latestEventsContainer.innerHTML = '';

    latestEvents.forEach(event => {
        const eventCard = `
            <div class="col-md-4 mb-4">
                <div class="card h-100 event-card" data-id="${event.id}">
                    <img src="${event.image}" class="card-img-top" alt="${event.title}">
                    <div class="card-body">
                        <span class="badge bg-primary navbar mb-2">${event.category}</span>
                        <h5 class="card-title">${event.title}</h5>
                        <p class="card-text">${event.description.substring(0, 100)}...</p>
                    </div>
                    <div class="card-footer bg-transparent">
                        <small class="text-muted"><i class="far fa-calendar-alt me-1"></i> ${event.date} | <i class="far fa-clock me-1"></i> ${event.time}</small>
                        <br>
                        <small class="text-muted"><i class="fas fa-map-marker-alt me-1"></i> ${event.location}</small>
                    </div>
                </div>
            </div>
        `;
        latestEventsContainer.innerHTML += eventCard;
    });

    // إضافة حدث النقر لفتح صفحة التفاصيل
    document.querySelectorAll('.event-card').forEach(card => {
        card.addEventListener('click', () => {
            const eventId = card.getAttribute('data-id');
            window.location.href = `event.html?id=${eventId}`;
        });
    });
}

// دالة لتصفية الفعاليات حسب التصنيف
function FUN_O() {
    document.querySelectorAll('.category-filter').forEach(button => {
        button.addEventListener('click', () => {
            const category = button.getAttribute('data-category');
            FL(category);
        });
    });
}

function FL(category) {
    const events = document.querySelectorAll('.event-card');

    events.forEach(event => {
        const eventCategory = event.querySelector('.badge').textContent;

        if (category === 'all' || eventCategory === category) {
            event.parentElement.style.display = 'block';
        } else {
            event.parentElement.style.display = 'none';
        }
    });
}

// دالة للتحقق من صحة النموذج في صفحة اتصل بنا
function FUN_R() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        let isValid = true;
        let errorMessage = '';

        if (name === '') {
            isValid = false;
            errorMessage += 'الاسم مطلوب.<br>';
        }

        if (email === '' || !emailRegex.test(email)) {
            isValid = false;
            errorMessage += 'البريد الإلكتروني غير صحيح.<br>';
        }

        if (message === '') {
            isValid = false;
            errorMessage += 'الرسالة مطلوبة.<br>';
        }

        if (isValid) {
            // إظهار رسالة النجاح باستخدام Bootstrap Alert
            const successAlert = `
                <div class="alert alert-success alert-dismissible fade show" role="alert">
                    <strong>تم الإرسال بنجاح!</strong> شكراً لتواصلك معنا، سنرد عليك في أقرب وقت.
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            `;
            document.getElementById('formMessages').innerHTML = successAlert;
            form.reset();
        } else {
            // إظهار رسالة الخطأ
            const errorAlert = `
                <div class="alert alert-danger alert-dismissible fade show" role="alert">
                    <strong>خطأ في الإرسال:</strong><br> ${errorMessage}
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            `;
            document.getElementById('formMessages').innerHTML = errorAlert;
        }
    });
}

// تهيئة جميع المكونات عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة الصفحة الرئيسية
    if (document.getElementById('featuredEvents')) {
        FUN_Display();
        FUN_L();
        FUN_O();
    }

    // تهيئة نموذج الاتصال
    FUN_R();

    // تهيئة صفحة تفاصيل الفعالية
    if (document.getElementById('eventDetails')) {
        FUN_W();
    }

    // تهيئة صفحة جميع الفعاليات
    if (document.getElementById('allEvents')) {
        FUN_S();
        FUN_X();
    }
});

// دالة لعرض تفاصيل الفعالية (لصفحة event.html)
function FUN_W() {
    const urlParams = new URLSearchParams(window.location.search);
    const eventId = urlParams.get('id');

    if (!eventId) {
        document.getElementById('eventDetails').innerHTML = `
            <div class="alert alert-danger" role="alert">
                لم يتم العثور على الفعالية المطلوبة.
            </div>
        `;
        return;
    }

    const event = Details_Events.find(e => e.id == eventId);

    if (!event) {
        document.getElementById('eventDetails').innerHTML = `
            <div class="alert alert-danger" role="alert">
                لم يتم العثور على الفعالية المطلوبة.
            </div>
        `;
        return;
    }

    document.getElementById('eventDetails').innerHTML = `
        <div class="row">
            <div class="col-md-8">
                <img src="${event.image}" class="img-fluid rounded mb-4" alt="${event.title}">
                <h1>${event.title}</h1>
                <div class="d-flex align-items-center mb-3">
                    <span class="badge bg-primary me-2">${event.category}</span>
                    <span class="text-muted"><i class="far fa-calendar-alt me-1"></i> ${event.date}</span>
                    <span class="text-muted ms-3"><i class="far fa-clock me-1"></i> ${event.time}</span>
                    <span class="text-muted ms-3"><i class="fas fa-map-marker-alt me-1"></i> ${event.location}</span>
                </div>
                <p>${event.description}</p>
                
                <div class="d-flex mt-4">
                    <button class="btn btn-primary me-2" id="addToCalendar"><i class="far fa-calendar-plus me-1"></i> أضف إلى التقويم</button>
                    <button class="btn btn-outline-primary" id="shareEvent"><i class="fas fa-share-alt me-1"></i> مشاركة</button>
                </div>
            </div>
            <div class="col-md-4">
                <div class="card">
                    <div class="card-header">
                        <h5 class="card-title mb-0">معلومات الفعالية</h5>
                    </div>
                    <div class="card-body">
                        <p><strong>التاريخ:</strong> ${event.date}</p>
                        <p><strong>الوقت:</strong> ${event.time}</p>
                        <p><strong>المكان:</strong> ${event.location}</p>
                        <p><strong>التصنيف:</strong> ${event.category}</p>
                    </div>
                </div>
                
                
                <div class="card mt-4">
                <div class="card-header">
                <h5 class="card-title mb-0">فعاليات ذات صلة</h5>
                <!-- رابط موقع التواصل الاجتماعي -->
               
          </div>
             <div class="card-body">
         <div class="list-group list-group-flush">
      ${FUN_T(event.id, event.category).map(relatedEvent => `
        <a href="event.html?id=${relatedEvent.id}" class="list-group-item list-group-item-action">
          <div class="d-flex w-100 justify-content-between">
            <h6 class="mb-1">${relatedEvent.title}</h6>
            <small>${relatedEvent.date}</small>
          </div>
          <small class="text-muted">${relatedEvent.location}</small>
        </a>`).join('')}
    </div>
    <a href="https://www.instagram.com/events.city_2025?utm_source=qr&igsh=MWhmcWh5cmQzdHZ5eg==" target="_blank" class="text-primary d-block mt-2" style="font-size: 0.9rem;">  فعاليات ذات صلة على Instagram </a>
         </div>
       </div>
  </div>
</div>
    `;
    
    // إضافة أحداث للأزرار
    document.getElementById('addToCalendar')?.addEventListener('click', function() {
        confirm(' تمت الإضافة بنجاح ');
    });
    
    document.getElementById('shareEvent')?.addEventListener('click', function() {
        if (navigator.share) {
            navigator.share({
                title: event.title,
                text: event.description,
                url: window.location.href
            })
            .catch(error => {
                console.log('Error sharing:', error);
            });
        } else {
            alert('مشاركة الرابط: ' + window.location.href);
        }
    });
}

// دالة للحصول على فعاليات ذات صلة
function FUN_T(currentEventId, category) {
    return Details_Events
        .filter(event => event.id != currentEventId && event.category === category)
        .slice(0, 3);
}

// دالة لعرض جميع الفعاليات (لصفحة events.html)
function FUN_S() {
    const eventsContainer = document.getElementById('allEvents');
    
    Details_Events.forEach(event => {
        const eventCard = `
            <div class="col-md-6 col-lg-4 mb-4" data-category="${event.category}">
                <div class="card h-100 event-card" data-id="${event.id}">
                    <img src="${event.image}" class="card-img-top" alt="${event.title}">
                    <div class="card-body">
                        <span class="badge bg-primary mb-2">${event.category}</span>
                        <h5 class="card-title">${event.title}</h5>
                        <p class="card-text">${event.description.substring(0, 100)}...</p>
                    </div>
                    <div class="card-footer bg-transparent">
                        <div class="d-flex justify-content-between align-items-center">
                            <small class="text-muted"><i class="far fa-calendar-alt me-1"></i> ${event.date}</small>
                            <a href="event.html?id=${event.id}" class="btn btn-sm btn-primary">التفاصيل</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        eventsContainer.innerHTML += eventCard;
    });
}

// دالة لإعداد فلاتر الفعاليات في صفحة events.html
function FUN_X() {
    const categoryFilter = document.getElementById('categoryFilter');
    const dateFilter = document.getElementById('dateFilter');
    const searchInput = document.getElementById('searchInput');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', FUN_P);
    }
    
    if (dateFilter) {
        dateFilter.addEventListener('change', FUN_P);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keyup', FUN_P);
    }
}

function FUN_P() {
    const categoryValue = document.getElementById('categoryFilter')?.value || 'all';
    const dateValue = document.getElementById('dateFilter')?.value || '';
    const searchValue = document.getElementById('searchInput')?.value.toLowerCase() || '';
    
    const eventCards = document.querySelectorAll('#allEvents > div');
    
    eventCards.forEach(card => {
        const eventCategory = card.getAttribute('data-category');
        const eventDate = card.querySelector('.card-footer small')?.textContent.split(' ')[1] || '';
        const eventTitle = card.querySelector('.card-title')?.textContent.toLowerCase() || '';
        const eventDescription = card.querySelector('.card-text')?.textContent.toLowerCase() || '';
        
        const categoryMatch = categoryValue === 'all' || eventCategory === categoryValue;
        const dateMatch = !dateValue || eventDate === dateValue;
        const searchMatch = !searchValue || 
                           eventTitle.includes(searchValue) || 
                           eventDescription.includes(searchValue);
        
        if (categoryMatch && dateMatch && searchMatch) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}
function FUN_Q() {
  const fadeElements = document.querySelectorAll('.fade-in');
  
  fadeElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;
    
    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add('visible');
    }
  });
}

// تحديث عند التمرير والتحميل
window.addEventListener('scroll', FUN_Q);
window.addEventListener('load', FUN_Q);

// تأثيرات للشريط العلوي عند التمرير
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('navbar-scrolled');
  } else {
    navbar.classList.remove('navbar-scrolled');
  }
});