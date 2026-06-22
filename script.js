const AUTH_KEY = "placementInsightsAuth";
const BOOKMARK_KEY = "placementInsightsBookmarks";
const COMMENT_KEY = "placementInsightsComments";
const JOURNAL_KEY = "placementInsightsJournal";
const GOALS_KEY = "placementInsightsGoals";
const THEME_KEY = "placementInsightsTheme";

let activeExperienceId = null;

// Sample PDF resources data
let pdfResources = [
  {
    id: 1,
    title: "Complete Aptitude Guide 2024",
    category: "Aptitude",
    description:
      "Comprehensive guide covering quant, logical reasoning, and verbal ability with solved examples",
    // uploadedBy: "Rajesh Kumar (CSE)",
    // downloads: 245,
    // size: "2.3 MB",
    fileData: "./assets/Apptitude.pdf", 
    fileName: "aptitude_guide.pdf",
  },
  {
    id: 2,
    title: "TCS NQT Previous Year Papers",
    category: "Company Specific",
    description:
      "Collection of TCS NQT questions from 2020-2024 with detailed solutions",
    uploadedBy: "Sneha Patil (IT)",
    downloads: 312,
    size: "1.8 MB",
    fileData: "./assets/TCS NQT PYQ id-2.pdf",
    fileName: "tcs_nqt_papers.pdf",
  },
  {
    id: 3,
    title: "DSA Interview Questions",
    category: "Technical",
    description:
      "Top 150 data structures and algorithms questions asked in campus placements",
    uploadedBy: "Arjun Nair (CSE)",
    downloads: 428,
    size: "3.1 MB",
    fileData: "./assets/DSA.pdf",
    fileName: "dsa_questions.pdf",
  },
  {
    id: 4,
    title: "Resume Building Guide",
    category: "Resume",
    description:
      "Step-by-step guide to create ATS-friendly resumes with sample templates",
    uploadedBy: "Priya Sharma (ECE)",
    downloads: 189,
    size: "0.9 MB",
    fileData: null,
    fileName: "resume_guide.pdf",
  },
  {
    id: 5,
    title: "Infosys Preparation Package",
    category: "Company Specific",
    description:
      "Complete preparation material for Infosys including aptitude, coding, and interview tips",
    uploadedBy: "Vikram Singh (IT)",
    downloads: 276,
    size: "4.2 MB",
    fileData: "./assets/infosys.pdf",
    fileName: "infosys_package.pdf",
  },
  {
    id: 6,
    title: "SQL Query Practice Set",
    category: "Technical",
    description:
      "100+ SQL queries from basic to advanced level with database schemas",
    uploadedBy: "Anita Desai (CSE)",
    downloads: 198,
    size: "1.5 MB",
    fileData: "./assets/SQL_Practice.pdf",
    fileName: "sql_practice.pdf",
  },
  {
    id: 7,
    title: "HR Interview Questions Bank",
    category: "Resume",
    description:
      "200+ commonly asked HR questions with sample answers and tips",
    uploadedBy: "Rahul Verma (EEE)",
    downloads: 334,
    size: "1.2 MB",
    fileData: null,
    fileName: "hr_questions.pdf",
  },
  {
    id: 8,
    title: "Capegimini Full Study Material",
    category: "Company Specific",
    description: "Complete study package for Wipro placement drive preparation",
    uploadedBy: "Meera Joshi (IT)",
    downloads: 156,
    size: "2.7 MB",
    fileData: "./assets/capegimini.pdf",
    fileName: "wipro_study.pdf",
  },
  {
    id: 9,
    title: "Java Programming Notes",
    category: "Technical",
    description:
      "Complete Java concepts with programs - OOPS, Collections, Multithreading",
    uploadedBy: "Karthik Reddy (CSE)",
    downloads: 267,
    size: "2.9 MB",
    fileData: null,
    fileName: "java_notes.pdf",
  },
  {
    id: 10,
    title: "Coding Pattern Recognition",
    category: "Coding",
    description:
      "Learn to identify and solve coding patterns - Sliding Window, Two Pointers, DP",
    uploadedBy: "Divya Krishnan (CSE)",
    downloads: 389,
    size: "2.1 MB",
    fileData: null,
    fileName: "coding_patterns.pdf",
  },
  {
    id: 11,
    title: "Cognizant GenC Mock Tests",
    category: "Company Specific",
    description:
      "5 full-length mock tests similar to Cognizant GenC exam pattern",
    uploadedBy: "Amit Patel (IT)",
    downloads: 203,
    size: "3.5 MB",
    fileData: null,
    fileName: "cognizant_mocks.pdf",
  },
  {
    id: 12,
    title: "System Design Basics",
    category: "Technical",
    description:
      "Introduction to system design concepts for technical interviews",
    uploadedBy: "Nisha Gupta (CSE)",
    downloads: 145,
    size: "1.7 MB",
    fileData: "./assets/",
    fileName: "system_design.pdf",
  },
];

