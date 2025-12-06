// assets/js/employees.js
// صفحة: قائمة الموظفين

(function () {
    "use strict";

    function loadEmployeesList() {
        try {
            const raw = localStorage.getItem("employeesList") || "[]";
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }

    const employeesList = loadEmployeesList();

    document.addEventListener("DOMContentLoaded", function () {
        const tbody               = document.getElementById("employees-table-body");
        const emptyEl             = document.getElementById("employees-empty");
        const searchInput         = document.getElementById("employeeSearch");
        const deptFilter          = document.getElementById("employeeDeptFilter");
        const statusFilter        = document.getElementById("employeeStatusFilter");
        const exportBtn           = document.getElementById("employeesExportBtn");
        const totalLabel          = document.getElementById("employees-total-label");
        const filteredLabel       = document.getElementById("employees-filtered-label");
        const sortableHeaders     = document.querySelectorAll(".employees-table th.sortable");

        // نحتفظ بآخر قائمة بعد الفلترة لأغراض التصدير
        let lastFilteredEmployees = [];

        // حالة الترتيب الحالية
        let currentSortKey = "empNo";   // empNo, name, dept, section, job, status
        let currentSortDir = "asc";     // asc أو desc

        function buildEmployeeName(emp) {
            return emp.employeeNameFull ||
                (emp.firstName ? emp.firstName + " " + (emp.familyName || "") : emp.fullName || "");
        }

        function getNormalizedStatus(emp) {
            const statusText = (emp.status || "نشط").toString();
            // نعتبر أي حالة تحتوي على هذه الكلمات "غير نشط"
            const inactiveRegex = /موقوف|مستقيل|منتهي|غير نشط|terminated|inactive/gi;
            const isInactive = inactiveRegex.test(statusText);
            return isInactive ? "inactive" : "active";
        }

        function fillDeptFilter() {
            if (!deptFilter) return;
            const depts = new Set();
            employeesList.forEach(emp => {
                if (emp.department) depts.add(emp.department);
            });
            Array.from(depts)
                .sort((a, b) => String(a).localeCompare(String(b), "ar"))
                .forEach(d => {
                    const opt = document.createElement("option");
                    opt.value = d;
                    opt.textContent = d;
                    deptFilter.appendChild(opt);
                });
        }

        function updateCounters(filteredCount) {
            if (totalLabel) {
                totalLabel.textContent = "إجمالي الموظفين: " + (employeesList.length || 0);
            }
            if (filteredLabel) {
                filteredLabel.textContent = "المعروض حالياً: " + (filteredCount || 0);
            }
        }

        function compareEmployees(a, b, key) {
            const getVal = (emp) => {
                switch (key) {
                    case "empNo":
                        return String(emp.employeeNumber || "");
                    case "name":
                        return buildEmployeeName(emp) || "";
                    case "dept":
                        return emp.department || "";
                    case "section":
                        return emp.sectionName || "";
                    case "job":
                        return emp.jobTitle || "";
                    case "status":
                        return emp.status || "";
                    default:
                        return "";
                }
            };

            const va = getVal(a);
            const vb = getVal(b);
            return String(va).localeCompare(String(vb), "ar");
        }

        function renderTable() {
            if (!tbody) return;
            tbody.innerHTML = "";

            const search   = (searchInput?.value || "").trim().toLowerCase();
            const deptVal  = deptFilter?.value || "";
            const statusVal = statusFilter?.value || "";

            const filtered = employeesList.filter(emp => {
                const name      = buildEmployeeName(emp);
                const empNo     = emp.employeeNumber || "";
                const deptName  = emp.department || "";
                const normStatus = getNormalizedStatus(emp);

                let ok = true;

                if (search) {
                    const combined = (name + " " + empNo).toLowerCase();
                    if (!combined.includes(search)) ok = false;
                }

                if (deptVal && deptName !== deptVal) {
                    ok = false;
                }

                if (statusVal && normStatus !== statusVal) {
                    ok = false;
                }

                return ok;
            });

            // حفظ القائمة المفلترة
            lastFilteredEmployees = filtered.slice();

            if (!filtered.length) {
                if (emptyEl) emptyEl.style.display = "block";
                updateCounters(0);
                return;
            } else if (emptyEl) {
                emptyEl.style.display = "none";
            }

            // الترتيب
            const sorted = filtered.slice().sort((a, b) => {
                const base = compareEmployees(a, b, currentSortKey);
                return currentSortDir === "asc" ? base : -base;
            });

            // تحديث العدّادات
            updateCounters(sorted.length);

            // رسم الصفوف
            sorted.forEach(emp => {
                const tr = document.createElement("tr");

                const empNo    = emp.employeeNumber || "";
                const name     = buildEmployeeName(emp);
                const deptName = emp.department || "";
                const section  = emp.sectionName || "";
                const job      = emp.jobTitle || "";
                const status   = emp.status || "نشط";

                const normStatus = getNormalizedStatus(emp);
                const isActive = normStatus === "active";

                tr.innerHTML = `
                    <td>${empNo}</td>
                    <td>${name}</td>
                    <td>${deptName}</td>
                    <td>${section}</td>
                    <td>${job}</td>
                    <td>
                        <span class="employee-status ${isActive ? "employee-status--active" : "employee-status--inactive"}">
                            ${status}
                        </span>
                    </td>
                    <td>
                        <button type="button"
                                class="employee-details-btn"
                                data-emp-no="${empNo}">
                            فتح
                        </button>
                    </td>
                    <td>
                        <button type="button"
                                class="employee-edit-btn"
                                data-emp-no="${empNo}">
                            تعديل
                        </button>
                    </td>
                `;

                tbody.appendChild(tr);
            });
        }

        // أحداث الفلاتر والبحث
        if (searchInput) {
            searchInput.addEventListener("input", renderTable);
        }
        if (deptFilter) {
            deptFilter.addEventListener("change", renderTable);
        }
        if (statusFilter) {
            statusFilter.addEventListener("change", renderTable);
        }

        // أحداث الجدول (فتح / تعديل)
        if (tbody) {
            tbody.addEventListener("click", function (e) {
                const detailsBtn = e.target.closest(".employee-details-btn");
                const editBtn    = e.target.closest(".employee-edit-btn");

                if (detailsBtn) {
                    const empNo = detailsBtn.dataset.empNo || "";
                    const url = empNo
                        ? `employee-profile.html?employeeNumber=${encodeURIComponent(empNo)}`
                        : "employee-profile.html";
                    window.location.href = url;
                    return;
                }

                if (editBtn) {
                    const empNo = editBtn.dataset.empNo || "";
                    const url = empNo
                        ? `employee-add.html?employeeNumber=${encodeURIComponent(empNo)}&mode=edit`
                        : "employee-add.html";
                    window.location.href = url;
                    return;
                }
            });
        }

        // الترتيب عند الضغط على رأس العمود
        if (sortableHeaders && sortableHeaders.length) {
            sortableHeaders.forEach(th => {
                th.addEventListener("click", function () {
                    const key = th.getAttribute("data-sort-key");
                    if (!key) return;

                    if (currentSortKey === key) {
                        // قلب اتجاه الترتيب
                        currentSortDir = currentSortDir === "asc" ? "desc" : "asc";
                    } else {
                        currentSortKey = key;
                        currentSortDir = "asc";
                    }

                    // تحديث مؤشر الترتيب على الرؤوس
                    sortableHeaders.forEach(h => {
                        if (h === th) {
                            h.setAttribute("data-sort-dir", currentSortDir);
                        } else {
                            h.removeAttribute("data-sort-dir");
                        }
                    });

                    renderTable();
                });
            });
        }

        // تصدير إلى CSV (القائمة المفلترة الحالية)
        if (exportBtn) {
            exportBtn.addEventListener("click", function () {
                const rows = [];
                // العناوين
                rows.push([
                    "رقم الموظف",
                    "اسم الموظف",
                    "الإدارة",
                    "القسم",
                    "المسمى الوظيفي",
                    "الحالة"
                ]);

                const source = lastFilteredEmployees.length ? lastFilteredEmployees : employeesList;

                source.forEach(emp => {
                    rows.push([
                        emp.employeeNumber || "",
                        buildEmployeeName(emp) || "",
                        emp.department || "",
                        emp.sectionName || "",
                        emp.jobTitle || "",
                        emp.status || "نشط"
                    ]);
                });

                const csv = rows
                    .map(row =>
                        row
                            .map(val => {
                                const s = (val == null ? "" : String(val)).replace(/"/g, '""');
                                return `"${s}"`;
                            })
                            .join(",")
                    )
                    .join("\r\n");

                const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "employees-export.csv";
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            });
        }

        // تعبئة الفلتر + تشغيل أولي
        fillDeptFilter();
        updateCounters(0);
        renderTable();
    });
})();
