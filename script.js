/** =========================================
 *  STATE & DATA
 *  ========================================= */


// The required skills strictly defined
const SKILL_CATEGORIES = {
  "Medical": ["First Aid", "Nursing", "Patient Care", "Health Awareness"],
  "Environment": ["Gardening", "Waste Management", "Sustainability", "Physical Work"],
  "Social Service": ["Teaching", "Community Support", "Awareness Programs"],
  "Social Media": ["Content Creation", "Marketing", "Canva", "Copywriting"],
  "Elderly Care": ["Empathy", "Communication", "Patience", "Caregiving"]
};

// Application State
let currentUser = null; // { name, email, role, profile }

// Realistic sample NGO Tasks Data in Indian context
let ngoTasks = [
  {
    id: 1,
    ngoName: "Green Earth Society",
    phone: "+91 9876543210",
    title: "Weekend Tree Plantation Drive",
    skills: ["Gardening", "Physical Work", "Sustainability"],
    location: "Karnataka",
    availability: "Weekends",
    datePosted: new Date().toISOString()
  },
  {
    id: 2,
    ngoName: "Care & Cure Foundation",
    phone: "+91 8765432109",
    title: "Health Camp Volunteer Needed",
    skills: ["First Aid", "Patient Care", "Health Awareness", "Empathy"],
    location: "Telangana",
    availability: "Weekdays",
    datePosted: new Date().toISOString()
  },
  {
    id: 3,
    ngoName: "Teach for Tomorrow",
    phone: "+91 7654321098",
    title: "Evening Slum Education Program",
    skills: ["Teaching", "Community Support", "Communication", "Patience"],
    location: "Andhra Pradesh",
    availability: "Flexible",
    datePosted: new Date().toISOString()
  },
  {
    id: 4,
    ngoName: "Silver Age Old Age Home",
    phone: "+91 6543210987",
    title: "Weekend Companion for Elderly",
    skills: ["Empathy", "Communication", "Patience", "Caregiving"],
    location: "Tamil Nadu",
    availability: "Weekends",
    datePosted: new Date().toISOString()
  },
  {
    id: 5,
    ngoName: "Youth Digital Awareness",
    phone: "+91 5432109876",
    title: "Social Media Campaign Manager",
    skills: ["Content Creation", "Marketing", "Canva", "Awareness Programs"],
    location: "Delhi",
    availability: "Flexible",
    datePosted: new Date().toISOString()
  },
  {
    id: 6,
    ngoName: "Clean City Initiative",
    phone: "+91 9998887776",
    title: "Beach Cleaning & Waste Management",
    skills: ["Waste Management", "Physical Work", "Sustainability"],
    location: "Maharashtra",
    availability: "Weekends",
    datePosted: new Date().toISOString()
  }
];


/** =========================================
 *  INITIALIZATION & NAVIGATION
 *  ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Splash Screen Logic
  setTimeout(() => {
    navigateTo('page-auth');
  }, 5000); // 5 seconds wait

  // 2. Setup skill dynamic rendering
  renderSkillCheckboxes('ngo-skills-container', 'ngo');
  renderSkillCheckboxes('vol-skills-container', 'vol');
  renderSkillFilterOptions();

  // 3. Setup Listeners
  setupAuthListeners();
  setupNGOFormListener();
  setupVolunteerFormListener();

  // Render initial NGO tasks (in case someone looks at dashboard before adding)
  renderNGOTasks(ngoTasks);
});

// Single Page Nav
function navigateTo(pageId) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
    page.classList.add('hidden');
  });

  // Show target page
  const target = document.getElementById(pageId);
  target.classList.remove('hidden');
  target.classList.add('active');
  window.scrollTo(0, 0);
}


/** =========================================
 *  AUTH LOGIC
 *  ========================================= */

