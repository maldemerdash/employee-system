document.addEventListener('DOMContentLoaded', () => {
    const tbody = document.getElementById('employeesTableBody');
    let list = [];

    try {
        list = JSON.parse(localStorage.getItem('employeesList') || '[]');
        if (!Array.isArray(list)) list = [];
    } catch {
        list = [];
    }

    list.forEach((emp, index) => {
        const tr = document.createElement('tr');

        const c1 = document.createElement('td');
        c1.textContent = index + 1;

        const c2 = document.createElement('td');
        c2.textContent = emp.employeeNumber || '—';

        const c3 = document.createElement('td');
        c3.textContent = emp.employeeNameFull || '—';

        const c4 = document.createElement('td');
        c4.textContent = emp.nationalId || '—';

        const c5 = document.createElement('td');
        c5.textContent = emp.department || '—';

        const c6 = document.createElement('td');
        c6.textContent = emp.jobTitle || '—';

        const c7 = document.createElement('td');
        c7.textContent = emp.mobileNumber || '—';

        tr.appendChild(c1);
        tr.appendChild(c2);
        tr.appendChild(c3);
        tr.appendChild(c4);
        tr.appendChild(c5);
        tr.appendChild(c6);
        tr.appendChild(c7);

        tbody.appendChild(tr);
    });
});
