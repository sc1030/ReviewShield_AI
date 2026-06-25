// ReviewShield AI - Core Application Script
const API_URL = "http://127.0.0.1:5000/api";

document.addEventListener("DOMContentLoaded", () => {
  // --- Check current user session ---
  initializeSession();

  // --- Sidebar Mobile Navigation Toggle ---
  const sidebarToggle = document.getElementById("sidebar-toggle");
  const sidebar = document.getElementById("sidebar");
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener("click", () => {
      sidebar.classList.toggle("-translate-x-full");
    });
  }

  // --- Profile Dropdown Toggle ---
  const profileMenuBtn = document.getElementById("profile-menu-button");
  const profileDropdown = document.getElementById("profile-dropdown");
  if (profileMenuBtn && profileDropdown) {
    profileMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      profileDropdown.classList.toggle("hidden");
    });
    document.addEventListener("click", () => {
      profileDropdown.classList.add("hidden");
    });
  }

  // --- Notifications Toggle ---
  const notificationsBtn = document.getElementById("notifications-button");
  const notificationsDropdown = document.getElementById("notifications-dropdown");
  if (notificationsBtn && notificationsDropdown) {
    notificationsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      notificationsDropdown.classList.toggle("hidden");
    });
    document.addEventListener("click", () => {
      notificationsDropdown.classList.add("hidden");
    });
  }

  // --- Password Strength & Visibility Toggles ---
  initializeAuthForms();

  // --- Landing Page Interactive Widget ---
  initializeLandingMockup();

  // --- Dashboard Init ---
  initializeDashboardPage();

  // --- Product Analysis Init ---
  initializeAnalysisPage();

  // --- Settings Init ---
  initializeSettingsPage();
});

// Helper to get auth headers
function getAuthHeaders() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (currentUser && currentUser.token) {
    return {
      "Authorization": `Bearer ${currentUser.token}`,
      "Content-Type": "application/json"
    };
  }
  return { "Content-Type": "application/json" };
}

// Session Management
function initializeSession() {
  const currentUser = localStorage.getItem("currentUser");
  const userElements = document.querySelectorAll(".user-name-display");
  const userEmails = document.querySelectorAll(".user-email-display");
  const userInitials = document.querySelectorAll(".user-initials-display");

  // Check if we are on a page that requires auth
  const requiresAuth = !window.location.pathname.endsWith("index.html") && 
                       !window.location.pathname.endsWith("login.html") && 
                       !window.location.pathname.endsWith("register.html") &&
                       window.location.pathname !== "/";

  if (currentUser) {
    const userObj = JSON.parse(currentUser).user;
    if (userObj) {
        userElements.forEach(el => el.textContent = userObj.name);
        userEmails.forEach(el => el.textContent = userObj.email);
        
        // Initial letter logo
        const initial = (userObj.name ? userObj.name[0] : "A").toUpperCase();
        userInitials.forEach(el => el.textContent = initial);
    }
  } else if (requiresAuth) {
    // Redirect to login if not authenticated
    window.location.href = "login.html";
  }

  // Handle Logouts
  const logoutButtons = document.querySelectorAll(".logout-action");
  logoutButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.removeItem("currentUser");
      window.location.href = "login.html";
    });
  });
}