// Sample data
let experiences = [
  {
    id: 1,
    company: "Infosys",
    name: "Aryika Sen",
    branch: "IT",
    year: "2025",
    rounds: 3,
    roundDetails:
      "Round 1: Online test (Aptitude & reasoning)\nRound 2: Technical interview (DSA, DBMS)\nRound 3: HR Round",
    techQuestions:
      "Explain OOPS concepts, Write code for binary search, SQL queries on joins",
    hrQuestions:
      "Tell me about yourself, Why Infosys?, Strengths and weaknesses",
    tips: "Focus on basics of DSA and DBMS. Be confident during HR round.",
    difficulty: "Medium",
    role: "SDE",
    location: "Bengaluru",
    ctc: 5.5,
    tags: ["DSA", "SQL", "BehavioralRounds"],
    profilePhoto:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=60",
    followers: 42,
  },
  {
    id: 2,
    company: "TCS",
    name: "Neha Gupta",
    branch: "IT",
    year: "2025",
    rounds: 4,
    roundDetails:
      "Round 1: TCS NQT (Quant, Verbal, Logical)\nRound 2: Coding Round\nRound 3: Technical Interview\nRound 4: HR Interview",
    techQuestions: "Array problems, String manipulation, Basic OOPs",
    hrQuestions: "Why TCS?, Career goals, Teamwork experience",
    tips: "Practice coding on HackerRank. Prepare standard HR questions well.",
    difficulty: "Easy",
    role: "Analyst",
    location: "Pune",
    ctc: 4.2,
    tags: ["Aptitude", "Coding", "BehavioralRounds"],
    profilePhoto:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=60",
    followers: 39,
  },
  {
    id: 3,
    company: "Wipro",
    name: "Amit Patel",
    branch: "ECE",
    year: "2024",
    rounds: 3,
    roundDetails:
      "Round 1: Aptitude Test\nRound 2: Technical + HR combined\nRound 3: Final HR",
    techQuestions:
      "C programming basics, Communication protocols, Microprocessors",
    hrQuestions: "Why IT field being from ECE?, Handle pressure situation",
    tips: "Brush up C programming and basic networking concepts",
    difficulty: "Medium",
    role: "Support",
    location: "Hyderabad",
    ctc: 3.8,
    tags: ["Networking", "C", "BehavioralRounds"],
    profilePhoto:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=60",
    followers: 24,
  },
  {
    id: 4,
    company: "Cognizant",
    name: "Priya Singh",
    branch: "CSE",
    year: "2025",
    rounds: 3,
    roundDetails:
      "Round 1: GenC test\nRound 2: Technical interview\nRound 3: HR round",
    techQuestions: "Java programs, SQL queries, Web technologies basics",
    hrQuestions: "Introduce yourself, Why Cognizant?, Relocation flexibility",
    tips: "GenC test needs good logical reasoning. Practice Java coding.",
    difficulty: "Easy",
    role: "Consultant",
    location: "Bengaluru",
    ctc: 4.8,
    tags: ["Java", "SQL", "Aptitude"],
    profilePhoto:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=60",
    followers: 34,
  },
  {
    id: 5,
    company: "Capegimini",
    name: "Karan Mehta",
    branch: "CSE",
    year: "2024",
    rounds: 5,
    roundDetails:
      "Round 1: Online coding (3 problems)\nRound 2: Technical 1\nRound 3: Technical 2\nRound 4: Technical 3 (Bar Raiser)\nRound 5: Hiring Manager",
    techQuestions:
      "Dynamic programming, System design basics, Leadership principles discussion",
    hrQuestions: "Tell about a time you failed, Customer obsession examples",
    tips: "Study Amazon Leadership Principles thoroughly. Practice LeetCode medium-hard problems.",
    difficulty: "Hard",
    role: "SDE",
    location: "Remote",
    ctc: 10.5,
    tags: ["SystemDesign", "DP", "BehavioralRounds"],
    profilePhoto:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=60",
    followers: 58,
  },
  {
    id: 6,
    company: "Accenture",
    name: "Sneha Reddy",
    branch: "IT",
    year: "2025",
    rounds: 2,
    roundDetails:
      "Round 1: Cognitive & Technical Assessment\nRound 2: Communication Assessment + Interview",
    techQuestions: "Basic programming logic, Pseudocode, Computer fundamentals",
    hrQuestions: "Tell me about yourself, Why consulting?, Work preferences",
    tips: "Communication skills are very important. Be clear and confident.",
    difficulty: "Easy",
    role: "Consultant",
    location: "Pune",
    ctc: 6.2,
    tags: ["Communication", "Aptitude", "BehavioralRounds"],
    profilePhoto:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&auto=format&fit=crop&q=60",
    followers: 29,
  },
  {
    id: 7,
    company: "Accenture",
    name: "Mayank Singh",
    branch: "CSE-DS",
    year: "2025",
    rounds: 2,
    roundDetails:
      "Round 1: Cognitive & Technical Assessment\nRound 2: Communication Assessment + Interview",
    techQuestions: "Basic programming logic, Pseudocode, Computer fundamentals",
    hrQuestions: "Tell me about yourself, Why consulting?, Work preferences",
    tips: "Communication skills are very important. Be clear and confident.",
    difficulty: "Hard",
    role: "SDE",
    location: "Hyderabad",
    ctc: 7.5,
    tags: ["Coding", "DSA", "BehavioralRounds"],
    profilePhoto:
      "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=200&auto=format&fit=crop&q=60",
    followers: 36,
  },
];