function setupAuthListeners() {
  const btnLoginTgl = document.getElementById('btn-toggle-login');
  const btnRegTgl = document.getElementById('btn-toggle-register');
  const authTitle = document.getElementById('auth-title');
  const authSub = document.getElementById('auth-subtitle');
  const regFields = document.getElementById('register-fields');
  const authForm = document.getElementById('auth-form');
  const btnSubmit = document.getElementById('btn-auth-submit');

  let isLogin = true;

  function toggleMode(toLogin) {
    isLogin = toLogin;
    if (isLogin) {
      btnLoginTgl.classList.add('active');
      btnRegTgl.classList.remove('active');
      authTitle.innerText = "Welcome Back";
      authSub.innerText = "Login to your account to continue";
      regFields.classList.add('hidden');
      document.getElementById('auth-name').removeAttribute('required');
      btnSubmit.innerText = "Login";
    } else {
      btnRegTgl.classList.add('active');
      btnLoginTgl.classList.remove('active');
      authTitle.innerText = "Create Account";
      authSub.innerText = "Join the SkillMatch community";
      regFields.classList.remove('hidden');
      document.getElementById('auth-name').setAttribute('required', 'true');
      btnSubmit.innerText = "Register";
    }
  }

  btnLoginTgl.addEventListener('click', () => toggleMode(true));
  btnRegTgl.addEventListener('click', () => toggleMode(false));

  authForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Simulate API call loading
    showLoading();

    setTimeout(() => {
      hideLoading();
      const email = document.getElementById('auth-email').value;
      const name = isLogin ? "User" : document.getElementById('auth-name').value;

      // Save pseudo session
      currentUser = { email, name, role: null, profile: null };

      showToast(isLogin ? "Login successful!" : "Registration successful!", "success");
      navigateTo('page-roles');

      // Reset form
      authForm.reset();
    }, 800);
  });
}

function logout() {
  currentUser = null;
  localStorage.removeItem("role");
  localStorage.removeItem("orgName");
  navigateTo('page-auth');
  showToast("Logged out successfully");
}


/** =========================================
 *  HELPER: RENDER SKILLS
 *  ========================================= */

function renderSkillCheckboxes(containerId, prefix) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = ''; // clear

  Object.keys(SKILL_CATEGORIES).forEach(category => {
    // Add Category Title
    const title = document.createElement('div');
    title.className = 'skill-category-title';
    title.innerText = category;
    container.appendChild(title);

    // Add skills
    SKILL_CATEGORIES[category].forEach(skill => {
      const idStr = `${prefix}_skill_${skill.replace(/\s+/g, '_')}`;

      const wrapper = document.createElement('div');
      wrapper.className = 'checkbox-group';

      wrapper.innerHTML = `
        <input type="checkbox" id="${idStr}" value="${skill}" class="${prefix}-skill-checkbox">
        <label for="${idStr}">${skill}</label>
      `;
      container.appendChild(wrapper);
    });
  });
}


/** =========================================
 *  NGO DASHBOARD LOGIC
 *  ========================================= */

function setupNGOFormListener() {
  const form = document.getElementById('form-ngo-task');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Gather skills
    const selectedSkills = [];
    document.querySelectorAll('.ngo-skill-checkbox:checked').forEach(cb => {
      selectedSkills.push(cb.value);
    });

    if (selectedSkills.length === 0) {
      showToast("Please select at least one skill requirement.", "info");
      return;
    }

    showLoading();

    setTimeout(async () => {
      const orgName = document.getElementById('ngo-name').value;

      // Store organization identity
      localStorage.setItem("role", "organization");
      localStorage.setItem("orgName", orgName);

      // Create Task obj
      const newTask = {
        id: Date.now(),
        ngoName: orgName,
        phone: document.getElementById('ngo-phone').value,
        title: document.getElementById('ngo-task-title').value,
        location: document.getElementById('ngo-location').value,
        availability: document.getElementById('ngo-availability').value,
        skills: selectedSkills,
        datePosted: new Date().toISOString()
      };

      try {
        await addDoc(collection(db, "tasks"), newTask);
        showToast("Task saved to Firebase ✅");

        // Add to local array so it renders immediately
        ngoTasks.unshift(newTask);

        // Re-render
        renderNGOTasks(ngoTasks);
      } catch (error) {
        console.error(error);
        showToast("Error saving ❌");
      }

      hideLoading();
      showToast("Task posted successfully!", "success");

      // Reset form
      form.reset();
    }, 600);
  });
}