// Authentication Pages Controller
function initializeAuthForms() {
  // Password Visibility Toggle
  const toggleButtons = document.querySelectorAll(".toggle-password-visibility");
  toggleButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const passwordInput = document.getElementById(targetId);
      if (passwordInput) {
        if (passwordInput.type === "password") {
          passwordInput.type = "text";
          btn.innerHTML = `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"></path></svg>`;
        } else {
          passwordInput.type = "password";
          btn.innerHTML = `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>`;
        }
      }
    });
  });

  // Password Strength Meter
  const passwordRegisterInput = document.getElementById("reg-password");
  const strengthMeter = document.getElementById("password-strength-bar");
  const strengthText = document.getElementById("password-strength-text");

  if (passwordRegisterInput && strengthMeter && strengthText) {
    passwordRegisterInput.addEventListener("input", () => {
      const val = passwordRegisterInput.value;
      let score = 0;
      if (val.length >= 6) score++;
      if (val.length >= 10) score++;
      if (/[A-Z]/.test(val)) score++;
      if (/[0-9]/.test(val)) score++;
      if (/[^A-Za-z0-9]/.test(val)) score++;

      strengthMeter.className = "h-2 w-full rounded-full transition-all duration-300 ";
      if (val.length === 0) {
        strengthMeter.classList.add("bg-slate-200");
        strengthText.textContent = "Enter password";
        strengthText.className = "text-xs text-slate-400 font-medium";
      } else if (score <= 2) {
        strengthMeter.classList.add("bg-red-500");
        strengthMeter.style.width = "33%";
        strengthText.textContent = "Weak Password";
        strengthText.className = "text-xs text-red-500 font-medium";
      } else if (score <= 4) {
        strengthMeter.classList.add("bg-yellow-500");
        strengthMeter.style.width = "66%";
        strengthText.textContent = "Moderate Password";
        strengthText.className = "text-xs text-yellow-600 font-medium";
      } else {
        strengthMeter.classList.add("bg-emerald-500");
        strengthMeter.style.width = "100%";
        strengthText.textContent = "Strong Security Score";
        strengthText.className = "text-xs text-emerald-600 font-medium";
      }
    });
  }

  // API Login Form Handling
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value;
      const password = document.getElementById("login-password").value;
      const submitBtn = loginForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      submitBtn.disabled = true;
      submitBtn.textContent = "Signing in...";

      try {
        const response = await fetch(`${API_URL}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password })
        });

        if (response.ok) {
          const data = await response.json();
          localStorage.setItem("currentUser", JSON.stringify({
            token: data.token,
            user: data.user
          }));
          window.location.href = "dashboard.html";
        } else {
          const err = await response.json();
          alert("Login failed: " + (err.detail || "Invalid credentials"));
        }
      } catch (error) {
        console.error("Login error:", error);
        alert("Failed to connect to backend server.");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  // API Register Form Handling
  const registerForm = document.getElementById("register-form");
  if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("reg-name").value;
      const email = document.getElementById("reg-email").value;
      const password = document.getElementById("reg-password").value;
      const submitBtn = registerForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;

      submitBtn.disabled = true;
      submitBtn.textContent = "Creating account...";
      
      try {
        const response = await fetch(`${API_URL}/auth/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fullName: name, email, password })
        });

        if (response.ok) {
          // Immediately log them in
          const loginRes = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
          });

          if (loginRes.ok) {
            const data = await loginRes.json();
            localStorage.setItem("currentUser", JSON.stringify({
              token: data.token,
              user: data.user
            }));
            window.location.href = "dashboard.html";
          }
        } else {
          const err = await response.json();
          alert("Registration failed: " + (err.detail || "Error occurred"));
        }
      } catch (error) {
        console.error("Register error:", error);
        alert("Failed to connect to backend server.");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }
}

// Landing Page Animations & Interactive Mockup Charts
function initializeLandingMockup() {
  const landingMockupChart = document.getElementById("landing-mockup-chart");
  if (landingMockupChart) {
    new Chart(landingMockupChart, {
      type: "doughnut",
      data: {
        labels: ["Verified Reviews", "Suspicious (Fake)"],
        datasets: [{
          data: [82, 18],
          backgroundColor: ["#6366F1", "#F43F5E"],
          borderWidth: 0,
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: false
          }
        },
        cutout: "75%"
      }
    });
  }
}