function getAuthState() {
  return JSON.parse(localStorage.getItem(AUTH_KEY) || '{"isLoggedIn":false}');
}

function setAuthState(nextState) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(nextState));
}

updateNavbarAuth();

showPage("dashboard");


function isAuthenticated() {
  return getAuthState().isLoggedIn === true;
}

function logout() {

    localStorage.removeItem(AUTH_KEY);

    updateNavbarAuth();

    showPage("home");

    alert("Logged Out Successfully");
}

function navigateProtected(page) {
  if (!isAuthenticated()) {
    alert("Please login first to access this section.");
    showPage("login");
    return;
  }
  showPage(page);
}

// Page navigation
function showPage(page) {
  if (["experiences", "share", "explore", "dashboard"].includes(page) && !isAuthenticated()) {
    alert("Please login first to use the platform.");
    page = "login";
  }

  document
    .querySelectorAll('[id$="-page"]')
    .forEach((p) => p.classList.add("hidden"));
  document.getElementById(page + "-page").classList.remove("hidden");

  if (page === "experiences") {
    renderExperiences();
    renderSmartRecommendations();
  }

  if (page === "dashboard") {
    renderDashboard();
  }

  window.scrollTo(0, 0);
}

function companyLogo(company) {
  const logoMap = {
    Infosys: "https://logo.clearbit.com/infosys.com",
    TCS: "https://logo.clearbit.com/tcs.com",
    Wipro: "https://logo.clearbit.com/wipro.com",
    Cognizant: "https://logo.clearbit.com/cognizant.com",
    Capegimini: "https://logo.clearbit.com/capgemini.com",
    Accenture: "https://logo.clearbit.com/accenture.com",
  };
  return logoMap[company] || "https://dummyimage.com/80x80/e2e8f0/1e293b&text=Logo";
}

