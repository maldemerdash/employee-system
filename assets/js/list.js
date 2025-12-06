// assets/js/list.js
// إدارة: الإدارات + الأقسام + المسميات الوظيفية + مستخدمي النظام
// مع ربط المدراء الحقيقيين من employeesList في localStorage
// + تجميع المسميات الوظيفية حسب الأقسام
// + عرض بيانات الموظف عند الضغط على اسمه
// + قراءة وكتابة المستخدمين من نفس usersList المستخدم في صفحة login

document.addEventListener("DOMContentLoaded", function () {
    // =======================
    // 1) قراءة الموظفين الحقيقيين من localStorage
    // =======================

    let employeesList = [];
    try {
        employeesList = JSON.parse(localStorage.getItem("employeesList") || "[]");
        if (!Array.isArray(employeesList)) employeesList = [];
    } catch (e) {
        employeesList = [];
    }

    function findEmployeeByNumber(empNo) {
        return employeesList.find(emp => emp.employeeNumber === empNo) || null;
    }

    // =======================
    // 2) مراجع عناصر لوحة التحكم
    // =======================

    // الإدارات
    const addDeptBtn        = document.getElementById("add-dept-btn");
    const departmentsListUL = document.getElementById("departments-list");

    // الأقسام
    const addSectionBtn   = document.getElementById("add-section-btn");
    const sectionsListUL  = document.getElementById("sections-list");

    // المسميات الوظيفية
    const addJobBtn   = document.getElementById("add-job-btn");
    const jobsListUL  = document.getElementById("jobs-list");

    // كرت المستخدمين
    const usersListUL       = document.getElementById("users-list");
    const addUserBtn        = document.getElementById("add-user-btn");

    // مودال الإدارة
    const deptModalOverlay  = document.getElementById("dept-modal");
    const deptModalTitle    = document.getElementById("dept-modal-title");
    const deptNameInput     = document.getElementById("dept-name");
    const deptTypeSelect    = document.getElementById("dept-type");
    const deptManagerSelect = document.getElementById("dept-manager");
    const parentDeptBlock   = document.getElementById("sub-dept-extra");
    const parentDeptSelect  = document.getElementById("parent-dept");
    const deptCancelBtn     = document.getElementById("dept-cancel");
    const deptSaveBtn       = document.getElementById("dept-save");

    // مودال القسم
    const sectionModalOverlay  = document.getElementById("section-modal");
    const sectionModalTitle    = document.getElementById("section-modal-title");
    const sectionNameInput     = document.getElementById("section-name");
    const sectionDeptSelect    = document.getElementById("section-dept");
    const sectionManagerSelect = document.getElementById("section-manager");
    const sectionCancelBtn     = document.getElementById("section-cancel");
    const sectionSaveBtn       = document.getElementById("section-save");

    // مودال المسمى الوظيفي
    const jobModalOverlay  = document.getElementById("job-modal");
    const jobModalTitle    = document.getElementById("job-modal-title");
    const jobNameInput     = document.getElementById("job-name");
    const jobSectionSelect = document.getElementById("job-section");
    const jobCancelBtn     = document.getElementById("job-cancel");
    const jobSaveBtn       = document.getElementById("job-save");

    // مودال المستخدم
    const userModalOverlay  = document.getElementById("user-modal");
    const userModalTitle    = document.getElementById("user-modal-title");
    const userEmployeeSelect= document.getElementById("user-employee");
    const userUsernameInput = document.getElementById("user-username");
    const userEmailInput    = document.getElementById("user-email");
    const userRoleSelect    = document.getElementById("user-role");
    const userPasswordInput = document.getElementById("user-password");
    const userPasswordConfirmInput = document.getElementById("user-password-confirm");
    const userIsActiveCheckbox    = document.getElementById("user-is-active");
    const userCancelBtn     = document.getElementById("user-cancel");
    const userSaveBtn       = document.getElementById("user-save");

    // مودال العرض العام
    const infoModalOverlay = document.getElementById("info-modal");
    const infoModalTitle   = document.getElementById("info-modal-title");
    const infoModalBody    = document.getElementById("info-modal-body");
    const infoModalClose   = document.getElementById("info-close");

    // لو الصفحة لا تحتوي على الكروت الأساسية (إدارات/أقسام/مسميات)، نخرج
    if (
        !addDeptBtn || !departmentsListUL ||
        !addSectionBtn || !sectionsListUL ||
        !addJobBtn || !jobsListUL
    ) {
        return;
    }

    // =======================
    // 3) تحميل / حفظ البيانات من localStorage
    // =======================

    let departmentsData = [];
    let sectionsData    = [];
    let jobsData        = [];

    function loadAllData() {
        try {
            departmentsData = JSON.parse(localStorage.getItem("departmentsData") || "[]");
            if (!Array.isArray(departmentsData)) departmentsData = [];
        } catch (e) {
            departmentsData = [];
        }

        try {
            sectionsData = JSON.parse(localStorage.getItem("sectionsData") || "[]");
            if (!Array.isArray(sectionsData)) sectionsData = [];
        } catch (e) {
            sectionsData = [];
        }

        try {
            jobsData = JSON.parse(localStorage.getItem("jobsData") || "[]");
            if (!Array.isArray(jobsData)) jobsData = [];
        } catch (e) {
            jobsData = [];
        }
    }

    function saveAllData() {
        localStorage.setItem("departmentsData", JSON.stringify(departmentsData));
        localStorage.setItem("sectionsData", JSON.stringify(sectionsData));
        localStorage.setItem("jobsData", JSON.stringify(jobsData));
    }

    // مستخدمو النظام (من نفس مخزن login)
    function loadUsersList() {
        try {
            const raw = localStorage.getItem("usersList");
            const arr = raw ? JSON.parse(raw) : [];
            return Array.isArray(arr) ? arr : [];
        } catch (e) {
            return [];
        }
    }

    function saveUsersList(list) {
        localStorage.setItem("usersList", JSON.stringify(list || []));
    }

    loadAllData();

    // خريطة لربط (id الإدارة) بالرقم التسلسلي المعروض
    let deptSequenceMap = {};

    // =======================
    // 4) تعبئة القوائم (مدراء + إدارات + أقسام) للمودالات
    // =======================

    function fillManagersSelect(selectElement) {
        if (!selectElement) return;

        while (selectElement.options.length > 1) {
            selectElement.remove(1);
        }

        if (!employeesList.length) return;

        const sorted = [...employeesList].sort((a, b) => {
            const nameA = (a.employeeNameFull || "").toString();
            const nameB = (b.employeeNameFull || "").toString();
            return nameA.localeCompare(nameB, "ar");
        });

        sorted.forEach(emp => {
            const opt = document.createElement("option");
            const jobTitle = emp.jobTitle ? ` – ${emp.jobTitle}` : "";
            opt.value = emp.employeeNumber;
            opt.textContent = `${emp.employeeNameFull || "بدون اسم"}${jobTitle}`;
            selectElement.appendChild(opt);
        });
    }

    function fillParentDepartmentsSelect() {
        if (!parentDeptSelect) return;

        while (parentDeptSelect.options.length > 1) {
            parentDeptSelect.remove(1);
        }

        const mains = departmentsData.filter(d => d.type === "main");

        mains.forEach(d => {
            const opt = document.createElement("option");
            opt.value = d.id;
            opt.textContent = d.name;
            parentDeptSelect.appendChild(opt);
        });
    }

    function fillSectionDeptSelect() {
        if (!sectionDeptSelect) return;

        while (sectionDeptSelect.options.length > 1) {
            sectionDeptSelect.remove(1);
        }

        departmentsData.forEach(d => {
            const opt = document.createElement("option");
            opt.value = d.id;
            const typeLabel = d.type === "main" ? "رئيسية" : "فرعية";
            opt.textContent = `${d.name} (${typeLabel})`;
            sectionDeptSelect.appendChild(opt);
        });
    }

    function fillJobSectionSelect() {
        if (!jobSectionSelect) return;

        while (jobSectionSelect.options.length > 1) {
            jobSectionSelect.remove(1);
        }

        sectionsData.forEach(sec => {
            const dept = sec.deptId ? departmentsData.find(d => d.id === sec.deptId) : null;
            const deptLabel = dept ? ` – ${dept.name}` : "";
            const opt = document.createElement("option");
            opt.value = sec.id;
            opt.textContent = `${sec.name}${deptLabel}`;
            jobSectionSelect.appendChild(opt);
        });
    }

    function fillUserEmployeesSelect() {
        if (!userEmployeeSelect) return;

        userEmployeeSelect.innerHTML = '<option value="">— اختيار الموظف —</option>';

        employeesList.forEach(emp => {
            const opt = document.createElement("option");
            const empName =
                emp.employeeNameFull ||
                (emp.firstName ? emp.firstName + " " + (emp.familyName || "") : "موظف بدون اسم");
            const empNumber = emp.employeeNumber || "";

            opt.value = empNumber || empName;
            opt.textContent = empNumber ? (empName + " - " + empNumber) : empName;
            opt.dataset.employeeName = empName;
            opt.dataset.employeeNumber = empNumber;

            userEmployeeSelect.appendChild(opt);
        });
    }

    // =======================
    // 5) ترتيب الإدارات وبناء خريطة الترقيم
    // =======================

    function computeOrderedDepartments() {
        const mains = departmentsData.filter(d => d.type === "main");
        const subs  = departmentsData.filter(d => d.type === "sub");

        const ordered = [];
        deptSequenceMap = {};

        let mainCounter = 0;

        mains.forEach(main => {
            mainCounter++;
            const mainSeq = String(mainCounter); // 1,2,3...
            deptSequenceMap[main.id] = mainSeq;
            ordered.push(main);

            let subCounter = 0;
            subs.forEach(sub => {
                if (sub.parentDeptId === main.id) {
                    subCounter++;
                    const subSeq = String(subCounter).padStart(2, "0") + "-" + mainSeq; // 01-1, 02-1,...
                    deptSequenceMap[sub.id] = subSeq;
                    ordered.push(sub);
                }
            });
        });

        const orphanSubs = subs.filter(
            s => !mains.some(m => m.id === s.parentDeptId)
        );

        if (orphanSubs.length) {
            let orphanCounter = 0;
            orphanSubs.forEach(sub => {
                orphanCounter++;
                const code = String(orphanCounter).padStart(2, "0") + "-?";
                deptSequenceMap[sub.id] = code;
                ordered.push(sub);
            });
        }

        return ordered;
    }

    // =======================
    // 6) رسم الإدارات
    // =======================

    function renderDepartments() {
        departmentsListUL.innerHTML = "";

        if (!departmentsData.length) {
            const li = document.createElement("li");
            li.innerHTML = `<span class="item-meta">لا توجد إدارات مضافة حتى الآن.</span>`;
            departmentsListUL.appendChild(li);
            return;
        }

        const ordered = computeOrderedDepartments();

        ordered.forEach(dept => {
            const li = document.createElement("li");
            li.classList.add("dept-item");

            const deptCode = deptSequenceMap[dept.id] || "";

            const employee = dept.managerEmpNo ? findEmployeeByNumber(dept.managerEmpNo) : null;
            const managerName = employee ? (employee.employeeNameFull || "") : "لم يتم تحديده";
            const managerJob  = employee && employee.jobTitle ? ` (${employee.jobTitle})` : "";
            const managerText = `المدير المباشر: ${managerName}${managerJob}`;

            const typeLabel  = dept.type === "main" ? "رئيسية" : "فرعية";
            const badgeClass = dept.type === "main" ? "badge-main" : "badge-sub";

            li.innerHTML = `
                <div class="item-header-row">
                    <span class="item-code">${deptCode}</span>
                    <span class="item-name">${dept.name}</span>
                    <span class="badge ${badgeClass}">إدارة ${typeLabel}</span>
                    <div class="item-actions">
                        <button type="button" class="icon-btn" data-action="view-dept" data-id="${dept.id}" title="عرض">
                            <i class="fa-solid fa-eye"></i>
                        </button>
                        <button type="button" class="icon-btn" data-action="edit-dept" data-id="${dept.id}" title="تعديل">
                            <i class="fa-solid fa-pen-to-square"></i>
                        </button>
                        <button type="button" class="icon-btn icon-btn-danger" data-action="delete-dept" data-id="${dept.id}" title="حذف">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="item-meta">
                    ${managerText}
                </div>
            `;

            departmentsListUL.appendChild(li);
        });
    }

    // =======================
    // 7) رسم الأقسام
    // =======================

    function renderSections() {
        sectionsListUL.innerHTML = "";

        if (!sectionsData.length || !departmentsData.length) {
            const li = document.createElement("li");
            li.innerHTML = `<span class="item-meta">لا توجد أقسام مضافة حتى الآن.</span>`;
            sectionsListUL.appendChild(li);
            return;
        }

        const ordered = computeOrderedDepartments();
        let hasAnySections = false;
        const usedSectionIds = new Set();

        ordered.forEach(dept => {
            const relatedSections = sectionsData.filter(sec => sec.deptId === dept.id);

            if (!relatedSections.length) return;

            hasAnySections = true;

            const deptCode = deptSequenceMap[dept.id] || "";
            const deptName = dept.name;

            const headerLi = document.createElement("li");
            headerLi.classList.add("section-group-header");
            headerLi.innerHTML = `
                <div class="item-header-row">
                    <span class="item-code">${deptCode}</span>
                    <span class="item-name">
                        الأقسام التي تتبع إدارة:
                        <span class="entity-highlight">${deptName}</span>
                    </span>
                </div>
            `;
            sectionsListUL.appendChild(headerLi);

            relatedSections.forEach((sec, index) => {
                usedSectionIds.add(sec.id);

                const li = document.createElement("li");
                li.classList.add("dept-item");

                const secSeqNumber = String(index + 1).padStart(3, "0");
                const secCode      = `${secSeqNumber}-${deptCode || "?"}`;

                const employee = sec.managerEmpNo ? findEmployeeByNumber(sec.managerEmpNo) : null;
                const managerName = employee ? (employee.employeeNameFull || "") : "لم يتم تحديده";
                const managerJob  = employee && employee.jobTitle ? ` (${employee.jobTitle})` : "";
                const managerText = `المدير المباشر للقسم: ${managerName}${managerJob}`;

                li.innerHTML = `
                    <div class="item-header-row">
                        <span class="item-code">${secCode}</span>
                        <span class="item-name">${sec.name}</span>
                        <div class="item-actions">
                            <button type="button" class="icon-btn" data-action="view-section" data-id="${sec.id}" title="عرض">
                                <i class="fa-solid fa-eye"></i>
                            </button>
                            <button type="button" class="icon-btn" data-action="edit-section" data-id="${sec.id}" title="تعديل">
                                <i class="fa-solid fa-pen-to-square"></i>
                            </button>
                            <button type="button" class="icon-btn icon-btn-danger" data-action="delete-section" data-id="${sec.id}" title="حذف">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    </div>
                    <div class="item-meta">
                        ${managerText}
                    </div>
                `;

                sectionsListUL.appendChild(li);
            });
        });

        const orphanSections = sectionsData.filter(sec => !usedSectionIds.has(sec.id));

        if (orphanSections.length) {
            hasAnySections = true;

            const headerLi = document.createElement("li");
            headerLi.classList.add("section-group-header");
            headerLi.innerHTML = `
                <div class="item-header-row">
                    <span class="item-code">??</span>
                    <span class="item-name">أقسام لا تتبع إدارة معروفة</span>
                </div>
            `;
            sectionsListUL.appendChild(headerLi);

            orphanSections.forEach((sec, index) => {
                const li = document.createElement("li");
                li.classList.add("dept-item");

                const secSeqNumber = String(index + 1).padStart(3, "0");
                const secCode = `${secSeqNumber}-??`;

                const employee = sec.managerEmpNo ? findEmployeeByNumber(sec.managerEmpNo) : null;
                const managerName = employee ? (employee.employeeNameFull || "") : "لم يتم تحديده";
                const managerJob  = employee && employee.jobTitle ? ` (${employee.jobTitle})` : "";
                const managerText = `المدير المباشر للقسم: ${managerName}${managerJob}`;

                li.innerHTML = `
                    <div class="item-header-row">
                        <span class="item-code">${secCode}</span>
                        <span class="item-name">${sec.name}</span>
                        <div class="item-actions">
                            <button type="button" class="icon-btn" data-action="view-section" data-id="${sec.id}" title="عرض">
                                <i class="fa-solid fa-eye"></i>
                            </button>
                            <button type="button" class="icon-btn" data-action="edit-section" data-id="${sec.id}" title="تعديل">
                                <i class="fa-solid fa-pen-to-square"></i>
                            </button>
                            <button type="button" class="icon-btn icon-btn-danger" data-action="delete-section" data-id="${sec.id}" title="حذف">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    </div>
                    <div class="item-meta">
                        ${managerText}
                    </div>
                `;
                sectionsListUL.appendChild(li);
            });
        }

        if (!hasAnySections) {
            const li = document.createElement("li");
            li.innerHTML = `<span class="item-meta">لا توجد أقسام مضافة حتى الآن.</span>`;
            sectionsListUL.appendChild(li);
        }
    }

    // =======================
    // 8) رسم المسميات الوظيفية
    // =======================

    function renderJobs() {
        jobsListUL.innerHTML = "";

        if (!jobsData.length || !sectionsData.length) {
            const li = document.createElement("li");
            li.innerHTML = `<span class="item-meta">لا توجد مسميات وظيفية مضافة حتى الآن.</span>`;
            jobsListUL.appendChild(li);
            return;
        }

        let hasAnyJobs = false;
        let globalCounter = 0;

        const orderedDepts = computeOrderedDepartments();

        orderedDepts.forEach(dept => {
            const deptSections = sectionsData.filter(sec => sec.deptId === dept.id);

            deptSections.forEach(sec => {
                const secJobs = jobsData.filter(j => j.sectionId === sec.id);
                if (!secJobs.length) return;

                hasAnyJobs = true;

                const headerLi = document.createElement("li");
                headerLi.classList.add("job-group-header");
                headerLi.innerHTML = `
                    <div class="item-header-row">
                        <span class="item-name">
                            المسميات الوظيفية التي تتبع لقسم:
                            <span class="entity-highlight">${sec.name}</span>
                        </span>
                    </div>
                `;
                jobsListUL.appendChild(headerLi);

                secJobs.forEach(job => {
                    globalCounter++;
                    const jobCode = String(globalCounter).padStart(3, "0");

                    const li = document.createElement("li");
                    li.classList.add("dept-item");

                    li.innerHTML = `
                        <div class="item-header-row">
                            <span class="item-code">${jobCode}</span>
                            <span class="item-name">${job.name}</span>
                            <div class="item-actions">
                                <button type="button" class="icon-btn" data-action="view-job" data-id="${job.id}" title="عرض">
                                    <i class="fa-solid fa-eye"></i>
                                </button>
                                <button type="button" class="icon-btn" data-action="edit-job" data-id="${job.id}" title="تعديل">
                                    <i class="fa-solid fa-pen-to-square"></i>
                                </button>
                                <button type="button" class="icon-btn icon-btn-danger" data-action="delete-job" data-id="${job.id}" title="حذف">
                                    <i class="fa-solid fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    `;

                    jobsListUL.appendChild(li);
                });
            });
        });

        const usedJobIds = new Set(jobsData.filter(j => j.sectionId).map(j => j.id));
        const orphanJobs = jobsData.filter(j => !usedJobIds.has(j.id) || !j.sectionId);

        if (orphanJobs.length) {
            hasAnyJobs = true;

            const headerLi = document.createElement("li");
            headerLi.classList.add("job-group-header");
            headerLi.innerHTML = `
                <div class="item-header-row">
                    <span class="item-name">مسميات وظيفية لا تتبع قسم معروف</span>
                </div>
            `;
            jobsListUL.appendChild(headerLi);

            orphanJobs.forEach(job => {
                globalCounter++;
                const jobCode = String(globalCounter).padStart(3, "0");

                const li = document.createElement("li");
                li.classList.add("dept-item");
                li.innerHTML = `
                    <div class="item-header-row">
                        <span class="item-code">${jobCode}</span>
                        <span class="item-name">${job.name}</span>
                        <div class="item-actions">
                            <button type="button" class="icon-btn" data-action="view-job" data-id="${job.id}" title="عرض">
                                <i class="fa-solid fa-eye"></i>
                            </button>
                            <button type="button" class="icon-btn" data-action="edit-job" data-id="${job.id}" title="تعديل">
                                <i class="fa-solid fa-pen-to-square"></i>
                            </button>
                            <button type="button" class="icon-btn icon-btn-danger" data-action="delete-job" data-id="${job.id}" title="حذف">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `;
                jobsListUL.appendChild(li);
            });
        }

        if (!hasAnyJobs) {
            const li = document.createElement("li");
            li.innerHTML = `<span class="item-meta">لا توجد مسميات وظيفية مضافة حتى الآن.</span>`;
            jobsListUL.appendChild(li);
        }
    }

    // =======================
    // 9) رسم المستخدمين
    // =======================

    function renderUsers() {
        if (!usersListUL) return;

        usersListUL.innerHTML = "";

        const users = loadUsersList();

        if (!users.length) {
            const li = document.createElement("li");
            li.textContent = "لا توجد حسابات مستخدمين مُسجلة حالياً.";
            li.style.fontSize = "12px";
            li.style.color = "#6b7280";
            usersListUL.appendChild(li);
            return;
        }

        users.forEach((user, index) => {
            const li = document.createElement("li");
            li.classList.add("dept-item");
            li.dataset.id = user.id;

            const userCode = `USR-${String(index + 1).padStart(3, "0")}`;

            const employee = user.employeeNumber
                ? findEmployeeByNumber(user.employeeNumber)
                : null;

            const employeeLabel = employee
                ? `<span>الموظف المرتبط: 
                        <button type="button" 
                                class="manager-link" 
                                data-emp-no="${employee.employeeNumber || ""}">
                            ${employee.employeeNameFull || "موظف بدون اسم"}
                        </button>
                    </span>`
                : `<span>لا يوجد موظف مرتبط</span>`;

            const roleText = user.role ? `الدور: ${user.role}` : "";
            const statusText =
                user.isActive === false
                    ? "الحالة: موقوف عن الدخول"
                    : "الحالة: مفعل ويمكنه الدخول للنظام";

            li.innerHTML = `
                <div class="item-header-row">
                    <span class="item-code">${userCode}</span>
                    <span class="item-name">${user.username || ""}</span>
                    <div class="item-actions">
                        <button type="button" class="icon-btn" data-action="view-user" title="عرض">
                            <i class="fa-solid fa-eye"></i>
                        </button>
                        <button type="button" class="icon-btn" data-action="edit-user" title="تعديل">
                            <i class="fa-solid fa-pen-to-square"></i>
                        </button>
                        <button type="button" class="icon-btn icon-btn-danger" data-action="delete-user" title="حذف">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="item-meta">
                    ${employeeLabel}
                    <br>
                    <span>${[roleText, statusText].filter(Boolean).join(" – ")}</span>
                </div>
            `;

            usersListUL.appendChild(li);
        });
    }

    // رسم أولي
    renderDepartments();
    renderSections();
    renderJobs();
    renderUsers();

    // =======================
    // 10) مودال الإدارة
    // =======================

    let deptModalMode = "add";
    let currentDeptId = null;

    function openDeptModal(mode = "add", deptId = null) {
        deptModalMode = mode;
        currentDeptId = deptId;

        fillManagersSelect(deptManagerSelect);
        fillParentDepartmentsSelect();

        if (mode === "add") {
            deptModalTitle.textContent = "إضافة إدارة جديدة";
            deptSaveBtn.textContent    = "إضافة";

            deptNameInput.value      = "";
            deptTypeSelect.value     = "main";
            deptManagerSelect.value  = "";
            parentDeptSelect.value   = "";

            handleDeptTypeChange();
        } else {
            const dept = departmentsData.find(d => d.id === deptId);
            if (!dept) return;

            deptModalTitle.textContent = "تعديل الإدارة";
            deptSaveBtn.textContent    = "تحديث";

            deptNameInput.value      = dept.name || "";
            deptTypeSelect.value     = dept.type || "main";
            deptManagerSelect.value  = dept.managerEmpNo || "";
            parentDeptSelect.value   = dept.parentDeptId || "";

            handleDeptTypeChange();
        }

        deptModalOverlay.style.display = "flex";
    }

    function closeDeptModal() {
        deptModalOverlay.style.display = "none";
        deptModalMode = "add";
        currentDeptId = null;
    }

    function handleDeptTypeChange() {
        const type = deptTypeSelect.value;
        if (type === "sub") {
            parentDeptBlock.style.display = "block";
            parentDeptSelect.value = parentDeptSelect.value || "";
        } else {
            parentDeptBlock.style.display = "none";
            parentDeptSelect.value = "";
        }
    }

    deptTypeSelect.addEventListener("change", handleDeptTypeChange);
    handleDeptTypeChange();

    addDeptBtn.addEventListener("click", () => openDeptModal("add"));
    deptCancelBtn.addEventListener("click", closeDeptModal);
    deptModalOverlay.addEventListener("click", (e) => {
        if (e.target === deptModalOverlay) closeDeptModal();
    });

    function generateId(prefix) {
        return prefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).substring(2, 8);
    }

    deptSaveBtn.addEventListener("click", function () {
        const name   = deptNameInput.value.trim();
        const type   = deptTypeSelect.value;
        const mgrNo  = deptManagerSelect.value || null;
        const parent = parentDeptSelect.value || null;

        if (!name) {
            alert("يرجى كتابة اسم الإدارة");
            deptNameInput.focus();
            return;
        }

        if (type === "sub" && !parent) {
            alert("يرجى اختيار الإدارة الرئيسية للإدارة الفرعية");
            parentDeptSelect.focus();
            return;
        }

        if (deptModalMode === "add") {
            const newDept = {
                id: generateId("dept"),
                name,
                type,
                managerEmpNo: mgrNo,
                parentDeptId: type === "sub" ? parent : null
            };
            departmentsData.push(newDept);
        } else {
            const dept = departmentsData.find(d => d.id === currentDeptId);
            if (!dept) return;
            dept.name         = name;
            dept.type         = type;
            dept.managerEmpNo = mgrNo;
            dept.parentDeptId = (type === "sub" ? parent : null);
        }

        saveAllData();
        renderDepartments();
        renderSections();
        renderJobs();
        closeDeptModal();
    });

    // =======================
    // 11) مودال القسم
    // =======================

    let sectionModalMode = "add";
    let currentSectionId = null;

    function openSectionModal(mode = "add", secId = null) {
        sectionModalMode = mode;
        currentSectionId = secId;

        fillSectionDeptSelect();
        fillManagersSelect(sectionManagerSelect);

        if (mode === "add") {
            sectionModalTitle.textContent = "إضافة قسم جديد";
            sectionSaveBtn.textContent    = "إضافة";

            sectionNameInput.value     = "";
            sectionDeptSelect.value    = "";
            sectionManagerSelect.value = "";
        } else {
            const sec = sectionsData.find(s => s.id === secId);
            if (!sec) return;

            sectionModalTitle.textContent = "تعديل القسم";
            sectionSaveBtn.textContent    = "تحديث";

            sectionNameInput.value     = sec.name || "";
            sectionDeptSelect.value    = sec.deptId || "";
            sectionManagerSelect.value = sec.managerEmpNo || "";
        }

        sectionModalOverlay.style.display = "flex";
    }

    function closeSectionModal() {
        sectionModalOverlay.style.display = "none";
        sectionModalMode = "add";
        currentSectionId = null;
    }

    addSectionBtn.addEventListener("click", () => openSectionModal("add"));
    sectionCancelBtn.addEventListener("click", closeSectionModal);
    sectionModalOverlay.addEventListener("click", (e) => {
        if (e.target === sectionModalOverlay) closeSectionModal();
    });

    sectionSaveBtn.addEventListener("click", function () {
        const name   = sectionNameInput.value.trim();
        const deptId = sectionDeptSelect.value;
        const mgrNo  = sectionManagerSelect.value || null;

        if (!name) {
            alert("يرجى كتابة اسم القسم");
            sectionNameInput.focus();
            return;
        }

        if (!deptId) {
            alert("يرجى اختيار الإدارة التي يتبع لها القسم");
            sectionDeptSelect.focus();
            return;
        }

        if (sectionModalMode === "add") {
            const newSection = {
                id: generateId("sec"),
                name,
                deptId,
                managerEmpNo: mgrNo
            };
            sectionsData.push(newSection);
        } else {
            const sec = sectionsData.find(s => s.id === currentSectionId);
            if (!sec) return;
            sec.name         = name;
            sec.deptId       = deptId;
            sec.managerEmpNo = mgrNo;
        }

        saveAllData();
        renderSections();
        renderJobs();
        closeSectionModal();
    });

    // =======================
    // 12) مودال المسمى الوظيفي
    // =======================

    let jobModalMode = "add";
    let currentJobId = null;

    function openJobModal(mode = "add", jobId = null) {
        jobModalMode = mode;
        currentJobId = jobId;

        fillJobSectionSelect();

        if (mode === "add") {
            jobModalTitle.textContent = "إضافة مسمى وظيفي جديد";
            jobSaveBtn.textContent    = "إضافة";

            jobNameInput.value     = "";
            jobSectionSelect.value = "";
        } else {
            const job = jobsData.find(j => j.id === jobId);
            if (!job) return;

            jobModalTitle.textContent = "تعديل المسمى الوظيفي";
            jobSaveBtn.textContent    = "تحديث";

            jobNameInput.value     = job.name || "";
            jobSectionSelect.value = job.sectionId || "";
        }

        jobModalOverlay.style.display = "flex";
    }

    function closeJobModal() {
        jobModalOverlay.style.display = "none";
        jobModalMode = "add";
        currentJobId = null;
    }

    addJobBtn.addEventListener("click", () => openJobModal("add"));
    jobCancelBtn.addEventListener("click", closeJobModal);
    jobModalOverlay.addEventListener("click", (e) => {
        if (e.target === jobModalOverlay) closeJobModal();
    });

    jobSaveBtn.addEventListener("click", function () {
        const name      = jobNameInput.value.trim();
        const sectionId = jobSectionSelect.value;

        if (!name) {
            alert("يرجى كتابة اسم المسمى الوظيفي");
            jobNameInput.focus();
            return;
        }

        if (!sectionId) {
            alert("يرجى اختيار القسم الذي يتبع له المسمى الوظيفي");
            jobSectionSelect.focus();
            return;
        }

        if (jobModalMode === "add") {
            const newJob = {
                id: generateId("job"),
                name,
                sectionId
            };
            jobsData.push(newJob);
        } else {
            const job = jobsData.find(j => j.id === currentJobId);
            if (!job) return;
            job.name      = name;
            job.sectionId = sectionId;
        }

        saveAllData();
        renderJobs();
        closeJobModal();
    });

    // =======================
    // 13) مودال العرض العام
    // =======================

    function openInfoModal(title, htmlContent) {
        infoModalTitle.textContent = title;
        infoModalBody.innerHTML    = htmlContent;
        infoModalOverlay.style.display = "flex";
    }

    function closeInfoModal() {
        infoModalOverlay.style.display = "none";
        infoModalTitle.textContent = "";
        infoModalBody.innerHTML    = "";
    }

    infoModalClose.addEventListener("click", closeInfoModal);
    infoModalOverlay.addEventListener("click", (e) => {
        if (e.target === infoModalOverlay) closeInfoModal();
    });

    // =======================
    // 14) عرض بيانات موظف عند الضغط على اسمه
    // =======================

    infoModalBody.addEventListener("click", function (e) {
        const btn = e.target.closest(".manager-link");
        if (!btn) return;

        const empNo = btn.getAttribute("data-emp-no");
        if (!empNo) return;

        const emp = findEmployeeByNumber(empNo);
        if (!emp) {
            alert("تعذر العثور على بيانات هذا الموظف.");
            return;
        }

        const html = `
            <p><strong>اسم الموظف:</strong> ${emp.employeeNameFull || "—"}</p>
            <p><strong>رقم الموظف:</strong> ${emp.employeeNumber || "—"}</p>
            <p><strong>رقم الهوية / الإقامة:</strong> ${emp.nationalId || "—"}</p>
            <p><strong>الجنسية:</strong> ${emp.nationality || "—"}</p>
            <p><strong>الإدارة:</strong> ${emp.department || "—"}</p>
            <p><strong>القسم:</strong> ${emp.sectionName || "—"}</p>
            <p><strong>المسمى الوظيفي:</strong> ${emp.jobTitle || "—"}</p>
            <p><strong>رقم الجوال:</strong> ${emp.mobileNumber || "—"}</p>
            <p><strong>الحالة الوظيفية:</strong> ${emp.status || "—"}</p>
            <p><strong>تاريخ التعيين:</strong> ${emp.hireDate || "—"}</p>
            <p><strong>نهاية الإقامة:</strong> ${emp.residencyEnd || "—"}</p>
        `;

        openInfoModal("عرض بيانات الموظف", html);
    });

    // =======================
    // 15) أحداث الإدارات
    // =======================

    departmentsListUL.addEventListener("click", function (e) {
        const btn = e.target.closest("button[data-action]");
        if (!btn) return;

        const action = btn.getAttribute("data-action");
        const id     = btn.getAttribute("data-id");
        if (!id) return;

        const dept = departmentsData.find(d => d.id === id);

        if (action === "view-dept") {
            if (!dept) return;

            const employee = dept.managerEmpNo ? findEmployeeByNumber(dept.managerEmpNo) : null;
            let managerHtml = "لم يحدد";

            if (employee) {
                const nameJob = `${employee.employeeNameFull || ""}${employee.jobTitle ? ` (${employee.jobTitle})` : ""}`;
                const empNo   = employee.employeeNumber || "";
                managerHtml   = `<button type="button" class="manager-link" data-emp-no="${empNo}">${nameJob}</button>`;
            }

            const typeLabel = dept.type === "main" ? "رئيسية" : "فرعية";

            let html = `
                <p><strong>اسم الإدارة:</strong> ${dept.name}</p>
                <p><strong>نوع الإدارة:</strong> إدارة ${typeLabel}</p>
                <p><strong>المدير المباشر:</strong> ${managerHtml}</p>
            `;

            openInfoModal("عرض الإدارة", html);
        }

        if (action === "edit-dept") {
            if (!dept) return;
            openDeptModal("edit", id);
        }

        if (action === "delete-dept") {
            const confirmDel = confirm("هل أنت متأكد من حذف هذه الإدارة؟\nلن يتم حذف الأقسام، لكن ستفقد ارتباطها بهذه الإدارة.");
            if (!confirmDel) return;

            departmentsData = departmentsData.filter(d => d.id !== id);

            sectionsData = sectionsData.map(sec => {
                if (sec.deptId === id) {
                    return { ...sec, deptId: null };
                }
                return sec;
            });

            saveAllData();
            renderDepartments();
            renderSections();
            renderJobs();
        }
    });

    // =======================
    // 16) أحداث الأقسام
    // =======================

    sectionsListUL.addEventListener("click", function (e) {
        const btn = e.target.closest("button[data-action]");
        if (!btn) return;

        const action = btn.getAttribute("data-action");
        const id     = btn.getAttribute("data-id");
        if (!id) return;

        const sec = sectionsData.find(s => s.id === id);

        if (action === "view-section") {
            if (!sec) return;

            const dept = sec.deptId ? departmentsData.find(d => d.id === sec.deptId) : null;
            const deptName = dept ? dept.name : "إدارة غير معروفة";

            const employee = sec.managerEmpNo ? findEmployeeByNumber(sec.managerEmpNo) : null;
            let managerHtml = "لم يحدد";

            if (employee) {
                const nameJob = `${employee.employeeNameFull || ""}${employee.jobTitle ? ` (${employee.jobTitle})` : ""}`;
                const empNo   = employee.employeeNumber || "";
                managerHtml   = `<button type="button" class="manager-link" data-emp-no="${empNo}">${nameJob}</button>`;
            }

            let html = `
                <p><strong>اسم القسم:</strong> ${sec.name}</p>
                <p><strong>يتبع الإدارة:</strong> ${deptName}</p>
                <p><strong>المدير المباشر للقسم:</strong> ${managerHtml}</p>
            `;

            openInfoModal("عرض القسم", html);
        }

        if (action === "edit-section") {
            if (!sec) return;
            openSectionModal("edit", id);
        }

        if (action === "delete-section") {
            const confirmDel = confirm("هل أنت متأكد من حذف هذا القسم؟");
            if (!confirmDel) return;

            sectionsData = sectionsData.filter(s => s.id !== id);
            saveAllData();
            renderSections();
            renderJobs();
        }
    });

    // =======================
    // 17) أحداث المسميات الوظيفية
    // =======================

    jobsListUL.addEventListener("click", function (e) {
        const btn = e.target.closest("button[data-action]");
        if (!btn) return;

        const action = btn.getAttribute("data-action");
        const id     = btn.getAttribute("data-id");
        if (!id) return;

        const job = jobsData.find(j => j.id === id);

        if (action === "view-job") {
            if (!job) return;

            const sec  = job.sectionId ? sectionsData.find(s => s.id === job.sectionId) : null;
            const dept = sec && sec.deptId ? departmentsData.find(d => d.id === sec.deptId) : null;

            const secName  = sec  ? sec.name  : "قسم غير معروف";
            const deptName = dept ? dept.name : "إدارة غير معروفة";

            let html = `
                <p><strong>اسم المسمى الوظيفي:</strong> ${job.name}</p>
                <p><strong>القسم:</strong> ${secName}</p>
                <p><strong>الإدارة:</strong> ${deptName}</p>
            `;

            openInfoModal("عرض المسمى الوظيفي", html);
        }

        if (action === "edit-job") {
            if (!job) return;
            openJobModal("edit", id);
        }

        if (action === "delete-job") {
            const confirmDel = confirm("هل أنت متأكد من حذف هذا المسمى الوظيفي؟");
            if (!confirmDel) return;

            jobsData = jobsData.filter(j => j.id !== id);
            saveAllData();
            renderJobs();
        }
    });

    // =======================
    // 18) أحداث المستخدمين
    // =======================

    if (usersListUL) {
        usersListUL.addEventListener("click", function (e) {
            // الضغط على اسم الموظف المرتبط بالمستخدم
            const managerBtn = e.target.closest(".manager-link");
            if (managerBtn) {
                const empNo = managerBtn.getAttribute("data-emp-no");
                const emp   = findEmployeeByNumber(empNo);
                if (!emp) {
                    alert("تعذر العثور على بيانات هذا الموظف.");
                    return;
                }

                const html = `
                    <p><strong>اسم الموظف:</strong> ${emp.employeeNameFull || "—"}</p>
                    <p><strong>رقم الموظف:</strong> ${emp.employeeNumber || "—"}</p>
                    <p><strong>المسمى الوظيفي:</strong> ${emp.jobTitle || "—"}</p>
                    <p><strong>الإدارة:</strong> ${emp.department || "—"}</p>
                    <p><strong>القسم:</strong> ${emp.sectionName || "—"}</p>
                `;
                openInfoModal("عرض بيانات الموظف", html);
                return;
            }

            const btn = e.target.closest("button[data-action]");
            if (!btn) return;

            const action = btn.getAttribute("data-action");
            const li     = btn.closest("li");
            const id     = li ? li.dataset.id : null;
            if (!id) return;

            const users = loadUsersList();
            const user  = users.find(u => String(u.id) === String(id));

            if (action === "view-user") {
                if (!user) return;
                const html = `
                    <p><strong>اسم المستخدم:</strong> ${user.username || "—"}</p>
                    <p><strong>البريد الإلكتروني:</strong> ${user.email || "—"}</p>
                    <p><strong>الدور:</strong> ${user.role || "—"}</p>
                    <p><strong>الحالة:</strong> ${user.isActive === false ? "موقوف عن الدخول" : "مفعل"}</p>
                    <p><strong>الموظف المرتبط:</strong> ${user.employeeName || "—"}</p>
                `;
                openInfoModal("تفاصيل المستخدم", html);
            }

            if (action === "edit-user") {
                if (!user) return;
                openUserModal("edit", id);
            }

            if (action === "delete-user") {
                if (!confirm("هل أنت متأكد من حذف هذا المستخدم؟")) return;

                const updated = users.filter(u => String(u.id) !== String(id));
                saveUsersList(updated);
                renderUsers();
            }
        });
    }

    // =======================
    // 19) فتح / إغلاق مودال المستخدم + حفظ
    // =======================

    let userModalMode = "add";
    let currentUserIdForEdit = null;

    function resetUserForm() {
        if (userEmployeeSelect) userEmployeeSelect.value = "";
        if (userUsernameInput) userUsernameInput.value = "";
        if (userEmailInput)    userEmailInput.value = "";
        if (userRoleSelect)    userRoleSelect.value = "";
        if (userPasswordInput) userPasswordInput.value = "";
        if (userPasswordConfirmInput) userPasswordConfirmInput.value = "";
        if (userIsActiveCheckbox) userIsActiveCheckbox.checked = true;
    }

    function openUserModal(mode = "add", userId = null) {
        if (!userModalOverlay) return;

        userModalMode = mode;
        currentUserIdForEdit = userId;

        fillUserEmployeesSelect();
        resetUserForm();

        if (mode === "add") {
            userModalTitle.textContent = "إضافة مستخدم جديد";
            userSaveBtn.textContent = "إضافة";
        } else {
            userModalTitle.textContent = "تعديل بيانات المستخدم";
            userSaveBtn.textContent = "حفظ التعديلات";

            const users = loadUsersList();
            const user = users.find(u => String(u.id) === String(userId));
            if (user) {
                if (userEmployeeSelect && user.employeeNumber) {
                    const option = Array.from(userEmployeeSelect.options)
                        .find(o => o.dataset.employeeNumber === String(user.employeeNumber));
                    if (option) userEmployeeSelect.value = option.value;
                }

                if (userUsernameInput) userUsernameInput.value = user.username || "";
                if (userEmailInput)    userEmailInput.value    = user.email || "";
                if (userRoleSelect)    userRoleSelect.value    = user.role || "";
                if (userIsActiveCheckbox) userIsActiveCheckbox.checked = user.isActive !== false;
            }
        }

        userModalOverlay.style.display = "flex";
    }

    function closeUserModal() {
        if (!userModalOverlay) return;
        userModalOverlay.style.display = "none";
        currentUserIdForEdit = null;
        userModalMode = "add";
    }

    if (addUserBtn) {
        addUserBtn.addEventListener("click", () => openUserModal("add"));
    }

    if (userCancelBtn) {
        userCancelBtn.addEventListener("click", closeUserModal);
    }

    if (userModalOverlay) {
        userModalOverlay.addEventListener("click", (e) => {
            if (e.target === userModalOverlay) closeUserModal();
        });
    }

    if (userSaveBtn) {
        userSaveBtn.addEventListener("click", () => {
            const username = (userUsernameInput.value || "").trim();
            const email    = (userEmailInput.value || "").trim();
            const role     = (userRoleSelect.value || "").trim();
            const password = (userPasswordInput.value || "").trim();
            const passwordConfirm = (userPasswordConfirmInput.value || "").trim();
            const isActive = userIsActiveCheckbox ? userIsActiveCheckbox.checked : true;

            if (!username) {
                alert("يرجى إدخال اسم المستخدم.");
                userUsernameInput.focus();
                return;
            }

            const users = loadUsersList();
            const existing = users.find(
                u => String(u.id) !== String(currentUserIdForEdit) &&
                     (u.username || "").toLowerCase() === username.toLowerCase()
            );
            if (existing) {
                alert("اسم المستخدم مستخدم مسبقاً، يرجى اختيار اسم آخر.");
                return;
            }

            let employeeName = "";
            let employeeNumber = "";

            if (userEmployeeSelect && userEmployeeSelect.value) {
                const opt = userEmployeeSelect.selectedOptions[0];
                employeeName   = opt.dataset.employeeName || "";
                employeeNumber = opt.dataset.employeeNumber || "";
            }

            if (userModalMode === "add") {
                if (!password) {
                    alert("يرجى إدخال كلمة المرور.");
                    userPasswordInput.focus();
                    return;
                }
                if (!passwordConfirm) {
                    alert("يرجى إدخال تأكيد كلمة المرور.");
                    userPasswordConfirmInput.focus();
                    return;
                }
                if (password !== passwordConfirm) {
                    alert("كلمة المرور وتأكيد كلمة المرور غير متطابقتين.");
                    return;
                }
                if (password.length < 4) {
                    alert("يفضل أن لا تقل كلمة المرور عن 4 أحرف.");
                    return;
                }

                const newUser = {
                    id: Date.now(),
                    username: username,
                    password: password,       // نفس الحقل المستخدم في login
                    email: email,
                    role: role,
                    employeeName: employeeName,
                    employeeNumber: employeeNumber,
                    isActive: isActive,
                    createdAt: new Date().toISOString()
                };

                users.push(newUser);
            } else {
                const user = users.find(u => String(u.id) === String(currentUserIdForEdit));
                if (!user) {
                    alert("تعذر العثور على المستخدم.");
                    return;
                }

                user.username = username;
                user.email    = email;
                user.role     = role;
                user.employeeName   = employeeName;
                user.employeeNumber = employeeNumber;
                user.isActive       = isActive;

                if (password || passwordConfirm) {
                    if (!password) {
                        alert("يرجى إدخال كلمة المرور.");
                        return;
                    }
                    if (!passwordConfirm) {
                        alert("يرجى إدخال تأكيد كلمة المرور.");
                        return;
                    }
                    if (password !== passwordConfirm) {
                        alert("كلمة المرور وتأكيد كلمة المرور غير متطابقتين.");
                        return;
                    }
                    if (password.length < 4) {
                        alert("يفضل أن لا تقل كلمة المرور عن 4 أحرف.");
                        return;
                    }
                    user.password = password;
                }
            }

            saveUsersList(users);
            renderUsers();
            closeUserModal();
        });
    }
});