function renderNGOTasks(tasks) {
  const container = document.getElementById('ngo-tasks-list');
  if (!container) return;

  const role = localStorage.getItem("role");
  let tasksToRender = tasks;

  // filtering logic for organization dashboard
  if (role === "organization") {
    const orgName = localStorage.getItem("orgName");
    // Only show tasks containing the currently stored organization name
    tasksToRender = tasks.filter(task => {
      return task.ngoName.toLowerCase() === (orgName || "").toLowerCase();
    });
  }

  if (tasksToRender.length === 0) {
    container.innerHTML = `<p class="text-center text-light mt-4">No tasks posted yet.</p>`;
    return;
  }

  container.innerHTML = tasksToRender.map(task => `
    <div class="task-card fade-in">
      <div class="task-header">
        <div>
          <h4 class="task-title">${task.title}</h4>
          <div class="task-ngo"><i class="fa-solid fa-building-ngo"></i> ${task.ngoName}</div>
        </div>
      </div>
      
      <div class="task-details">
        <div class="detail-item"><i class="fa-solid fa-location-dot"></i> ${task.location}</div>
        <div class="detail-item"><i class="fa-solid fa-clock"></i> ${task.availability}</div>
      </div>
      
      <div class="task-skills">
        ${task.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
      </div>
    </div>
  `).join('');
}


/** =========================================
 *  VOLUNTEER MATCHING LOGIC
 *  ========================================= */

function setupVolunteerFormListener() {
  const form = document.getElementById('form-volunteer-profile');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Gather skills
    const selectedSkills = [];
    document.querySelectorAll('.vol-skill-checkbox:checked').forEach(cb => {
      selectedSkills.push(cb.value);
    });

    if (selectedSkills.length === 0) {
      showToast("Please select at least one skill.", "info");
      return;
    }

    showLoading();

    setTimeout(() => {
      // Save profile to state
      localStorage.setItem("role", "volunteer");
      currentUser.role = 'volunteer';
      currentUser.profile = {
        name: document.getElementById('vol-name').value,
        phone: document.getElementById('vol-phone').value,
        location: document.getElementById('vol-location').value,
        availability: document.getElementById('vol-availability').value,
        skills: selectedSkills
      };

      // Calculate Matches
      calculateAndRenderMatches();

      hideLoading();
      navigateTo('page-matches');
      showToast("Profile matched with tasks!", "success");

    }, 800);
  });
}

function calculateAndRenderMatches() {
  if (!currentUser || !currentUser.profile) return;

  const volProfile = currentUser.profile;
  const volSkills = volProfile.skills;

  // Scoring Algorithm
  let scoredTasks = ngoTasks.map(task => {
    let score = 0;

    // Location Match (30 pts)
    if (task.location === volProfile.location) score += 30;

    // Availability Match (20 pts)
    if (task.availability === volProfile.availability) score += 20;

    // Skill Analysis
    const reqSkillsLength = task.skills.length;
    let matchCount = 0;

    task.skills.forEach(reqSkill => {
      if (volSkills.includes(reqSkill)) {
        matchCount++;
      }
    });

    // Skill Match Scoring (up to 50 pts)
    if (reqSkillsLength > 0) {
      const skillMatchRatio = matchCount / reqSkillsLength;
      if (skillMatchRatio === 1) {
        score += 50; // Exact/Full match of all required skills
      } else if (skillMatchRatio > 0) {
        // Partial Match logic (gives proportional points, min 25 if partial)
        score += Math.max(25, Math.floor(50 * skillMatchRatio));
      }
    }

    return {
      ...task,
      matchScore: score, // Max 100
      matchedSkillsCount: matchCount
    };
  });

  // Sort descending
  scoredTasks.sort((a, b) => b.matchScore - a.matchScore);

  // Store globally for filtering
  window.currentMatches = scoredTasks;
  renderMatchCards(scoredTasks);
}

function applyFilters() {
  if (!window.currentMatches) return;

  const filterSkill = document.getElementById('filter-skill').value;
  const filterLoc = document.getElementById('filter-location').value;
  const filterAvail = document.getElementById('filter-availability').value;

  let filtered = window.currentMatches.filter(task => {
    let keep = true;
    if (filterSkill !== "All" && !task.skills.includes(filterSkill)) keep = false;
    if (filterLoc !== "All" && task.location !== filterLoc) keep = false;
    if (filterAvail !== "All" && task.availability !== filterAvail) keep = false;
    return keep;
  });

  renderMatchCards(filtered);
}