function sanitizeText(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Render experiences
function renderExperiences(list = experiences) {
  const grid = document.getElementById("experience-grid");
  grid.innerHTML = list
    .map(
      (exp) => `
                <div class="exp-card" onclick="showDetail(${exp.id})">
                    <div class="card-top">
                      <img class="company-logo" src="${companyLogo(exp.company)}" alt="${sanitizeText(exp.company)} logo">
                      <img class="profile-pic" src="${sanitizeText(exp.profilePhoto || "https://dummyimage.com/64x64/94a3b8/fff&text=User")}" alt="${sanitizeText(exp.name)} profile">
                    </div>
                    <h3>${exp.company}</h3>
                    <div class="meta">
                        <strong>${exp.name}</strong> (${exp.branch})<br>
                        Year: ${exp.year} • ${sanitizeText(exp.role)} • ${sanitizeText(exp.location)}
                    </div>
                    <div class="meta">CTC: ${sanitizeText(exp.ctc)} LPA</div>
                    <div class="tag-row">${(exp.tags || [])
                      .map((tag) => `<span class="tag-chip">#${sanitizeText(tag)}</span>`)
                      .join("")}</div>
                    <div class="rounds">
                        ${exp.rounds} Rounds
                    </div>
                    <span class="difficulty ${exp.difficulty.toLowerCase()}">${
        exp.difficulty
      }</span>
                </div>
            `
    )
    .join("");
}

// Render PDFs
function renderPDFs() {
  const grid = document.getElementById("pdf-grid");
  grid.innerHTML = pdfResources
    .map(
      (pdf) => `
                <div class="pdf-card">
                    <div class="pdf-icon">📄</div>
                    <h3>${pdf.title}</h3>
                    <span class="category">${pdf.category}</span>
                    <p class="description">${pdf.description}</p>
                    
                    <a href="#" class="download-btn" onclick="downloadPDF(${pdf.id}); return false;">
                        ⬇ Download
                    </a>
                </div>
            `
    )
    .join("");
}

// Filter PDFs
function filterPDFs() {
  const search = document.getElementById("search-pdf").value.toLowerCase();
  const category = document.getElementById("filter-category").value;

  const filtered = pdfResources.filter((pdf) => {
    return (
      (search === "" ||
        pdf.title.toLowerCase().includes(search) ||
        pdf.description.toLowerCase().includes(search)) &&
      (category === "" || pdf.category === category)
    );
  });

  const grid = document.getElementById("pdf-grid");
  grid.innerHTML = filtered
    .map(
      (pdf) => `
                <div class="pdf-card">
                    <div class="pdf-icon">📄</div>
                    <h3>${pdf.title}</h3>
                    <span class="category">${pdf.category}</span>
                    <p class="description">${pdf.description}</p>
                    
                    <a href="#" class="download-btn" onclick="downloadPDF(${pdf.id}); return false;">
                        ⬇ Download
                    </a>
                </div>
            `
    )
    .join("");
}

//<div class="meta-info">
//  <div>
//    <div style="font-weight: 600; color: #475569;">${pdf.uploadedBy}</div>
//    <div style="margin-top: 0.3rem;">
//      ${pdf.downloads} downloads • ${pdf.size}
//    </div>
//  </div>
//</div>;

// Download PDF
function downloadPDF(id) {
  const pdf = pdfResources.find((p) => p.id === id);
  if (!pdf) return;

  // If the PDF has actual file data, download it
  if (pdf.fileData) {
    // Create a blob from the file data
    const link = document.createElement("a");
    link.href = pdf.fileData;
    link.download = pdf.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Increment download counter
    pdf.downloads++;

    // Show success message
    alert(`✅ Downloaded: ${pdf.title}`);

    // Re-render to update download count
    if (document.getElementById("pdf-grid").innerHTML) {
      const currentSearch = document.getElementById("search-pdf").value;
      const currentCategory = document.getElementById("filter-category").value;
      if (currentSearch || currentCategory) {
        filterPDFs();
      } else {
        renderPDFs();
      }
    }
  } else {
    // Sample PDFs without actual files
    alert(
      `📄 ${pdf.title}\n\n⚠️ This is a sample resource. To download actual PDFs:\n\n1. Upload your own PDF files using the upload form above\n2. Or replace sample data with real PDF links in the code\n\nSample PDFs are for demonstration purposes only.`
    );
  }
}

// Filter experiences
function filterExperiences() {
  const search = document.getElementById("search-company").value.toLowerCase();
  const branch = document.getElementById("filter-branch").value;
  const year = document.getElementById("filter-year").value;
  const difficulty = document.getElementById("filter-difficulty").value;
  const role = document.getElementById("filter-role").value;
  const location = document.getElementById("filter-location").value;
  const minCtc = parseFloat(document.getElementById("filter-min-ctc").value || "0");
  const maxCtc = parseFloat(document.getElementById("filter-max-ctc").value || "999");
  const tagFilter = document.getElementById("filter-tag").value.toLowerCase().trim();

  const filtered = experiences.filter((exp) => {
    return (
      (search === "" || exp.company.toLowerCase().includes(search)) &&
      (branch === "" || exp.branch === branch) &&
      (year === "" || exp.year === year) &&
      (difficulty === "" || exp.difficulty === difficulty) &&
      (role === "" || exp.role === role) &&
      (location === "" || exp.location === location) &&
      exp.ctc >= minCtc &&
      exp.ctc <= maxCtc &&
      (tagFilter === "" ||
        (exp.tags || []).some((tag) => tag.toLowerCase().includes(tagFilter)))
    );
  });

  renderExperiences(filtered);
}

// Show detail page
function showDetail(id) {
  const exp = experiences.find((e) => e.id === id);
  if (!exp) return;
  activeExperienceId = id;

  document.getElementById("detail-content").innerHTML = `
                <h1>${exp.company}</h1>
                <div class="meta" style="font-size: 1.1rem; margin-bottom: 2rem;">
                    <strong>Student:</strong> ${exp.name}<br>
                    <strong>Branch:</strong> ${exp.branch}<br>
                    <strong>Placement Year:</strong> ${exp.year}<br>
                    <strong>Role:</strong> ${exp.role}<br>
                    <strong>Location:</strong> ${exp.location}<br>
                    <strong>CTC:</strong> ${exp.ctc} LPA
                </div>

                <div class="detail-section">
                    <h3>Interview Rounds</h3>
                    <p style="white-space: pre-line; line-height: 1.8;">${
                      exp.roundDetails
                    }</p>
                </div>

                <div class="detail-section">
                    <h3>Technical Questions Asked</h3>
                    <p style="line-height: 1.8;">${exp.techQuestions}</p>
                </div>

                <div class="detail-section">
                    <h3>HR Questions</h3>
                    <p style="line-height: 1.8;">${exp.hrQuestions}</p>
                </div>

                <div class="detail-section">
                    <h3>Tips for Juniors</h3>
                    <p style="line-height: 1.8;">${exp.tips}</p>
                </div>
                <div class="detail-section">
                    <h3>Tags</h3>
                    <p>${(exp.tags || []).map((tag) => `#${sanitizeText(tag)}`).join(" ")}</p>
                </div>

                <div style="margin-top: 2rem;">
                    <span class="difficulty ${exp.difficulty.toLowerCase()}">Difficulty: ${
    exp.difficulty
  }</span>
                </div>
            `;

  renderComments();
  showPage("detail");
}

// Submit experience
function submitExperience(event) {
  event.preventDefault();

  const newExp = {
    id: experiences.length + 1,
    company: document.getElementById("company").value,
    name: document.getElementById("name").value,
    branch: document.getElementById("branch").value,
    year: document.getElementById("year").value,
    role: document.getElementById("role").value,
    location: document.getElementById("location").value,
    ctc: parseFloat(document.getElementById("ctc").value),
    tags: (document.getElementById("tags").value || "")
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
    rounds: parseInt(document.getElementById("num-rounds").value),
    roundDetails: document.getElementById("round-details").value,
    techQuestions:
      document.getElementById("tech-questions").value || "Not specified",
    hrQuestions:
      document.getElementById("hr-questions").value || "Not specified",
    tips: document.getElementById("tips").value || "No tips provided",
    difficulty: document.getElementById("difficulty").value,
    profilePhoto: "https://dummyimage.com/64x64/94a3b8/fff&text=User",
    followers: 0,
  };

  const fileInput = document.getElementById("profile-photo");
  const photoFile = fileInput.files[0];
  if (photoFile) {
    const reader = new FileReader();
    reader.onload = function (e) {
      newExp.profilePhoto = e.target.result;
      experiences.push(newExp);
      finalizeExperienceSubmission(event);
    };
    reader.readAsDataURL(photoFile);
    return;
  }

  experiences.push(newExp);
  finalizeExperienceSubmission(event);
}

function finalizeExperienceSubmission(event) {
  alert(
    "Thank you for sharing your experience! It will help many juniors prepare better."
  );

  event.target.reset();

  document.getElementById("company-count").textContent = new Set(
    experiences.map((e) => e.company)
  ).size;
  document.getElementById("exp-count").textContent = experiences.length + "+";
  renderExperiences();
}

// Switch between login and signup
function switchTab(tab, clickEvent) {
  document
    .querySelectorAll(".tab-btn")
    .forEach((btn) => btn.classList.remove("active"));
  if (clickEvent?.target) clickEvent.target.classList.add("active");

  if (tab === "login") {
    document.getElementById("login-form").classList.remove("hidden");
    document.getElementById("signup-form").classList.add("hidden");
  } else {
    document.getElementById("login-form").classList.add("hidden");
    document.getElementById("signup-form").classList.remove("hidden");
  }
}

// Handle login
document.getElementById("login-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const inputs = e.target.querySelectorAll("input, select");
  const email = inputs[0].value.trim();
  const password = inputs[1].value;
  const preferredBranch = document.getElementById("preferred-branch").value;

  const strongPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;
  if (!strongPassword.test(password)) {
    alert(
      "Weak password. Use at least 8 characters with uppercase, lowercase, number, and symbol."
    );
    return;
  }

  // Allow normal emails (not only college domains). `input[type=email]` already validates format.
  if (!email || !email.includes("@")) {
    alert("Please enter a valid email.");
    return;
  }

  setAuthState({
    isLoggedIn: true,
    email: email,
    preferredBranch: preferredBranch,
    loginAt: Date.now(),
  });
  alert("Login successful. Access granted.");
  showPage("experiences");
});

// Handle signup
document.getElementById("signup-form").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Account created successfully! Please login.");
  switchTab("login");
  document.querySelectorAll(".tab-btn")[0].classList.add("active");
  document.querySelectorAll(".tab-btn")[1].classList.remove("active");
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", function (event) {
    switchTab(this.textContent.toLowerCase().includes("login") ? "login" : "signup", event);
  });
});

function getBookmarks() {
  return JSON.parse(localStorage.getItem(BOOKMARK_KEY) || "[]");
}

function toggleBookmark() {
  if (!activeExperienceId) return;
  const current = getBookmarks();
  const isSaved = current.includes(activeExperienceId);
  const next = isSaved
    ? current.filter((id) => id !== activeExperienceId)
    : [...current, activeExperienceId];
  localStorage.setItem(BOOKMARK_KEY, JSON.stringify(next));
  alert(isSaved ? "Removed from bookmarks." : "Saved to bookmarks.");
}

function shareExperience(platform) {
  if (!activeExperienceId) return;
  const exp = experiences.find((item) => item.id === activeExperienceId);
  if (!exp) return;
  const shareText = encodeURIComponent(
    `Check this placement experience: ${exp.company} (${exp.role}, ${exp.ctc} LPA)`
  );
  const shareUrl = encodeURIComponent(window.location.href);
  const urls = {
    whatsapp: `https://wa.me/?text=${shareText}%20${shareUrl}`,
    telegram: `https://t.me/share/url?url=${shareUrl}&text=${shareText}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
  };
  window.open(urls[platform], "_blank");
}

function getComments() {
  return JSON.parse(localStorage.getItem(COMMENT_KEY) || "{}");
}

function renderComments() {
  const comments = getComments();
  const expComments = comments[activeExperienceId] || [];
  const list = document.getElementById("comment-list");
  list.innerHTML = expComments.length
    ? expComments
        .map(
          (item) =>
            `<div class="comment-item"><strong>${sanitizeText(item.user)}:</strong> ${sanitizeText(
              item.text
            )}</div>`
        )
        .join("")
    : "<p>No comments yet. Be the first to ask.</p>";
}

document.getElementById("comment-form").addEventListener("submit", function (e) {
  e.preventDefault();
  if (!activeExperienceId) return;
  const input = document.getElementById("comment-input");
  const text = input.value.trim();
  if (!text) return;

  const auth = getAuthState();
  const comments = getComments();
  const existing = comments[activeExperienceId] || [];
  existing.push({ user: auth.email || "Anonymous", text: text });
  comments[activeExperienceId] = existing;
  localStorage.setItem(COMMENT_KEY, JSON.stringify(comments));
  input.value = "";
  renderComments();
});

function renderSmartRecommendations() {
  const auth = getAuthState();
  const branch = auth.preferredBranch || auth.branch || "CSE";
  const recommended = experiences
    .filter((exp) => exp.branch === branch)
    .slice(0, 3)
    .map(
      (exp) =>
        `<li>${sanitizeText(exp.company)} - ${sanitizeText(exp.role)} (${sanitizeText(
          exp.ctc
        )} LPA)</li>`
    )
    .join("");
  document.getElementById("smart-recommendations").innerHTML = `
      <h3>Smart Recommendations (${sanitizeText(branch)})</h3>
      <ul>${recommended || "<li>Complete your profile to get recommendations.</li>"}</ul>
  `;
}

function renderDashboard() {
  const auth = getAuthState();
  const email = auth.email || "guest";
  const myPosts = experiences.filter((item) => item.name.toLowerCase().includes(email.split("@")[0]));
  const savedIds = getBookmarks();
  const savedItems = experiences.filter((item) => savedIds.includes(item.id));

  document.getElementById("dashboard-stats").innerHTML = `
    <div class="dashboard-mini-card"><h4>My Contributions</h4><p>${myPosts.length}</p></div>
    <div class="dashboard-mini-card"><h4>Saved Experiences</h4><p>${savedItems.length}</p></div>
    <div class="dashboard-mini-card"><h4>Following</h4><p>${Math.min(20, savedItems.length + 3)}</p></div>
  `;

  document.getElementById("personalized-feed").innerHTML = experiences
    .filter((exp) => exp.branch === auth.preferredBranch)
    .slice(0, 5)
    .map((exp) => `<div class="feed-item">${exp.company} • ${exp.role} • ${exp.location}</div>`)
    .join("");

  document.getElementById("journal-input").value =
    localStorage.getItem(JOURNAL_KEY) || "";

  const contributors = [...experiences]
    .sort((a, b) => (b.followers || 0) - (a.followers || 0))
    .slice(0, 5);
  document.getElementById("leaderboard").innerHTML = contributors
    .map(
      (item, index) =>
        `<div class="feed-item">#${index + 1} ${item.name} - ${item.followers || 0} followers</div>`
    )
    .join("");

  renderGoals();
}

