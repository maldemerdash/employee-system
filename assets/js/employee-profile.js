// employee-profile.js
// يعرض تفاصيل موظف واحد من employeesList بناءً على employeeNumber في رابط الصفحة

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

    function getQueryParam(name) {
        const params = new URLSearchParams(window.location.search);
        return params.get(name);
    }

    function buildEmployeeName(emp) {
        return emp.employeeNameFull ||
            (emp.firstName ? emp.firstName + " " + (emp.familyName || "") : emp.fullName || "");
    }

    document.addEventListener("DOMContentLoaded", function () {
        const employees = loadEmployeesList();
        const empNo = getQueryParam("employeeNumber");

        const avatarEl = document.getElementById("emp-avatar");
        const nameEl = document.getElementById("emp-name");
        const jobEl = document.getElementById("emp-job");
        const numberEl = document.getElementById("emp-number");
        const statusEl = document.getElementById("emp-status");

        const basicEl = document.getElementById("emp-basic");
        const jobInfoEl = document.getElementById("emp-job-info");
        const contactEl = document.getElementById("emp-contact");
        const notesEl = document.getElementById("emp-notes");

        let emp;

        if (empNo) {
            emp = employees.find(e => String(e.employeeNumber) === String(empNo));
        }

        if (!emp && employees.length) {
            emp = employees[0]; // fallback
        }

        if (!emp) {
            if (nameEl) nameEl.textContent = "لم يتم العثور على بيانات هذا الموظف.";
            return;
        }

        const name = buildEmployeeName(emp);
        const firstLetter = name.trim()[0] || "م";
        const jobTitle = emp.jobTitle || "";
        const dept = emp.department || "";
        const section = emp.sectionName || "";
        const status = emp.status || "نشط";

        if (avatarEl) avatarEl.textContent = firstLetter;
        if (nameEl) nameEl.textContent = name;
        if (jobEl) {
            const parts = [];
            if (jobTitle) parts.push(jobTitle);
            if (section) parts.push("قسم " + section);
            if (dept) parts.push("إدارة " + dept);
            jobEl.textContent = parts.join(" - ");
        }
        if (numberEl) numberEl.textContent = "رقم الموظف: " + (emp.employeeNumber || "-");
        if (statusEl) statusEl.textContent = "الحالة: " + status;

        function addField(container, label, value) {
            if (!container) return;
            const row = document.createElement("div");
            row.className = "employee-fields-row";

            const labelDiv = document.createElement("div");
            labelDiv.className = "employee-field-label";
            labelDiv.textContent = label;

            const valueDiv = document.createElement("div");
            valueDiv.className = "employee-field-value";
            valueDiv.textContent = value || "—";

            row.appendChild(labelDiv);
            row.appendChild(valueDiv);
            container.appendChild(row);
        }

        addField(basicEl, "الاسم الكامل", name);
        addField(basicEl, "رقم الهوية / الإقامة", emp.nationalId || emp.idNumber || "");
        addField(basicEl, "الجنسية", emp.nationality || "");
        addField(basicEl, "تاريخ الميلاد", emp.birthDate || "");

        addField(jobInfoEl, "المسمى الوظيفي", jobTitle);
        addField(jobInfoEl, "الإدارة", dept);
        addField(jobInfoEl, "القسم", section);
        addField(jobInfoEl, "تاريخ التعيين", emp.hireDate || "");
        addField(jobInfoEl, "نوع العقد", emp.contractType || "");
        addField(jobInfoEl, "الراتب الأساسي", emp.basicSalary || "");

        addField(contactEl, "رقم الجوال", emp.mobileNumber || emp.phone || "");
        addField(contactEl, "البريد الإلكتروني", emp.email || "");
        addField(contactEl, "العنوان", emp.address || "");

        addField(notesEl, "ملاحظات إدارية", emp.adminNotes || "");
        addField(notesEl, "ملاحظات الموارد البشرية", emp.hrNotes || "");
    });
})();
