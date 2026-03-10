/* ============================================
   DATA STORE - Firebase Integration
   ============================================ */

const Store = {
    // Keys
    SESSION: 'aits_session',
    ADMIN_SESSION: 'aits_admin_session',

    // Admin credentials
    ADMIN_CREDS: { username: 'admin', password: 'admin123' },

    // In-Memory Cache (sync with Firebase)
    cache: {
        students: [],
        applications: [],
        inquiries: [],
        dates: [],
        notifications: []
    },

    _syncLocal() {
        try { localStorage.setItem('aits_db_cache', JSON.stringify(this.cache)); } catch (e) { }
    },

    db: null,

    // --- Utility ---
    _genId() { return 'S' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 4).toUpperCase(); },
    _genAppNum() {
        const yr = new Date().getFullYear();
        const num = String(Math.floor(100000 + Math.random() * 900000));
        return `AITS${yr}${num}`;
    },

    // --- Initialization ---
    async init() {
        // Load from local storage first to prevent data loss if Firebase fails
        try {
            const localData = localStorage.getItem('aits_db_cache');
            if (localData) {
                const parsed = JSON.parse(localData);
                this.cache = { ...this.cache, ...parsed };
            }
        } catch (e) { }

        // Initialize Firebase
        const firebaseConfig = {
            apiKey: "AIzaSyAOZ5evLDpTGvYbbKM1EQevsKQHUv37SaU",
            authDomain: "admission-web-8361d.firebaseapp.com",
            projectId: "admission-web-8361d",
            storageBucket: "admission-web-8361d.firebasestorage.app",
            messagingSenderId: "112751280666",
            appId: "1:112751280666:web:f10ccfc338cd697f5a87a3"
        };
        firebase.initializeApp(firebaseConfig);
        this.db = firebase.firestore();

        // Load all collections into cache concurrently
        const cols = ['students', 'applications', 'inquiries', 'dates', 'notifications'];
        try {
            await Promise.all(cols.map(col =>
                this.db.collection(col).get().then(snap => {
                    const fbData = snap.docs.map(doc => ({ ...doc.data(), _id: doc.id }));
                    const idKey = col === 'applications' ? 'applicationNumber' : 'id';
                    fbData.forEach(item => {
                        const existingIdx = this.cache[col].findIndex(x => x[idKey] === item[idKey]);
                        if (existingIdx >= 0) {
                            this.cache[col][existingIdx] = { ...this.cache[col][existingIdx], ...item };
                        } else {
                            this.cache[col].push(item);
                        }
                    });
                })
            ));
        } catch (e) {
            console.error("Firebase init error (is DB accessible?):", e);
        }
        this._syncLocal();

        // Add default dates if empty
        if (this.cache.dates.length === 0) {
            const defaultDates = [
                { id: 1, label: 'Application Start Date', date: '2026-03-01', icon: 'fa-calendar-plus' },
                { id: 2, label: 'Application Last Date', date: '2026-06-30', icon: 'fa-calendar-xmark' },
                { id: 3, label: 'Counseling Dates', date: '2026-07-15 to 2026-08-10', icon: 'fa-people-arrows' },
                { id: 4, label: 'Result Announcement', date: '2026-08-20', icon: 'fa-bullhorn' }
            ];
            const batch = this.db.batch();
            defaultDates.forEach(d => {
                const ref = this.db.collection('dates').doc();
                batch.set(ref, d);
            });
            await batch.commit().catch(e => console.error(e));
            this.cache.dates = defaultDates;
        }
    },

    // --- Students ---
    getStudents() { return this.cache.students; },

    findStudentByEmail(email) {
        return this.getStudents().find(s => s.email.toLowerCase() === email.toLowerCase());
    },

    async registerStudent(data) {
        if (this.findStudentByEmail(data.email)) return { error: 'Email already registered' };
        const student = {
            id: this._genId(),
            name: data.name,
            email: data.email,
            phone: data.phone,
            password: data.password,
            createdAt: new Date().toISOString()
        };
        // Update local cache & Firebase
        this.cache.students.push(student);
        this._syncLocal();
        await this.db.collection('students').add(student).catch(e => console.error(e));
        return { success: true, student };
    },

    loginStudent(email, password) {
        const student = this.findStudentByEmail(email);
        if (!student) return { error: 'No account found with this email' };
        if (student.password !== password) return { error: 'Incorrect password' };
        localStorage.setItem(this.SESSION, JSON.stringify({ id: student.id, name: student.name, email: student.email, loggedIn: true }));
        return { success: true, student };
    },

    getSession() {
        try { return JSON.parse(localStorage.getItem(this.SESSION)); } catch { return null; }
    },

    logout() { localStorage.removeItem(this.SESSION); },

    // --- Admin ---
    adminLogin(username, password) {
        if (username === this.ADMIN_CREDS.username && password === this.ADMIN_CREDS.password) {
            localStorage.setItem(this.ADMIN_SESSION, JSON.stringify({ loggedIn: true, username }));
            return { success: true };
        }
        return { error: 'Invalid admin credentials' };
    },

    getAdminSession() {
        try { return JSON.parse(localStorage.getItem(this.ADMIN_SESSION)); } catch { return null; }
    },

    adminLogout() { localStorage.removeItem(this.ADMIN_SESSION); },

    // --- Applications ---
    getApplications() { return this.cache.applications; },

    getStudentApplications(studentId) {
        return this.getApplications().filter(a => a.studentId === studentId);
    },

    getApplicationByNumber(appNumber) {
        return this.getApplications().find(a => a.applicationNumber === appNumber);
    },

    async createApplication(studentId, formData) {
        const appNumber = this._genAppNum();
        const application = {
            applicationNumber: appNumber,
            studentId,
            ...formData,
            status: 'Submitted',
            statusHistory: [{ status: 'Submitted', date: new Date().toISOString(), note: 'Application submitted successfully' }],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        // Update local cache & Firebase
        this.cache.applications.push(application);
        this._syncLocal();
        await this.db.collection('applications').add(application).catch(e => console.error(e));

        // Add notification safely
        await this.addNotification(studentId, `Application ${appNumber} submitted successfully!`, 'success');

        return { success: true, applicationNumber: appNumber, application };
    },

    async updateApplicationStatus(appNumber, status, note) {
        const idx = this.cache.applications.findIndex(a => a.applicationNumber === appNumber);
        if (idx === -1) return { error: 'Application not found' };

        this.cache.applications[idx].status = status;
        this.cache.applications[idx].statusHistory.push({ status, date: new Date().toISOString(), note: note || '' });
        this.cache.applications[idx].updatedAt = new Date().toISOString();
        this._syncLocal();

        // Update inside Firebase finding it by applicationNumber
        try {
            const snap = await this.db.collection('applications').where('applicationNumber', '==', appNumber).get();
            if (!snap.empty) {
                await this.db.collection('applications').doc(snap.docs[0].id).update({
                    status: status,
                    statusHistory: this.cache.applications[idx].statusHistory,
                    updatedAt: this.cache.applications[idx].updatedAt
                });
            }
        } catch (e) { console.error(e); }

        // Notification
        await this.addNotification(this.cache.applications[idx].studentId, `Application ${appNumber}: Status updated to "${status}"`, status === 'Approved' ? 'success' : status === 'Rejected' ? 'error' : 'info');
        return { success: true };
    },

    checkStatus(appNumber, dob) {
        const app = this.getApplicationByNumber(appNumber);
        if (!app) return { error: 'Application not found' };
        if (app.personalDetails && app.personalDetails.dob !== dob) return { error: 'Date of birth does not match' };
        return { success: true, application: app };
    },

    // --- Notifications ---
    getNotifications(studentId) {
        return this.cache.notifications.filter(n => n.studentId === studentId);
    },

    async addNotification(studentId, message, type) {
        const notif = { id: Date.now(), studentId, message, type, date: new Date().toISOString(), read: false };
        this.cache.notifications.unshift(notif);
        this._syncLocal();
        await this.db.collection('notifications').add(notif).catch(e => console.error(e));
    },

    // --- Inquiries ---
    getInquiries() { return this.cache.inquiries; },

    async addInquiry(data) {
        const inq = { id: Date.now(), ...data, date: new Date().toISOString() };
        this.cache.inquiries.push(inq);
        this._syncLocal();
        await this.db.collection('inquiries').add(inq).catch(e => console.error(e));
        return { success: true };
    },

    // --- Important Dates ---
    getDates() { return this.cache.dates; },

    async updateDates(dates) {
        this.cache.dates = dates;
        this._syncLocal();
        try {
            const snap = await this.db.collection('dates').get();
            const batch = this.db.batch();
            snap.docs.forEach(doc => batch.delete(doc.ref));
            dates.forEach(d => {
                const ref = this.db.collection('dates').doc();
                batch.set(ref, d);
            });
            await batch.commit();
        } catch (e) { console.error(e); }
    },

    // --- Stats ---
    getStats() {
        const apps = this.getApplications();
        return {
            total: apps.length,
            submitted: apps.filter(a => a.status === 'Submitted').length,
            review: apps.filter(a => a.status === 'Under Review').length,
            approved: apps.filter(a => a.status === 'Approved').length,
            rejected: apps.filter(a => a.status === 'Rejected').length,
            waiting: apps.filter(a => a.status === 'Waiting List').length,
            students: this.getStudents().length
        };
    }
};
