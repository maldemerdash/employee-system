// assets/js/home.js
// الصفحة الرئيسية لنظام إدارة الموظفين

document.addEventListener("DOMContentLoaded", function () {
    // =========================================
    // 1) قراءة الموظفين من localStorage
    // =========================================
    let employeesList = [];
    try {
        employeesList = JSON.parse(localStorage.getItem("employeesList") || "[]");
        if (!Array.isArray(employeesList)) employeesList = [];
    } catch (e) {
        employeesList = [];
    }

    // =========================================
    // 2) عناصر الواجهة
    // =========================================

    // كروت الإحصائيات
    const totalEmployeesCountEl = document.getElementById("total-employees-count");
    const nearExpCountEl        = document.getElementById("near-exp-count");
    const expiredCountEl        = document.getElementById("expired-count");

    const employeesCard = document.getElementById("employees-card");
    const nearExpCard   = document.getElementById("near-exp-card");
    const expiredCard   = document.getElementById("expired-card");

    // لوحة الفلتر المختصر للهويات
    const docsShortListEl = document.getElementById("docs-short-list");
    const docsFilterBtns  = document.querySelectorAll(".docs-filter-btn");

    // مودال الهويات
    const docsModalOverlay = document.getElementById("docs-modal");
    const docsModalTitle   = document.getElementById("docs-modal-title");
    const docsModalBody    = document.getElementById("docs-modal-body");
    const docsModalClose   = document.getElementById("docs-modal-close");
    const docsListEl       = document.getElementById("docs-list");

    // قائمة الموظفين المختصرة
    const employeesShortcutList = document.getElementById("employees-shortcut-list");
    const employeesEmptyMsg     = document.getElementById("employees-empty-msg");

    // عنصر "إضافة موظف جديد" في آخر العمليات
    const addEmployeeActivity = document.querySelector(".activity-add-employee");

    // =========================================
    // 3) تجهيز بيانات الهويات حسب الأيام المتبقية
    // =========================================

    const ONE_DAY = 24 * 60 * 60 * 1000;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const docs90 = [];
    const docs60 = [];
    const docs30 = [];
    const docsExpired = [];

    function parseDate(str) {
        if (!str) return null;
        // نحاول قراءة التاريخ كما هو (يفضل أن يكون بصيغة YYYY-MM-DD)
        const d = new Date(str);
        if (isNaN(d.getTime())) return null;
        d.setHours(0, 0, 0, 0);
        return d;
    }

    employeesList.forEach(emp => {
        const endStr = emp.residencyEnd || emp.residencyExpiry || "";
        const endDate = parseDate(endStr);
        if (!endDate) return;

        const diffDays = Math.round((endDate.getTime() - today.getTime()) / ONE_DAY);

        const docRecord = {
            employeeName: emp.employeeNameFull || "—",
            employeeNumber: emp.employeeNumber || "",
            nationalId: emp.nationalId || "",
            residencyEnd: endStr,
            daysLeft: diffDays
        };

        if (diffDays < 0) {
            docsExpired.push(docRecord);
        } else if (diffDays <= 30) {
            docs30.push(docRecord);
        } else if (diffDays <= 60) {
            docs60.push(docRecord);
        } else if (diffDays <= 90) {
            docs90.push(docRecord);
        }
    });

    // أقرب فئة للإنذار (خلال 30 يوم)
    const docsNearExpiry = docs30;
    const docsExpiredAll = docsExpired;

    // =========================================
    // 4) تعبئة كروت الإحصائيات
    // =========================================

    if (totalEmployeesCountEl) totalEmployeesCountEl.textContent = employeesList.length.toString();
    if (nearExpCountEl)        nearExpCountEl.textContent        = docsNearExpiry.length.toString();
    if (expiredCountEl)        expiredCountEl.textContent        = docsExpiredAll.length.toString();

    // كرت إجمالي الموظفين → يفتح صفحة قائمة الموظفين
    if (employeesCard) {
        employeesCard.addEventListener("click", function () {
            window.location.href = "employees.html";
        });
    }

    // =========================================
    // 5) مودال تفاصيل الهويات (فتح الكروت)
    // =========================================

    function renderDocsList(list) {
        if (!docsListEl) return;

        docsListEl.innerHTML = "";

        if (!list.length) {
            const li = document.createElement("li");
            li.className = "doc-item";
            li.textContent = "لا توجد سجلات في هذه الفئة حالياً.";
            docsListEl.appendChild(li);
            return;
        }

        list
            .slice()
            .sort((a, b) => (a.daysLeft || 0) - (b.daysLeft || 0))
            .forEach(doc => {
                const li = document.createElement("li");
                li.className = "doc-item";

                let daysLabel = "";
                if (doc.daysLeft < 0) {
                    daysLabel = `منتهي منذ ${Math.abs(doc.daysLeft)} يوم`;
                } else if (doc.daysLeft === 0) {
                    daysLabel = "ينتهي اليوم";
                } else {
                    daysLabel = `يتبقى ${doc.daysLeft} يوم`;
                }

                li.innerHTML = `
                    <div class="doc-main-row">
                        <div class="doc-text">
                            <div><strong>${doc.employeeName}</strong> – رقم الموظف: ${doc.employeeNumber || "—"}</div>
                            <div class="doc-sub">
                                رقم الهوية / الإقامة: <span>${doc.nationalId || "—"}</span> ·
                                تاريخ الانتهاء: <span>${doc.residencyEnd || "—"}</span>
                            </div>
                        </div>
                        <div class="doc-meta">
                            <span class="doc-days">${daysLabel}</span>
                            <button type="button" class="doc-open-btn">
                                فتح الملف في صفحته
                            </button>
                        </div>
                    </div>
                `;

                const openBtn = li.querySelector(".doc-open-btn");
                if (openBtn && doc.employeeNumber) {
                    openBtn.addEventListener("click", function () {
                        // فتح صفحة الموظف
                        const empNo = encodeURIComponent(doc.employeeNumber);
                        window.location.href = `employee-profile.html?emp=${empNo}`;
                    });
                }

                docsListEl.appendChild(li);
            });
    }

    function openDocsModal(list, title) {
        if (!docsModalOverlay || !docsModalTitle || !docsModalBody) return;

        docsModalTitle.textContent = title;
        renderDocsList(list);
        docsModalOverlay.style.display = "flex";
    }

    function closeDocsModal() {
        if (!docsModalOverlay) return;
        docsModalOverlay.style.display = "none";
    }

    if (docsModalOverlay && docsModalClose) {
        docsModalClose.addEventListener("click", closeDocsModal);

        docsModalOverlay.addEventListener("click", function (e) {
            if (e.target === docsModalOverlay) {
                closeDocsModal();
            }
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && docsModalOverlay.style.display === "flex") {
                closeDocsModal();
            }
        });
    }

    // ربط الكروت بالمودال
    if (nearExpCard) {
        nearExpCard.addEventListener("click", function () {
            openDocsModal(docsNearExpiry, "الوثائق التي تنتهي خلال 30 يوماً");
        });
    }

    if (expiredCard) {
        expiredCard.addEventListener("click", function () {
            openDocsModal(docsExpiredAll, "الوثائق المنتهية");
        });
    }

    // =========================================
    // 6) لوحة الفلتر المختصر للهويات (90 / 60 / 30 / منتهية)
    // =========================================

    function renderDocsShort(list) {
        if (!docsShortListEl) return;

        docsShortListEl.innerHTML = "";

        if (!list.length) {
            const li = document.createElement("li");
            li.className = "docs-short-item";
            li.textContent = "لا توجد هويات في هذه الفئة.";
            docsShortListEl.appendChild(li);
            return;
        }

        list
            .slice()
            .sort((a, b) => (a.daysLeft || 0) - (b.daysLeft || 0))
            .forEach(doc => {
                const li = document.createElement("li");
                li.className = "docs-short-item";

                let daysLabel = "";
                let daysClass = "docs-short-days";
                if (doc.daysLeft < 0) {
                    daysLabel = `منتهية منذ ${Math.abs(doc.daysLeft)} يوم`;
                    daysClass += " docs-short-days--danger";
                } else if (doc.daysLeft === 0) {
                    daysLabel = "ينتهي اليوم";
                    daysClass += " docs-short-days--danger";
                } else if (doc.daysLeft <= 30) {
                    daysLabel = `يتبقى ${doc.daysLeft} يوم`;
                    daysClass += " docs-short-days--danger";
                } else if (doc.daysLeft <= 60) {
                    daysLabel = `يتبقى ${doc.daysLeft} يوم`;
                    daysClass += " docs-short-days--warn";
                } else {
                    daysLabel = `يتبقى ${doc.daysLeft} يوم`;
                }

                li.innerHTML = `
                    <div class="docs-short-item-header">
                        <span class="docs-short-emp">${doc.employeeName}</span>
                        <span class="${daysClass}">${daysLabel}</span>
                    </div>
                    <div class="docs-short-meta">
                        رقم الموظف: ${doc.employeeNumber || "—"} ·
                        رقم الهوية / الإقامة: ${doc.nationalId || "—"} ·
                        انتهاء: ${doc.residencyEnd || "—"}
                    </div>
                `;

                docsShortListEl.appendChild(li);
            });
    }

    function getListByRange(range) {
        switch (range) {
            case "90":
                return docs90;
            case "60":
                return docs60;
            case "30":
                return docs30;
            case "expired":
                return docsExpiredAll;
            default:
                return [];
        }
    }

    if (docsFilterBtns.length && docsShortListEl) {
        docsFilterBtns.forEach(btn => {
            btn.addEventListener("click", function () {
                docsFilterBtns.forEach(b => b.classList.remove("docs-filter-btn--active"));
                btn.classList.add("docs-filter-btn--active");

                const range = btn.getAttribute("data-range") || "";
                const list = getListByRange(range);
                renderDocsShort(list);
            });
        });

        // عرض افتراضي: 90 يوم
        renderDocsShort(docs90);
    }

    // =========================================
    // 7) قائمة الموظفين المختصرة في أسفل الصفحة
    // =========================================

    if (employeesShortcutList) {
        employeesShortcutList.innerHTML = "";

        if (!employeesList.length) {
            if (employeesEmptyMsg) {
                employeesEmptyMsg.style.display = "block";
            }
        } else {
            if (employeesEmptyMsg) {
                employeesEmptyMsg.style.display = "none";
            }

            const sorted = employeesList
                .slice()
                .sort((a, b) => {
                    const nameA = (a.employeeNameFull || "").toString();
                    const nameB = (b.employeeNameFull || "").toString();
                    return nameA.localeCompare(nameB, "ar");
                })
                .slice(0, 8); // أول 8 موظفين مختصرين

            sorted.forEach(emp => {
                const li = document.createElement("li");
                li.className = "employee-chip";

                const name = emp.employeeNameFull || "—";
                const empNo = emp.employeeNumber || "";
                const jobTitle = emp.jobTitle || "بدون مسمى وظيفي";

                li.innerHTML = `
                    <div class="employee-chip-main">
                        <span class="employee-chip-name">${empNo || "بدون رقم"} - ${name}</span>
                        <span class="employee-chip-meta">${jobTitle}</span>
                    </div>
                    <button type="button" class="employee-open-btn" data-emp-no="${empNo}">
                        فتح
                    </button>
                `;

                const openBtn = li.querySelector(".employee-open-btn");
                if (openBtn && empNo) {
                    openBtn.addEventListener("click", function () {
                        const enc = encodeURIComponent(empNo);
                        window.location.href = `employee-profile.html?emp=${enc}`;
                    });
                }

                employeesShortcutList.appendChild(li);
            });
        }
    }

    // =========================================
    // 8) تفعيل "إضافة موظف جديد" من كرت آخر العمليات
    // =========================================

    if (addEmployeeActivity) {
        addEmployeeActivity.style.cursor = "pointer";
        addEmployeeActivity.addEventListener("click", function () {
            window.location.href = "employee-add.html"; // غيّر الاسم لو مختلف عندك
        });
    }
});
