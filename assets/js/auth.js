// assets/js/auth.js
// هذا الملف:
// 1) يمنع فتح الصفحات بدون تسجيل دخول (currentUser)
// 2) يربط اسم المستخدم والدور في الشريط العلوي
// 3) يفعّل تسجيل الخروج من أي صفحة

document.addEventListener("DOMContentLoaded", function () {
    // لا نطبّق هذا المنطق في صفحة الدخول
    const path = window.location.pathname;
    if (path.endsWith("login.html")) {
        return;
    }

    // قراءة المستخدم الحالي من localStorage
    let currentUser = null;
    try {
        currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
    } catch {
        currentUser = null;
    }

    // لو ما فيه مستخدم أو البيانات غير صحيحة → رجوع لصفحة الدخول
    if (!currentUser || !currentUser.username) {
        localStorage.removeItem("currentUser");
        window.location.href = "login.html";
        return;
    }

    // محاولة جلب بيانات الموظف المرتبط بالمستخدم (إن وجدت)
    let roleText = "مستخدم النظام";
    try {
        const employees = JSON.parse(localStorage.getItem("employeesList") || "[]");
        if (Array.isArray(employees) && currentUser.employeeNumber) {
            const emp = employees.find(e => e.employeeNumber === currentUser.employeeNumber);
            if (emp) {
                if (emp.jobTitle) {
                    roleText = emp.jobTitle;
                } else if (emp.department) {
                    roleText = `موظف في ${emp.department}`;
                }
            }
        }
    } catch {
        // تجاهل الخطأ، استخدم النص الافتراضي
    }

    // ربط البيانات بالشريط العلوي
    const userNameSpan = document.querySelector(".user-name");
    const userRoleSpan = document.querySelector(".user-role");
    const userAvatarSpan = document.querySelector(".user-avatar span");

    // اسم العرض المفضل: اسم الموظف إن توفر، وإلا اسم المستخدم
    const displayName = currentUser.employeeName || currentUser.username;

    if (userNameSpan && displayName) {
        userNameSpan.textContent = displayName;
    }
    if (userRoleSpan) {
        userRoleSpan.textContent = roleText;
    }
    if (userAvatarSpan && displayName) {
        userAvatarSpan.textContent = displayName.trim().charAt(0);
    }

    // تفعيل تسجيل الخروج
    const logoutLink = document.querySelector(".top-logout");
    if (logoutLink) {
        logoutLink.addEventListener("click", function (e) {
            e.preventDefault();
            localStorage.removeItem("currentUser");
            window.location.href = "login.html";
        });
    }
});