function saveJournal() {
  const value = document.getElementById("journal-input").value;
  localStorage.setItem(JOURNAL_KEY, value);
  alert("Journal saved.");
}

function getGoals() {
  return JSON.parse(localStorage.getItem(GOALS_KEY) || "[]");
}

function renderGoals() {
  const goals = getGoals();
  const list = document.getElementById("goal-list");
  list.innerHTML = goals
    .map(
      (goal, index) =>
        `<li>${sanitizeText(goal)} <button onclick="completeGoal(${index})" type="button">Done</button></li>`
    )
    .join("");
}

function addGoal() {
  const input = document.getElementById("goal-input");
  const goal = input.value.trim();
  if (!goal) return;
  const goals = getGoals();
  goals.push(goal);
  localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
  input.value = "";
  renderGoals();
}

function completeGoal(index) {
  const goals = getGoals();
  goals.splice(index, 1);
  localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
  renderGoals();
}

function openChatbotFullScreen() {
  const widget = document.querySelector(".chatbot-widget");
  if (widget) widget.classList.add("fullscreen");
}

function closeChatbotFullScreen() {
  const widget = document.querySelector(".chatbot-widget");
  if (widget) widget.classList.remove("fullscreen");
}

function initChatbotUI() {
  const input = document.getElementById("chatbot-input");
  if (!input) return;

  input.addEventListener("focus", () => openChatbotFullScreen());

  // Open fullscreen once user starts typing.
  input.addEventListener("input", () => {
    if (input.value.trim().length > 0) openChatbotFullScreen();
  });

  // Close overlay with ESC key.
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeChatbotFullScreen();
  });
}

