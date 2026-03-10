/* ============================================
   ADMIN PANEL
   ============================================ */

const AdminPanel = {
    currentTab: 'overview',

    render() {
        const adminSession = Store.getAdminSession();
        if (!adminSession || !adminSession.loggedIn) {
            return `<div class="status-page"><div class="section-header"><span class="tag">Admin</span><h2>Admin Access Required</h2><p>Please login with admin credentials</p></div>
            <button class="btn-primary" onclick="App.showModal('admin-login')" style="margin-top:20px"><i class="fas fa-user-shield"></i> Admin Login</button></div>`;
        }
        return `<div class="dashboard"><aside class="dash-sidebar admin-sidebar">
            <div class="dash-sidebar-user"><div class="dash-sidebar-avatar"><i class="fas fa-user-shield"></i></div><div><h3>Admin Panel</h3><p>College Staff</p></div></div>
            ${['overview:fa-tachometer-alt:Overview', 'applications:fa-file-alt:Applications', 'students:fa-users:Students', 'dates:fa-calendar:Manage Dates', 'inquiries:fa-inbox:Inquiries', 'reports:fa-chart-bar:Reports'].map(t => {
            const [id, icon, label] = t.split(':');
            return `<div class="dash-sidebar-link ${this.currentTab === id ? 'active' : ''}" onclick="AdminPanel.switchTab('${id}')"><i class="fas ${icon}"></i>${label}</div>`;
        }).join('')}
            <div class="dash-sidebar-link" onclick="AdminPanel.logout()" style="margin-top:auto;color:var(--error)"><i class="fas fa-sign-out-alt"></i>Logout</div>
        </aside><div class="dash-main" id="admin-main">${this._renderTab()}</div></div>`;
    },

    switchTab(tab) { this.currentTab = tab; const el = document.getElementById('admin-main'); if (el) el.innerHTML = this._renderTab(); this._bindAdminEvents(); document.querySelectorAll('.admin-sidebar .dash-sidebar-link').forEach(l => { l.classList.remove('active'); if (l.textContent.trim().toLowerCase().includes(tab === 'overview' ? 'overview' : tab)) l.classList.add('active'); }); },

    _renderTab() {
        switch (this.currentTab) {
            case 'overview': return this._overview();
            case 'applications': return this._applications();
            case 'students': return this._students();
            case 'dates': return this._dates();
            case 'inquiries': return this._inquiries();
            case 'reports': return this._reports();
            default: return this._overview();
        }
    },

    _overview() {
        const s = Store.getStats();
        return `<div class="dash-header"><h1>Dashboard Overview</h1><p>Welcome back, Admin. Here's your admission summary.</p></div>
        <div class="dash-stats">
            <div class="dash-stat-card"><div class="num">${s.total}</div><div class="lbl">Total Applications</div></div>
            <div class="dash-stat-card"><div class="num" style="color:var(--success)">${s.approved}</div><div class="lbl">Approved</div></div>
            <div class="dash-stat-card"><div class="num" style="color:var(--warning)">${s.review}</div><div class="lbl">Under Review</div></div>
            <div class="dash-stat-card"><div class="num" style="color:var(--error)">${s.rejected}</div><div class="lbl">Rejected</div></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
            <div class="card" style="padding:24px"><h3 style="font-size:16px;font-weight:700;margin-bottom:16px">Quick Stats</h3>
                <div style="display:flex;flex-direction:column;gap:12px">
                    <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--grey-100)"><span>Total Students Registered</span><strong>${s.students}</strong></div>
                    <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--grey-100)"><span>Submitted Applications</span><strong>${s.submitted}</strong></div>
                    <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--grey-100)"><span>Waiting List</span><strong>${s.waiting}</strong></div>
                    <div style="display:flex;justify-content:space-between;padding:10px 0"><span>Pending Inquiries</span><strong>${Store.getInquiries().length}</strong></div>
                </div>
            </div>
            <div class="card" style="padding:24px"><h3 style="font-size:16px;font-weight:700;margin-bottom:16px">Recent Applications</h3>
                ${Store.getApplications().slice(-5).reverse().map(a => `
                    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--grey-100)">
                        <div><div style="font-weight:600;font-size:13px">${a.personalDetails?.fullName || 'N/A'}</div><div style="font-size:12px;color:var(--grey-500)">${a.applicationNumber}</div></div>
                        <span class="badge-sm status-${a.status.toLowerCase().replace(' ', '')}">${a.status}</span>
                    </div>`).join('') || '<p style="color:var(--grey-500);font-size:14px">No applications yet</p>'}
            </div>
        </div>`;
    },

    _applications() {
        const apps = Store.getApplications();
        return `<div class="dash-header"><h1>All Applications</h1><p>Manage student admission applications</p></div>
        <div class="search-bar">
            <div class="search-input"><i class="fas fa-search"></i><input type="text" id="admin-search" placeholder="Search by name or application number..." oninput="AdminPanel.filterApps()"></div>
            <select class="filter-select" id="admin-filter" onchange="AdminPanel.filterApps()"><option value="">All Status</option><option>Submitted</option><option>Under Review</option><option>Approved</option><option>Rejected</option><option>Waiting List</option></select>
        </div>
        <div style="overflow-x:auto"><table class="data-table" id="apps-table"><thead><tr><th>App No.</th><th>Name</th><th>Course Pref</th><th>Exam</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead><tbody>
        ${apps.length ? apps.map(a => `<tr data-app="${a.applicationNumber}">
            <td><strong>${a.applicationNumber}</strong></td>
            <td>${a.personalDetails?.fullName || 'N/A'}</td>
            <td>${a.coursePrefs?.pref1 || 'N/A'}</td>
            <td>${a.entranceExam?.examType || 'N/A'}</td>
            <td><span class="badge-sm status-${a.status.toLowerCase().replace(' ', '')}">${a.status}</span></td>
            <td>${new Date(a.createdAt).toLocaleDateString()}</td>
            <td><div class="table-actions">
                <button class="table-action-view" title="View" onclick="AdminPanel.viewApp('${a.applicationNumber}')"><i class="fas fa-eye"></i></button>
                <button class="table-action-approve" title="Approve" onclick="AdminPanel.updateStatus('${a.applicationNumber}','Approved')"><i class="fas fa-check"></i></button>
                <button class="table-action-reject" title="Reject" onclick="AdminPanel.updateStatus('${a.applicationNumber}','Rejected')"><i class="fas fa-times"></i></button>
            </div></td>
        </tr>`).join('') : '<tr><td colspan="7" style="text-align:center;padding:32px;color:var(--grey-500)">No applications found</td></tr>'}
        </tbody></table></div>`;
    },

    filterApps() {
        const q = (document.getElementById('admin-search')?.value || '').toLowerCase();
        const f = document.getElementById('admin-filter')?.value || '';
        document.querySelectorAll('#apps-table tbody tr').forEach(tr => {
            const text = tr.textContent.toLowerCase();
            const match = (!q || text.includes(q)) && (!f || text.includes(f.toLowerCase()));
            tr.style.display = match ? '' : 'none';
        });
    },

    viewApp(appNum) {
        const app = Store.getApplicationByNumber(appNum);
        if (!app) return;
        const p = app.personalDetails || {}; const ed = app.educationalDetails || {};
        const ex = app.entranceExam || {}; const cp = app.coursePrefs || {};
        const sc = app.scholarship || {};
        const el = document.getElementById('admin-main');
        el.innerHTML = `<div class="dash-header"><h1><button class="btn-link" onclick="AdminPanel.switchTab('applications')" style="margin-right:8px"><i class="fas fa-arrow-left"></i></button> Application Details</h1><p>${app.applicationNumber}</p></div>
        <div style="display:flex;gap:12px;margin-bottom:24px;flex-wrap:wrap">
            <span class="badge-sm status-${app.status.toLowerCase().replace(' ', '')}" style="padding:8px 16px;font-size:13px">${app.status}</span>
            <select id="status-change" style="padding:8px 12px;border-radius:6px;border:2px solid var(--grey-200);font-size:13px">
                <option value="">Change Status...</option><option>Submitted</option><option>Under Review</option><option>Approved</option><option>Rejected</option><option>Waiting List</option>
            </select>
            <button class="btn-primary btn-sm" onclick="AdminPanel.updateStatusFromSelect('${appNum}')"><i class="fas fa-save"></i> Update</button>
            <button class="btn-secondary btn-sm" onclick="App.downloadPDF('${appNum}')"><i class="fas fa-download"></i> Download PDF</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
            <div class="card" style="padding:24px"><h3 style="font-size:16px;font-weight:700;margin-bottom:16px">Personal Details</h3>
                ${this._detailRow('Name', p.fullName)}${this._detailRow('DOB', p.dob)}${this._detailRow('Gender', p.gender)}${this._detailRow('Aadhaar', p.aadhaar)}${this._detailRow('Mobile', p.mobile)}${this._detailRow('Email', p.email)}${this._detailRow('Father', p.fatherName)}${this._detailRow('Mother', p.motherName)}${this._detailRow('Category', p.category)}${this._detailRow('Address', p.address)}${this._detailRow('District', p.district)}${this._detailRow('State', p.state)}${this._detailRow('Pincode', p.pincode)}
            </div>
            <div class="card" style="padding:24px"><h3 style="font-size:16px;font-weight:700;margin-bottom:16px">Educational Details</h3>
                <h4 style="font-size:13px;font-weight:600;color:var(--primary);margin-bottom:8px">SSC / 10th</h4>
                ${this._detailRow('School', ed.sscSchool)}${this._detailRow('Board', ed.sscBoard)}${this._detailRow('Year', ed.sscYear)}${this._detailRow('Score', ed.sscScore)}
                <h4 style="font-size:13px;font-weight:600;color:var(--primary);margin:16px 0 8px">Intermediate</h4>
                ${this._detailRow('College', ed.interCollege)}${this._detailRow('Stream', ed.interStream)}${this._detailRow('Year', ed.interYear)}${this._detailRow('Score', ed.interScore)}
            </div>
            <div class="card" style="padding:24px"><h3 style="font-size:16px;font-weight:700;margin-bottom:16px">Entrance & Preferences</h3>
                ${this._detailRow('Exam', ex.examType)}${this._detailRow('Hall Ticket', ex.hallTicket)}${this._detailRow('Rank', ex.examRank)}${this._detailRow('Score', ex.examScore)}
                <h4 style="font-size:13px;font-weight:600;color:var(--primary);margin:16px 0 8px">Course Preferences</h4>
                ${this._detailRow('1st Pref', cp.pref1)}${this._detailRow('2nd Pref', cp.pref2)}${this._detailRow('3rd Pref', cp.pref3)}${this._detailRow('Type', cp.admissionType)}
            </div>
            <div class="card" style="padding:24px"><h3 style="font-size:16px;font-weight:700;margin-bottom:16px">Scholarship & Documents</h3>
                ${this._detailRow('Income', sc.income)}${this._detailRow('Scholarship', sc.scholarship)}
                <h4 style="font-size:13px;font-weight:600;color:var(--primary);margin:16px 0 8px">Uploaded Documents</h4>
                ${Object.entries(app.documents || {}).map(([k, v]) => v ? this._detailRow(k.replace('doc_', '').toUpperCase(), `<i class="fas fa-file" style="color:var(--success)"></i> ${v}`) : '').join('')}
                <h4 style="font-size:13px;font-weight:600;color:var(--primary);margin:16px 0 8px">Status History</h4>
                ${(app.statusHistory || []).map(h => `<div style="display:flex;gap:8px;font-size:13px;padding:6px 0;border-bottom:1px solid var(--grey-100)"><span class="badge-sm status-${h.status.toLowerCase().replace(' ', '')}">${h.status}</span><span style="color:var(--grey-500)">${new Date(h.date).toLocaleString()}</span></div>`).join('')}
            </div>
        </div>`;
    },

    _detailRow(label, value) {
        return `<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--grey-50);font-size:13px"><span style="color:var(--grey-500)">${label}</span><span style="font-weight:600">${value || '—'}</span></div>`;
    },

    async updateStatus(appNum, status) {
        if (!confirm(`Change status of ${appNum} to "${status}"?`)) return;
        const res = await Store.updateApplicationStatus(appNum, status, `Status changed to ${status} by admin`);
        if (res.success) { App.toast(`Application ${status.toLowerCase()}`, 'success'); this.switchTab('applications'); }
        else App.toast(res.error, 'error');
    },

    updateStatusFromSelect(appNum) {
        const s = document.getElementById('status-change')?.value;
        if (!s) { App.toast('Select a status', 'warning'); return; }
        this.updateStatus(appNum, s);
    },

    _students() {
        const students = Store.getStudents();
        return `<div class="dash-header"><h1>Registered Students</h1><p>${students.length} students registered</p></div>
        <div style="overflow-x:auto"><table class="data-table"><thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Registered</th><th>Applications</th></tr></thead><tbody>
        ${students.length ? students.map(s => `<tr><td>${s.id}</td><td><strong>${s.name}</strong></td><td>${s.email}</td><td>${s.phone}</td><td>${new Date(s.createdAt).toLocaleDateString()}</td><td>${Store.getStudentApplications(s.id).length}</td></tr>`).join('')
                : '<tr><td colspan="6" style="text-align:center;padding:32px;color:var(--grey-500)">No students registered</td></tr>'}
        </tbody></table></div>`;
    },

    _dates() {
        const dates = Store.getDates();
        return `<div class="dash-header"><h1>Important Dates</h1><p>Manage admission timeline dates</p></div>
        <div class="card" style="padding:24px">
            <form onsubmit="AdminPanel.saveDates(event)">
                ${dates.map((d, i) => `<div class="form-row" style="margin-bottom:16px;align-items:end">
                    <div class="form-group" style="margin-bottom:0"><label>${d.label}</label><input type="text" name="date_${i}" value="${d.date}"></div>
                    <div class="form-group" style="margin-bottom:0"><label>Label</label><input type="text" name="label_${i}" value="${d.label}"></div>
                </div>`).join('')}
                <button type="submit" class="btn-primary mt-16"><i class="fas fa-save"></i> Save Dates</button>
            </form>
        </div>`;
    },

    async saveDates(e) {
        e.preventDefault();
        const fd = new FormData(e.target);
        const dates = Store.getDates().map((d, i) => ({ ...d, date: fd.get(`date_${i}`) || d.date, label: fd.get(`label_${i}`) || d.label }));
        await Store.updateDates(dates);
        App.toast('Dates updated successfully', 'success');
    },

    _inquiries() {
        const inqs = Store.getInquiries();
        return `<div class="dash-header"><h1>Inquiries</h1><p>${inqs.length} inquiry messages</p></div>
        ${inqs.length ? inqs.reverse().map(q => `<div class="card" style="padding:20px;margin-bottom:16px">
            <div style="display:flex;justify-content:space-between;margin-bottom:8px"><strong>${q.name}</strong><span style="font-size:12px;color:var(--grey-500)">${new Date(q.date).toLocaleString()}</span></div>
            <div style="font-size:13px;color:var(--grey-500);margin-bottom:4px">${q.email} &middot; ${q.subject || ''}</div>
            <p style="font-size:14px">${q.message}</p>
        </div>`).join('') : '<div class="card" style="padding:32px;text-align:center;color:var(--grey-500)">No inquiries yet</div>'}`;
    },

    _reports() {
        const s = Store.getStats();
        const apps = Store.getApplications();
        const courseCounts = {};
        apps.forEach(a => { const c = a.coursePrefs?.pref1 || 'Unknown'; courseCounts[c] = (courseCounts[c] || 0) + 1; });
        return `<div class="dash-header"><h1>Reports</h1><p>Admission statistics and analytics</p></div>
        <div class="dash-stats">
            <div class="dash-stat-card"><div class="num">${s.students}</div><div class="lbl">Total Students</div></div>
            <div class="dash-stat-card"><div class="num">${s.total}</div><div class="lbl">Applications</div></div>
            <div class="dash-stat-card"><div class="num" style="color:var(--success)">${s.total ? Math.round(s.approved / s.total * 100) : 0}%</div><div class="lbl">Acceptance Rate</div></div>
            <div class="dash-stat-card"><div class="num">${s.waiting}</div><div class="lbl">Waiting List</div></div>
        </div>
        <div class="card" style="padding:24px"><h3 style="font-size:16px;font-weight:700;margin-bottom:16px">Applications by Course</h3>
            ${Object.entries(courseCounts).map(([c, n]) => `<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
                <div style="flex:1;font-size:14px">${c}</div>
                <div style="flex:2;background:var(--grey-100);border-radius:50px;height:24px;overflow:hidden"><div style="background:linear-gradient(90deg,var(--primary),var(--primary-light));height:100%;border-radius:50px;width:${Math.min(n / (s.total || 1) * 100 * 3, 100)}%;transition:width 1s"></div></div>
                <div style="font-weight:700;min-width:30px">${n}</div>
            </div>`).join('') || '<p style="color:var(--grey-500)">No data available</p>'}
        </div>`;
    },

    _bindAdminEvents() { },

    logout() { Store.adminLogout(); window.location.hash = '#home'; App.route(); App.toast('Admin logged out', 'info'); }
};