// Dashboard Page Setup
async function initializeDashboardPage() {
  const trendCtx = document.getElementById("trendChart");
  const categoryCtx = document.getElementById("categoryChart");
  const historyTableBody = document.getElementById("recent-analyses-tbody");

  if (!trendCtx && !categoryCtx && !historyTableBody) return;

  try {
    // Fetch stats
    const statsRes = await fetch(`${API_URL}/dashboard/stats`, { headers: getAuthHeaders() });
    if (statsRes.ok) {
      const stats = await statsRes.json();
      
      // Update Stat Cards
      const totalAnalysesEl = document.getElementById("stat-total-analyses");
      const avgTrustScoreEl = document.getElementById("stat-avg-trust");
      const suspiciousProductsEl = document.getElementById("stat-suspicious");
      const recommendationsEl = document.getElementById("stat-recommendations");

      if (totalAnalysesEl) totalAnalysesEl.textContent = stats.totalAnalyses;
      if (avgTrustScoreEl) avgTrustScoreEl.textContent = `${stats.avgTrustScore}/100`;
      if (suspiciousProductsEl) suspiciousProductsEl.textContent = stats.suspiciousProducts;
      if (recommendationsEl) recommendationsEl.textContent = stats.recommendationsAccepted;

      // Chart 1: Trust Score Trends
      if (trendCtx) {
        new Chart(trendCtx, {
          type: "line",
          data: {
            labels: stats.trendLabels,
            datasets: [{
              label: "Avg Trust Score",
              data: stats.trendScores,
              borderColor: "#6366F1",
              backgroundColor: "rgba(99, 102, 241, 0.05)",
              borderWidth: 3,
              fill: true,
              tension: 0.4,
              pointBackgroundColor: "#6366F1",
              pointHoverRadius: 7
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              y: { grid: { color: "#F1F5F9" }, border: { dash: [4, 4] }, min: 0, max: 100 },
              x: { grid: { display: false } }
            }
          }
        });
      }

      // Chart 2: Category distribution
      if (categoryCtx) {
        new Chart(categoryCtx, {
          type: "bar",
          data: {
            labels: stats.categoryLabels,
            datasets: [{
              data: stats.categoryScores,
              backgroundColor: ["#6366F1", "#3B82F6", "#8B5CF6", "#EC4899", "#10B981"],
              borderRadius: 6,
              borderSkipped: false
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              y: { grid: { color: "#F1F5F9" }, border: { dash: [4, 4] } },
              x: { grid: { display: false } }
            }
          }
        });
      }
    }

    // Fetch History
    if (historyTableBody) {
      const historyRes = await fetch(`${API_URL}/history`, { headers: getAuthHeaders() });
      if (historyRes.ok) {
        const history = await historyRes.json();
        if (history.length === 0) {
            historyTableBody.innerHTML = `<tr><td colspan="5" class="px-6 py-4 text-center text-slate-500">No analyses found yet. Run your first scan!</td></tr>`;
        } else {
            historyTableBody.innerHTML = history.slice(0, 10).map(item => {
            const dateStr = new Date(item.created_at).toLocaleDateString();
            const badgeType = item.trust_score >= 80 ? 'success' : item.trust_score >= 50 ? 'warning' : 'danger';
            const statusLabel = item.trust_score >= 80 ? 'Trusted' : item.trust_score >= 50 ? 'Warning' : 'Fake Alert';

            return `
                <tr class="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                <td class="px-6 py-4 font-medium text-slate-800">${item.product_name}</td>
                <td class="px-6 py-4 text-slate-500 text-sm">${dateStr}</td>
                <td class="px-6 py-4">
                    <div class="flex items-center gap-2">
                    <span class="w-2 h-2 rounded-full ${item.trust_score >= 80 ? 'bg-emerald-500' : item.trust_score >= 50 ? 'bg-yellow-500' : 'bg-rose-500'}"></span>
                    <span class="font-semibold text-slate-700">${item.trust_score}/100</span>
                    </div>
                </td>
                <td class="px-6 py-4">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                    ${badgeType === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 
                        badgeType === 'warning' ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' : 
                        'bg-rose-50 text-rose-700 border border-rose-200'}">
                    ${statusLabel}
                    </span>
                </td>
                <td class="px-6 py-4 text-right">
                    <button onclick="viewProductAnalysis('${item.url}')" class="text-brand-primary font-medium hover:text-brand-accent transition-colors text-sm">Scan Again</button>
                </td>
                </tr>
            `;
            }).join("");
        }
      }
    }
  } catch (error) {
    console.error("Dashboard init error:", error);
  }
}

// Redirect method for quick dashboard analysis viewer
window.viewProductAnalysis = function(url) {
  // Store requested analysis parameter and redirect
  localStorage.setItem("requestedAnalysisUrl", url);
  window.location.href = "analysis.html";
};

// Product Analysis Page Setup
let fakeReviewChartInstance = null;
let sentimentChartInstance = null;

function initializeAnalysisPage() {
  const analysisForm = document.getElementById("analysis-form");
  const urlInput = document.getElementById("product-url-input");
  const analyzeBtn = document.getElementById("analyze-button");
  const uploadBtn = document.getElementById("screenshot-upload-btn");
  const fileInput = document.getElementById("screenshot-file-input");

  const resultsSection = document.getElementById("analysis-results-section");
  const loaderSection = document.getElementById("analysis-loader-section");
  const placeholderSection = document.getElementById("analysis-placeholder-section");

  if (!urlInput || !analyzeBtn) return;

  // File Upload Button Handler
  if (uploadBtn && fileInput) {
    uploadBtn.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", (e) => {
      if (e.target.files.length > 0) {
        const sampleUrls = ["amazon.com/sony-wh1000xm5", "flipkart.com/iphone15pro", "myntra.com/nike-airmax"];
        const randomUrl = sampleUrls[Math.floor(Math.random() * sampleUrls.length)];
        urlInput.value = `https://www.${randomUrl}`;
        triggerAnalysis(urlInput.value);
      }
    });
  }

  // Handle Form Submission
  analysisForm.addEventListener("submit", (e) => {
    e.preventDefault();
    triggerAnalysis(urlInput.value);
  });

  // Check if dashboard redirected user to inspect a product
  const requestedUrl = localStorage.getItem("requestedAnalysisUrl");
  if (requestedUrl) {
    localStorage.removeItem("requestedAnalysisUrl");
    urlInput.value = requestedUrl;
    triggerAnalysis(requestedUrl);
  }

  async function triggerAnalysis(urlText) {
    if (!urlText.trim()) return;

    // Show Loader, Hide placeholder & results
    if (placeholderSection) placeholderSection.classList.add("hidden");
    resultsSection.classList.add("hidden");
    loaderSection.classList.remove("hidden");
    analyzeBtn.disabled = true;
    analyzeBtn.classList.add("opacity-50");

    // Simulate progress bar inside loader
    const progressFill = document.getElementById("loader-progress-fill");
    const progressText = document.getElementById("loader-progress-text");
    const statusText = document.getElementById("loader-status-text");

    const steps = [
      { p: 15, s: "Contacting API gateway..." },
      { p: 35, s: "Downloading customer reviews..." },
      { p: 60, s: "Running NLP sentiment engine..." },
      { p: 85, s: "Checking review repetition..." },
      { p: 100, s: "Generating Trust Score..." }
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        const step = steps[currentStep];
        if (progressFill) progressFill.style.width = `${step.p}%`;
        if (progressText) progressText.textContent = `${step.p}%`;
        if (statusText) statusText.textContent = step.s;
        currentStep++;
      }
    }, 600);

    try {
      const storedData = JSON.parse(localStorage.getItem("currentUser"));
      if (!storedData || !storedData.user || !storedData.token) {
          alert("Session expired or invalid. Please log in again.");
          window.location.href = "login.html";
          return;
      }
      const currentUser = storedData.user;
      
      const response = await fetch(`${API_URL}/analyze`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ url: urlText, user_id: currentUser.id })
      });

      if (response.ok) {
        const result = await response.json();
        
        clearInterval(interval);
        if (progressFill) progressFill.style.width = `100%`;
        if (progressText) progressText.textContent = `100%`;
        if (statusText) statusText.textContent = "Done!";

        setTimeout(() => {
            renderAnalysisResults(result);
            loaderSection.classList.add("hidden");
            resultsSection.classList.remove("hidden");
            analyzeBtn.disabled = false;
            analyzeBtn.classList.remove("opacity-50");
        }, 500);
      } else {
        throw new Error("Analysis request failed");
      }
    } catch (error) {
      clearInterval(interval);
      console.error("Analysis Error:", error);
      alert("Failed to analyze product. Backend might be down.");
      loaderSection.classList.add("hidden");
      if (placeholderSection) placeholderSection.classList.remove("hidden");
      analyzeBtn.disabled = false;
      analyzeBtn.classList.remove("opacity-50");
    }
  }
}

