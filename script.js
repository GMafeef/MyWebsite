// زر الانتقال المباشر
document.getElementById('mainBtn')?.addEventListener('click', () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
});

// إظهار وإخفاء لوحة إضافة الإعلانات
const toggleAdminBtn = document.getElementById('toggleAdminBtn');
const adminPanel = document.getElementById('adminPanel');

toggleAdminBtn?.addEventListener('click', () => {
    if (adminPanel.style.display === 'none') {
        adminPanel.style.display = 'block';
    } else {
        adminPanel.style.display = 'none';
    }
});

// البيانات الافتراضية
const defaultPosts = [
    {
        id: 1,
        title: "إطلاق التحديث الجديد لمنصة عفيف",
        date: "31 أغسطس 2026",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
        description: "قمنا بإضافة ميزات جديدة ومظهر عصري يعزز من تجربة المستخدم وسرعة التصفح."
    },
    {
        id: 2,
        title: "مشروع برمجي جديد قيد التطوير",
        date: "28 أغسطس 2026",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
        description: "نعمل حالياً على تصميم وتطوير واجهة مستخدم متكاملة لتطبيق سحابي جديد."
    }
];

// جلب المنشورات المحفوظة أو تحميل الافتراضية
function getPosts() {
    const saved = localStorage.getItem('afeef_posts');
    return saved ? JSON.parse(saved) : defaultPosts;
}

// عرض المنشورات
function renderPosts() {
    const postsGrid = document.getElementById('postsGrid');
    if (!postsGrid) return;
    
    const posts = getPosts();
    postsGrid.innerHTML = '';

    posts.forEach((post, index) => {
        const card = document.createElement('div');
        card.className = 'post-card';
        card.innerHTML = `
            <div class="post-img">
                <img src="${post.image}" alt="${post.title}">
            </div>
            <div class="post-content">
                <span class="post-date">${post.date}</span>
                <h3>${post.title}</h3>
                <p>${post.description}</p>
                <button class="delete-btn" onclick="deletePost(${index})">🗑️ حذف الإعلان</button>
            </div>
        `;
        postsGrid.appendChild(card);
    });
}

// إضافة منشور جديد
document.getElementById('addPostForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const title = document.getElementById('postTitle').value;
    const imgUrl = document.getElementById('postImgUrl').value || 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=600&q=80';
    const desc = document.getElementById('postDesc').value;
    
    const today = new Date();
    const dateStr = today.toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' });

    const newPost = {
        id: Date.now(),
        title: title,
        date: dateStr,
        image: imgUrl,
        description: desc
    };

    const posts = getPosts();
    posts.unshift(newPost); // إضافته في البداية
    localStorage.setItem('afeef_posts', JSON.stringify(posts));

    // إرسال تنبيه وتصفير الحقول
    alert('تم نشر الإعلان بنجاح!');
    document.getElementById('addPostForm').reset();
    adminPanel.style.display = 'none';
    renderPosts();
});

// حذف منشور
window.deletePost = function(index) {
    if (confirm('هل أنت تأكد من حذف هذا الإعلان؟')) {
        const posts = getPosts();
        posts.splice(index, 1);
        localStorage.setItem('afeef_posts', JSON.stringify(posts));
        renderPosts();
    }
};

// تشغيل العرض عند التحميل
renderPosts();