function askChatbot() {
  openChatbotFullScreen();
  const input = document.getElementById("chatbot-input");
  const log = document.getElementById("chatbot-log");
  const question = input.value.trim();
  if (!question) return;

  log.innerHTML += `<div><strong>You:</strong> ${sanitizeText(question)}</div>`;

  const lower = question.toLowerCase();
  const botLines = (() => {
    // Provide multi-line structured answers (approx 30-35 lines).
    if (lower.includes("resume")) {
      return [
        "Resume goal: get shortlisting by passing ATS + convincing the recruiter quickly.",
        "Tip 1: Keep it to one page (or max 1.5 pages) for freshers.",
        "Tip 2: Put a sharp 2–3 line summary at the top (role + skills + domain).",
        "Tip 3: Use a single consistent heading style: Projects / Skills / Experience / Education.",
        "Tip 4: Projects should look like mini-products: Problem → Approach → Tech → Outcome.",
        "Tip 5: Always quantify impact where possible (speed up, cost reduced, % improvement).",
        "Tip 6: Add a “Tech Stack” line for each project (C++, Java, SQL, React, etc.).",
        "Tip 7: Match keywords with the job description (DSA, OOPS, DBMS, SQL, etc.).",
        "Tip 8: Skills section should be grouped (DSA, Backend, Databases, Soft Skills).",
        "Tip 9: Avoid long paragraphs; use bullets with action verbs.",
        "Tip 10: In interviews, you must be able to explain every bullet on your resume.",
        "",
        "ATS checklist (quick):",
        "- No weird symbols in headings",
        "- Use standard fonts",
        "- Use plain text for dates/links",
        "- Keep formatting simple",
        "",
        "Next steps:",
        "1) Pick your target role (SDE/Analyst/Consultant).",
        "2) Collect 2–3 job descriptions.",
        "3) Extract repeating keywords and reflect them in Projects + Skills.",
        "4) Re-read each project and convert it into 4–5 crisp bullets.",
        "5) Do a 60-second resume practice: explain each section smoothly.",
        "",
        "If you want, tell me your branch + target role and I’ll suggest what to highlight.",
      ];
    }

    if (lower.includes("dsa") || lower.includes("data structure") || lower.includes("structures")) {
      return [
        "DSA preparation should feel systematic, not random practice.",
        "Step 1: Start with patterns (not only problem statements).",
        "Core patterns: Arrays/Strings, Two Pointers, Sliding Window, Hashing, Stack/Queue.",
        "Core patterns: Trees (DFS/BFS), Heaps/PriorityQueue, Graph basics (BFS/DFS).",
        "Core patterns: Dynamic Programming (1D/2D basics, Knapsack-style intuition).",
        "",
        "Step 2: Choose a learning order that campus rounds reward.",
        "Week 1: Arrays, Strings, Hashing (frequency, prefix sums).",
        "Week 2: Two Pointers + Sliding Window + Stack/Queue.",
        "Week 3: Recursion + Backtracking basics + Trees traversal.",
        "Week 4: Graph BFS/DFS + Heaps + shortest path intuition.",
        "Week 5: DP essentials + classic decision/optimization transitions.",
        "",
        "Step 3: Practice with a quality loop:",
        "1) Solve with pen-paper approach first",
        "2) Write clean code",
        "3) Revisit error cases (edge inputs)",
        "4) Re-solve after 24–48 hours",
        "",
        "Step 4: Interview readiness (what evaluators look for).",
        "Explain complexity clearly: time + space.",
        "State assumptions before coding.",
        "Use examples: show 1 working + 1 edge case.",
        "",
        "If you tell me your current level (beginner/intermediate) I’ll give you a tailored daily routine.",
      ];
    }

    if (lower.includes("hr") || lower.includes("behavioral") || lower.includes("behavior")) {
      return [
        "HR prep is about clarity and consistency, not memorizing scripts.",
        "Use STAR method: Situation → Task → Action → Result.",
        "Tip 1: Prepare 6–8 stories that can be adapted.",
        "Story types to cover: leadership, teamwork, failure, conflict, learning, ownership.",
        "",
        "Common HR questions:",
        "1) Tell me about yourself.",
        "2) Why this company?",
        "3) Strengths and weaknesses.",
        "4) Describe a failure.",
        "5) Describe teamwork under pressure.",
        "6) A time you improved a process.",
        "",
        "Answer structure for 'Tell me about yourself':",
        "Present: your role/branch + current focus",
        "Past: 1–2 projects or experience highlights",
        "Future: what role you want and why",
        "",
        "Failure story template:",
        "Admit the mistake briefly",
        "Explain what you learned",
        "Highlight the change you made",
        "Show a positive outcome afterward",
        "",
        "Interview delivery checklist:",
        "- Speak in short sentences",
        "- Keep the story within 60–90 seconds",
        "- Make eye contact (or steady gaze)",
        "- Avoid blaming others",
        "",
        "If you share your top project + one weakness, I can help craft two HR answers for you.",
      ];
    }

    if (lower.includes("ctc") || lower.includes("salary") || lower.includes("package")) {
      return [
        "CTC comparison becomes easy when you filter and normalize assumptions.",
        "First, choose your priority: learning, growth, stability, or compensation maximum.",
        "Use advanced filters on the Experiences page:",
        "- Role type (SDE / Analyst / etc.)",
        "- Location (Bengaluru / Pune / Hyderabad / Remote)",
        "- Difficulty (Easy / Medium / Hard)",
        "- CTC range (Min/Max LPA)",
        "- Tags (#DSA, #SystemDesign, #BehavioralRounds)",
        "",
        "Important: CTC ≠ only base salary.",
        "It may include incentives, variable pay, and allowances depending on company.",
        "So, compare companies by:",
        "1) Interview difficulty (time vs reward)",
        "2) Hiring process length",
        "3) Role fit (what you’ll work on)",
        "4) Growth and team learning",
        "",
        "Practical strategy:",
        "Shortlist 5 companies: 2 stretch, 2 good-fit, 1 safe.",
        "Then plan daily practice based on your stretch companies’ difficulty tags.",
        "",
        "Tell me your target location and role, and I’ll suggest a shortlist approach.",
      ];
    }

    // Default generic detailed response (~30 lines).
    return [
      "You can ask placement questions in two styles: (1) strategy & planning, (2) interview help.",
      "To get best results, include your branch + target role + year (e.g., CSE, SDE, 2025).",
      "",
      "How to use the platform effectively:",
      "1) Go to Experiences.",
      "2) Filter by branch, role type, difficulty, and year.",
      "3) Add CTC min/max and location to focus on realistic targets.",
      "4) Use tag keyword filtering like #DSA or #SystemDesign.",
      "5) Open an experience to read round-by-round details.",
      "",
      "How to turn an experience into preparation:",
      "For each round type, create a small checklist (topics + practice problems).",
      "Then schedule 1–2 sessions/day based on difficulty level.",
      "After practice, ask a question in comments to clarify missing parts.",
      "",
      "For resume + HR:",
      "Ask the assistant: 'resume tips for SDE' or 'HR stories for failure/teamwork'.",
      "",
      "If you want recommendations:",
      "Ask: 'Recommend experiences for my branch and Hard difficulty.'",
      "",
      "Try these sample prompts:",
      "- 'Give me a 14-day DSA plan for campus placements.'",
      "- 'What HR questions should I prepare based on my projects?'",
      "- 'Which experiences match CTC 6-9 LPA for SDE in Bengaluru?'",
      "",
      "Tell me your branch + target role and I’ll tailor a plan.",
    ];
  })();

  const answerHtml = botLines.map((line) => sanitizeText(line)).join("<br>");
  log.innerHTML += `<div><strong>Bot:</strong> ${answerHtml}</div>`;
  input.value = "";
  log.scrollTop = log.scrollHeight;
}

