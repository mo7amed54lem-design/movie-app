/*// JavaScript source code
// 1. المتغيرات الأساسية
// !! استبدل "YOUR_API_KEY_HERE" بالمفتاح الذي أعطيتني إياه !!
const API_KEY = '06573abc836f45fec198331ddb2fb631';

// رابط الـ API الذي سنطلب منه الأفلام الرائجة (Trending)
const TRENDING_URL = `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}&language=ar-EG`;

// 2. الوصول إلى حاوية الأفلام في الـ HTML
const moviesContainer = document.getElementById('movies-container');

// 3. رسالة اختبارية: للتأكد أن الملف يعمل
console.log("ملف الجافاسكريبت يعمل!");
console.log("سأقوم بطلب الأفلام من:", TRENDING_URL);

// (سنكتب دالة fetch هنا في الخطوة التالية)
// 4. دالة لجلب الأفلام (Function to fetch movies)
// نستخدم async لنتمكن من استخدام await بالداخل
async function getTrendingMovies() {
    console.log("بدأت عملية جلب الأفلام...");
    try {
        // 5. اذهب إلى الرابط وانتظر (await) الرد
        const response = await fetch(TRENDING_URL);

        // 6. قم بتحويل الرد إلى بيانات JSON وانتظر النتيجة
        const data = await response.json();

        console.log("نجح جلب البيانات! هذه هي النتيجة:", data);

        // 7. أرسل قائمة الأفلام (data.results) إلى الدالة التي ستعرضها
        displayMovies(data.results);

    } catch (error) {
        // 8. في حال حدوث أي خطأ (مثل مشكلة في الإنترنت أو المفتاح)
        console.error("حدث خطأ أثناء جلب البيانات:", error);
        moviesContainer.innerHTML = "<p>عذراً، حدث خطأ أثناء تحميل الأفلام.</p>";
    }
}

// 9. دالة لعرض الأفلام (Function to display movies)
function displayMovies(movies) {
    // 10. تنظيف الحاوية أولاً (للتأكد من أنها فارغة)
    moviesContainer.innerHTML = '';

    // 11. قم بالمرور على كل فيلم (movie) في قائمة الأفلام (movies)
    movies.forEach(movie => {

        // 12. إنشاء "كارت فيلم" جديد (div)
        const movieCard = document.createElement('div');
        movieCard.classList.add('movie-card'); // لإعطائه تنسيق الـ CSS

        // 13. إنشاء صورة البوستر
        const poster = document.createElement('img');
        // الرابط الأساسي لصور TMDb + المسار الخاص بالبوستر
        poster.src = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
        poster.alt = movie.title;

        // 14. إنشاء عنوان الفيلم
        const title = document.createElement('h3');
        title.textContent = movie.title;

        // 15. تجميع الكارت: أضف الصورة والعنوان داخل الـ div
        movieCard.appendChild(poster);
        movieCard.appendChild(title);

        // 16. التجميع النهائي: أضف الكارت الجاهز إلى الحاوية الرئيسية في الصفحة
        moviesContainer.appendChild(movieCard);
    });
}

// 17. !! أهم خطوة: قم بتشغيل الدالة الرئيسية !!
getTrendingMovies();*/
// 1. المتغيرات الأساسية
const API_KEY = '06573abc836f45fec198331ddb2fb631';
const TRENDING_URL = `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}&language=ar-EG`;
const SEARCH_URL_BASE = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=ar-EG&query=`;

// 2. الوصول إلى عناصر الـ HTML
const moviesContainer = document.getElementById('movies-container');
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');

// 3. دالة *عامة* لجلب وعرض الأفلام
async function fetchAndDisplayMovies(url, errorMessage) {
    console.log(`...جاري جلب البيانات من: ${url}`);
    try {
        const response = await fetch(url);
        const data = await response.json();

        console.log("نجحت عملية الجلب:", data);

        // التحقق إذا كانت النتائج موجودة وغير فارغة
        if (data.results && data.results.length > 0) {
            displayMovies(data.results);
        } else {
            // عرض رسالة إذا لم يتم العثور على نتائج
            moviesContainer.innerHTML = `<p>${errorMessage || 'لا توجد نتائج مطابقة.'}</p>`;
        }

    } catch (error) {
        console.error("حدث خطأ أثناء جلب البيانات:", error);
        moviesContainer.innerHTML = "<p>عذراً، حدث خطأ في الاتصال بالسيرفر.</p>";
    }
}

// 4. دالة لعرض الأفلام (هذه لم تتغير)
function displayMovies(movies) {
    moviesContainer.innerHTML = ''; // تنظيف الحاوية أولاً

    movies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.classList.add('movie-card');

        const poster = document.createElement('img');

        // التحقق إذا كان الفيلم يمتلك بوستر
        if (movie.poster_path) {
            poster.src = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
        } else {
            // صورة احتياطية إذا لم يوجد بوستر
            poster.src = 'https://via.placeholder.com/500x750?text=No+Image';
        }
        poster.alt = movie.title;

        const title = document.createElement('h3');
        title.textContent = movie.title;

        movieCard.appendChild(poster);
        movieCard.appendChild(title);

        moviesContainer.appendChild(movieCard);
    });
}

// 5. !! إضافة "مستمع حدث" للبحث (جديد) !!
searchForm.addEventListener('submit', (e) => {
    e.preventDefault(); // منع الصفحة من إعادة التحميل عند ضغط "بحث"

    const searchTerm = searchInput.value.trim(); // .trim() لإزالة المسافات الزائدة

    if (searchTerm && searchTerm !== '') {
        // إذا كان هناك نص للبحث، قم بجلبه
        // encodeURIComponent مهم لتحويل النص العربي إلى نص آمن للـ URL
        const searchUrl = SEARCH_URL_BASE + encodeURIComponent(searchTerm);
        fetchAndDisplayMovies(searchUrl, `لا توجد نتائج بحث لكلمة "${searchTerm}"`);

        searchInput.value = ''; // تفريغ حقل البحث بعد البحث
    } else {
        // إذا كان البحث فارغاً، أعد عرض الأفلام الرائجة
        fetchAndDisplayMovies(TRENDING_URL, "لا توجد أفلام رائجة حالياً.");
    }
});


// 6. !! التشغيل الأولي: عرض الأفلام الرائجة عند فتح الصفحة !!
fetchAndDisplayMovies(TRENDING_URL, "لا توجد أفلام رائجة حالياً.");