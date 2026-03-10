/* ============================================
   PAGE TEMPLATES
   ============================================ */

const Pages = {
    // ===== HOME =====
    home() {
        const dates = Store.getDates();
        return `
        <section class="hero">
            <div class="hero-content">
                <div class="hero-badge"><i class="fas fa-star"></i> Admissions Open 2026-27</div>
                <h1>Annamacharya<br>Admissions Portal</h1>
                <p>Apply online for world-class engineering programs. Merit-based admissions with scholarship opportunities for deserving students.</p>
                <div class="hero-btns">
                    <a href="#apply" class="btn-primary"><i class="fas fa-edit"></i> Apply Now</a>
                    <a href="#admission" class="btn-secondary"><i class="fas fa-info-circle"></i> Learn More</a>
                </div>
                <div class="hero-stats">
                    <div class="hero-stat"><span class="num">25+</span><span class="lbl">Years of Excellence</span></div>
                    <div class="hero-stat"><span class="num">6</span><span class="lbl">Engineering Programs</span></div>
                    <div class="hero-stat"><span class="num">5000+</span><span class="lbl">Alumni Network</span></div>
                    <div class="hero-stat"><span class="num">95%</span><span class="lbl">Placement Rate</span></div>
                </div>
            </div>
        </section>

        <section class="section">
            <div class="section-container">
                <div class="section-header">
                    <span class="tag">About Us</span>
                    <h2>Welcome to Annamacharya University</h2>
                    <p>A premier institution dedicated to shaping the next generation of engineers and innovators through world-class education and research.</p>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:32px;align-items:center">
                    <div>
                        <p style="font-size:15px;color:var(--grey-600);line-height:1.8;margin-bottom:16px">
                            Annamacharya University has been at the forefront of technical education since 1995. 
                            Accredited by NAAC with 'A' grade and approved by AICTE, our institution offers cutting-edge programs 
                            that prepare students for the challenges of the modern world.
                        </p>
                        <p style="font-size:15px;color:var(--grey-600);line-height:1.8;margin-bottom:24px">
                            With state-of-the-art laboratories, experienced faculty, industry partnerships, and comprehensive 
                            placement support, AITS ensures every student reaches their full potential.
                        </p>
                        <div style="display:flex;gap:16px;flex-wrap:wrap">
                            <div style="display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600;color:var(--success)"><i class="fas fa-check-circle"></i> NAAC 'A' Grade</div>
                            <div style="display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600;color:var(--success)"><i class="fas fa-check-circle"></i> AICTE Approved</div>
                            <div style="display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600;color:var(--success)"><i class="fas fa-check-circle"></i> NBA Accredited</div>
                        </div>
                    </div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
                        <div class="card" style="text-align:center;padding:24px"><div style="font-size:32px;font-weight:800;color:var(--primary)">500+</div><div style="font-size:13px;color:var(--grey-500)">Teaching Faculty</div></div>
                        <div class="card" style="text-align:center;padding:24px"><div style="font-size:32px;font-weight:800;color:var(--primary)">50+</div><div style="font-size:13px;color:var(--grey-500)">Research Labs</div></div>
                        <div class="card" style="text-align:center;padding:24px"><div style="font-size:32px;font-weight:800;color:var(--primary)">100+</div><div style="font-size:13px;color:var(--grey-500)">Industry Partners</div></div>
                        <div class="card" style="text-align:center;padding:24px"><div style="font-size:32px;font-weight:800;color:var(--primary)">30+</div><div style="font-size:13px;color:var(--grey-500)">Acre Campus</div></div>
                    </div>
                </div>
            </div>
        </section>

        <section class="section section-alt" id="sec-courses">
            <div class="section-container">
                <div class="section-header">
                    <span class="tag">Programs</span>
                    <h2>Courses Offered</h2>
                    <p>Choose from our diverse range of AICTE-approved B.Tech programs</p>
                </div>
                <div class="courses-grid">
                    <div class="card course-card"><div class="icon icon-cse"><i class="fas fa-laptop-code"></i></div><h3>Computer Science Engineering</h3><p>Software development, algorithms, AI/ML, cloud computing and cybersecurity</p><span class="tag-sm">120 Seats</span></div>
                    <div class="card course-card"><div class="icon icon-ai"><i class="fas fa-brain"></i></div><h3>AI & Data Science</h3><p>Artificial intelligence, machine learning, big data analytics and deep learning</p><span class="tag-sm">60 Seats</span></div>
                    <div class="card course-card"><div class="icon icon-ece"><i class="fas fa-microchip"></i></div><h3>Electronics & Communication</h3><p>VLSI design, embedded systems, signal processing and communication networks</p><span class="tag-sm">120 Seats</span></div>
                    <div class="card course-card"><div class="icon icon-eee"><i class="fas fa-bolt"></i></div><h3>Electrical & Electronics</h3><p>Power systems, control systems, renewable energy and electrical machines</p><span class="tag-sm">60 Seats</span></div>
                    <div class="card course-card"><div class="icon icon-mech"><i class="fas fa-cogs"></i></div><h3>Mechanical Engineering</h3><p>Thermodynamics, robotics, manufacturing technology and automotive engineering</p><span class="tag-sm">120 Seats</span></div>
                    <div class="card course-card"><div class="icon icon-civil"><i class="fas fa-building"></i></div><h3>Civil Engineering</h3><p>Structural engineering, transportation, environmental engineering and surveying</p><span class="tag-sm">60 Seats</span></div>
                </div>
            </div>
        </section>

        <section class="section">
            <div class="section-container">
                <div class="section-header">
                    <span class="tag">Why Choose Us</span>
                    <h2>Admission Highlights</h2>
                    <p>Our streamlined admission process ensures transparency and fairness</p>
                </div>
                <div class="highlights-grid">
                    <div class="card highlight-card"><div class="icon"><i class="fas fa-globe"></i></div><h3>Online Application</h3><p>Complete your application from anywhere, anytime</p></div>
                    <div class="card highlight-card"><div class="icon"><i class="fas fa-eye"></i></div><h3>Transparent Selection</h3><p>Fair and merit-based selection process</p></div>
                    <div class="card highlight-card"><div class="icon"><i class="fas fa-award"></i></div><h3>Merit Based Admission</h3><p>Entrance exam rank-based seat allocation</p></div>
                    <div class="card highlight-card"><div class="icon"><i class="fas fa-hand-holding-usd"></i></div><h3>Scholarships</h3><p>Financial aid for deserving students</p></div>
                </div>
            </div>
        </section>

        <section class="section section-alt">
            <div class="section-container">
                <div class="section-header">
                    <span class="tag">Eligibility</span>
                    <h2>Accepted Entrance Exams</h2>
                    <p>We accept scores from the following national and state-level entrance exams</p>
                </div>
                <div class="exams-grid">
                    <div class="card exam-card"><span class="badge" style="background:#E3F2FD;color:#1565C0">State Level</span><h3>EAMCET</h3><p>Engineering, Agriculture & Medical Common Entrance Test</p></div>
                    <div class="card exam-card"><span class="badge" style="background:#FFF3E0;color:#E65100">National Level</span><h3>JEE Main</h3><p>Joint Entrance Examination for engineering admissions</p></div>
                    <div class="card exam-card"><span class="badge" style="background:#F3E5F5;color:#7B1FA2">Lateral Entry</span><h3>ICET / ECET</h3><p>For diploma holders seeking direct entry into 2nd year</p></div>
                </div>
            </div>
        </section>

        <section class="section">
            <div class="section-container">
                <div class="section-header">
                    <span class="tag">Timeline</span>
                    <h2>Important Dates</h2>
                    <p>Mark your calendar with these key admission dates</p>
                </div>
                <div class="dates-grid">
                    ${dates.map(d => `
                        <div class="date-card">
                            <div class="date-icon"><i class="fas ${d.icon}"></i></div>
                            <div><h4>${d.label}</h4><p>${d.date}</p></div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>

        <section class="section" style="background:linear-gradient(135deg,#0D47A1,#1976D2);color:white;text-align:center">
            <div class="section-container">
                <h2 style="font-size:32px;font-weight:800;margin-bottom:12px">Ready to Begin Your Engineering Journey?</h2>
                <p style="opacity:0.9;font-size:16px;margin-bottom:32px;max-width:500px;margin-left:auto;margin-right:auto">Applications for 2026-27 session are now open. Don't miss your chance to join AITS.</p>
                <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap">
                    <a href="#apply" class="btn-primary" style="background:white;color:var(--primary-dark)"><i class="fas fa-edit"></i> Apply Now</a>
                    <a href="#contact" class="btn-secondary" style="border-color:rgba(255,255,255,0.5);color:white"><i class="fas fa-phone"></i> Contact Us</a>
                </div>
            </div>
        </section>`;
    },

    // ===== COURSES PAGE =====
    courses() {
        return `
        <section class="section" style="padding-top:40px">
            <div class="section-container">
                <div class="section-header">
                    <span class="tag">Our Programs</span>
                    <h2>Engineering Programs</h2>
                    <p>Explore our AICTE-approved B.Tech programs designed for tomorrow's industry leaders</p>
                </div>
                ${this._courseDetail('Computer Science Engineering (CSE)', 'fa-laptop-code', 'icon-cse', '120', '4 Years', 'B.Tech',
            'The CSE program covers software engineering, data structures, algorithms, AI/ML, cloud computing, cybersecurity, and full-stack development. Students gain hands-on experience through industry projects and internships.',
            ['Data Structures & Algorithms', 'Machine Learning & AI', 'Web & Mobile Development', 'Cloud Computing & DevOps', 'Cybersecurity', 'Database Management'])}
                ${this._courseDetail('Artificial Intelligence & Data Science', 'fa-brain', 'icon-ai', '60', '4 Years', 'B.Tech',
                'A cutting-edge program focusing on AI, machine learning, deep learning, natural language processing, big data analytics, and data visualization. Prepares students for the AI-driven future.',
                ['Deep Learning & Neural Networks', 'Natural Language Processing', 'Big Data Analytics', 'Computer Vision', 'Data Visualization', 'Statistical Modeling'])}
                ${this._courseDetail('Electronics & Communication (ECE)', 'fa-microchip', 'icon-ece', '120', '4 Years', 'B.Tech',
                    'ECE program covers VLSI design, embedded systems, signal processing, wireless communications, IoT, and antenna design. Strong industry connections ensure excellent placements.',
                    ['VLSI Design', 'Embedded Systems', 'Signal Processing', 'Wireless Communications', 'Internet of Things', 'Antenna Design'])}
                ${this._courseDetail('Electrical & Electronics (EEE)', 'fa-bolt', 'icon-eee', '60', '4 Years', 'B.Tech',
                        'EEE program focuses on power systems, control engineering, renewable energy, electrical machines, and power electronics. Graduates are highly sought after in the energy sector.',
                        ['Power Systems', 'Control Engineering', 'Renewable Energy', 'Electrical Machines', 'Power Electronics', 'Smart Grid Technology'])}
                ${this._courseDetail('Mechanical Engineering', 'fa-cogs', 'icon-mech', '120', '4 Years', 'B.Tech',
                            'Mechanical Engineering covers thermodynamics, fluid mechanics, manufacturing, robotics, and automotive engineering. Students benefit from well-equipped workshops and labs.',
                            ['Thermodynamics', 'Fluid Mechanics', 'Manufacturing Technology', 'Robotics & Automation', 'CAD/CAM', 'Automotive Engineering'])}
                ${this._courseDetail('Civil Engineering', 'fa-building', 'icon-civil', '60', '4 Years', 'B.Tech',
                                'Civil Engineering program covers structural analysis, geotechnical engineering, transportation, environmental engineering, and construction management.',
                                ['Structural Engineering', 'Transportation Engineering', 'Environmental Engineering', 'Geotechnical Engineering', 'Construction Management', 'Surveying'])}
            </div>
        </section>`;
    },

    _courseDetail(name, icon, colorClass, seats, duration, degree, desc, subjects) {
        return `
        <div class="card" style="margin-bottom:24px;padding:32px">
            <div style="display:flex;gap:24px;align-items:flex-start;flex-wrap:wrap">
                <div class="icon ${colorClass}" style="width:64px;height:64px;font-size:24px;border-radius:16px;flex-shrink:0"><i class="fas ${icon}"></i></div>
                <div style="flex:1;min-width:280px">
                    <h3 style="font-size:20px;font-weight:700;margin-bottom:8px">${name}</h3>
                    <p style="font-size:14px;color:var(--grey-500);line-height:1.7;margin-bottom:16px">${desc}</p>
                    <div style="display:flex;gap:16px;flex-wrap:wrap;margin-bottom:16px">
                        <span class="badge-sm" style="background:var(--primary-50);color:var(--primary)"><i class="fas fa-users"></i> ${seats} Seats</span>
                        <span class="badge-sm" style="background:var(--success-light);color:var(--success)"><i class="fas fa-clock"></i> ${duration}</span>
                        <span class="badge-sm" style="background:var(--warning-light);color:var(--warning)"><i class="fas fa-graduation-cap"></i> ${degree}</span>
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
                        ${subjects.map(s => `<div style="display:flex;align-items:center;gap:6px;font-size:13px;color:var(--grey-600)"><i class="fas fa-check" style="color:var(--success);font-size:10px"></i>${s}</div>`).join('')}
                    </div>
                </div>
            </div>
        </div>`;
    },

    // ===== ADMISSION PROCESS =====
    admission() {
        return `
        <section class="section" style="padding-top:40px">
            <div class="section-container">
                <div class="section-header">
                    <span class="tag">How to Apply</span>
                    <h2>Admission Process</h2>
                    <p>Follow these simple steps to complete your admission application</p>
                </div>
                <div class="steps-timeline">
                    <div class="step-item"><div class="step-num">1</div><div class="step-content"><h3>Create Student Account</h3><p>Register with your email and mobile number. Verify your identity via OTP.</p></div></div>
                    <div class="step-item"><div class="step-num">2</div><div class="step-content"><h3>Fill Online Application</h3><p>Complete the multi-step application form with personal, educational, and entrance exam details.</p></div></div>
                    <div class="step-item"><div class="step-num">3</div><div class="step-content"><h3>Upload Documents</h3><p>Upload required documents including mark sheets, certificates, and photographs.</p></div></div>
                    <div class="step-item"><div class="step-num">4</div><div class="step-content"><h3>Submit Application</h3><p>Review your application carefully and submit. An application number will be generated.</p></div></div>
                    <div class="step-item"><div class="step-num">5</div><div class="step-content"><h3>Application Review</h3><p>Our admissions team reviews your application. Track status through the portal.</p></div></div>
                    <div class="step-item"><div class="step-num">6</div><div class="step-content"><h3>Admission Confirmation</h3><p>Receive your admission letter and complete the enrollment process.</p></div></div>
                </div>
            </div>
        </section>

        <section class="section section-alt">
            <div class="section-container">
                <div class="section-header">
                    <span class="tag">Requirements</span>
                    <h2>Eligibility Criteria</h2>
                </div>
                <div class="eligibility-grid">
                    <div class="card elig-card">
                        <h3><i class="fas fa-graduation-cap" style="margin-right:8px"></i> For B.Tech</h3>
                        <ul>
                            <li><i class="fas fa-check-circle"></i> SSC / 10th class pass from a recognized board</li>
                            <li><i class="fas fa-check-circle"></i> Intermediate (10+2) with MPC stream</li>
                            <li><i class="fas fa-check-circle"></i> Minimum 60% aggregate in Intermediate</li>
                            <li><i class="fas fa-check-circle"></i> Valid EAMCET or JEE Main score</li>
                            <li><i class="fas fa-check-circle"></i> Age should not exceed 22 years</li>
                        </ul>
                    </div>
                    <div class="card elig-card">
                        <h3><i class="fas fa-exchange-alt" style="margin-right:8px"></i> For Lateral Entry</h3>
                        <ul>
                            <li><i class="fas fa-check-circle"></i> Diploma in Engineering from recognized polytechnic</li>
                            <li><i class="fas fa-check-circle"></i> Minimum 60% aggregate in Diploma</li>
                            <li><i class="fas fa-check-circle"></i> Valid ICET or ECET score</li>
                            <li><i class="fas fa-check-circle"></i> Direct admission to 2nd year B.Tech</li>
                            <li><i class="fas fa-check-circle"></i> Relevant subject background required</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <section class="section">
            <div class="section-container">
                <div class="section-header">
                    <span class="tag">Checklist</span>
                    <h2>Required Documents</h2>
                    <p>Keep these documents ready before starting your application</p>
                </div>
                <div class="docs-grid">
                    <div class="doc-item"><i class="fas fa-file-alt"></i> SSC Marks Memo</div>
                    <div class="doc-item"><i class="fas fa-file-alt"></i> Inter Marks Memo</div>
                    <div class="doc-item"><i class="fas fa-id-card"></i> Entrance Rank Card</div>
                    <div class="doc-item"><i class="fas fa-exchange-alt"></i> Transfer Certificate</div>
                    <div class="doc-item"><i class="fas fa-id-badge"></i> Aadhaar Card</div>
                    <div class="doc-item"><i class="fas fa-camera"></i> Passport Photo</div>
                    <div class="doc-item"><i class="fas fa-certificate"></i> Caste Certificate</div>
                    <div class="doc-item"><i class="fas fa-money-bill"></i> Income Certificate</div>
                </div>
                <div class="text-center mt-32">
                    <a href="#apply" class="btn-primary"><i class="fas fa-edit"></i> Start Application</a>
                </div>
            </div>
        </section>`;
    },

    // ===== APPLICATION STATUS =====
    status() {
        return `
        <div class="status-page">
            <div class="section-header">
                <span class="tag">Track</span>
                <h2>Check Application Status</h2>
                <p>Enter your application number and date of birth to view your current status</p>
            </div>
            <div class="card status-card">
                <form id="form-status" onsubmit="App.checkStatus(event)">
                    <div class="form-group" style="text-align:left">
                        <label for="status-appnum">Application Number</label>
                        <div class="input-icon">
                            <i class="fas fa-hashtag"></i>
                            <input type="text" id="status-appnum" placeholder="e.g. AITS2026123456" required>
                        </div>
                    </div>
                    <div class="form-group" style="text-align:left">
                        <label for="status-dob">Date of Birth</label>
                        <div class="input-icon">
                            <i class="fas fa-calendar"></i>
                            <input type="date" id="status-dob" required>
                        </div>
                    </div>
                    <button type="submit" class="btn-primary btn-full"><i class="fas fa-search"></i> Check Status</button>
                </form>
            </div>
            <div id="status-result"></div>
        </div>`;
    },

    // ===== CONTACT =====
    contact() {
        return `
        <section class="section" style="padding-top:40px">
            <div class="section-container">
                <div class="section-header">
                    <span class="tag">Get in Touch</span>
                    <h2>Contact Us</h2>
                    <p>Have questions about admissions? We're here to help</p>
                </div>
                <div class="contact-grid">
                    <div>
                        <div class="contact-info-cards">
                            <div class="contact-info-card">
                                <div class="icon"><i class="fas fa-map-marker-alt"></i></div>
                                <div><h4>College Address</h4><p>NH-65, Warangal Road, Nalgonda Highway,<br>Hyderabad, Telangana - 500075</p></div>
                            </div>
                            <div class="contact-info-card">
                                <div class="icon"><i class="fas fa-phone"></i></div>
                                <div><h4>Phone Number</h4><p>+91 40 2345 6789<br>+91 98765 43210 (Admissions)</p></div>
                            </div>
                            <div class="contact-info-card">
                                <div class="icon"><i class="fas fa-envelope"></i></div>
                                <div><h4>Email Address</h4><p>admissions@srce.edu.in<br>info@srce.edu.in</p></div>
                            </div>
                            <div class="contact-info-card">
                                <div class="icon"><i class="fas fa-clock"></i></div>
                                <div><h4>Office Timings</h4><p>Monday to Saturday<br>9:00 AM - 5:00 PM</p></div>
                            </div>
                        </div>
                        <div class="contact-map mt-24">
                            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243647.7420738!2d78.24!3d17.38!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78392bafbc2!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1" allowfullscreen loading="lazy"></iframe>
                        </div>
                    </div>
                    <div class="card contact-form-card">
                        <h3 style="font-size:20px;font-weight:700;margin-bottom:8px">Send us a Message</h3>
                        <p style="font-size:14px;color:var(--grey-500);margin-bottom:24px">Fill out the form below and we'll get back to you shortly</p>
                        <form id="form-inquiry" onsubmit="App.handleInquiry(event)">
                            <div class="form-group">
                                <label for="inq-name">Your Name</label>
                                <input type="text" id="inq-name" placeholder="Enter your full name" required>
                            </div>
                            <div class="form-group">
                                <label for="inq-email">Email Address</label>
                                <input type="email" id="inq-email" placeholder="Enter your email" required>
                            </div>
                            <div class="form-group">
                                <label for="inq-subject">Subject</label>
                                <select id="inq-subject" required>
                                    <option value="">Select a topic</option>
                                    <option>Admission Inquiry</option>
                                    <option>Course Information</option>
                                    <option>Scholarship Details</option>
                                    <option>Technical Support</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="inq-message">Message</label>
                                <textarea id="inq-message" placeholder="Type your message here..." required></textarea>
                            </div>
                            <button type="submit" class="btn-primary btn-full"><i class="fas fa-paper-plane"></i> Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
        </section>`;
    }
};