function startVoiceAssistant() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    alert("Voice assistant is not supported in this browser.");
    return;
  }
  const recognition = new SpeechRecognition();
  recognition.lang = "en-IN";
  recognition.start();
  recognition.onresult = function (event) {
    const transcript = event.results[0][0].transcript;
    document.getElementById("chatbot-input").value = transcript;
    askChatbot();
  };
}

function applyStoredTheme() {
  const theme = localStorage.getItem(THEME_KEY) || "light";
  document.body.classList.toggle("dark-mode", theme === "dark");
  const toggle = document.getElementById("theme-toggle");
  toggle.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
}

document.getElementById("theme-toggle").addEventListener("click", function () {
  const isDark = document.body.classList.toggle("dark-mode");
  localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  this.textContent = isDark ? "Light Mode" : "Dark Mode";
});

function revealOnScroll() {
  const items = document.querySelectorAll(".reveal-on-scroll");
  items.forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight - 40) item.classList.add("revealed");
  });
}
window.addEventListener("scroll", revealOnScroll);

// Initialize
renderExperiences();
renderPDFs();
applyStoredTheme();
revealOnScroll();

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initChatbotUI);
} else {
  initChatbotUI();
}


function updateNavbarAuth() {
    const authItem = document.getElementById("auth-nav-item");

    if (!authItem) return;

    if (isAuthenticated()) {
        authItem.innerHTML = `
            <div class="profile-dropdown">

                <button class="profile-btn"
                        onclick="toggleProfileMenu(event)">
                    <i class="fa-solid fa-user"></i>
                </button>

                <ul class="profile-menu">
                    <li>
                        <a href="#" onclick="showPage('dashboard')">
                            Dashboard
                        </a>
                    </li>

                    <li>
                        <a href="#" onclick="logout()">
                            Logout
                        </a>
                    </li>
                </ul>

            </div>
        `;
    } else {
        authItem.innerHTML = `
            <a href="#" onclick="showPage('login')">
                Login
            </a>
        `;
    }
}

document.addEventListener("DOMContentLoaded", () => {

    updateNavbarAuth();

});

function toggleProfileMenu(event){
    event.stopPropagation();

    document
        .querySelector(".profile-menu")
        .classList.toggle("show");
}

document.addEventListener("click", () => {
    const menu = document.querySelector(".profile-menu");

    if(menu){
        menu.classList.remove("show");
    }
});