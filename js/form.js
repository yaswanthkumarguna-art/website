/* ============================================
   MULTI-STEP APPLICATION FORM
   ============================================ */

const FormHandler = {
    currentStep: 0,
    totalSteps: 6,
    formData: {},

    render() {
        const session = Store.getSession();
        if (!session || !session.loggedIn) {
            return `<div class="status-page">
                <div class="section-header"><span class="tag">Apply</span><h2>Online Application Form</h2>
                <p>Please login or register to start your application</p></div>
                <div style="display:flex;gap:14px;justify-content:center;margin-top:24px">
                    <button class="btn-primary" onclick="App.showModal('login')"><i class="fas fa-sign-in-alt"></i> Login</button>
                    <button class="btn-secondary" onclick="App.showModal('register')"><i class="fas fa-user-plus"></i> Register</button>
                </div>
            </div>`;
        }
        this.currentStep = 0;
        this.formData = {};
        return `<div class="form-page">
            <div class="section-header" style="margin-bottom:24px"><span class="tag">Application</span><h2>Online Application Form</h2><p>Complete all sections to submit your application</p></div>
            <div class="form-progress" id="form-progress">
                ${['Personal', 'Education', 'Entrance', 'Preferences', 'Scholarship', 'Documents'].map((l, i) => `
                    <div class="form-step-indicator ${i === 0 ? 'active' : ''}" data-step="${i}">
                        <div class="form-step-num">${i + 1}</div>
                        <div class="form-step-label">${l}</div>
                    </div>`).join('')}
                <div class="form-progress-bar" id="form-progress-bar" style="width:0%"></div>
            </div>
            <form id="application-form" onsubmit="FormHandler.submit(event)">
                ${this._section1()}${this._section2()}${this._section3()}${this._section4()}${this._section5()}${this._section6()}
            </form>
        </div>`;
    },

    _section1() {
        return `<div class="form-section active" data-section="0">
            <h3 class="form-section-title"><i class="fas fa-user" style="color:var(--primary);margin-right:8px"></i>Personal Details</h3>
            <p class="form-section-desc">Fill in your personal information accurately</p>
            <div class="form-row"><div class="form-group"><label>Full Name *</label><input type="text" name="fullName" required placeholder="Enter full name"></div><div class="form-group"><label>Date of Birth *</label><input type="date" name="dob" required></div></div>
            <div class="form-row"><div class="form-group"><label>Gender *</label><select name="gender" required><option value="">Select</option><option>Male</option><option>Female</option><option>Other</option></select></div><div class="form-group"><label>Aadhaar Number *</label><input type="text" name="aadhaar" pattern="[0-9]{12}" placeholder="12-digit Aadhaar" required></div></div>
            <div class="form-row"><div class="form-group"><label>Mobile Number *</label><input type="tel" name="mobile" pattern="[0-9]{10}" placeholder="10-digit mobile" required></div><div class="form-group"><label>Email Address *</label><input type="email" name="email" required placeholder="you@email.com"></div></div>
            <div class="form-row"><div class="form-group"><label>Father's Name *</label><input type="text" name="fatherName" required placeholder="Father's name"></div><div class="form-group"><label>Mother's Name *</label><input type="text" name="motherName" required placeholder="Mother's name"></div></div>
            <div class="form-row"><div class="form-group"><label>Parent Mobile *</label><input type="tel" name="parentMobile" pattern="[0-9]{10}" placeholder="Parent mobile" required></div><div class="form-group"><label>Category *</label><select name="category" required><option value="">Select</option><option>OC</option><option>BC-A</option><option>BC-B</option><option>BC-C</option><option>BC-D</option><option>BC-E</option><option>SC</option><option>ST</option></select></div></div>
            <div class="form-group"><label>Address *</label><textarea name="address" rows="2" required placeholder="Full postal address"></textarea></div>
            <div class="form-row"><div class="form-group"><label>District *</label><input type="text" name="district" required placeholder="District"></div><div class="form-group"><label>State *</label><select name="state" required><option value="">Select</option><option>Telangana</option><option>Andhra Pradesh</option><option>Karnataka</option><option>Tamil Nadu</option><option>Maharashtra</option><option>Other</option></select></div></div>
            <div class="form-row"><div class="form-group"><label>Pincode *</label><input type="text" name="pincode" pattern="[0-9]{6}" placeholder="6-digit pincode" required></div><div class="form-group"></div></div>
            <div class="form-actions"><div></div><button type="button" class="btn-primary" onclick="FormHandler.next()">Next <i class="fas fa-arrow-right"></i></button></div>
        </div>`;
    },

    _section2() {
        return `<div class="form-section" data-section="1">
            <h3 class="form-section-title"><i class="fas fa-book" style="color:var(--primary);margin-right:8px"></i>Educational Details</h3>
            <p class="form-section-desc">Provide your academic background</p>
            <h4 style="font-size:16px;font-weight:700;margin-bottom:16px;padding-bottom:8px;border-bottom:2px solid var(--primary-50)">SSC / 10th Details</h4>
            <div class="form-row"><div class="form-group"><label>School Name *</label><input type="text" name="sscSchool" required placeholder="School name"></div><div class="form-group"><label>Board *</label><select name="sscBoard" required><option value="">Select</option><option>State Board</option><option>CBSE</option><option>ICSE</option></select></div></div>
            <div class="form-row"><div class="form-group"><label>Year of Passing *</label><input type="number" name="sscYear" min="2015" max="2026" required placeholder="e.g. 2022"></div><div class="form-group"><label>Percentage / GPA *</label><input type="text" name="sscScore" required placeholder="e.g. 92% or 9.8 GPA"></div></div>
            <h4 style="font-size:16px;font-weight:700;margin:28px 0 16px;padding-bottom:8px;border-bottom:2px solid var(--primary-50)">Intermediate / Diploma Details</h4>
            <div class="form-row"><div class="form-group"><label>College Name *</label><input type="text" name="interCollege" required placeholder="College name"></div><div class="form-group"><label>Stream *</label><select name="interStream" required><option value="">Select</option><option>MPC</option><option>BiPC</option><option>Diploma</option></select></div></div>
            <div class="form-row"><div class="form-group"><label>Board *</label><select name="interBoard" required><option value="">Select</option><option>State Board</option><option>CBSE</option><option>ICSE</option><option>SBTET (Diploma)</option></select></div><div class="form-group"><label>Year of Passing *</label><input type="number" name="interYear" min="2018" max="2026" required placeholder="e.g. 2024"></div></div>
            <div class="form-row"><div class="form-group"><label>Percentage *</label><input type="text" name="interScore" required placeholder="e.g. 85%"></div><div class="form-group"></div></div>
            <div class="form-actions"><button type="button" class="btn-secondary" onclick="FormHandler.prev()"><i class="fas fa-arrow-left"></i> Previous</button><button type="button" class="btn-primary" onclick="FormHandler.next()">Next <i class="fas fa-arrow-right"></i></button></div>
        </div>`;
    },

    _section3() {
        return `<div class="form-section" data-section="2">
            <h3 class="form-section-title"><i class="fas fa-file-alt" style="color:var(--primary);margin-right:8px"></i>Entrance Exam Details</h3>
            <p class="form-section-desc">Provide your entrance examination details</p>
            <div class="form-row"><div class="form-group"><label>Exam Type *</label><select name="examType" required onchange="FormHandler.toggleExamFields(this.value)"><option value="">Select Exam</option><option>EAMCET</option><option>JEE Main</option><option>ICET</option><option>ECET</option><option>None</option></select></div><div class="form-group"><label>Year of Exam *</label><input type="number" name="examYear" min="2024" max="2026" placeholder="e.g. 2026"></div></div>
            <div id="exam-fields">
                <div class="form-row"><div class="form-group"><label>Hall Ticket Number</label><input type="text" name="hallTicket" placeholder="Hall ticket number"></div><div class="form-group"><label>Rank</label><input type="number" name="examRank" placeholder="Rank obtained"></div></div>
                <div class="form-row"><div class="form-group"><label>Score / Percentile</label><input type="text" name="examScore" placeholder="Score or percentile"></div><div class="form-group"></div></div>
            </div>
            <div class="form-actions"><button type="button" class="btn-secondary" onclick="FormHandler.prev()"><i class="fas fa-arrow-left"></i> Previous</button><button type="button" class="btn-primary" onclick="FormHandler.next()">Next <i class="fas fa-arrow-right"></i></button></div>
        </div>`;
    },

    _section4() {
        const courses = ['Computer Science Engineering (CSE)', 'AI & Data Science', 'Electronics & Communication (ECE)', 'Electrical & Electronics (EEE)', 'Mechanical Engineering', 'Civil Engineering'];
        const opts = courses.map(c => `<option>${c}</option>`).join('');
        return `<div class="form-section" data-section="3">
            <h3 class="form-section-title"><i class="fas fa-list" style="color:var(--primary);margin-right:8px"></i>Course Preferences</h3>
            <p class="form-section-desc">Select your preferred courses in order of priority</p>
            <div class="form-row"><div class="form-group"><label>Degree *</label><select name="degree" required><option value="">Select Degree</option><option>B.Tech</option><option>M.Tech</option></select></div><div class="form-group"><label>Admission Type *</label><select name="admissionType" required><option value="">Select Type</option><option>Counseling</option><option>Management Quota</option><option>Lateral Entry</option></select></div></div>
            <div class="form-group"><label>Preferred Course 1 *</label><select name="pref1" required><option value="">Select 1st Preference</option>${opts}</select></div>
            <div class="form-group"><label>Preferred Course 2</label><select name="pref2"><option value="">Select 2nd Preference</option>${opts}</select></div>
            <div class="form-group"><label>Preferred Course 3</label><select name="pref3"><option value="">Select 3rd Preference</option>${opts}</select></div>
            <div class="form-actions"><button type="button" class="btn-secondary" onclick="FormHandler.prev()"><i class="fas fa-arrow-left"></i> Previous</button><button type="button" class="btn-primary" onclick="FormHandler.next()">Next <i class="fas fa-arrow-right"></i></button></div>
        </div>`;
    },

    _section5() {
        return `<div class="form-section" data-section="4">
            <h3 class="form-section-title"><i class="fas fa-hand-holding-usd" style="color:var(--primary);margin-right:8px"></i>Scholarship Details</h3>
            <p class="form-section-desc">Provide family income details for scholarship consideration</p>
            <div class="form-row"><div class="form-group"><label>Annual Family Income *</label><select name="income" required><option value="">Select Range</option><option>Below 1,00,000</option><option>1,00,000 - 2,50,000</option><option>2,50,000 - 5,00,000</option><option>5,00,000 - 10,00,000</option><option>Above 10,00,000</option></select></div><div class="form-group"><label>Scholarship Required *</label><select name="scholarship" required><option value="">Select</option><option>Yes</option><option>No</option></select></div></div>
            <div class="form-actions"><button type="button" class="btn-secondary" onclick="FormHandler.prev()"><i class="fas fa-arrow-left"></i> Previous</button><button type="button" class="btn-primary" onclick="FormHandler.next()">Next <i class="fas fa-arrow-right"></i></button></div>
        </div>`;
    },

    _section6() {
        return `<div class="form-section" data-section="5">
            <h3 class="form-section-title"><i class="fas fa-upload" style="color:var(--primary);margin-right:8px"></i>Document Upload</h3>
            <p class="form-section-desc">Upload scanned copies of required documents (JPG/PNG/PDF)</p>
            <div class="form-row"><div class="form-group"><label>SSC Marks Memo *</label><input type="file" name="doc_ssc" accept=".jpg,.png,.pdf" required></div><div class="form-group"><label>Inter Marks Memo *</label><input type="file" name="doc_inter" accept=".jpg,.png,.pdf" required></div></div>
            <div class="form-row"><div class="form-group"><label>Entrance Rank Card</label><input type="file" name="doc_rank" accept=".jpg,.png,.pdf"></div><div class="form-group"><label>Aadhaar Card *</label><input type="file" name="doc_aadhaar" accept=".jpg,.png,.pdf" required></div></div>
            <div class="form-row"><div class="form-group"><label>Passport Photo *</label><input type="file" name="doc_photo" accept=".jpg,.png" required></div><div class="form-group"><label>Transfer Certificate</label><input type="file" name="doc_tc" accept=".jpg,.png,.pdf"></div></div>
            <div class="form-group"><label>Income Certificate (optional)</label><input type="file" name="doc_income" accept=".jpg,.png,.pdf"></div>
            <div class="form-actions"><button type="button" class="btn-secondary" onclick="FormHandler.prev()"><i class="fas fa-arrow-left"></i> Previous</button><button type="submit" class="btn-primary btn-success"><i class="fas fa-paper-plane"></i> Submit Application</button></div>
        </div>`;
    },

    toggleExamFields(val) {
        const ef = document.getElementById('exam-fields');
        if (ef) ef.style.display = val === 'None' ? 'none' : 'block';
    },

    _validateSection(idx) {
        const section = document.querySelector(`.form-section[data-section="${idx}"]`);
        if (!section) return true;
        const inputs = section.querySelectorAll('[required]');
        let valid = true;
        inputs.forEach(inp => {
            if (!inp.value.trim()) { inp.style.borderColor = 'var(--error)'; valid = false; }
            else { inp.style.borderColor = 'var(--grey-200)'; }
            if (inp.pattern && inp.value.trim()) {
                const re = new RegExp('^' + inp.pattern + '$');
                if (!re.test(inp.value.trim())) { inp.style.borderColor = 'var(--error)'; valid = false; }
            }
        });
        if (!valid) App.toast('Please fill all required fields correctly', 'error');
        return valid;
    },

    _collectData() {
        const form = document.getElementById('application-form');
        if (!form) return {};
        const fd = new FormData(form);
        const data = { personalDetails: {}, educationalDetails: {}, entranceExam: {}, coursePrefs: {}, scholarship: {}, documents: {} };
        // Personal
        ['fullName', 'dob', 'gender', 'aadhaar', 'mobile', 'email', 'fatherName', 'motherName', 'parentMobile', 'category', 'address', 'district', 'state', 'pincode'].forEach(k => data.personalDetails[k] = fd.get(k) || '');
        // Education
        ['sscSchool', 'sscBoard', 'sscYear', 'sscScore', 'interCollege', 'interStream', 'interBoard', 'interYear', 'interScore'].forEach(k => data.educationalDetails[k] = fd.get(k) || '');
        // Entrance
        ['examType', 'examYear', 'hallTicket', 'examRank', 'examScore'].forEach(k => data.entranceExam[k] = fd.get(k) || '');
        // Prefs
        ['degree', 'pref1', 'pref2', 'pref3', 'admissionType'].forEach(k => data.coursePrefs[k] = fd.get(k) || '');
        // Scholarship
        ['income', 'scholarship'].forEach(k => data.scholarship[k] = fd.get(k) || '');
        // Documents (store as names since we can't do real uploads with localStorage)
        ['doc_ssc', 'doc_inter', 'doc_rank', 'doc_aadhaar', 'doc_photo', 'doc_tc', 'doc_income'].forEach(k => {
            const f = fd.get(k);
            data.documents[k] = f && f.name ? f.name : '';
        });
        return data;
    },

    next() {
        if (!this._validateSection(this.currentStep)) return;
        if (this.currentStep < this.totalSteps - 1) {
            this.currentStep++;
            this._updateView();
        }
    },

    prev() {
        if (this.currentStep > 0) {
            this.currentStep--;
            this._updateView();
        }
    },

    _updateView() {
        document.querySelectorAll('.form-section').forEach((s, i) => {
            s.classList.toggle('active', i === this.currentStep);
        });
        document.querySelectorAll('.form-step-indicator').forEach((ind, i) => {
            ind.classList.remove('active', 'completed');
            if (i === this.currentStep) ind.classList.add('active');
            else if (i < this.currentStep) ind.classList.add('completed');
        });
        const bar = document.getElementById('form-progress-bar');
        if (bar) bar.style.width = ((this.currentStep / (this.totalSteps - 1)) * 100) + '%';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    async submit(e) {
        e.preventDefault();
        if (!this._validateSection(this.currentStep)) return;
        const session = Store.getSession();
        if (!session) { App.toast('Please login first', 'error'); return; }
        const data = this._collectData();
        const result = await Store.createApplication(session.id, data);
        if (result.success) {
            document.getElementById('main-content').innerHTML = `
                <div class="confirmation-page">
                    <div class="confirmation-icon"><i class="fas fa-check"></i></div>
                    <h2 style="font-size:28px;font-weight:800;margin-bottom:8px">Application Submitted!</h2>
                    <p style="color:var(--grey-500);margin-bottom:16px">Your application has been received successfully</p>
                    <div class="app-number">${result.applicationNumber}</div>
                    <p style="font-size:14px;color:var(--grey-500);margin-bottom:32px">Save this application number for future reference</p>
                    <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap">
                        <a href="#dashboard" class="btn-primary"><i class="fas fa-tachometer-alt"></i> Go to Dashboard</a>
                        <button class="btn-secondary" onclick="App.downloadPDF('${result.applicationNumber}')"><i class="fas fa-download"></i> Download PDF</button>
                    </div>
                </div>`;
            App.toast('Application submitted successfully!', 'success');
        } else {
            App.toast(result.error || 'Submission failed', 'error');
        }
    }
};