function renderMatchCards(tasksToRender) {
  const container = document.getElementById('matches-list');
  const volProfile = currentUser?.profile;

  if (!container) return;

  if (tasksToRender.length === 0) {
    container.innerHTML = `
      <div class="text-center w-100" style="grid-column: 1/-1; padding: 3rem;">
        <i class="fa-solid fa-folder-open text-light" style="font-size: 3rem; margin-bottom: 1rem;"></i>
        <h3>No Exact Matches Found</h3>
        <p>No tasks match your current filters. Try adjusting them or wait for new postings.</p>
      </div>`;
    return;
  }

  container.innerHTML = tasksToRender.map((task, index) => {
    const isTopPick = index === 0 && task.matchScore >= 80;

    // Determine strength class
    let strengthClass = "weak";
    let strengthLabel = "Weak";
    if (task.matchScore >= 80) { strengthClass = "strong"; strengthLabel = "Strong"; }
    else if (task.matchScore >= 50) { strengthClass = "medium"; strengthLabel = "Medium"; }

    return `
      <div class="task-card fade-in" style="animation-delay: ${index * 0.1}s">
        <div class="task-header mb-2">
          <div>
            <h4 class="task-title">${task.title}</h4>
            <div class="task-ngo"><i class="fa-solid fa-building-ngo"></i> ${task.ngoName}</div>
          </div>
          ${isTopPick ? `<div class="badge-top-pick"><i class="fa-solid fa-star"></i> Top Pick</div>` : ''}
        </div>
        
        <!-- Score Progress -->
        <div class="match-score-container">
          <div class="match-score-header">
            <span>Match Strength: <span class="score-text ${strengthClass}">${strengthLabel}</span></span>
            <span>${task.matchScore}%</span>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill ${strengthClass}" style="width: ${task.matchScore}%"></div>
          </div>
        </div>
        
        <div class="task-details mt-3">
          <div class="detail-item ${task.location === volProfile.location ? 'text-success' : ''}">
            <i class="fa-solid fa-location-dot"></i> ${task.location}
          </div>
          <div class="detail-item ${task.availability === volProfile.availability ? 'text-success' : ''}">
            <i class="fa-solid fa-clock"></i> ${task.availability}
          </div>
        </div>
        
        <div class="task-skills mt-3">
          ${task.skills.map(skill => {
      const isMatched = volProfile.skills.includes(skill);
      return `<span class="skill-tag ${isMatched ? 'matched' : ''}">
                      ${skill} ${isMatched ? '<i class="fa-solid fa-check ms-1"></i>' : ''}
                    </span>`;
    }).join('')}
        </div>
        
        <button class="btn btn-outline btn-block mt-2" onclick="applyForTask('${task.title}', ${task.matchScore})">Apply Now</button>
      </div>
    `;
  }).join('');
}

function renderSkillFilterOptions() {
  const select = document.getElementById('filter-skill');
  if (!select) return;

  // Flatten all skills
  let allSkills = [];
  Object.values(SKILL_CATEGORIES).forEach(arr => {
    allSkills = allSkills.concat(arr);
  });

  allSkills.sort().forEach(skill => {
    const opt = document.createElement('option');
    opt.value = skill;
    opt.innerText = skill;
    select.appendChild(opt);
  });
}

function applyForTask(taskTitle, matchScore) {
  if (matchScore >= 80) {
    showToast(`Successfully applied for "${taskTitle}"! The NGO will contact you soon.`, "success");
  } else {
    showToast(`Not eligible for "${taskTitle}". Your match score must be 80% or higher.`, "error");
  }
}

/** =========================================
 *  UI HELPERS
 *  ========================================= */

function showLoading() {
  document.getElementById('loading-overlay').classList.remove('hidden');
}

function hideLoading() {
  document.getElementById('loading-overlay').classList.add('hidden');
}

function showToast(message, type = "info") {
  const container = document.getElementById('toast-container');

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  const icon = type === 'success' ? '<i class="fa-solid fa-check-circle"></i>' : '<i class="fa-solid fa-info-circle"></i>';
  toast.innerHTML = `${icon} <span>${message}</span>`;

  container.appendChild(toast);

  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 10);

  // Remove after 3s
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      if (container.contains(toast)) container.removeChild(toast);
    }, 300); // Wait for transition
  }, 3000);
}