// Render Results inside analysis.html
function renderAnalysisResults(product) {
  if (!product) return;

  // 1. Basic details
  document.getElementById("res-product-name").textContent = product.product_name;
  document.getElementById("res-product-brand").textContent = `Brand: ${product.brand}`;
  document.getElementById("res-product-image").src = product.image_url;
  document.getElementById("res-product-rating").textContent = product.rating;
  document.getElementById("res-product-reviews").textContent = `(${product.total_reviews.toLocaleString()} reviews analyzed)`;
  document.getElementById("res-product-link").href = product.url;

  // 2. Trust Score Gauge
  const score = product.trust_score;
  document.getElementById("res-trust-score-number").textContent = score;

  const scoreTextEl = document.getElementById("res-trust-score-label");
  const gaugeOuter = document.getElementById("res-trust-gauge");
  
  if (score >= 80) {
    scoreTextEl.textContent = "Highly Trusted";
    scoreTextEl.className = "text-emerald-600 font-bold text-lg mt-1";
    gaugeOuter.setAttribute("stroke", "#10B981"); // green
  } else if (score >= 50) {
    scoreTextEl.textContent = "Suspicious Profile";
    scoreTextEl.className = "text-yellow-600 font-bold text-lg mt-1";
    gaugeOuter.setAttribute("stroke", "#F59E0B"); // yellow
  } else {
    scoreTextEl.textContent = "High Fake Alert";
    scoreTextEl.className = "text-rose-600 font-bold text-lg mt-1";
    gaugeOuter.setAttribute("stroke", "#EF4444"); // red
  }

  // Update stroke-dashoffset based on radius 50 (circumference = 314.15)
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (score / 100) * circumference;
  gaugeOuter.style.strokeDasharray = `${circumference}`;
  gaugeOuter.style.strokeDashoffset = `${offset}`;

  // 3. Stats details
  document.getElementById("res-fake-percent").textContent = `${product.fake_percent}%`;
  document.getElementById("res-real-percent").textContent = `${product.real_percent}%`;
  document.getElementById("res-verified-percent").textContent = `${product.verified_percent}%`;
  document.getElementById("res-suspicious-accounts").textContent = `${product.suspicious_accounts}%`;

  // Progress bars
  document.getElementById("progress-verified-purchases").style.width = `${product.verified_percent}%`;
  document.getElementById("progress-suspicious-accounts").style.width = `${Math.min(product.suspicious_accounts, 100)}%`;

  // 4. Price comparison table
  const priceTbody = document.getElementById("res-price-tbody");
  priceTbody.innerHTML = product.prices.map(item => `
    <tr class="border-b border-slate-100 hover:bg-slate-50 transition-colors">
      <td class="px-4 py-3 font-semibold text-slate-800 flex items-center gap-2">
        <span class="w-2 h-2 rounded-full ${item.price === 'N/A' ? 'bg-slate-300' : 'bg-brand-primary'}"></span>
        ${item.site}
      </td>
      <td class="px-4 py-3 font-bold text-slate-900">${item.price}</td>
      <td class="px-4 py-3 text-sm">
        ${item.rating > 0 ? `
          <div class="flex items-center text-yellow-500 gap-1">
            <svg class="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
            <span class="font-medium text-slate-700">${item.rating}</span>
          </div>
        ` : `<span class="text-slate-400 font-medium">N/A</span>`}
      </td>
      <td class="px-4 py-3">
        ${item.badge ? `
          <span class="inline-flex px-2 py-0.5 text-xs font-semibold rounded bg-slate-100 text-slate-600 border border-slate-200">${item.badge}</span>
        ` : ''}
      </td>
      <td class="px-4 py-3 text-right">
        <a href="${item.url}" class="inline-flex items-center gap-1 text-sm font-semibold text-brand-primary hover:text-brand-accent transition-colors">
          Shop Now
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
        </a>
      </td>
    </tr>
  `).join("");

  // 5. AI Recommendation Box
  const recBadge = document.getElementById("res-rec-badge");
  const recReason = document.getElementById("res-rec-reason");
  const recContainer = document.getElementById("res-rec-container");

  recBadge.textContent = product.ai_recommendation_status;
  recReason.textContent = product.ai_recommendation_reason;

  // Styling based on status
  const statusLower = (product.ai_recommendation_status || "").toLowerCase();
  if (statusLower.includes("highly recommended")) {
    recContainer.className = "p-6 rounded-2xl bg-emerald-50/50 border border-emerald-100 flex flex-col md:flex-row gap-4 items-start md:items-center";
    recBadge.className = "inline-flex px-3 py-1 text-xs font-bold uppercase tracking-wide rounded-full bg-emerald-500 text-white shadow-sm shadow-emerald-500/20";
  } else if (statusLower.includes("caution") || statusLower.includes("reservation")) {
    recContainer.className = "p-6 rounded-2xl bg-amber-50/50 border border-amber-100 flex flex-col md:flex-row gap-4 items-start md:items-center";
    recBadge.className = "inline-flex px-3 py-1 text-xs font-bold uppercase tracking-wide rounded-full bg-amber-500 text-white shadow-sm shadow-amber-500/20";
  } else {
    recContainer.className = "p-6 rounded-2xl bg-rose-50/50 border border-rose-100 flex flex-col md:flex-row gap-4 items-start md:items-center";
    recBadge.className = "inline-flex px-3 py-1 text-xs font-bold uppercase tracking-wide rounded-full bg-rose-500 text-white shadow-sm shadow-rose-500/20";
  }

  // 6. Draw Chart.js Charts
  drawReviewsPieChart(product.fake_percent, product.real_percent);
  drawSentimentBarChart(product.sentiment_positive, product.sentiment_neutral, product.sentiment_negative);

  // Scroll to results cleanly
  setTimeout(() => {
    document.getElementById("analysis-results-section").scrollIntoView({ behavior: 'smooth' });
  }, 100);
}

