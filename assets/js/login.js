// assets/js/login.js

// دالة مساعدة لقراءة قائمة المستخدمين من localStorage
function loadUsersList() {
    try {
        const raw = localStorage.getItem('usersList') || '[]';
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

// دالة مساعدة لحفظ قائمة المستخدمين في localStorage
function saveUsersList(list) {
    localStorage.setItem('usersList', JSON.stringify(list || []));
}

// قفل/إلغاء قفل تمرير الصفحة عند فتح/إغلاق المودال
function lockBodyScroll() {
    document.body.dataset.prevOverflow = document.body.style.overflow || '';
    document.body.style.overflow = 'hidden';
}

function unlockBodyScroll() {
    if (document.body.dataset.prevOverflow !== undefined) {
        document.body.style.overflow = document.body.dataset.prevOverflow;
        delete document.body.dataset.prevOverflow;
    } else {
        document.body.style.overflow = '';
    }
}

document.addEventListener('DOMContentLoaded', function () {
    // عناصر نموذج تسجيل الدخول
    const loginForm           = document.getElementById('loginForm');
    const loginUsernameInput  = document.getElementById('loginUsername');
    const loginPasswordInput  = document.getElementById('loginPassword');
    const rememberMeCheckbox  = document.getElementById('rememberMe');
    const forgotPasswordBtn   = document.getElementById('forgotPasswordBtn');
    const loginError          = document.getElementById('loginError');
    const loginSuccess        = document.getElementById('loginSuccess');

    // عناصر مودل إنشاء حساب جديد
    const signupModal                = document.getElementById('signupModal');
    const openSignupBtn             = document.getElementById('openAddUserModalBtn'); // نفس الزر الموجود في HTML
    const signupCloseBtn            = document.getElementById('signupCloseBtn');
    const signupCancelBtn           = document.getElementById('signupCancelBtn');
    const signupForm                = document.getElementById('signupForm');
    const signupUsernameInput       = document.getElementById('signupUsername');
    const signupPasswordInput       = document.getElementById('signupPassword');
    const signupPasswordConfirmInput= document.getElementById('signupPasswordConfirm');
    const signupMessage             = document.getElementById('signupMessage');

    // ========= "تذكرني" =========

    // عند فتح الصفحة: حاول قراءة المستخدم المتذكر
    try {
        const rememberedRaw = localStorage.getItem('rememberedLogin');
        if (rememberedRaw) {
            const remembered = JSON.parse(rememberedRaw);
            if (remembered && remembered.username && loginUsernameInput) {
                loginUsernameInput.value = remembered.username;
                if (remembered.rememberMe && rememberMeCheckbox) {
                    rememberMeCheckbox.checked = true;
                }
            }
        }
    } catch (e) {
        // تجاهل أي خطأ
    }

    // ========= رسائل تسجيل الدخول =========

    function showLoginError(message) {
        if (!loginError || !loginSuccess) return;
        loginError.textContent = message;
        loginError.style.display = 'block';
        loginSuccess.style.display = 'none';
    }

    function showLoginSuccess(message) {
        if (!loginError || !loginSuccess) return;
        loginSuccess.textContent = message;
        loginSuccess.style.display = 'block';
        loginError.style.display = 'none';
    }

    // ========= مودال إنشاء مستخدم جديد =========

    function clearSignupMessage() {
        if (!signupMessage) return;
        signupMessage.textContent = '';
        signupMessage.className = 'signup-message';
    }

    function openSignupModal() {
        if (!signupModal) return;
        clearSignupMessage();

        if (signupUsernameInput) signupUsernameInput.value = '';
        if (signupPasswordInput) signupPasswordInput.value = '';
        if (signupPasswordConfirmInput) signupPasswordConfirmInput.value = '';

        signupModal.style.display = 'flex';
        lockBodyScroll();

        setTimeout(() => {
            if (signupUsernameInput) signupUsernameInput.focus();
        }, 50);
    }

    function closeSignupModal() {
        if (!signupModal) return;
        signupModal.style.display = 'none';
        unlockBodyScroll();
    }

    function showSignupError(msg) {
        if (!signupMessage) return;
        signupMessage.textContent = msg;
        signupMessage.className = 'signup-message error';
    }

    function showSignupSuccess(msg) {
        if (!signupMessage) return;
        signupMessage.textContent = msg;
        signupMessage.className = 'signup-message success';
    }

    // حفظ مستخدم جديد
    function handleSignupSubmit(e) {
        e.preventDefault();

        if (!signupUsernameInput || !signupPasswordInput || !signupPasswordConfirmInput) {
            return;
        }

        clearSignupMessage();

        const username = (signupUsernameInput.value || '').trim();
        const password = (signupPasswordInput.value || '').trim();
        const confirm  = (signupPasswordConfirmInput.value || '').trim();

        if (!username) {
            showSignupError('يرجى إدخال اسم المستخدم.');
            signupUsernameInput.focus();
            return;
        }

        if (!password) {
            showSignupError('يرجى إدخال كلمة المرور.');
            signupPasswordInput.focus();
            return;
        }

        if (password.length < 4) {
            showSignupError('يفضل أن لا تقل كلمة المرور عن 4 أحرف.');
            signupPasswordInput.focus();
            return;
        }

        if (!confirm) {
            showSignupError('يرجى إدخال تأكيد كلمة المرور.');
            signupPasswordConfirmInput.focus();
            return;
        }

        if (password !== confirm) {
            showSignupError('كلمة المرور وتأكيد كلمة المرور غير متطابقتين.');
            signupPasswordConfirmInput.focus();
            return;
        }

        const users = loadUsersList();
        const existing = users.find(
            u => (u.username || '').toLowerCase() === username.toLowerCase()
        );
        if (existing) {
            showSignupError('اسم المستخدم مستخدم مسبقاً، يرجى اختيار اسم آخر.');
            signupUsernameInput.focus();
            return;
        }

        // لا يوجد ربط موظف هنا، الربط سيكون من لوحة التحكم
        const newUser = {
            id: Date.now(),
            username: username,
            password: password,   // (في نظام حقيقي يمكن تشفيرها)
            employeeName: '',
            employeeNumber: '',
            isActive: true,
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        saveUsersList(users);

        showSignupSuccess('تم إنشاء الحساب بنجاح.');

        // تعبئة نموذج الدخول تلقائياً بهذا المستخدم
        if (loginUsernameInput) loginUsernameInput.value = username;
        if (loginPasswordInput) loginPasswordInput.value = password;

        setTimeout(() => {
            closeSignupModal();
        }, 800);
    }

    // ربط أزرار المودل بالأحداث
    if (openSignupBtn && signupModal) {
        openSignupBtn.addEventListener('click', openSignupModal);
    }

    if (signupCloseBtn) {
        signupCloseBtn.addEventListener('click', closeSignupModal);
    }

    if (signupCancelBtn) {
        signupCancelBtn.addEventListener('click', closeSignupModal);
    }

    if (signupForm) {
        signupForm.addEventListener('submit', handleSignupSubmit);
    }

    // إغلاق المودل عند الضغط على الخلفية الداكنة
    if (signupModal) {
        signupModal.addEventListener('click', function (e) {
            if (e.target === signupModal) {
                closeSignupModal();
            }
        });
    }

    // دعم زر ESC للإغلاق
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && signupModal && signupModal.style.display === 'flex') {
            closeSignupModal();
        }
    });

    // ========= "نسيت كلمة المرور؟" =========

    if (forgotPasswordBtn) {
        forgotPasswordBtn.addEventListener('click', function () {
            alert(
                'في النسخة الحالية من النظام، يرجى التواصل مع مسؤول النظام لإعادة تعيين كلمة المرور من خلال لوحة التحكم.'
            );
        });
    }

    // ========= تسجيل الدخول =========

    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const username = (loginUsernameInput.value || '').trim();
            const password = (loginPasswordInput.value || '').trim();

            if (!username || !password) {
                showLoginError('يرجى إدخال اسم المستخدم وكلمة المرور.');
                return;
            }

            const users = loadUsersList();

            if (!users.length) {
                showLoginError('لا توجد بيانات مستخدمين مسجلة. يرجى إنشاء حساب جديد أولاً.');
                return;
            }

            const user = users.find(
                u =>
                    (u.username || '').toLowerCase() === username.toLowerCase() &&
                    (u.password || '') === password
            );

            if (!user) {
                showLoginError('اسم المستخدم أو كلمة المرور غير صحيحة.');
                return;
            }

            if (user.isActive === false) {
                showLoginError('هذا المستخدم غير مفعل.');
                return;
            }

            // حفظ المستخدم الحالي في localStorage لاستخدامه داخل النظام
            localStorage.setItem('currentUser', JSON.stringify(user));

            // تخزين حالة "تذكرني"
            try {
                if (rememberMeCheckbox && rememberMeCheckbox.checked) {
                    const remembered = {
                        username: username,
                        rememberMe: true
                    };
                    localStorage.setItem('rememberedLogin', JSON.stringify(remembered));
                } else {
                    localStorage.removeItem('rememberedLogin');
                }
            } catch (e) {
                // تجاهل
            }

            showLoginSuccess('تم تسجيل الدخول بنجاح، يتم تحويلك للصفحة الرئيسية...');

            setTimeout(() => {
                window.location.href = 'home.html';
            }, 700);
        });
    }
});
