
    // === DATA ===
    const projects = [
      { id: 1, name: "Student Project Management Dashboard", mentor: "Dr. Pavan kumar", dueDate: "2025-01-10", status: "On Track", progress: 68, priority: "High" },
      { id: 2, name: "Accident Reduction System for Hilly Areas", mentor: "Prof. Venky", dueDate: "2025-02-01", status: "At Risk", progress: 42, priority: "High" },
      { id: 3, name: "Offline Crypto Portfolio Tracker (CLI)", mentor: "Internal Bindu", dueDate: "2024-12-30", status: "On Track", progress: 81, priority: "Medium" }
    ];

    const teamMembers = [
      { name: "Rahul", role: "Team Lead", initials: "R", contribution: "Architecture & Planning" },
      { name: "Aryan", role: "Frontend Dev", initials: "A", contribution: "UI/UX Design" },
      { name: "Ankit", role: "Suggestions", initials: "AK", contribution: "API Development" },
      { name: "Meera", role: "Tester", initials: "M", contribution: "Quality Assurance" },
      { name: "Sanjay", role: "Documentation", initials: "S", contribution: "Technical Writing" }
    ];

    const tasks = [
      { title: "Finalize dashboard wireframes", status: "Done" },
      { title: "Implement login & role-based access", status: "Pending" },
      { title: "Design database schema", status: "Pending" },
      { title: "Create project CRUD API", status: "Blocked" },
      { title: "Write project documentation draft", status: "Pending" }
    ];

    const pool = [
      { name: "arpit", skills: ["Frontend", "UI"], initials: "K", availability: "Available" },
      { name: "Swastik", skills: ["Backend", "DB"], initials: "N", availability: "Available" },
      { name: "Meher", skills: ["Testing"], initials: "D", availability: "Available" },
      { name: "Meena", skills: ["Docs"], initials: "P", availability: "Busy" }
    ];

    const aiSuggestions = [
      { text: "Propose modularizing dashboard into reusable components with state management.", author: "AI Coach" },
      { text: "Add optimistic UI updates for faster feedback after API calls.", author: "AI Coach" },
      { text: "Implement role-based access controls using JWT tokens.", author: "AI Coach" },
      { text: "Consider WebSockets for real-time project updates.", author: "AI Coach" }
    ];

    // LOGIN USERS DATA
    const users = [
      { name: "Rahul Singh", username: "rahul.lead", password: "team123", role: "Team Lead", projects: 3 },
      { name: "Aryan Singh", username: "aryan.dev", password: "code456", role: "Frontend Developer", projects: 2 },
      { name: "Ankit Kumar", username: "ankit.dev", password: "api789", role: "Suggestions", projects: 4 },
      { name: "Meera Singh", username: "meera.test", password: "test789", role: "QA Tester", projects: 1 },
      { name: "Sanjay Gupta", username: "sanjay.docs", password: "docs101", role: "Documentation Lead", projects: 2 },
      { name: "Pavan kumar", username: "admin", password: "admin2025", role: "System Admin", projects: 10 }
    ];

    // === LOGIN MODAL FUNCTIONS ===
    function renderLoginUsers() {
      const container = document.getElementById("user-list");
      container.innerHTML = "";
      users.forEach(user => {
        const card = document.createElement("div");
        card.className = "user-card";
        card.onclick = () => loginUser(user);
        card.innerHTML = `
          <div class="user-avatar">${user.initials || user.name[0]}</div>
          <div class="user-info">
            <h4>${user.name}</h4>
            <p>${user.username}</p>
            <span class="user-role">${user.role}</span>
          </div>
        `;
        container.appendChild(card);
      });
    }

    function showLoginModal() {
      document.getElementById("login-modal").classList.add("active");
      renderLoginUsers();
    }

    function closeLoginModal() {
      document.getElementById("login-modal").classList.remove("active");
    }

    function loginUser(user) {
      alert(`✅ Logged in as ${user.name}\n\nUsername: ${user.username}\nPassword: ${user.password}\nRole: ${user.role}\n\nProjects Managed: ${user.projects}\n\n(Click OK to continue to dashboard)`);
      closeLoginModal();
      document.querySelectorAll(".nav-item").forEach(el => el.classList.remove("active"));
      document.getElementById("nav-projects").classList.add("active");
      showSection("projects");
    }

    // === RENDER FUNCTIONS ===
    function renderProjects() {
      const container = document.getElementById("project-list");
      container.innerHTML = "";
      projects.forEach(p => {
        const card = document.createElement("div");
        card.className = "card";
        const statusColor = p.status === "On Track" ? "green" : p.status === "At Risk" ? "orange" : "red";
        card.innerHTML = `
          <div class="card-header">
            <div>
              <div class="card-title">${p.name}</div>
              <div class="card-meta">Mentor: ${p.mentor}</div>
            </div>
            <div class="pill">
              <span class="pill-dot ${statusColor}"></span>
              <span>${p.status}</span>
            </div>
          </div>
          <div class="card-meta">Due: ${p.dueDate}</div>
          <div class="progress-bar">
            <div class="progress-bar-inner" style="width: ${p.progress}%;"></div>
          </div>
          <div class="card-meta">Progress: ${p.progress}% • Priority: ${p.priority}</div>
        `;
        container.appendChild(card);
      });
      document.getElementById("project-count").textContent = `(${projects.length})`;
    }

    function renderTeam() {
      const container = document.getElementById("team-list");
      container.innerHTML = "";
      teamMembers.forEach(member => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
          <div class="card-header">
            <div class="avatar-row">
              <div class="avatar">${member.initials}</div>
              <div>
                <div class="card-title">${member.name}</div>
                <div class="card-meta">${member.role}</div>
              </div>
            </div>
            <div class="tag">Active</div>
          </div>
          <div class="card-meta">Contribution: ${member.contribution}</div>
        `;
        container.appendChild(card);
      });
    }

    function renderTasks() {
      const container = document.getElementById("task-list");
      container.innerHTML = "";
      tasks.forEach(task => {
        const card = document.createElement("div");
        card.className = "card";
        let statusClass = "status-pending";
        if (task.status === "Done") statusClass = "status-done";
        if (task.status === "Blocked") statusClass = "status-blocked";
        card.innerHTML = `
          <div class="card-header">
            <div class="card-title">${task.title}</div>
            <div class="task-status ${statusClass}">${task.status}</div>
          </div>
        `;
        container.appendChild(card);
      });
      document.getElementById("task-count").textContent = `(${tasks.length})`;
    }

    function renderGlobalPool() {
      const container = document.getElementById("global-pool");
      container.innerHTML = "";
      
      const summaryCard = document.createElement("div");
      summaryCard.className = "card";
      summaryCard.style.cursor = "default";
      summaryCard.innerHTML = `
        <div class="card-header">
          <div class="card-title">Helper Pool Status</div>
          <div class="tag">${pool.filter(p => p.availability === "Available").length} available</div>
        </div>
        <div class="card-meta">Students ready to assist projects</div>
      `;
      container.appendChild(summaryCard);

      pool.forEach(helper => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
          <div class="card-header">
            <div class="avatar-row">
              <div class="avatar">${helper.initials}</div>
              <div>
                <div class="card-title">${helper.name}</div>
                <div class="card-meta">${helper.skills.join(", ")}</div>
              </div>
            </div>
            <div class="tag">${helper.availability}</div>
          </div>
        `;
        container.appendChild(card);
      });

      const actionCard = document.createElement("div");
      actionCard.className = "card";
      actionCard.onclick = assignRandomHelper;
      actionCard.innerHTML = `
        <div class="card-header">
          <div class="card-title">Assign random helper</div>
          <span class="badge">Quick Action</span>
        </div>
        <div class="card-meta">To project with lowest progress</div>
      `;
      container.appendChild(actionCard);
    }

    function renderAISuggestion() {
      const idx = Math.floor(Math.random() * aiSuggestions.length);
      const suggestion = aiSuggestions[idx];
      document.getElementById("ai-text").textContent = suggestion.text;
      document.getElementById("ai-author").textContent = `— ${suggestion.author}`;
    }

    // === ACTIONS ===
    function addDummyProject() {
      const newId = projects.length + 1;
      projects.push({
        id: newId,
        name: `New Sample Project ${newId}`,
        mentor: "TBD",
        dueDate: "2025-03-01",
        status: "On Track",
        progress: 0,
        priority: "Low"
      });
      renderProjects();
    }

    function assignRandomHelper() {
      const availableHelpers = pool.filter(p => p.availability === "Available");
      if (availableHelpers.length === 0 || projects.length === 0) {
        alert("No available helpers or projects!");
        return;
      }
      const helperIdx = Math.floor(Math.random() * availableHelpers.length);
      const projIdx = Math.floor(Math.random() * projects.length);
      const helper = availableHelpers[helperIdx];
      const project = projects[projIdx];
      helper.availability = "Assigned";
      alert(`✅ Assigned ${helper.name} (${helper.skills.join(", ")}) to "${project.name}"`);
      renderGlobalPool();
    }

    function refreshAISuggestion() {
      renderAISuggestion();
    }

    function logout() {
      alert("🚪 Logged out successfully!\n\nSession cleared. Click Login to sign back in.");
      document.querySelectorAll(".nav-item").forEach(el => el.classList.remove("active"));
      document.getElementById("nav-login").classList.add("active");
    }

    // === VIEW SWITCHING ===
    function showSection(section) {
      const allSections = [
        'section-projects-title', 'project-list',
        'section-tasks-title', 'task-list',
        'section-team-title', 'team-list',
        'section-global-title', 'global-pool',
        'section-ai-title', 'ai-box'
      ];
      allSections.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
      });

      if (section === "projects") {
        document.getElementById("section-projects-title").style.display = "flex";
        document.getElementById("project-list").style.display = "flex";
        renderProjects();
      } else if (section === "tasks") {
        document.getElementById("section-tasks-title").style.display = "flex";
        document.getElementById("task-list").style.display = "flex";
        renderTasks();
      } else if (section === "teams") {
        document.getElementById("section-team-title").style.display = "flex";
        document.getElementById("team-list").style.display = "flex";
        renderTeam();
      } else if (section === "global-pool") {
        document.getElementById("section-global-title").style.display = "flex";
        document.getElementById("global-pool").style.display = "flex";
        renderGlobalPool();
      } else if (section === "ai-suggestions") {
        document.getElementById("section-ai-title").style.display = "flex";
        document.getElementById("ai-box").style.display = "block";
        renderAISuggestion();
      } else if (section === "login") {
        showLoginModal();
        return;
      } else if (section === "logout") {
        logout();
        return;
      }

      document.querySelectorAll(".nav-item").forEach(el => el.classList.remove("active"));
      const activeEl = document.querySelector(`.nav-item[data-section="${section}"]`);
      if (activeEl) activeEl.classList.add("active");
    }

    // === COUNTDOWN ===
    function initCountdown() {
      if (projects.length === 0) return;
      const next = projects.reduce((min, p) => (p.dueDate < min.dueDate ? p : min), projects[0]);
      const deadline = new Date(next.dueDate + "T23:59:59");

      function updateCountdown() {
        const now = new Date();
        const diff = deadline - now;
        if (diff <= 0) {
          document.getElementById("countdown").textContent = "Deadline reached";
          return;
        }
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / (1000 * 60)) % 60);
        const s = Math.floor((diff / 1000) % 60);
        document.getElementById("countdown").textContent = `${d}d ${h}h ${m}m ${s}s`;
      }
      updateCountdown();
      setInterval(updateCountdown, 1000);
    }

    // === INIT ===
    function init() {
      renderProjects();
      renderTeam();
      renderTasks();
      renderGlobalPool();
      renderAISuggestion();
      
      showSection("projects");

      document.querySelectorAll(".nav-item").forEach(item => {
        item.addEventListener("click", () => {
          const sec = item.getAttribute("data-section");
          showSection(sec);
        });
      });

      initCountdown();
    }

    init();
  