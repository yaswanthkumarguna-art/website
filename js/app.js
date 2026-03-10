/* ============================================
   MAIN APPLICATION - Routing, Auth, Events
   ============================================ */

const App = {
    async init() {
        window.addEventListener('hashchange', () => this.route());
        window.addEventListener('scroll', () => {
            document.getElementById('main-header')?.classList.toggle('scrolled', window.scrollY > 20);
        });

        // Show loading state or render immediately
        this.route();
        this._updateAuthUI();

        // Load Firebase data in background
        await Store.init();

        // Re-render once data is loaded to show dynamic content
        this.route();
        this._updateAuthUI();
    },

    // ===== ROUTING =====
    route() {
        const hash = (window.location.hash || '#home').replace('#', '');
        const page = hash.split('/')[0];
        const main = document.getElementById('main-content');
        const footer = document.getElementById('main-footer');

        // Update active nav
        document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(l => {
            l.classList.toggle('active', l.dataset.page === page);
        });

        // Show/hide footer for dashboard/admin
        if (footer) footer.style.display = (page === 'dashboard' || page === 'admin') ? 'none' : '';

        switch (page) {
            case 'home': main.innerHTML = Pages.home(); break;
            case 'courses': main.innerHTML = Pages.courses(); break;
            case 'admission': main.innerHTML = Pages.admission(); break;
            case 'apply': main.innerHTML = FormHandler.render(); break;
            case 'status': main.innerHTML = Pages.status(); break;
            case 'dashboard': main.innerHTML = this._renderDashboard(); break;
            case 'contact': main.innerHTML = Pages.contact(); break;
            case 'admin': main.innerHTML = AdminPanel.render(); break;
            default: main.innerHTML = Pages.home(); break;
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    // ===== STUDENT DASHBOARD =====
    _dashTab: 'overview',

    _renderDashboard() {
        const session = Store.getSession();
        if (!session || !session.loggedIn) {
            return `<div class="status-page"><div class="section-header"><span class="tag">Dashboard</span><h2>Student Dashboard</h2><p>Please login to access your dashboard</p></div>
            <button class="btn-primary" onclick="App.showModal('login')" style="margin-top:20px"><i class="fas fa-sign-in-alt"></i> Login</button></div>`;
        }
        const apps = Store.getStudentApplications(session.id);
        const notifs = Store.getNotifications(session.id);
        return `<div class="dashboard"><aside class="dash-sidebar">
            <div class="dash-sidebar-user"><div class="dash-sidebar-avatar">${session.name.charAt(0).toUpperCase()}</div><div><h3>${session.name}</h3><p>${session.email}</p></div></div>
            <div class="dash-sidebar-link active" onclick="App.dashSwitch('overview',this)"><i class="fas fa-tachometer-alt"></i>Overview</div>
            <div class="dash-sidebar-link" onclick="App.dashSwitch('applications',this)"><i class="fas fa-file-alt"></i>My Applications</div>
            <div class="dash-sidebar-link" onclick="App.dashSwitch('notifications',this)"><i class="fas fa-bell"></i>Notifications ${notifs.length ? `<span style="background:var(--error);color:white;border-radius:50%;width:20px;height:20px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;margin-left:auto">${notifs.length}</span>` : ''}</div>
            <div class="dash-sidebar-link" onclick="App.dashSwitch('profile',this)"><i class="fas fa-user-cog"></i>Profile</div>
            <div class="dash-sidebar-link" onclick="App.studentLogout()" style="color:var(--error)"><i class="fas fa-sign-out-alt"></i>Logout</div>
        </aside><div class="dash-main" id="dash-main">${this._dashContent(session, apps, notifs)}</div></div>`;
    },

    dashSwitch(tab, el) {
        this._dashTab = tab;
        const session = Store.getSession();
        const apps = Store.getStudentApplications(session.id);
        const notifs = Store.getNotifications(session.id);
        document.getElementById('dash-main').innerHTML = this._dashContent(session, apps, notifs);
        document.querySelectorAll('.dash-sidebar-link').forEach(l => l.classList.remove('active'));
        if (el) el.classList.add('active');
    },

    _dashContent(session, apps, notifs) {
        switch (this._dashTab) {
            case 'overview':
                return `<div class="dash-header"><h1>Welcome, ${session.name}!</h1><p>Here's your application overview</p></div>
                <div class="dash-stats" style="grid-template-columns:repeat(3,1fr)">
                    <div class="dash-stat-card"><div class="num">${apps.length}</div><div class="lbl">Total Applications</div></div>
                    <div class="dash-stat-card"><div class="num" style="color:var(--success)">${apps.filter(a => a.status === 'Approved').length}</div><div class="lbl">Approved</div></div>
                    <div class="dash-stat-card"><div class="num" style="color:var(--warning)">${apps.filter(a => ['Submitted', 'Under Review'].includes(a.status)).length}</div><div class="lbl">Pending</div></div>
                </div>
                ${apps.length ? `<h3 style="font-size:18px;font-weight:700;margin-bottom:16px">Your Applications</h3>
                ${apps.map(a => `<div class="card" style="padding:20px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
                    <div><div style="font-weight:700">${a.applicationNumber}</div><div style="font-size:13px;color:var(--grey-500)">${a.coursePrefs?.pref1 || ''} &middot; ${new Date(a.createdAt).toLocaleDateString()}</div></div>
                    <div style="display:flex;gap:10px;align-items:center">
                        <span class="badge-sm status-${a.status.toLowerCase().replace(' ', '')}" style="padding:6px 14px">${a.status}</span>
                        <button class="btn-secondary btn-sm" onclick="App.downloadPDF('${a.applicationNumber}')"><i class="fas fa-download"></i> PDF</button>
                    </div>
                </div>`).join('')}` : `<div class="card" style="padding:48px;text-align:center"><i class="fas fa-file-alt" style="font-size:48px;color:var(--grey-300);margin-bottom:16px"></i><h3>No Applications Yet</h3><p style="color:var(--grey-500);margin-bottom:20px">Start your admission application now</p><a href="#apply" class="btn-primary"><i class="fas fa-edit"></i> Apply Now</a></div>`}`;

            case 'applications':
                return `<div class="dash-header"><h1>My Applications</h1><p>View and manage your submitted applications</p></div>
                ${apps.length ? apps.map(a => `<div class="card" style="padding:24px;margin-bottom:20px">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;flex-wrap:wrap;gap:8px">
                        <div><h3 style="font-size:18px">${a.applicationNumber}</h3><p style="font-size:13px;color:var(--grey-500)">Submitted: ${new Date(a.createdAt).toLocaleString()}</p></div>
                        <span class="badge-sm status-${a.status.toLowerCase().replace(' ', '')}" style="padding:8px 16px;font-size:13px">${a.status}</span>
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-bottom:16px">
                        <div style="font-size:13px"><span style="color:var(--grey-500)">Name:</span> <strong>${a.personalDetails?.fullName || '—'}</strong></div>
                        <div style="font-size:13px"><span style="color:var(--grey-500)">Course:</span> <strong>${a.coursePrefs?.pref1 || '—'}</strong></div>
                        <div style="font-size:13px"><span style="color:var(--grey-500)">Exam:</span> <strong>${a.entranceExam?.examType || '—'}</strong></div>
                        <div style="font-size:13px"><span style="color:var(--grey-500)">Type:</span> <strong>${a.coursePrefs?.admissionType || '—'}</strong></div>
                    </div>
                    <div style="display:flex;gap:10px;flex-wrap:wrap">
                        <button class="btn-primary btn-sm" onclick="App.downloadPDF('${a.applicationNumber}')"><i class="fas fa-download"></i> Download PDF</button>
                    </div>
                </div>`).join('') : '<div class="card" style="padding:40px;text-align:center;color:var(--grey-500)">No applications submitted yet</div>'}`;

            case 'notifications':
                return `<div class="dash-header"><h1>Notifications</h1><p>Your admission updates and alerts</p></div>
                ${notifs.length ? notifs.map(n => `<div class="card" style="padding:16px;margin-bottom:12px;display:flex;align-items:center;gap:14px;border-left:4px solid ${n.type === 'success' ? 'var(--success)' : n.type === 'error' ? 'var(--error)' : 'var(--info)'}">
                    <i class="fas ${n.type === 'success' ? 'fa-check-circle' : n.type === 'error' ? 'fa-times-circle' : 'fa-info-circle'}" style="font-size:20px;color:${n.type === 'success' ? 'var(--success)' : n.type === 'error' ? 'var(--error)' : 'var(--info)'}"></i>
                    <div style="flex:1"><div style="font-size:14px">${n.message}</div><div style="font-size:12px;color:var(--grey-500)">${new Date(n.date).toLocaleString()}</div></div>
                </div>`).join('') : '<div class="card" style="padding:40px;text-align:center;color:var(--grey-500)">No notifications</div>'}`;

            case 'profile':
                return `<div class="dash-header"><h1>Profile</h1><p>Your account information</p></div>
                <div class="card" style="padding:32px;max-width:500px">
                    <div style="display:flex;align-items:center;gap:20px;margin-bottom:24px">
                        <div class="dash-sidebar-avatar" style="width:72px;height:72px;font-size:28px">${session.name.charAt(0).toUpperCase()}</div>
                        <div><h3 style="font-size:20px">${session.name}</h3><p style="color:var(--grey-500)">${session.email}</p></div>
                    </div>
                    <div style="border-top:1px solid var(--grey-200);padding-top:16px">
                        <div style="display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--grey-100);font-size:14px"><span style="color:var(--grey-500)">Student ID</span><strong>${session.id}</strong></div>
                        <div style="display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--grey-100);font-size:14px"><span style="color:var(--grey-500)">Email</span><strong>${session.email}</strong></div>
                        <div style="display:flex;justify-content:space-between;padding:12px 0;font-size:14px"><span style="color:var(--grey-500)">Applications</span><strong>${apps.length}</strong></div>
                    </div>
                </div>`;
            default: return '';
        }
    },

    // ===== AUTH =====
    handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const pass = document.getElementById('login-password').value;
        const res = Store.loginStudent(email, pass);
        if (res.success) {
            this.closeModal('login');
            this._updateAuthUI();
            this.toast(`Welcome back, ${res.student.name}!`, 'success');
            window.location.hash = '#dashboard';
        } else { this.toast(res.error, 'error'); }
    },

    handleRegister(e) {
        e.preventDefault();
        const name = document.getElementById('reg-name').value;
        const email = document.getElementById('reg-email').value;
        const phone = document.getElementById('reg-phone').value;
        const pass = document.getElementById('reg-password').value;
        const confirm = document.getElementById('reg-confirm').value;
        if (pass !== confirm) { this.toast('Passwords do not match', 'error'); return; }
        this._pendingReg = { name, email, phone, password: pass };
        this.closeModal('register');
        this.showModal('otp');
        this._startOTPTimer();
    },

    async handleOTP(e) {
        e.preventDefault();
        const boxes = document.querySelectorAll('.otp-box');
        const otp = Array.from(boxes).map(b => b.value).join('');
        if (otp.length !== 6) { this.toast('Enter all 6 digits', 'error'); return; }
        // Simulate OTP verification (accept any 6-digit code)
        if (this._pendingReg) {
            const res = await Store.registerStudent(this._pendingReg);
            if (res.success) {
                Store.loginStudent(this._pendingReg.email, this._pendingReg.password);
                this.closeModal('otp');
                this._updateAuthUI();
                this.toast('Registration successful! Welcome to AITS.', 'success');
                this._pendingReg = null;
                window.location.hash = '#dashboard';
            } else { this.toast(res.error, 'error'); }
        }
    },

    handleAdminLogin(e) {
        e.preventDefault();
        const user = document.getElementById('admin-username').value;
        const pass = document.getElementById('admin-password').value;
        const res = Store.adminLogin(user, pass);
        if (res.success) {
            this.closeModal('admin-login');
            this.toast('Admin login successful', 'success');
            window.location.hash = '#admin';
        } else { this.toast(res.error, 'error'); }
    },

    studentLogout() {
        Store.logout();
        this._updateAuthUI();
        this._dashTab = 'overview';
        window.location.hash = '#home';
        this.toast('Logged out successfully', 'info');
    },

    _updateAuthUI() {
        const session = Store.getSession();
        const btn = document.getElementById('btn-login-header');
        if (btn) {
            if (session && session.loggedIn) {
                btn.innerHTML = `<i class="fas fa-user-circle"></i> ${session.name.split(' ')[0]}`;
                btn.onclick = () => { window.location.hash = '#dashboard'; };
            } else {
                btn.innerHTML = '<i class="fas fa-user"></i> Login';
                btn.onclick = () => App.showModal('login');
            }
        }
    },

    // ===== OTP =====
    _otpTimer: null,
    _startOTPTimer() {
        let sec = 30;
        const el = document.getElementById('otp-countdown');
        const timerP = document.getElementById('otp-timer');
        const resendBtn = document.getElementById('btn-resend-otp');
        if (resendBtn) resendBtn.style.display = 'none';
        if (timerP) timerP.style.display = '';
        clearInterval(this._otpTimer);
        this._otpTimer = setInterval(() => {
            sec--;
            if (el) el.textContent = sec;
            if (sec <= 0) {
                clearInterval(this._otpTimer);
                if (timerP) timerP.style.display = 'none';
                if (resendBtn) resendBtn.style.display = '';
            }
        }, 1000);
    },

    resendOTP() { this._startOTPTimer(); this.toast('OTP resent!', 'info'); },

    otpInput(inp) {
        if (inp.value.length === 1) {
            const next = inp.nextElementSibling;
            if (next && next.classList.contains('otp-box')) next.focus();
        }
    },

    otpKeydown(e, inp) {
        if (e.key === 'Backspace' && !inp.value) {
            const prev = inp.previousElementSibling;
            if (prev && prev.classList.contains('otp-box')) prev.focus();
        }
    },

    // ===== STATUS CHECK =====
    checkStatus(e) {
        e.preventDefault();
        const appNum = document.getElementById('status-appnum').value.trim();
        const dob = document.getElementById('status-dob').value;
        const res = Store.checkStatus(appNum, dob);
        const container = document.getElementById('status-result');
        if (res.success) {
            const a = res.application;
            const statusClass = a.status.toLowerCase().replace(' ', '');
            container.innerHTML = `<div class="card status-card" style="margin-top:24px">
                <div class="status-badge status-${statusClass}"><i class="fas ${a.status === 'Approved' ? 'fa-check-circle' : a.status === 'Rejected' ? 'fa-times-circle' : 'fa-clock'}"></i> ${a.status}</div>
                <div class="status-details">
                    <div class="row"><span class="label">Application No.</span><span class="value">${a.applicationNumber}</span></div>
                    <div class="row"><span class="label">Name</span><span class="value">${a.personalDetails?.fullName || '—'}</span></div>
                    <div class="row"><span class="label">Course</span><span class="value">${a.coursePrefs?.pref1 || '—'}</span></div>
                    <div class="row"><span class="label">Submitted</span><span class="value">${new Date(a.createdAt).toLocaleDateString()}</span></div>
                    <div class="row"><span class="label">Last Updated</span><span class="value">${new Date(a.updatedAt).toLocaleDateString()}</span></div>
                </div>
            </div>`;
        } else {
            container.innerHTML = `<div class="card" style="margin-top:24px;padding:24px;border-left:4px solid var(--error)"><p style="color:var(--error);font-weight:600"><i class="fas fa-exclamation-circle"></i> ${res.error}</p></div>`;
        }
    },

    // ===== CONTACT / INQUIRY =====
    async handleInquiry(e) {
        e.preventDefault();
        const data = {
            name: document.getElementById('inq-name').value,
            email: document.getElementById('inq-email').value,
            subject: document.getElementById('inq-subject').value,
            message: document.getElementById('inq-message').value
        };
        await Store.addInquiry(data);
        this.toast('Message sent successfully! We will get back to you soon.', 'success');
        e.target.reset();
    },

    // ===== MODALS =====
    showModal(id) {
        const modal = document.getElementById('modal-' + id);
        if (modal) { modal.classList.add('active'); document.body.style.overflow = 'hidden'; }
    },
    closeModal(id) {
        const modal = document.getElementById('modal-' + id);
        if (modal) { modal.classList.remove('active'); document.body.style.overflow = ''; }
    },
    switchModal(from, to) { this.closeModal(from); setTimeout(() => this.showModal(to), 200); },

    // ===== MOBILE NAV =====
    toggleMobileNav() {
        document.getElementById('mobile-nav')?.classList.toggle('active');
        document.getElementById('mobile-nav-overlay')?.classList.toggle('active');
    },

    // ===== TOAST =====
    toast(msg, type = 'info') {
        const container = document.getElementById('toast-container');
        const icons = { success: 'fa-check-circle', error: 'fa-times-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle' };
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i><span>${msg}</span>`;
        container.appendChild(toast);
        setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(100%)'; setTimeout(() => toast.remove(), 300); }, 4000);
    },

    // ===== PDF DOWNLOAD =====
    downloadPDF(appNum) {
        const app = Store.getApplicationByNumber(appNum);
        if (!app) { this.toast('Application not found', 'error'); return; }
        const p = app.personalDetails || {}; const ed = app.educationalDetails || {};
        const ex = app.entranceExam || {}; const cp = app.coursePrefs || {};
        const sc = app.scholarship || {};
        const content = `
AITS ENGINEERING COLLEGE - ADMISSION APPLICATION
==================================================
Application Number: ${app.applicationNumber}
Status: ${app.status}
Date: ${new Date(app.createdAt).toLocaleString()}

PERSONAL DETAILS
-----------------
Name: ${p.fullName || ''}
Date of Birth: ${p.dob || ''}
Gender: ${p.gender || ''}
Aadhaar: ${p.aadhaar || ''}
Mobile: ${p.mobile || ''}
Email: ${p.email || ''}
Father: ${p.fatherName || ''}
Mother: ${p.motherName || ''}
Category: ${p.category || ''}
Address: ${p.address || ''}, ${p.district || ''}, ${p.state || ''} - ${p.pincode || ''}

EDUCATIONAL DETAILS
--------------------
SSC School: ${ed.sscSchool || ''} | Board: ${ed.sscBoard || ''} | Year: ${ed.sscYear || ''} | Score: ${ed.sscScore || ''}
Inter College: ${ed.interCollege || ''} | Stream: ${ed.interStream || ''} | Year: ${ed.interYear || ''} | Score: ${ed.interScore || ''}

ENTRANCE EXAM
--------------
Exam: ${ex.examType || ''} | Hall Ticket: ${ex.hallTicket || ''} | Rank: ${ex.examRank || ''} | Score: ${ex.examScore || ''}

COURSE PREFERENCES
-------------------
1st: ${cp.pref1 || ''}
2nd: ${cp.pref2 || ''}
3rd: ${cp.pref3 || ''}
Admission Type: ${cp.admissionType || ''}

SCHOLARSHIP
------------
Income: ${sc.income || ''}
Scholarship: ${sc.scholarship || ''}
`;
        const blob = new Blob([content], { type: 'text/plain' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `Application_${app.applicationNumber}.txt`;
        a.click();
        URL.revokeObjectURL(a.href);
        this.toast('Application downloaded!', 'success');
    }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => App.init());