function drawReviewsPieChart(fake, real) {
  const ctx = document.getElementById("res-reviews-chart");
  if (!ctx) return;

  if (fakeReviewChartInstance) {
    fakeReviewChartInstance.destroy();
  }

  fakeReviewChartInstance = new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Genuine Reviews", "Fake Reviews"],
      datasets: [{
        data: [real, fake],
        backgroundColor: ["#6366F1", "#F43F5E"],
        borderColor: "#ffffff",
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: { boxWidth: 12, font: { family: "Inter", size: 12 } }
        }
      }
    }
  });
}

function drawSentimentBarChart(pos, neu, neg) {
  const ctx = document.getElementById("res-sentiment-chart");
  if (!ctx) return;

  if (sentimentChartInstance) {
    sentimentChartInstance.destroy();
  }

  sentimentChartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Positive", "Neutral", "Negative"],
      datasets: [{
        data: [pos, neu, neg],
        backgroundColor: ["#10B981", "#64748B", "#EF4444"],
        borderRadius: 4
      }]
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          max: 100,
          grid: { color: "#F1F5F9" },
          border: { dash: [4, 4] }
        },
        y: {
          grid: { display: false }
        }
      }
    }
  });
}

// Settings Page controller
function initializeSettingsPage() {
  const settingsForm = document.getElementById("settings-form");
  if (!settingsForm) return;
  
  // Pre-fill form
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (currentUser && currentUser.user) {
      document.getElementById("set-name").value = currentUser.user.name;
      document.getElementById("set-email").value = currentUser.user.email;
  }

  settingsForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nameVal = document.getElementById("set-name").value;
    const emailVal = document.getElementById("set-email").value;
    const submitBtn = settingsForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    submitBtn.disabled = true;
    submitBtn.textContent = "Saving...";

    try {
      const response = await fetch(`${API_URL}/auth/profile`, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify({ user_id: currentUser.user.id, name: nameVal, email: emailVal })
      });

      if (response.ok) {
        const updatedUser = await response.json();
        currentUser.user = updatedUser;
        localStorage.setItem("currentUser", JSON.stringify(currentUser));
        
        // Update displays
        initializeSession();

        // Show success message
        const alertBox = document.getElementById("settings-success-alert");
        if (alertBox) {
          alertBox.classList.remove("hidden");
          setTimeout(() => {
            alertBox.classList.add("hidden");
          }, 3000);
        }
      } else {
        alert("Failed to update profile.");
      }
    } catch (error) {
      console.error("Settings Error:", error);
      alert("Error connecting to server.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
}
