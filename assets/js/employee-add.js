document.addEventListener('DOMContentLoaded', () => {
    /* ===================== عناصر أساسية ===================== */
    const employeePhotoInput = document.getElementById('employeePhoto');
    const photoPreviewDiv = document.getElementById('photoPreview');

    const nationalIdInput = document.getElementById('nationalId');
    const employeeNumberSpan = document.getElementById('employeeNumber');

    const birthDateInput = document.getElementById('birthDate');
    const ageDisplayInput = document.getElementById('ageDisplay');

    const nationalityHiddenInput = document.getElementById('nationality');
    const nonSaudiSelect = document.getElementById('nonSaudiNationality');
    const nationalityRadios = document.querySelectorAll('input[name="nationalityType"]');

    const idExpiryGregorianInput = document.getElementById('idExpiryGregorian');
    const iqamaExpiryHijriInput = document.getElementById('iqamaExpiryHijri');
    const hijriAdjustSelect = document.getElementById('hijriAdjustSelect');
    const iqamaStatusInput = document.getElementById('iqamaStatus');

    const addPassportBtn = document.getElementById('addPassportBtn');
    const passportsContainer = document.getElementById('passportsContainer');

    // بيانات وظيفية
    const departmentInput = document.getElementById('department');
    const directManagerInput = document.getElementById('directManager');
    const jobTitleInput = document.getElementById('jobTitle');

    const contractTypeSelect = document.getElementById('contractType');
    const contractStartDateInput = document.getElementById('contractStartDate');
    const contractDurationMonthsInput = document.getElementById('contractDurationMonths');
    const contractTotalDurationInput = document.getElementById('contractTotalDuration');
    const contractEndDateInput = document.getElementById('contractEndDate');
    const contractRenewalSelect = document.getElementById('contractRenewalOption');
    const contractNewEndDateInput = document.getElementById('contractNewEndDate');

    const serviceDurationSpan = document.getElementById('serviceDuration');

    // تفاصيل الراتب
    const basicSalaryInput = document.getElementById('basicSalary');
    const housingAllowanceInput = document.getElementById('housingAllowance');
    const transportAllowanceInput = document.getElementById('transportAllowance');
    const otherAllowancesInput = document.getElementById('otherAllowances');
    const applyInsuranceCheckbox = document.getElementById('applyInsurance');
    const insuranceValueWrapper = document.getElementById('insuranceValueWrapper');
    const insuranceValueInput = document.getElementById('insuranceValue');
    const totalSalaryLabel = document.getElementById('totalSalaryLabel');
    const totalSalaryInput = document.getElementById('totalSalary');
    const totalSalaryNote = document.getElementById('totalSalaryNote');
    const totalSalaryTextInput = document.getElementById('totalSalaryText');

    // العمولات
    const commissionStartDateInput = document.getElementById('commissionStartDate');
    const commissionValueInput = document.getElementById('commissionValue');
    const commissionValueTextInput = document.getElementById('commissionValueText');
    const commissionPaidDateInput = document.getElementById('commissionPaidDate');
    const payCommissionBtn = document.getElementById('payCommissionBtn');
    const commissionsTableBody = document.getElementById('commissionsTableBody');

    // مودال العمولة
    const commissionModalOverlay = document.getElementById('commissionModalOverlay');
    const closeCommissionModalBtn = document.getElementById('closeCommissionModal');
    const printCommissionBtn = document.getElementById('printCommissionBtn');
    const confirmCommissionBtn = document.getElementById('confirmCommissionBtn');

    const modalEmployeeNameSpan = document.getElementById('modalEmployeeName');
    const modalEmployeeNumberSpan = document.getElementById('modalEmployeeNumber');
    const modalNationalIdSpan = document.getElementById('modalNationalId');
    const modalNationalitySpan = document.getElementById('modalNationality');
    const modalDepartmentSpan = document.getElementById('modalDepartment');
    const modalJobTitleSpan = document.getElementById('modalJobTitle');
    const modalContractTypeSpan = document.getElementById('modalContractType');
    const modalContractStartSpan = document.getElementById('modalContractStart');
    const modalContractEndSpan = document.getElementById('modalContractEnd');
    const modalServiceDurationSpan = document.getElementById('modalServiceDuration');
    const modalSalaryDetailsSpan = document.getElementById('modalSalaryDetails');
    const modalTotalSalarySpan = document.getElementById('modalTotalSalary');
    const modalTotalSalaryTextSpan = document.getElementById('modalTotalSalaryText');
    const modalCommissionStartSpan = document.getElementById('modalCommissionStart');
    const modalCommissionValueSpan = document.getElementById('modalCommissionValue');
    const modalCommissionTextSpan = document.getElementById('modalCommissionText');

    const employeeForm = document.getElementById('employeeForm');

    // زر حفظ بيانات الموظف (LocalStorage)
    const saveEmployeeBtn = document.getElementById('saveEmployeeBtn');

    // البيانات البنكية
    const bankAccountsContainer = document.getElementById('bankAccountsContainer');
    const addBankAccountBtn = document.getElementById('addBankAccountBtn');

    // تبويبات الأقسام
    const navButtons = document.querySelectorAll('.employee-nav-btn');
    const sections = document.querySelectorAll('.card-section[data-section-id]');

    // بيانات الاتصال
    const mobileNumberInput = document.getElementById('mobileNumber');
    const emergencyMobileInput = document.getElementById('emergencyMobile');
    const homeCountryMobileInput = document.getElementById('homeCountryMobile');
    const emailInput = document.getElementById('email');

    // ملاحظات الموظف
    const employeeNoteInput = document.getElementById('employeeNote');
    const addNoteBtn = document.getElementById('addNoteBtn');
    const notesTableBody = document.getElementById('notesTableBody');
    const currentUserNameInput = document.getElementById('currentUserName');

    // قسم الوثائق
    const documentsContainer = document.getElementById('documentsContainer');
    const addDocumentBtn = document.getElementById('addDocumentBtn');

    // قسم التوثيق
    const biometricConsentCheckbox = document.getElementById('biometricConsentCheckbox');
    const biometricConsentInfoRow = document.getElementById('biometricConsentInfoRow');
    const biometricConsentStatusSpan = document.getElementById('biometricConsentStatus');
    const biometricConsentDateSpan = document.getElementById('biometricConsentDate');
    const biometricConsentFileStatusSpan = document.getElementById('biometricConsentFileStatus');
    const biometricConsentDateTimeInput = document.getElementById('biometricConsentDateTime');

    const biometricConsentModalOverlay = document.getElementById('biometricConsentModalOverlay');
    const closeBiometricConsentModalBtn = document.getElementById('closeBiometricConsentModal');
    const cancelBiometricConsentBtn = document.getElementById('cancelBiometricConsent');
    const confirmBiometricConsentBtn = document.getElementById('confirmBiometricConsent');
    const biometricConsentFileInput = document.getElementById('biometricConsentFile');

    /* ===================== تبويبات الأقسام ===================== */
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.target;

            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            sections.forEach(sec => {
                if (sec.dataset.sectionId === target) {
                    sec.classList.add('active');
                } else {
                    sec.classList.remove('active');
                }
            });
        });
    });

    /* ===================== معاينة صورة ===================== */
    if (employeePhotoInput && photoPreviewDiv) {
        employeePhotoInput.addEventListener('change', () => {
            const file = employeePhotoInput.files[0];
            if (!file) {
                photoPreviewDiv.innerHTML = '<span>صورة الموظف</span>';
                return;
            }
            const reader = new FileReader();
            reader.onload = function (e) {
                photoPreviewDiv.innerHTML = '';
                const img = document.createElement('img');
                img.src = e.target.result;
                photoPreviewDiv.appendChild(img);
            };
            reader.readAsDataURL(file);
        });
    }

    /* ===================== رقم الموظف ===================== */
    function updateEmployeeNumber() {
        const idVal = (nationalIdInput?.value || '').trim();

        if (idVal.length < 2) {
            employeeNumberSpan.textContent = '—';
            return;
        }

        const last2Id = idVal.slice(-2);

        let last2Mobile = '00';
        if (mobileNumberInput && mobileNumberInput.value) {
            const mobileDigits = mobileNumberInput.value.replace(/[^0-9]/g, '');
            if (mobileDigits.length >= 2) {
                last2Mobile = mobileDigits.slice(-2);
            }
        }

        let counter = parseInt(localStorage.getItem('employeeCounter') || '1', 10);
        if (!counter || counter < 1) counter = 1;
        const formattedCounter = String(counter).padStart(3, '0');

        employeeNumberSpan.textContent = `${last2Id}-${last2Mobile}-${formattedCounter}`;
    }

    function incrementEmployeeCounter() {
        let counter = parseInt(localStorage.getItem('employeeCounter') || '1', 10);
        if (!counter || counter < 1) counter = 1;
        else counter += 1;
        localStorage.setItem('employeeCounter', String(counter));
    }

    if (nationalIdInput) {
        nationalIdInput.addEventListener('blur', updateEmployeeNumber);
    }
    if (mobileNumberInput) {
        mobileNumberInput.addEventListener('blur', updateEmployeeNumber);
    }

    /* ===================== حساب العمر ===================== */
    function calculateAge() {
        const val = birthDateInput?.value;
        if (!val) {
            ageDisplayInput.value = '';
            return;
        }
        const birthDate = new Date(val);
        const today = new Date();
        if (isNaN(birthDate.getTime())) {
            ageDisplayInput.value = '';
            return;
        }

        let years = today.getFullYear() - birthDate.getFullYear();
        let months = today.getMonth() - birthDate.getMonth();
        let days = today.getDate() - birthDate.getDate();

        if (days < 0) {
            months -= 1;
            days += 30;
        }
        if (months < 0) {
            years -= 1;
            months += 12;
        }

        let text = '';
        if (years > 0) text += years + ' سنة ';
        if (months > 0) text += months + ' شهر ';
        if (!text) text = 'أقل من شهر';
        ageDisplayInput.value = text.trim();
    }

    if (birthDateInput && ageDisplayInput) {
        birthDateInput.addEventListener('change', calculateAge);
    }

    /* ===================== الجنسية ===================== */
    function updateNationality() {
        const selected = Array.from(nationalityRadios).find(r => r.checked);
        if (!selected) return;

        if (selected.value === 'سعودي') {
            nonSaudiSelect.hidden = true;
            nationalityHiddenInput.value = 'سعودي';
        } else {
            nonSaudiSelect.hidden = false;
            const chosen = nonSaudiSelect.value || 'غير سعودي';
            nationalityHiddenInput.value = chosen;
        }
    }

    nationalityRadios.forEach(radio => {
        radio.addEventListener('change', updateNationality);
    });

    if (nonSaudiSelect) {
        nonSaudiSelect.addEventListener('change', updateNationality);
    }

    updateNationality();

    /* ===================== تحويل تقويم ===================== */
    function gregorianToHijri(date) {
        const gDay = date.getDate();
        const gMonth = date.getMonth() + 1;
        const gYear = date.getFullYear();

        let jd = Math.floor((1461 * (gYear + 4800 + Math.floor((gMonth - 14) / 12))) / 4)
            + Math.floor((367 * (gMonth - 2 - 12 * Math.floor((gMonth - 14) / 12))) / 12)
            - Math.floor((3 * Math.floor((gYear + 4900 + Math.floor((gMonth - 14) / 12)) / 100)) / 4)
            + gDay - 32075;

        const l = jd - 1948440 + 10632;
        const n = Math.floor((l - 1) / 10631);
        let l2 = l - 10631 * n + 354;
        const j = (Math.floor((10985 - l2) / 5316)) * (Math.floor((50 * l2) / 17719))
            + (Math.floor(l2 / 5670)) * (Math.floor((43 * l2) / 15238));
        l2 = l2 - (Math.floor((30 - j) / 15)) * (Math.floor((17719 * j) / 50))
            - (Math.floor(j / 16)) * (Math.floor((15238 * j) / 43)) + 29;

        const hMonth = Math.floor((24 * l2) / 709);
        const hDay = l2 - Math.floor((709 * hMonth) / 24);
        const hYear = 30 * n + j - 30;

        return { hYear, hMonth, hDay };
    }

    function hijriToGregorian(hDay, hMonth, hYear) {
        hDay = Number(hDay);
        hMonth = Number(hMonth);
        hYear = Number(hYear);
        if (!hDay || !hMonth || !hYear) return null;

        const jd = Math.floor((11 * hYear + 3) / 30)
            + 354 * hYear
            + 30 * hMonth
            - Math.floor((hMonth - 1) / 2)
            + hDay + 1948440 - 385;

        let l = jd + 68569;
        const n = Math.floor((4 * l) / 146097);
        l = l - Math.floor((146097 * n + 3) / 4);
        const i = Math.floor((4000 * (l + 1)) / 1461001);
        l = l - Math.floor((1461 * i) / 4) + 31;
        const j = Math.floor((80 * l) / 2447);
        const day = l - Math.floor((2447 * j) / 80);
        l = Math.floor(j / 11);
        const month = j + 2 - 12 * l;
        const year = 100 * (n - 49) + i + l;

        return new Date(year, month - 1, day);
    }

    function formatHijri(h) {
        const d = String(h.hDay).padStart(2, '0');
        const m = String(h.hMonth).padStart(2, '0');
        const y = String(h.hYear);
        return `${d}-${m}-${y}`;
    }

    function formatYMD(diffDays) {
        const absDays = Math.abs(diffDays);
        if (absDays === 0) return 'اليوم';

        const years = Math.floor(absDays / 365);
        const months = Math.floor((absDays % 365) / 30);
        const days = (absDays % 365) % 30;

        let parts = [];
        if (years > 0) parts.push(`${years} سنة`);
        if (months > 0) parts.push(`${months} شهر`);
        if (days > 0) parts.push(`${days} يوم`);

        return parts.join(' ');
    }

    function updateStatusInput(inputEl, expiryDate) {
        inputEl.classList.remove('status-valid', 'status-expired');
        if (!expiryDate || isNaN(expiryDate.getTime())) {
            inputEl.value = '';
            return;
        }
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        expiryDate.setHours(0, 0, 0, 0);

        const diffMs = expiryDate - today;
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

        if (diffDays >= 0) {
            const text = formatYMD(diffDays);
            inputEl.value = `سارية - متبقي: ${text}`;
            inputEl.classList.add('status-valid');
        } else {
            const text = formatYMD(diffDays);
            inputEl.value = `منتهية - منذ: ${text}`;
            inputEl.classList.add('status-expired');
        }
    }

    function handleIdGregorianChange() {
        const val = idExpiryGregorianInput.value;
        if (!val) {
            iqamaExpiryHijriInput.value = '';
            iqamaStatusInput.value = '';
            iqamaStatusInput.classList.remove('status-valid', 'status-expired');
            hijriAdjustSelect.value = '0';
            delete iqamaExpiryHijriInput.dataset.baseHijriDay;
            delete iqamaExpiryHijriInput.dataset.baseHijriMonth;
            delete iqamaExpiryHijriInput.dataset.baseHijriYear;
            return;
        }
        const date = new Date(val);
        if (isNaN(date.getTime())) return;

        const hijri = gregorianToHijri(date);
        iqamaExpiryHijriInput.value = formatHijri(hijri);

        iqamaExpiryHijriInput.dataset.baseHijriDay = String(hijri.hDay);
        iqamaExpiryHijriInput.dataset.baseHijriMonth = String(hijri.hMonth);
        iqamaExpiryHijriInput.dataset.baseHijriYear = String(hijri.hYear);

        hijriAdjustSelect.value = '0';

        updateStatusInput(iqamaStatusInput, new Date(date));
    }

    function handleIqamaHijriChange() {
        const val = (iqamaExpiryHijriInput.value || '').trim();
        if (!val) {
            idExpiryGregorianInput.value = '';
            iqamaStatusInput.value = '';
            iqamaStatusInput.classList.remove('status-valid', 'status-expired');
            hijriAdjustSelect.value = '0';
            delete iqamaExpiryHijriInput.dataset.baseHijriDay;
            delete iqamaExpiryHijriInput.dataset.baseHijriMonth;
            delete iqamaExpiryHijriInput.dataset.baseHijriYear;
            return;
        }
        const parts = val.split('-');
        if (parts.length !== 3) return;

        const d = parseInt(parts[0], 10);
        const m = parseInt(parts[1], 10);
        const y = parseInt(parts[2], 10);
        const gDate = hijriToGregorian(d, m, y);
        if (!gDate || isNaN(gDate.getTime())) return;

        const yyyy = gDate.getFullYear();
        const mm = String(gDate.getMonth() + 1).padStart(2, '0');
        const dd = String(gDate.getDate()).padStart(2, '0');
        idExpiryGregorianInput.value = `${yyyy}-${mm}-${dd}`;

        iqamaExpiryHijriInput.dataset.baseHijriDay = String(d);
        iqamaExpiryHijriInput.dataset.baseHijriMonth = String(m);
        iqamaExpiryHijriInput.dataset.baseHijriYear = String(y);

        hijriAdjustSelect.value = '0';

        updateStatusInput(iqamaStatusInput, gDate);
    }

    function handleHijriAdjustChange() {
        const adjustVal = parseInt(hijriAdjustSelect.value || '0', 10);

        const baseDay = parseInt(iqamaExpiryHijriInput.dataset.baseHijriDay || '0', 10);
        const baseMonth = parseInt(iqamaExpiryHijriInput.dataset.baseHijriMonth || '0', 10);
        const baseYear = parseInt(iqamaExpiryHijriInput.dataset.baseHijriYear || '0', 10);

        if (!baseDay || !baseMonth || !baseYear) {
            return;
        }

        if (adjustVal === 0) {
            const dStr0 = String(baseDay).padStart(2, '0');
            const mStr0 = String(baseMonth).padStart(2, '0');
            const yStr0 = String(baseYear);
            iqamaExpiryHijriInput.value = `${dStr0}-${mStr0}-${yStr0}`;
            return;
        }

        let newDay = baseDay + adjustVal;
        if (newDay < 1) newDay = 1;
        if (newDay > 30) newDay = 30;

        const dStr = String(newDay).padStart(2, '0');
        const mStr = String(baseMonth).padStart(2, '0');
        const yStr = String(baseYear);

        iqamaExpiryHijriInput.value = `${dStr}-${mStr}-${yStr}`;
    }

    if (idExpiryGregorianInput) {
        idExpiryGregorianInput.addEventListener('change', handleIdGregorianChange);
    }
    if (iqamaExpiryHijriInput) {
        iqamaExpiryHijriInput.addEventListener('blur', handleIqamaHijriChange);
    }
    if (hijriAdjustSelect) {
        hijriAdjustSelect.addEventListener('change', handleHijriAdjustChange);
    }

    /* ===================== جوازات السفر ===================== */
    function createPassportCard() {
        const card = document.createElement('div');
        card.className = 'passport-card';

        const row = document.createElement('div');
        row.className = 'passport-row';

        const numberField = document.createElement('div');
        numberField.className = 'passport-field form-field';
        const numberLabel = document.createElement('label');
        numberLabel.textContent = 'رقم الجواز';
        const inputNumber = document.createElement('input');
        inputNumber.type = 'text';
        inputNumber.className = 'passport-number';
        numberField.appendChild(numberLabel);
        numberField.appendChild(inputNumber);

        const startField = document.createElement('div');
        startField.className = 'passport-field form-field';
        const startLabel = document.createElement('label');
        startLabel.textContent = 'تاريخ بداية الجواز (ميلادي)';
        const inputStart = document.createElement('input');
        inputStart.type = 'date';
        startField.appendChild(startLabel);
        startField.appendChild(inputStart);

        const endField = document.createElement('div');
        endField.className = 'passport-field form-field';
        const endLabel = document.createElement('label');
        endLabel.textContent = 'تاريخ نهاية الجواز (ميلادي)';
        const inputEnd = document.createElement('input');
        inputEnd.type = 'date';
        endField.appendChild(endLabel);
        endField.appendChild(inputEnd);

        const fileField = document.createElement('div');
        fileField.className = 'passport-field form-field passport-file-wrapper';
        const fileLabel = document.createElement('label');
        fileLabel.textContent = 'مرفق الجواز';
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'image/*,application/pdf';
        fileField.appendChild(fileLabel);
        fileField.appendChild(fileInput);

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'btn-remove-passport';
        removeBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        removeBtn.addEventListener('click', () => card.remove());

        row.appendChild(numberField);
        row.appendChild(startField);
        row.appendChild(endField);
        row.appendChild(fileField);
        row.appendChild(removeBtn);

        const statusRow = document.createElement('div');
        statusRow.className = 'passport-status-row';

        const statusFieldWrap = document.createElement('div');
        statusFieldWrap.className = 'form-field';

        const label = document.createElement('label');
        label.textContent = 'المدة المتبقية لانتهاء الجواز';

        const statusInput = document.createElement('input');
        statusInput.type = 'text';
        statusInput.readOnly = true;
        statusInput.className = 'status-input passport-status-input';

        statusFieldWrap.appendChild(label);
        statusFieldWrap.appendChild(statusInput);
        statusRow.appendChild(statusFieldWrap);

        card.appendChild(row);
        card.appendChild(statusRow);

        inputEnd.addEventListener('change', () => {
            const val = inputEnd.value;
            if (!val) {
                statusInput.value = '';
                statusInput.classList.remove('status-valid', 'status-expired');
                return;
            }
            const date = new Date(val);
            if (isNaN(date.getTime())) {
                statusInput.value = '';
                statusInput.classList.remove('status-valid', 'status-expired');
                return;
            }
            updateStatusInput(statusInput, date);
        });

        return card;
    }

    if (addPassportBtn && passportsContainer) {
        addPassportBtn.addEventListener('click', () => {
            passportsContainer.appendChild(createPassportCard());
        });

        passportsContainer.appendChild(createPassportCard());
    }

    /* ===================== البيانات الوظيفية ===================== */
    function updateContractFieldsState() {
        const type = contractTypeSelect.value;

        if (type === 'محدد المدة') {
            contractDurationMonthsInput.disabled = false;
            contractRenewalSelect.disabled = false;
        } else {
            contractDurationMonthsInput.disabled = true;
            contractRenewalSelect.disabled = true;

            contractDurationMonthsInput.value = '';
            contractTotalDurationInput.value = '';
            contractEndDateInput.value = '';
            contractNewEndDateInput.value = '';
            contractRenewalSelect.value = 'عدم التجديد';
        }
    }

    function updateContractNewEndDate() {
        const type = contractTypeSelect.value;
        const renewal = contractRenewalSelect.value;
        const monthsVal = parseInt(contractDurationMonthsInput.value || '0', 10);
        const endVal = contractEndDateInput.value;

        if (type !== 'محدد المدة' ||
            renewal !== 'تجديد لمدة مماثلة' ||
            !monthsVal ||
            !endVal) {
            contractNewEndDateInput.value = '';
            return;
        }

        const oldEnd = new Date(endVal);
        if (isNaN(oldEnd.getTime())) {
            contractNewEndDateInput.value = '';
            return;
        }

        const newEnd = new Date(oldEnd.getTime());
        newEnd.setMonth(newEnd.getMonth() + monthsVal);

        const yyyy = newEnd.getFullYear();
        const mm = String(newEnd.getMonth() + 1).padStart(2, '0');
        const dd = String(newEnd.getDate()).padStart(2, '0');
        contractNewEndDateInput.value = `${yyyy}-${mm}-${dd}`;
    }

    function updateContractTotalAndEnd() {
        const monthsVal = parseInt(contractDurationMonthsInput.value || '0', 10);
        const type = contractTypeSelect.value;

        if (!monthsVal || monthsVal <= 0) {
            contractTotalDurationInput.value = '';
            if (contractEndDateInput) contractEndDateInput.value = '';
            if (contractNewEndDateInput) contractNewEndDateInput.value = '';
            return;
        }

        const years = Math.floor(monthsVal / 12);
        const months = monthsVal % 12;

        let text = '';
        if (years > 0) text += `${years} سنة `;
        if (months > 0) text += `${months} شهر`;
        if (!text) text = `${monthsVal} شهر`;

        contractTotalDurationInput.value = text.trim();

        if (type === 'محدد المدة' && contractStartDateInput.value) {
            const startDate = new Date(contractStartDateInput.value);
            if (!isNaN(startDate.getTime())) {
                const endDate = new Date(startDate.getTime());
                endDate.setMonth(endDate.getMonth() + monthsVal);

                const yyyy = endDate.getFullYear();
                const mm = String(endDate.getMonth() + 1).padStart(2, '0');
                const dd = String(endDate.getDate()).padStart(2, '0');
                contractEndDateInput.value = `${yyyy}-${mm}-${dd}`;
            }
        }

        updateContractNewEndDate();
    }

    function updateServiceDuration() {
        const val = contractStartDateInput.value;
        if (!val) {
            serviceDurationSpan.textContent = '—';
            return;
        }

        const startDate = new Date(val);
        const today = new Date();
        if (isNaN(startDate.getTime())) {
            serviceDurationSpan.textContent = '—';
            return;
        }

        if (startDate > today) {
            serviceDurationSpan.textContent = 'لم يبدأ بعد';
            return;
        }

        let years = today.getFullYear() - startDate.getFullYear();
        let months = today.getMonth() - startDate.getMonth();
        let days = today.getDate() - startDate.getDate();

        if (days < 0) {
            months -= 1;
            days += 30;
        }
        if (months < 0) {
            years -= 1;
            months += 12;
        }

        let text = '';
        if (years > 0) text += `${years} سنة `;
        if (months > 0) text += `${months} شهر `;
        if (!text) text = 'أقل من شهر';
        serviceDurationSpan.textContent = text.trim();

        updateContractTotalAndEnd();
    }

    if (contractTypeSelect) {
        contractTypeSelect.addEventListener('change', () => {
            updateContractFieldsState();
            updateContractTotalAndEnd();
            updateContractNewEndDate();
        });
        updateContractFieldsState();
    }

    if (contractDurationMonthsInput) {
        contractDurationMonthsInput.addEventListener('input', () => {
            updateContractTotalAndEnd();
        });
    }

    if (contractStartDateInput) {
        contractStartDateInput.addEventListener('change', () => {
            updateServiceDuration();
        });
    }

    if (contractRenewalSelect) {
        contractRenewalSelect.addEventListener('change', () => {
            updateContractNewEndDate();
        });
    }

    /* ===================== تفقيط ===================== */
    function threeDigitsToArabicWords(num) {
        const ones = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة'];
        const tensNames = ['', 'عشرة', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];

        if (num === 0) return '';

        const parts = [];

        const hundreds = Math.floor(num / 100);
        let remainder = num % 100;

        if (hundreds > 0) {
            if (hundreds === 1) parts.push('مائة');
            else if (hundreds === 2) parts.push('مائتان');
            else parts.push(ones[hundreds] + ' مائة');
        }

        if (remainder > 0) {
            if (remainder < 10) {
                parts.push(ones[remainder]);
            } else if (remainder >= 10 && remainder < 20) {
                switch (remainder) {
                    case 10: parts.push('عشرة'); break;
                    case 11: parts.push('أحد عشر'); break;
                    case 12: parts.push('اثنا عشر'); break;
                    default:
                        parts.push(ones[remainder - 10] + ' عشر');
                        break;
                }
            } else {
                const tens = Math.floor(remainder / 10);
                const onesPart = remainder % 10;
                if (onesPart > 0) {
                    parts.push(ones[onesPart]);
                }
                if (tens > 0) {
                    parts.push(tensNames[tens]);
                }
            }
        }

        return parts.join(' و ');
    }

    function numberToArabicWords(num) {
        num = Math.round(num);
        if (num === 0) return 'صفر';

        if (num > 999999) {
            return 'مبلغ كبير';
        }

        const thousands = Math.floor(num / 1000);
        const rest = num % 1000;

        const parts = [];

        if (thousands > 0) {
            const thousandsWords = threeDigitsToArabicWords(thousands);
            if (thousands === 1) {
                parts.push('ألف');
            } else if (thousands === 2) {
                parts.push('ألفان');
            } else if (thousands >= 3 && thousands <= 10) {
                parts.push(thousandsWords + ' آلاف');
            } else {
                parts.push(thousandsWords + ' ألف');
            }
        }

        if (rest > 0) {
            const restWords = threeDigitsToArabicWords(rest);
            if (restWords) {
                if (parts.length > 0) parts.push('و');
                parts.push(restWords);
            }
        }

        return parts.join(' ');
    }

    function tafqeetAmountArabic(amount) {
        const num = Number(amount);
        if (!num || isNaN(num)) return '';

        const rounded = Math.round(num * 100) / 100;
        const riyals = Math.floor(rounded);
        let halalas = Math.round((rounded - riyals) * 100);

        if (halalas === 100) {
            halalas = 0;
        }

        const riyalWords = numberToArabicWords(riyals);
        let result = '';

        if (riyals > 0) {
            result += `${riyals === 0 ? '' : riyalWords} ريال سعودي`;
        }

        if (halalas > 0) {
            const halalaWords = numberToArabicWords(halalas);
            if (result) result += ' و ';
            result += `${halalaWords} هللة`;
        }

        if (!result) {
            result = 'صفر ريال سعودي';
        }

        return result;
    }

    /* ===================== الآيبان ===================== */
    function formatSaIban(inputEl) {
        if (!inputEl) return;

        let raw = (inputEl.value || '').toUpperCase().replace(/\s+/g, '');

        if (!raw.startsWith('SA')) {
            raw = 'SA' + raw.replace(/[^0-9]/g, '');
        }

        let digits = raw.slice(2).replace(/[^0-9]/g, '');

        if (digits.length > 22) {
            digits = digits.slice(0, 22);
        }

        const groups = [2, 4, 4, 4, 4, 4];
        const segs = [];
        let idx = 0;
        for (let g of groups) {
            if (idx >= digits.length) break;
            segs.push(digits.slice(idx, idx + g));
            idx += g;
        }

        let formatted = 'SA';
        if (segs.length > 0) {
            formatted += segs[0] || '';
            if (segs.length > 1) {
                formatted += ' ' + segs.slice(1).join(' ');
            }
        }

        inputEl.value = formatted;

        if (digits.length === 0) {
            inputEl.setCustomValidity('');
        } else if (digits.length !== 22) {
            inputEl.setCustomValidity('رقم الآيبان يجب أن يحتوي على ٢٢ رقم بعد SA (المجموع ٢٤ خانة).');
        } else {
            inputEl.setCustomValidity('');
        }
    }

    /* ===================== الحسابات البنكية ===================== */
    function createBankAccountRow() {
        const row = document.createElement('div');
        row.className = 'bank-account-row';

        const bankField = document.createElement('div');
        bankField.className = 'form-field bank-field';
        const bankLabel = document.createElement('label');
        bankLabel.textContent = 'اسم البنك';
        const bankSelect = document.createElement('select');
        bankSelect.name = 'bankName[]';

        bankSelect.innerHTML = `
            <option value="">اختر البنك</option>
            <option value="الراجحي">مصرف الراجحي</option>
            <option value="الاهلي">البنك الأهلي السعودي</option>
            <option value="الرياض">بنك الرياض</option>
            <option value="الإنماء">مصرف الإنماء</option>
            <option value="البلاد">بنك البلاد</option>
            <option value="الجزيرة">بنك الجزيرة</option>
            <option value="العربي">البنك العربي الوطني</option>
            <option value="السعودي الفرنسي">البنك السعودي الفرنسي</option>
            <option value="ساب">ساب</option>
            <option value="الخليج">بنك الخليج الدولي</option>
            <option value="أخرى">أخرى</option>
        `;
        bankField.appendChild(bankLabel);
        bankField.appendChild(bankSelect);

        const ibanField = document.createElement('div');
        ibanField.className = 'form-field iban-field';
        const ibanLabel = document.createElement('label');
        ibanLabel.textContent = 'رقم الآيبان | IBAN';
        const ibanInput = document.createElement('input');
        ibanInput.type = 'text';
        ibanInput.name = 'iban[]';
        ibanInput.className = 'iban-input';
        ibanInput.placeholder = 'SA.. ..';

        ibanInput.addEventListener('focus', () => {
            if (!ibanInput.value.trim()) {
                ibanInput.value = 'SA';
            }
        });

        ibanInput.addEventListener('input', () => {
            formatSaIban(ibanInput);
        });

        ibanInput.addEventListener('blur', () => {
            formatSaIban(ibanInput);
            ibanInput.reportValidity();
        });

        ibanField.appendChild(ibanLabel);
        ibanField.appendChild(ibanInput);

        const ibanFileField = document.createElement('div');
        ibanFileField.className = 'form-field file-field';
        const ibanFileLabel = document.createElement('label');
        ibanFileLabel.textContent = 'مرفق شهادة الآيبان';
        const ibanFileInput = document.createElement('input');
        ibanFileInput.type = 'file';
        ibanFileInput.name = 'ibanCertificate[]';
        ibanFileInput.accept = 'image/*,application/pdf';
        ibanFileField.appendChild(ibanFileLabel);
        ibanFileField.appendChild(ibanFileInput);

        const approvalField = document.createElement('div');
        approvalField.className = 'form-field file-field';
        const approvalLabel = document.createElement('label');
        approvalLabel.textContent = 'موافقة الموظف على تحويل الراتب';
        const approvalInput = document.createElement('input');
        approvalInput.type = 'file';
        approvalInput.name = 'employeeApproval[]';
        approvalInput.accept = 'image/*,application/pdf';
        approvalField.appendChild(approvalLabel);
        approvalField.appendChild(approvalInput);

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'btn-remove-bank';
        removeBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        removeBtn.title = 'حذف هذا الحساب';

        removeBtn.addEventListener('click', () => {
            row.remove();
        });

        row.appendChild(bankField);
        row.appendChild(ibanField);
        row.appendChild(ibanFileField);
        row.appendChild(approvalField);
        row.appendChild(removeBtn);

        return row;
    }

    if (bankAccountsContainer && addBankAccountBtn) {
        addBankAccountBtn.addEventListener('click', () => {
            bankAccountsContainer.appendChild(createBankAccountRow());
        });

        bankAccountsContainer.appendChild(createBankAccountRow());
    }

    /* ===================== ملاحظات الموظف ===================== */
    function addEmployeeNote() {
        if (!notesTableBody || !employeeNoteInput) return;

        const text = (employeeNoteInput.value || '').trim();
        if (!text) {
            alert('يرجى كتابة الملاحظة أولاً.');
            return;
        }

        const rowIndex = notesTableBody.children.length + 1;

        const userName =
            (currentUserNameInput && currentUserNameInput.value.trim()) ||
            'مستخدم النظام';

        const now = new Date();
        const dateTimeStr = now.toLocaleString('ar-SA', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });

        const tr = document.createElement('tr');

        const tdIndex = document.createElement('td');
        tdIndex.textContent = rowIndex;

        const tdNote = document.createElement('td');
        tdNote.textContent = text;

        const tdDateTime = document.createElement('td');
        tdDateTime.textContent = dateTimeStr;

        const tdUser = document.createElement('td');
        tdUser.textContent = userName;

        tr.appendChild(tdIndex);
        tr.appendChild(tdNote);
        tr.appendChild(tdDateTime);
        tr.appendChild(tdUser);

        notesTableBody.appendChild(tr);

        employeeNoteInput.value = '';
        employeeNoteInput.focus();
    }

    if (addNoteBtn) {
        addNoteBtn.addEventListener('click', addEmployeeNote);
    }

    if (employeeNoteInput) {
        employeeNoteInput.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter') {
                e.preventDefault();
                addEmployeeNote();
            }
        });
    }

    /* ===================== الراتب ===================== */
    function getNumber(inputEl) {
        const v = parseFloat(inputEl?.value || '0');
        return isNaN(v) ? 0 : v;
    }

    function recalcSalary() {
        const basic = getNumber(basicSalaryInput);
        const housing = getNumber(housingAllowanceInput);
        const transport = getNumber(transportAllowanceInput);
        const other = getNumber(otherAllowancesInput);

        const gross = basic + housing + transport + other;

        let insuranceVal = 0;
        if (applyInsuranceCheckbox && applyInsuranceCheckbox.checked) {
            insuranceVal = gross * 0.0995;
            insuranceValueWrapper.style.display = 'block';
            const insuranceRounded = Math.round(insuranceVal * 100) / 100;
            insuranceValueInput.value = insuranceRounded > 0
                ? insuranceRounded.toLocaleString('en-US', { maximumFractionDigits: 2 })
                : '';
            totalSalaryLabel.textContent = 'إجمالي الراتب بعد خصم التأمينات';
            totalSalaryNote.textContent = 'جميع البدلات إضافة إلى الراتب الأساسي مخصوم منها نسبة التأمينات';
        } else {
            insuranceValueWrapper.style.display = 'none';
            insuranceValueInput.value = '';
            totalSalaryLabel.textContent = 'إجمالي الراتب';
            totalSalaryNote.textContent = 'الراتب الأساسي + بدل السكن + بدل المواصلات + بدلات أخرى';
        }

        const netSalary = gross - insuranceVal;
        const roundedNet = Math.round(netSalary * 100) / 100;

        if (totalSalaryInput) {
            totalSalaryInput.value = roundedNet > 0
                ? roundedNet.toLocaleString('en-US', { maximumFractionDigits: 2 })
                : '';
        }

        if (totalSalaryTextInput) {
            totalSalaryTextInput.value = roundedNet > 0
                ? tafqeetAmountArabic(roundedNet)
                : '';
        }

        recalcCommission();
    }

    if (basicSalaryInput) basicSalaryInput.addEventListener('input', recalcSalary);
    if (housingAllowanceInput) housingAllowanceInput.addEventListener('input', recalcSalary);
    if (transportAllowanceInput) transportAllowanceInput.addEventListener('input', recalcSalary);
    if (otherAllowancesInput) otherAllowancesInput.addEventListener('input', recalcSalary);
    if (applyInsuranceCheckbox) applyInsuranceCheckbox.addEventListener('change', recalcSalary);

    /* ===================== العمولات ===================== */
    function getCurrentTotalSalaryNumber() {
        const basic = getNumber(basicSalaryInput);
        const housing = getNumber(housingAllowanceInput);
        const transport = getNumber(transportAllowanceInput);
        const other = getNumber(otherAllowancesInput);

        const gross = basic + housing + transport + other;
        let insuranceVal = 0;
        if (applyInsuranceCheckbox && applyInsuranceCheckbox.checked) {
            insuranceVal = gross * 0.0995;
        }
        const net = gross - insuranceVal;
        return net > 0 ? net : 0;
    }

    function days360FromDate(date) {
        const d = date.getDate();
        const m = date.getMonth() + 1;
        const y = date.getFullYear();
        return y * 360 + m * 30 + d;
    }

    function recalcCommission() {
        const startVal = commissionStartDateInput?.value;
        const totalSalary = getCurrentTotalSalaryNumber();

        if (!startVal || !totalSalary) {
            commissionValueInput.value = '';
            commissionValueTextInput.value = '';
            return;
        }

        const startDate = new Date(startVal);
        const today = new Date();
        if (isNaN(startDate.getTime())) {
            commissionValueInput.value = '';
            commissionValueTextInput.value = '';
            return;
        }

        const startDays = days360FromDate(startDate);
        const todayDays = days360FromDate(today);

        let diffDays = todayDays - startDays;
        if (diffDays < 0) diffDays = 0;

        const commissionVal = (totalSalary / 360) * diffDays;
        const rounded = Math.round(commissionVal * 100) / 100;

        commissionValueInput.value = rounded > 0
            ? rounded.toLocaleString('en-US', { maximumFractionDigits: 2 })
            : '';

        commissionValueTextInput.value = rounded > 0
            ? tafqeetAmountArabic(rounded)
            : '';
    }

    if (commissionStartDateInput) {
        commissionStartDateInput.addEventListener('change', recalcCommission);
    }

    /* ===================== تجميع بيانات الموظف/الراتب/الوظيفة ===================== */
    function getBaseEmployeeJobSalaryInfo() {
        const firstName = document.getElementById('firstName')?.value || '';
        const fatherName = document.getElementById('fatherName')?.value || '';
        const grandName = document.getElementById('grandName')?.value || '';
        const familyName = document.getElementById('familyName')?.value || '';
        const fullName = [firstName, fatherName, grandName, familyName].filter(Boolean).join(' ');

        const genderRadio = document.querySelector('input[name="gender"]:checked');

        return {
            employeeName: fullName || '—',
            employeeNumber: employeeNumberSpan?.textContent || '—',
            nationalId: nationalIdInput?.value || '—',
            nationality: nationalityHiddenInput?.value || '—',
            gender: genderRadio ? genderRadio.value : '—',
            birthDate: birthDateInput?.value || '—',
            age: ageDisplayInput?.value || '—',
            department: departmentInput?.value || '—',
            directManager: directManagerInput?.value || '—',
            jobTitle: jobTitleInput?.value || '—',
            contractType: contractTypeSelect?.value || '—',
            contractStart: contractStartDateInput?.value || '—',
            contractEnd: contractEndDateInput?.value || '—',
            contractTotalDuration: contractTotalDurationInput?.value || '—',
            contractNewEndDate: contractNewEndDateInput?.value || '—',
            serviceDuration: serviceDurationSpan?.textContent || '—',
            basicSalary: basicSalaryInput?.value || '',
            housingAllowance: housingAllowanceInput?.value || '',
            transportAllowance: transportAllowanceInput?.value || '',
            otherAllowances: otherAllowancesInput?.value || '',
            insuranceApplied: applyInsuranceCheckbox && applyInsuranceCheckbox.checked ? 'نعم' : 'لا',
            insuranceValue: insuranceValueInput?.value || '',
            totalSalary: totalSalaryInput?.value || '',
            totalSalaryText: totalSalaryTextInput?.value || ''
        };
    }

    /* ===================== طباعة مخالصة العمولة (صفحة واحدة مصغرة) ===================== */
    function printCommissionSlip(info) {
        const {
            employeeName,
            employeeNumber,
            nationalId,
            nationality,
            gender,
            birthDate,
            age,
            department,
            directManager,
            jobTitle,
            contractType,
            contractStart,
            contractEnd,
            contractTotalDuration,
            contractNewEndDate,
            serviceDuration,
            basicSalary,
            housingAllowance,
            transportAllowance,
            otherAllowances,
            insuranceApplied,
            insuranceValue,
            totalSalary,
            totalSalaryText,
            commissionStart,
            commissionPaidDate,
            commissionValue,
            commissionText
        } = info;

        const win = window.open('', '_blank');
        if (!win) return;

        const html = `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<title>مخالصة استلام عمولة</title>
<style>
@page {
    margin: 10mm;
}
body {
    font-family: "Almarai", system-ui, sans-serif;
    padding: 8px 12px;
    direction: rtl;
    font-size: 11px;
}
h1 {
    font-size: 14px;
    text-align: center;
    margin: 0 0 8px;
}
.section-title {
    font-weight: 700;
    color: #0f172a;
    border-bottom: 1px solid #e5e7eb;
    padding-bottom: 2px;
    margin: 6px 0 4px;
    font-size: 11px;
}
table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 2px;
}
td {
    padding: 3px 4px;
    border: 1px solid #ccc;
    font-size: 10px;
    vertical-align: top;
}
.label {
    width: 32%;
    background:#f9fafb;
    font-weight: 600;
}
.value {
    width: 68%;
}
.ack-text {
    margin-top: 8px;
    font-size: 10px;
    line-height: 1.6;
}
.signatures {
    margin-top: 10px;
    display: flex;
    gap: 10px;
    justify-content: space-between;
    font-size: 10px;
}
.sig-col {
    flex: 1;
    text-align: center;
}
.sig-title {
    font-weight: 600;
    margin-bottom: 24px;
}
.sig-line {
    border-top: 1px solid #9ca3af;
    margin-top: 2px;
    padding-top: 2px;
    font-size: 9px;
    color:#4b5563;
}
.small-note {
    font-size: 9px;
    color:#6b7280;
    margin-top:2px;
}
</style>
</head>
<body>
<h1>مخالصة استلام عمولة</h1>

<div class="section-title">أولاً: البيانات الشخصية</div>
<table>
<tr><td class="label">اسم الموظف</td><td class="value">${employeeName || '—'}</td></tr>
<tr><td class="label">رقم الموظف</td><td class="value">${employeeNumber || '—'}</td></tr>
<tr><td class="label">رقم الهوية / الإقامة</td><td class="value">${nationalId || '—'}</td></tr>
<tr><td class="label">الجنسية</td><td class="value">${nationality || '—'}</td></tr>
<tr><td class="label">النوع</td><td class="value">${gender || '—'}</td></tr>
<tr><td class="label">تاريخ الميلاد</td><td class="value">${birthDate || '—'} &nbsp;&nbsp; (العمر: ${age || '—'})</td></tr>
</table>

<div class="section-title">ثانياً: البيانات الوظيفية</div>
<table>
<tr><td class="label">الإدارة</td><td class="value">${department || '—'}</td></tr>
<tr><td class="label">المدير المباشر</td><td class="value">${directManager || '—'}</td></tr>
<tr><td class="label">المسمى الوظيفي</td><td class="value">${jobTitle || '—'}</td></tr>
<tr><td class="label">نوع العقد</td><td class="value">${contractType || '—'}</td></tr>
<tr><td class="label">تاريخ بداية العقد</td><td class="value">${contractStart || '—'}</td></tr>
<tr><td class="label">تاريخ نهاية العقد الحالي</td><td class="value">${contractEnd || '—'}</td></tr>
<tr><td class="label">إجمالي مدة العقد</td><td class="value">${contractTotalDuration || '—'}</td></tr>
<tr><td class="label">تاريخ نهاية العقد بعد التجديد (إن وجد)</td><td class="value">${contractNewEndDate || '—'}</td></tr>
<tr><td class="label">مدة الخدمة حتى تاريخه</td><td class="value">${serviceDuration || '—'}</td></tr>
</table>

<div class="section-title">ثالثاً: تفاصيل الراتب</div>
<table>
<tr><td class="label">الراتب الأساسي</td><td class="value">${basicSalary || '0'}</td></tr>
<tr><td class="label">بدل السكن</td><td class="value">${housingAllowance || '0'}</td></tr>
<tr><td class="label">بدل المواصلات</td><td class="value">${transportAllowance || '0'}</td></tr>
<tr><td class="label">بدلات أخرى</td><td class="value">${otherAllowances || '0'}</td></tr>
<tr><td class="label">تطبيق خصم التأمينات</td><td class="value">${insuranceApplied === 'نعم' ? 'نعم (9.95٪)' : 'لا'}</td></tr>
<tr><td class="label">قيمة خصم التأمينات</td><td class="value">${insuranceValue || '0'}</td></tr>
<tr><td class="label">إجمالي الراتب بعد الخصم</td><td class="value">${totalSalary || '0'}<br><span class="small-note">${totalSalaryText || ''}</span></td></tr>
</table>

<div class="section-title">رابعاً: تفاصيل العمولة</div>
<table>
<tr><td class="label">تاريخ بداية استحقاق العمولة</td><td class="value">${commissionStart || '—'}</td></tr>
<tr><td class="label">تاريخ صرف العمولة</td><td class="value">${commissionPaidDate || '—'}</td></tr>
<tr><td class="label">قيمة العمولة</td><td class="value">${commissionValue || '—'}</td></tr>
<tr><td class="label">تفقيط قيمة العمولة</td><td class="value">${commissionText || '—'}</td></tr>
</table>

<p class="ack-text">
أقر أنا المذكور أعلاه بأنني استلمت جميع حقوقي المالية المستحقة لي لدى جهة العمل،
بما في ذلك العمولة الموضحة أعلاه، وذلك حتى تاريخ صرف العمولة (${commissionPaidDate || '—'}).
ولا يحق لي المطالبة بأي مبالغ مالية عن الفترة السابقة لهذا التاريخ،
كما أوافق على استخدام توقيعي أو بصمتي المعتمدة في قسم التوثيق لإثبات استلام هذه المخالصة.
</p>

<div class="signatures">
    <div class="sig-col">
        <div class="sig-title">اسم الموظف</div>
        <div class="sig-line">${employeeName || '________________'}</div>
    </div>
    <div class="sig-col">
        <div class="sig-title">توقيع / بصمة الموظف</div>
        <div class="sig-line">يُرفق من قسم التوثيق</div>
    </div>
    <div class="sig-col">
        <div class="sig-title">اعتماد الموارد البشرية</div>
        <div class="sig-line">اسم وتوقيع المسؤول</div>
    </div>
</div>

</body>
</html>`;
        win.document.open();
        win.document.write(html);
        win.document.close();
        win.focus();
        win.print();
    }

    /* ===================== مودال صرف العمولة ===================== */
    function openCommissionModal() {
        if (!commissionModalOverlay) return;
        commissionModalOverlay.style.display = 'flex';

        const base = getBaseEmployeeJobSalaryInfo();

        if (modalEmployeeNameSpan) modalEmployeeNameSpan.textContent = base.employeeName || '—';
        if (modalEmployeeNumberSpan) modalEmployeeNumberSpan.textContent = base.employeeNumber || '—';
        if (modalNationalIdSpan) modalNationalIdSpan.textContent = base.nationalId || '—';
        if (modalNationalitySpan) modalNationalitySpan.textContent = base.nationality || '—';
        if (modalDepartmentSpan) modalDepartmentSpan.textContent = base.department || '—';
        if (modalJobTitleSpan) modalJobTitleSpan.textContent = base.jobTitle || '—';
        if (modalContractTypeSpan) modalContractTypeSpan.textContent = base.contractType || '—';
        if (modalContractStartSpan) modalContractStartSpan.textContent = base.contractStart || '—';
        if (modalContractEndSpan) modalContractEndSpan.textContent = base.contractEnd || '—';
        if (modalServiceDurationSpan) modalServiceDurationSpan.textContent = base.serviceDuration || '—';

        if (modalSalaryDetailsSpan) {
            const parts = [];
            if (base.basicSalary) parts.push(`أساسي: ${base.basicSalary}`);
            if (base.housingAllowance) parts.push(`سكن: ${base.housingAllowance}`);
            if (base.transportAllowance) parts.push(`مواصلات: ${base.transportAllowance}`);
            if (base.otherAllowances) parts.push(`أخرى: ${base.otherAllowances}`);
            modalSalaryDetailsSpan.textContent = parts.length ? parts.join(' | ') : '—';
        }

        if (modalTotalSalarySpan) modalTotalSalarySpan.textContent = base.totalSalary || '—';
        if (modalTotalSalaryTextSpan) modalTotalSalaryTextSpan.textContent = base.totalSalaryText || '—';

        if (modalCommissionStartSpan) {
            modalCommissionStartSpan.textContent = commissionStartDateInput?.value || '—';
        }
        if (modalCommissionValueSpan) {
            modalCommissionValueSpan.textContent = commissionValueInput?.value || '—';
        }
        if (modalCommissionTextSpan) {
            modalCommissionTextSpan.textContent = commissionValueTextInput?.value || '—';
        }
    }

    function closeCommissionModal() {
        if (!commissionModalOverlay) return;
        commissionModalOverlay.style.display = 'none';
    }

    if (closeCommissionModalBtn) {
        closeCommissionModalBtn.addEventListener('click', closeCommissionModal);
    }

    if (commissionModalOverlay) {
        commissionModalOverlay.addEventListener('click', (e) => {
            if (e.target === commissionModalOverlay) {
                closeCommissionModal();
            }
        });
    }

    if (printCommissionBtn) {
        printCommissionBtn.addEventListener('click', () => {
            const base = getBaseEmployeeJobSalaryInfo();

            const today = new Date();
            const yyyy = today.getFullYear();
            const mm = String(today.getMonth() + 1).padStart(2, '0');
            const dd = String(today.getDate()).padStart(2, '0');
            const paidDate = commissionPaidDateInput?.value || `${yyyy}-${mm}-${dd}`;

            const info = {
                ...base,
                commissionStart: commissionStartDateInput?.value || '—',
                commissionPaidDate: paidDate,
                commissionValue: commissionValueInput?.value || '—',
                commissionText: commissionValueTextInput?.value || '—'
            };

            printCommissionSlip(info);
        });
    }

    if (payCommissionBtn) {
        payCommissionBtn.addEventListener('click', () => {
            const totalSalary = getCurrentTotalSalaryNumber();
            if (!totalSalary) {
                alert('يرجى أولاً إدخال تفاصيل الراتب وحساب إجمالي الراتب.');
                return;
            }
            if (!commissionStartDateInput.value) {
                alert('يرجى تحديد تاريخ بداية استحقاق العمولة.');
                return;
            }
            recalcCommission();
            if (!commissionValueInput.value) {
                alert('لا توجد قيمة عمولة مستحقة حسب التاريخ الحالي.');
                return;
            }
            openCommissionModal();
        });
    }

    if (confirmCommissionBtn) {
        confirmCommissionBtn.addEventListener('click', () => {
            const proofRadio = document.querySelector('input[name="commissionProofType"]:checked');
            const proofType = proofRadio ? proofRadio.value : 'توقيع الموظف';

            const today = new Date();
            const yyyy = today.getFullYear();
            const mm = String(today.getMonth() + 1).padStart(2, '0');
            const dd = String(today.getDate()).padStart(2, '0');
            const paidDateStr = `${yyyy}-${mm}-${dd}`;

            if (commissionPaidDateInput) {
                commissionPaidDateInput.value = paidDateStr;
            }

            if (commissionsTableBody) {
                const row = document.createElement('tr');

                const idxCell = document.createElement('td');
                idxCell.textContent = String(commissionsTableBody.children.length + 1);

                const startCell = document.createElement('td');
                startCell.textContent = commissionStartDateInput.value || '—';

                const valueCell = document.createElement('td');
                valueCell.textContent = commissionValueInput.value || '—';

                const textCell = document.createElement('td');
                textCell.textContent = commissionValueTextInput.value || '—';

                const paidCell = document.createElement('td');
                paidCell.textContent = paidDateStr;

                const proofCell = document.createElement('td');
                proofCell.textContent = proofType;

                const printCell = document.createElement('td');
                const printRowBtn = document.createElement('button');
                printRowBtn.type = 'button';
                printRowBtn.className = 'btn-small';
                printRowBtn.title = 'طباعة المخالصة';
                printRowBtn.innerHTML = '<i class="fa-solid fa-print"></i>';

                const baseSnapshot = getBaseEmployeeJobSalaryInfo();

                printRowBtn.addEventListener('click', () => {
                    const info = {
                        ...baseSnapshot,
                        commissionStart: startCell.textContent,
                        commissionPaidDate: paidCell.textContent,
                        commissionValue: valueCell.textContent,
                        commissionText: textCell.textContent
                    };
                    printCommissionSlip(info);
                });

                printCell.appendChild(printRowBtn);

                row.appendChild(idxCell);
                row.appendChild(startCell);
                row.appendChild(valueCell);
                row.appendChild(textCell);
                row.appendChild(paidCell);
                row.appendChild(proofCell);
                row.appendChild(printCell);

                commissionsTableBody.appendChild(row);
            }

            alert('تم إصدار مخالصة العمولة وإضافتها إلى سجل العمولات (محاكاة).');
            closeCommissionModal();
        });
    }

    /* ===================== قسم الوثائق ===================== */
    function createDocumentRow() {
        const row = document.createElement('div');
        row.className = 'document-row';

        const numberField = document.createElement('div');
        numberField.className = 'form-field doc-number-field';
        const numberLabel = document.createElement('label');
        numberLabel.textContent = 'رقم الوثيقة';
        const numberInput = document.createElement('input');
        numberInput.type = 'text';
        numberInput.name = 'documentNumber[]';
        numberField.appendChild(numberLabel);
        numberField.appendChild(numberInput);

        const startField = document.createElement('div');
        startField.className = 'form-field doc-date-field';
        const startLabel = document.createElement('label');
        startLabel.textContent = 'تاريخ بداية الوثيقة';
        const startInput = document.createElement('input');
        startInput.type = 'date';
        startInput.name = 'documentStartDate[]';
        startField.appendChild(startLabel);
        startField.appendChild(startInput);

        const endField = document.createElement('div');
        endField.className = 'form-field doc-date-field';
        const endLabel = document.createElement('label');
        endLabel.textContent = 'تاريخ نهاية الوثيقة';
        const endInput = document.createElement('input');
        endInput.type = 'date';
        endInput.name = 'documentEndDate[]';
        endField.appendChild(endLabel);
        endField.appendChild(endInput);

        const fileField = document.createElement('div');
        fileField.className = 'form-field doc-file-field';
        const fileLabelTitle = document.createElement('label');
        fileLabelTitle.textContent = 'مرفق الوثيقة';
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.name = 'documentFile[]';
        fileInput.accept = 'image/*,application/pdf';
        fileField.appendChild(fileLabelTitle);
        fileField.appendChild(fileInput);

        // زر الحذف مثل زر حذف الحساب البنكي
        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'btn-remove-bank';
        removeBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        removeBtn.title = 'حذف هذه الوثيقة';

        removeBtn.addEventListener('click', () => {
            row.remove();
        });

        row.appendChild(numberField);
        row.appendChild(startField);
        row.appendChild(endField);
        row.appendChild(fileField);
        row.appendChild(removeBtn);

        return row;
    }

    if (documentsContainer && addDocumentBtn) {
        documentsContainer.appendChild(createDocumentRow());

        addDocumentBtn.addEventListener('click', () => {
            documentsContainer.appendChild(createDocumentRow());
        });
    }

    /* ===================== قسم التوثيق ===================== */
    let biometricConsentFinalized = false;

    function openBiometricConsentModal() {
        if (!biometricConsentModalOverlay) return;
        biometricConsentModalOverlay.style.display = 'flex';
    }

    function closeBiometricConsentModal() {
        if (!biometricConsentModalOverlay) return;
        biometricConsentModalOverlay.style.display = 'none';
    }

    if (biometricConsentCheckbox) {
        biometricConsentCheckbox.addEventListener('change', () => {
            if (biometricConsentFinalized) {
                biometricConsentCheckbox.checked = true;
                biometricConsentCheckbox.disabled = true;
                return;
            }

            if (biometricConsentCheckbox.checked) {
                openBiometricConsentModal();
            }
        });
    }

    if (closeBiometricConsentModalBtn) {
        closeBiometricConsentModalBtn.addEventListener('click', () => {
            if (!biometricConsentFinalized && biometricConsentCheckbox) {
                biometricConsentCheckbox.checked = false;
            }
            closeBiometricConsentModal();
        });
    }

    if (cancelBiometricConsentBtn) {
        cancelBiometricConsentBtn.addEventListener('click', () => {
            if (!biometricConsentFinalized && biometricConsentCheckbox) {
                biometricConsentCheckbox.checked = false;
            }
            closeBiometricConsentModal();
        });
    }

    if (biometricConsentModalOverlay) {
        biometricConsentModalOverlay.addEventListener('click', (e) => {
            if (e.target === biometricConsentModalOverlay) {
                if (!biometricConsentFinalized && biometricConsentCheckbox) {
                    biometricConsentCheckbox.checked = false;
                }
                closeBiometricConsentModal();
            }
        });
    }

    if (confirmBiometricConsentBtn) {
        confirmBiometricConsentBtn.addEventListener('click', () => {
            const now = new Date();
            const dateTimeStr = now.toLocaleString('ar-SA', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false
            });

            if (biometricConsentStatusSpan) {
                biometricConsentStatusSpan.textContent = 'تم إصدار الإقرار';
            }

            if (biometricConsentDateSpan) {
                biometricConsentDateSpan.textContent = dateTimeStr;
            }

            if (biometricConsentDateTimeInput) {
                biometricConsentDateTimeInput.value = dateTimeStr;
            }

            if (biometricConsentFileStatusSpan) {
                if (biometricConsentFileInput && biometricConsentFileInput.files && biometricConsentFileInput.files.length > 0) {
                    biometricConsentFileStatusSpan.textContent = 'تم إرفاق ملف الإقرار';
                } else {
                    biometricConsentFileStatusSpan.textContent = 'بدون مرفق';
                }
            }

            if (biometricConsentInfoRow) {
                biometricConsentInfoRow.hidden = false;
            }

            biometricConsentFinalized = true;
            if (biometricConsentCheckbox) {
                biometricConsentCheckbox.checked = true;
                biometricConsentCheckbox.disabled = true;
            }

            closeBiometricConsentModal();
        });
    }

    /* ===================== حفظ بيانات الموظف (LocalStorage) ===================== */

    // تجميع كل بيانات النموذج في كائن واحد
    function collectEmployeeData() {
        const data = {};

        // كل حقول الفورم
        const formData = new FormData(employeeForm);
        formData.forEach((value, key) => {
            if (data[key] !== undefined) {
                if (!Array.isArray(data[key])) {
                    data[key] = [data[key]];
                }
                data[key].push(value);
            } else {
                data[key] = value;
            }
        });

        // حقول محسوبة / إضافية
        const base = getBaseEmployeeJobSalaryInfo();

        data.employeeNameFull = base.employeeName;
        data.employeeNumber = base.employeeNumber;
        data.nationalId = base.nationalId;
        data.nationality = base.nationality;
        data.gender = base.gender;
        data.ageText = base.age;
        data.department = base.department;
        data.directManager = base.directManager;
        data.jobTitle = base.jobTitle;
        data.contractType = base.contractType;
        data.contractStart = base.contractStart;
        data.contractEnd = base.contractEnd;
        data.contractTotalDuration = base.contractTotalDuration;
        data.contractNewEndDate = base.contractNewEndDate;
        data.serviceDuration = base.serviceDuration;
        data.basicSalary = base.basicSalary;
        data.housingAllowance = base.housingAllowance;
        data.transportAllowance = base.transportAllowance;
        data.otherAllowances = base.otherAllowances;
        data.insuranceApplied = base.insuranceApplied;
        data.insuranceValue = base.insuranceValue;
        data.totalSalary = base.totalSalary;
        data.totalSalaryText = base.totalSalaryText;

        data.mobileNumber = mobileNumberInput?.value || '';
        data.email = emailInput?.value || '';
        data.createdAt = new Date().toISOString();

        return data;
    }

    function resetDynamicPartsAfterSave() {
        employeeNumberSpan.textContent = '—';
        serviceDurationSpan.textContent = '—';
        photoPreviewDiv.innerHTML = '<span>صورة الموظف</span>';

        if (notesTableBody) notesTableBody.innerHTML = '';
        if (commissionsTableBody) commissionsTableBody.innerHTML = '';

        if (commissionValueInput) commissionValueInput.value = '';
        if (commissionValueTextInput) commissionValueTextInput.value = '';
        if (commissionPaidDateInput) commissionPaidDateInput.value = '';

        if (totalSalaryInput) totalSalaryInput.value = '';
        if (totalSalaryTextInput) totalSalaryTextInput.value = '';
        if (insuranceValueInput) insuranceValueInput.value = '';
    }

    function saveEmployeeData() {
        if (!employeeForm.checkValidity()) {
            employeeForm.reportValidity();
            return;
        }

        if (!nationalIdInput.value || !mobileNumberInput.value) {
            alert('يرجى إدخال رقم الهوية ورقم الجوال على الأقل.');
            return;
        }

        updateEmployeeNumber();

        const data = collectEmployeeData();

        let list = [];
        try {
            list = JSON.parse(localStorage.getItem('employeesList') || '[]');
            if (!Array.isArray(list)) list = [];
        } catch {
            list = [];
        }

        list.push(data);
        localStorage.setItem('employeesList', JSON.stringify(list));

        incrementEmployeeCounter();

        alert('تم حفظ بيانات الموظف بنجاح، وستظهر في صفحة "قائمة الموظفين".');

        employeeForm.reset();
        resetDynamicPartsAfterSave();
    }

    if (saveEmployeeBtn) {
        saveEmployeeBtn.addEventListener('click', saveEmployeeData);
    }

    /* ===================== إرسال النموذج (محاكاة) ===================== */
    if (employeeForm) {
        employeeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('تم إرسال النموذج (محاكاة - لحين ربطه بباك إند).');
        });
    }
});
