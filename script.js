// Mock User Data
const USERS = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      firstName: 'Rajesh',
      lastName: 'Kumar',
      email: 'admin@example.com',
      phone: '+91 9876543210',
      password: 'admin123',
      role: 'admin'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      firstName: 'Priya',
      lastName: 'Sharma',
      email: 'user@example.com',
      phone: '+91 9876543211',
      password: 'user123',
      role: 'user'
    }
  ];
  
  // Mock Orders Data
  const ORDERS = [
    {
      id: 'ORD-001',
      customerId: 1,
      customerName: 'Rajesh Kumar',
      status: 'completed',
      date: 'Aug 10, 2023',
      amount: '18,253.00'
    },
    {
      id: 'ORD-002',
      customerId: 2,
      customerName: 'Priya Sharma',
      status: 'processing',
      date: 'Aug 9, 2023',
      amount: '9,125.50'
    },
    {
      id: 'ORD-003',
      customerId: 2,
      customerName: 'Ananya Singh',
      status: 'failed',
      date: 'Aug 8, 2023',
      amount: '25,365.00'
    },
    {
      id: 'ORD-004',
      customerId: 1,
      customerName: 'Arjun Mehta',
      status: 'completed',
      date: 'Aug 7, 2023',
      amount: '6,189.25'
    },
    {
      id: 'ORD-005',
      customerId: 2,
      customerName: 'Neha Verma',
      status: 'processing',
      date: 'Aug 6, 2023',
      amount: '12,676.80'
    }
  ];
  
  // Current logged in user
  let currentUser = null;
  let currentCustomersPage = 1;
  let customersPerPage = 10;
  let totalCustomerPages = 1;
  
  // DOM Elements
  const loginContainer = document.getElementById('login-container');
  const appContainer = document.getElementById('app-container');
  const loginForm = document.getElementById('login-form');
  const loginError = document.getElementById('login-error');
  const signupContainer = document.getElementById('signup-container');
  const signupForm = document.getElementById('signup-form');
  const signupError = document.getElementById('signup-error');
  const signupSuccess = document.getElementById('signup-success');
  const sidebar = document.getElementById('sidebar');
  const toggleSidebarBtn = document.getElementById('toggle-sidebar');
  const sidebarNav = document.getElementById('sidebar-nav');
  const chartBtns = document.querySelectorAll('.chart-btn');
  const salesChartCanvas = document.getElementById('salesChart');
  const userOrdersChartCanvas = document.getElementById('userOrdersChart');
  const adminDashboard = document.getElementById('admin-dashboard');
  const userDashboard = document.getElementById('user-dashboard');
  const customersSection = document.getElementById('customers-section');
  const analyticsSection = document.getElementById('analytics-section');
  const settingsSection = document.getElementById('settings-section');
  const changePasswordSection = document.getElementById('change-password');
  const passwordForm = document.getElementById('password-form');
  const passwordMessage = document.getElementById('password-message');
  const headerUsername = document.getElementById('header-username');
  const headerUserRole = document.getElementById('header-userrole');
  const logoutBtn = document.getElementById('logout-btn');
  const themeToggle = document.getElementById('theme-toggle');
  const headerThemeToggle = document.getElementById('header-theme-toggle');
  
  // Theme switcher
  function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    if (savedTheme === 'dark') {
      document.body.classList.add('dark-theme');
      if (themeToggle) themeToggle.checked = true;
      if (headerThemeToggle) {
        document.querySelector('.sun-icon').style.display = 'none';
        document.querySelector('.moon-icon').style.display = 'block';
      }
    }
  }
  
  function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-theme');
    
    if (isDark) {
      localStorage.setItem('theme', 'dark');
      if (headerThemeToggle) {
        document.querySelector('.sun-icon').style.display = 'none';
        document.querySelector('.moon-icon').style.display = 'block';
      }
    } else {
      localStorage.setItem('theme', 'light');
      if (headerThemeToggle) {
        document.querySelector('.sun-icon').style.display = 'block';
        document.querySelector('.moon-icon').style.display = 'none';
      }
    }
  }
  
  // Event listeners for theme toggle
  if (themeToggle) {
    themeToggle.addEventListener('change', toggleTheme);
  }
  
  if (headerThemeToggle) {
    headerThemeToggle.addEventListener('click', toggleTheme);
  }
  
  // Initialize theme
  initTheme();
  
  // Generate random user statistics
  function generateRandomUserStats() {
    const totalOrders = Math.floor(Math.random() * 15) + 3; // 3-18 orders
    const totalSpent = Math.floor(Math.random() * 100000) + 5000; // ₹5,000-105,000
    const newThisMonth = Math.floor(Math.random() * 5) + 1; // 1-5 new orders this month
    const percentageChange = ((Math.random() * 10) - 2).toFixed(1); // -2% to +8%
    
    const isPositive = parseFloat(percentageChange) > 0;
    
    return {
      totalOrders,
      totalSpent,
      newThisMonth,
      percentageChange,
      isPositive
    };
  }
  
  // Check for logged in user on page load
  document.addEventListener('DOMContentLoaded', function() {
    const savedUser = localStorage.getItem('currentUser');
    
    if (savedUser) {
      currentUser = JSON.parse(savedUser);
      showApp();
    }
    
    // Setup signup form button
    const signupButton = document.querySelector('.signup-button');
    if (signupButton) {
      signupButton.addEventListener('click', function() {
        loginContainer.style.display = 'none';
        signupContainer.style.display = 'flex';
      });
    }
    
    const backToLoginButton = document.querySelector('.back-to-login');
    if (backToLoginButton) {
      backToLoginButton.addEventListener('click', function() {
        signupContainer.style.display = 'none';
        loginContainer.style.display = 'flex';
      });
    }
    
    const gotoLoginLink = document.getElementById('goto-login');
    if (gotoLoginLink) {
      gotoLoginLink.addEventListener('click', function(e) {
        e.preventDefault();
        signupContainer.style.display = 'none';
        loginContainer.style.display = 'flex';
        signupForm.reset();
        signupSuccess.style.display = 'none';
      });
    }
    
    // Setup settings tabs
    const settingsTabs = document.querySelectorAll('.settings-tab');
    if (settingsTabs.length > 0) {
      settingsTabs.forEach(tab => {
        tab.addEventListener('click', function() {
          const targetTab = this.getAttribute('data-tab');
          
          // Update active tab
          settingsTabs.forEach(t => t.classList.remove('active'));
          this.classList.add('active');
          
          // Show target panel
          document.querySelectorAll('.settings-panel').forEach(panel => {
            panel.classList.remove('active');
          });
          document.getElementById(`${targetTab}-panel`).classList.add('active');
        });
      });
    }
  });
  
  // Handle login form submission
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      
      // Find user
      const user = USERS.find(u => u.email === email && u.password === password);
      
      if (user) {
        // Generate random order statistics for this session
        const userStats = generateRandomUserStats();
        
        // Login successful
        currentUser = {...user, orderStats: userStats};
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showApp();
      } else {
        // Login failed
        loginError.textContent = 'Invalid email or password';
        loginError.style.display = 'block';
      }
    });
  }
  
  // Handle signup form submission
  if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const firstName = document.getElementById('first-name').value;
      const lastName = document.getElementById('last-name').value;
      const email = document.getElementById('signup-email').value;
      const phone = document.getElementById('phone').value;
      const password = document.getElementById('signup-password').value;
      const confirmPassword = document.getElementById('confirm-signup-password').value;
      
      // Reset errors
      signupError.style.display = 'none';
      
      // Validate form
      if (password !== confirmPassword) {
        signupError.textContent = 'Passwords do not match';
        signupError.style.display = 'block';
        return;
      }
      
      // Check if email already exists
      if (USERS.some(user => user.email === email)) {
        signupError.textContent = 'Email already in use';
        signupError.style.display = 'block';
        return;
      }
      
      // Create new user
      const newUserId = USERS.length + 1;
      const newUser = {
        id: newUserId,
        name: `${firstName} ${lastName}`,
        firstName,
        lastName,
        email,
        phone,
        password,
        role: 'user' // New users are always regular users
      };
      
      // Add to users array (in a real app, this would be saved to a database)
      USERS.push(newUser);
      
      // Show success message
      signupSuccess.style.display = 'block';
      signupForm.reset();
      
      // In a real app, you would send this data to your server and database
      // For demonstration, we're just showing a success message
    });
  }
  
  // Show app after successful login
  function showApp() {
    // Hide login, show app
    loginContainer.style.display = 'none';
    signupContainer.style.display = 'none';
    appContainer.style.display = 'flex';
    
    // Update header with user info
    headerUsername.textContent = currentUser.name;
    headerUserRole.textContent = currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1);
    
    // Setup navigation based on user role
    setupNavigation();
    
    // Show the correct dashboard
    if (currentUser.role === 'admin') {
      showAdminDashboard();
      
      // Initialize admin dashboard
      initAdminCharts();
      
      // Prefill profile form if on settings page
      prefillProfileForm();
    } else {
      showUserDashboard();
      
      // Update user dashboard with random stats
      updateUserDashboardStats();
      
      // Initialize user dashboard
      initUserCharts();
      
      // Prefill profile form if on settings page
      prefillProfileForm();
    }
  }
  
  function updateUserDashboardStats() {
    const userStats = currentUser.orderStats || generateRandomUserStats();
    
    // Update the displayed values
    document.getElementById('user-order-count').textContent = userStats.totalOrders;
    document.getElementById('user-order-change').textContent = `${userStats.newThisMonth} new this month`;
    document.getElementById('user-total-spent').textContent = `₹${userStats.totalSpent.toLocaleString('en-IN')}`;
    
    const userSpentChange = document.getElementById('user-spent-change');
    userSpentChange.textContent = `${userStats.percentageChange > 0 ? '+' : ''}${userStats.percentageChange}% vs last month`;
    
    if (userStats.isPositive) {
      userSpentChange.classList.add('positive');
      userSpentChange.classList.remove('negative');
    } else {
      userSpentChange.classList.add('negative');
      userSpentChange.classList.remove('positive');
    }
  }
  
  function prefillProfileForm() {
    const profileNameInput = document.getElementById('profile-name');
    const profileEmailInput = document.getElementById('profile-email');
    const profilePhoneInput = document.getElementById('profile-phone');
    const profileRoleInput = document.getElementById('profile-role');
    
    if (profileNameInput && currentUser) {
      profileNameInput.value = currentUser.name;
      profileEmailInput.value = currentUser.email;
      profilePhoneInput.value = currentUser.phone || '';
      profileRoleInput.value = currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1);
    }
  }
  
  // Logout functionality
  logoutBtn.addEventListener('click', function(e) {
    e.preventDefault();
    
    // Clear user data
    currentUser = null;
    localStorage.removeItem('currentUser');
    
    // Show login screen
    loginContainer.style.display = 'flex';
    appContainer.style.display = 'none';
    
    // Reset forms
    if (loginForm) loginForm.reset();
    if (loginError) loginError.style.display = 'none';
    if (passwordForm) passwordForm.reset();
    if (passwordMessage) passwordMessage.style.display = 'none';
  });
  
  // Setup navigation based on user role
  function setupNavigation() {
    // Clear current navigation
    sidebarNav.innerHTML = '';
    
    let navItems;
    
    if (currentUser.role === 'admin') {
      navItems = [
        {
          name: 'Dashboard',
          icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"></rect><rect width="7" height="5" x="14" y="3" rx="1"></rect><rect width="7" height="9" x="14" y="12" rx="1"></rect><rect width="7" height="5" x="3" y="16" rx="1"></rect></svg>',
          action: 'showAdminDashboard'
        },
        {
          name: 'Orders',
          icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>',
          action: 'showAdminDashboard'
        },
        {
          name: 'Customers',
          icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
          action: 'showCustomers'
        },
        {
          name: 'Analytics',
          icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"></path><path d="m19 9-5 5-4-4-3 3"></path></svg>',
          action: 'showAnalytics'
        },
        {
          name: 'Messages',
          icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>',
          action: 'showAdminDashboard',
          badge: '3'
        },
        {
          name: 'Settings',
          icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>',
          action: 'showSettings'
        }
      ];
    } else {
      navItems = [
        {
          name: 'Dashboard',
          icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"></rect><rect width="7" height="5" x="14" y="3" rx="1"></rect><rect width="7" height="9" x="14" y="12" rx="1"></rect><rect width="7" height="5" x="3" y="16" rx="1"></rect></svg>',
          action: 'showUserDashboard'
        },
        {
          name: 'My Orders',
          icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>',
          action: 'showUserDashboard'
        },
        {
          name: 'Profile',
          icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
          action: 'showSettings'
        },
        {
          name: 'Change Password',
          icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>',
          action: 'showChangePassword'
        }
      ];
    }
    
    // Create navigation items
    navItems.forEach((item, index) => {
      const navItem = document.createElement('a');
      navItem.href = '#';
      navItem.className = 'nav-item' + (index === 0 ? ' active' : '');
      navItem.innerHTML = `
        ${item.icon}
        <span>${item.name}</span>
        ${item.badge ? `<span class="badge">${item.badge}</span>` : ''}
      `;
      navItem.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class from all nav items
        document.querySelectorAll('.nav-item').forEach(navEl => {
          navEl.classList.remove('active');
        });
        
        // Add active class to clicked item
        this.classList.add('active');
        
        // Handle action
        if (item.action === 'showAdminDashboard') {
          showAdminDashboard();
        } else if (item.action === 'showUserDashboard') {
          showUserDashboard();
        } else if (item.action === 'showCustomers') {
          showCustomers();
        } else if (item.action === 'showAnalytics') {
          showAnalytics();
        } else if (item.action === 'showSettings') {
          showSettings();
        } else if (item.action === 'showChangePassword') {
          showChangePassword();
        }
        
        // On mobile, close sidebar after selection
        if (window.innerWidth < 768) {
          sidebar.classList.remove('active');
        }
      });
      
      sidebarNav.appendChild(navItem);
    });
  }
  
  // Toggle Sidebar
  toggleSidebarBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    
    // Update the toggle button icon based on sidebar state
    if (sidebar.classList.contains('collapsed')) {
      toggleSidebarBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"></path></svg>';
    } else {
      toggleSidebarBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"></path></svg>';
    }
  });
  
  // Section display functions
  function showAdminDashboard() {
    adminDashboard.style.display = 'block';
    userDashboard.style.display = 'none';
    customersSection.style.display = 'none';
    analyticsSection.style.display = 'none';
    settingsSection.style.display = 'none';
    changePasswordSection.style.display = 'none';
    
    if (!salesChart && salesChartCanvas) {
      initAdminCharts();
    }
  }
  
  function showUserDashboard() {
    adminDashboard.style.display = 'none';
    userDashboard.style.display = 'block';
    customersSection.style.display = 'none';
    analyticsSection.style.display = 'none';
    settingsSection.style.display = 'none';
    changePasswordSection.style.display = 'none';
    
    updateUserDashboardStats();
    
    if (!userOrdersChart && userOrdersChartCanvas) {
      initUserCharts();
    }
  }
  
  function showCustomers() {
    adminDashboard.style.display = 'none';
    userDashboard.style.display = 'none';
    customersSection.style.display = 'block';
    analyticsSection.style.display = 'none';
    settingsSection.style.display = 'none';
    changePasswordSection.style.display = 'none';
    
    loadCustomersData();
  }
  
  function showAnalytics() {
    adminDashboard.style.display = 'none';
    userDashboard.style.display = 'none';
    customersSection.style.display = 'none';
    analyticsSection.style.display = 'block';
    settingsSection.style.display = 'none';
    changePasswordSection.style.display = 'none';
    
    initAnalyticsCharts();
  }
  
  function showSettings() {
    adminDashboard.style.display = 'none';
    userDashboard.style.display = 'none';
    customersSection.style.display = 'none';
    analyticsSection.style.display = 'none';
    settingsSection.style.display = 'block';
    changePasswordSection.style.display = 'none';
    
    prefillProfileForm();
  }
  
  function showChangePassword() {
    adminDashboard.style.display = 'none';
    userDashboard.style.display = 'none';
    customersSection.style.display = 'none';
    analyticsSection.style.display = 'none';
    settingsSection.style.display = 'none';
    changePasswordSection.style.display = 'block';
  }
  
  // Change Password Form
  const changePasswordForm = document.getElementById('change-password-form');
  if (changePasswordForm) {
    changePasswordForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const currentPassword = document.getElementById('user-current-password').value;
      const newPassword = document.getElementById('user-new-password').value;
      const confirmPassword = document.getElementById('user-confirm-password').value;
      
      // Reset message
      const passwordMessage = document.getElementById('change-password-message');
      passwordMessage.style.display = 'none';
      passwordMessage.className = 'message';
      
      // Check if current password is correct
      const user = USERS.find(u => u.id === currentUser.id);
      
      if (!user || user.password !== currentPassword) {
        passwordMessage.textContent = 'Current password is incorrect';
        passwordMessage.classList.add('error');
        passwordMessage.style.display = 'block';
        return;
      }
      
      // Check if new passwords match
      if (newPassword !== confirmPassword) {
        passwordMessage.textContent = 'New passwords do not match';
        passwordMessage.classList.add('error');
        passwordMessage.style.display = 'block';
        return;
      }
      
      // Update password (in real app, would be an API call)
      // Here we just update the mock data
      const userIndex = USERS.findIndex(u => u.id === currentUser.id);
      if (userIndex !== -1) {
        USERS[userIndex].password = newPassword;
        
        // Update current user in localStorage
        currentUser.password = newPassword;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Show success message
        passwordMessage.textContent = 'Password updated successfully';
        passwordMessage.classList.add('success');
        passwordMessage.style.display = 'block';
        
        // Reset form
        changePasswordForm.reset();
      }
    });
  }
  
  // Settings form submissions
  const profileForm = document.getElementById('profile-form');
  if (profileForm) {
    profileForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const name = document.getElementById('profile-name').value;
      const email = document.getElementById('profile-email').value;
      const phone = document.getElementById('profile-phone').value;
      
      // Update user data (in a real app, this would be an API call)
      const userIndex = USERS.findIndex(u => u.id === currentUser.id);
      if (userIndex !== -1) {
        USERS[userIndex].name = name;
        USERS[userIndex].email = email;
        USERS[userIndex].phone = phone;
        
        // Update current user in localStorage
        currentUser.name = name;
        currentUser.email = email;
        currentUser.phone = phone;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Update UI
        headerUsername.textContent = name;
        
        // Show success notification
        alert('Profile updated successfully');
      }
    });
  }
  
  // Handle appearance settings
  const appearanceForm = document.getElementById('appearance-form');
  if (appearanceForm) {
    // Pre-select the current theme
    const isDarkTheme = document.body.classList.contains('dark-theme');
    if (isDarkTheme) {
      document.getElementById('theme-dark').checked = true;
    } else {
      document.getElementById('theme-light').checked = true;
    }
    
    appearanceForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const selectedTheme = document.querySelector('input[name="theme"]:checked').value;
      
      if (selectedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
        if (themeToggle) themeToggle.checked = true;
      } else {
        document.body.classList.remove('dark-theme');
        localStorage.setItem('theme', 'light');
        if (themeToggle) themeToggle.checked = false;
      }
      
      alert('Appearance settings saved');
    });
  }
  
  // Chart Data for Admin
  const salesData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Sales (₹)',
        data: [4000, 3000, 5000, 2780, 1890, 2390, 3490, 4000, 4500, 5200, 4800, 6000],
        borderColor: 'rgb(79, 70, 229)',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };
  
  const ordersData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Orders',
        data: [240, 198, 306, 189, 142, 178, 251, 267, 312, 367, 340, 415],
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };
  
  // User order data - will be randomized
  function getUserOrdersData() {
    return {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [
        {
          label: 'Your Orders',
          data: [
            Math.floor(Math.random() * 4), 
            Math.floor(Math.random() * 4),
            Math.floor(Math.random() * 4),
            Math.floor(Math.random() * 4),
            Math.floor(Math.random() * 4),
            Math.floor(Math.random() * 4)
          ],
          borderColor: 'rgb(79, 70, 229)',
          backgroundColor: 'rgba(79, 70, 229, 0.1)',
          fill: true,
          tension: 0.4
        }
      ]
    };
  }
  
  // Chart Configuration for Admin
  let adminChartConfig = {
    type: 'line',
    data: salesData,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          mode: 'index',
          intersect: false,
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          titleColor: '#111827',
          bodyColor: '#111827',
          borderColor: '#e5e7eb',
          borderWidth: 1,
          padding: 10,
          boxPadding: 5,
          callbacks: {
            label: function(context) {
              let label = context.dataset.label || '';
              if (label) {
                label += ': ';
              }
              if (context.parsed.y !== null) {
                if (label.includes('Sales')) {
                  label += '₹' + context.parsed.y;
                } else {
                  label += context.parsed.y;
                }
              }
              return label;
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            display: false
          },
          ticks: {
            color: '#6b7280'
          }
        },
        y: {
          grid: {
            color: '#f3f4f6'
          },
          ticks: {
            color: '#6b7280',
            callback: function(value) {
              if (chartBtns[0].classList.contains('active')) {
                return '₹' + value;
              }
              return value;
            }
          }
        }
      }
    }
  };
  
  // User Chart Configuration
  let userChartConfig = {
    type: 'line',
    data: getUserOrdersData(),
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          mode: 'index',
          intersect: false,
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          titleColor: '#111827',
          bodyColor: '#111827',
          borderColor: '#e5e7eb',
          borderWidth: 1,
          padding: 10,
          boxPadding: 5
        }
      },
      scales: {
        x: {
          grid: {
            display: false
          },
          ticks: {
            color: '#6b7280'
          }
        },
        y: {
          grid: {
            color: '#f3f4f6'
          },
          ticks: {
            color: '#6b7280',
            stepSize: 1
          }
        }
      }
    }
  };
  
  // Initialize Admin Charts
  let salesChart;
  
  function initAdminCharts() {
    if (salesChartCanvas) {
      // Check if Chart.js is loaded
      if (typeof Chart !== 'undefined') {
        salesChart = new Chart(salesChartCanvas, adminChartConfig);
        
        // Chart Type Switcher
        chartBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            // Update active button
            chartBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update chart data
            if (btn.dataset.type === 'sales') {
              salesChart.data = salesData;
              salesChart.options.scales.y.ticks.callback = function(value) {
                return '₹' + value;
              };
            } else {
              salesChart.data = ordersData;
              salesChart.options.scales.y.ticks.callback = function(value) {
                return value;
              };
            }
            
            salesChart.update();
          });
        });
      }
    }
  }
  
  // Initialize User Charts
  let userOrdersChart;
  
  function initUserCharts() {
    if (userOrdersChartCanvas) {
      // Check if Chart.js is loaded
      if (typeof Chart !== 'undefined') {
        userOrdersChart = new Chart(userOrdersChartCanvas, userChartConfig);
      }
    }
  }
  
  // Initialize Analytics Charts
  function initAnalyticsCharts() {
    const revenueCanvas = document.getElementById('revenueChart');
    const acquisitionCanvas = document.getElementById('acquisitionChart');
    const categoriesCanvas = document.getElementById('categoriesChart');
    const orderStatusCanvas = document.getElementById('ordersStatusChart');
    
    if (typeof Chart !== 'undefined') {
      // Revenue Chart
      if (revenueCanvas) {
        new Chart(revenueCanvas, {
          type: 'line',
          data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [
              {
                label: '2023',
                data: [5000, 8000, 12000, 9000, 11000, 14000, 16000, 12000, 15000, 17000, 19000, 22000],
                borderColor: 'rgb(79, 70, 229)',
                backgroundColor: 'rgba(79, 70, 229, 0.1)',
                fill: true,
                tension: 0.4
              },
              {
                label: '2022',
                data: [4000, 6000, 10000, 8000, 9000, 12000, 13000, 10000, 12000, 15000, 16000, 18000],
                borderColor: 'rgb(156, 163, 175)',
                backgroundColor: 'rgba(156, 163, 175, 0.1)',
                fill: true,
                tension: 0.4
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              tooltip: {
                mode: 'index',
                intersect: false,
                callbacks: {
                  label: function(context) {
                    let label = context.dataset.label || '';
                    if (label) {
                      label += ': ';
                    }
                    if (context.parsed.y !== null) {
                      label += '₹' + context.parsed.y;
                    }
                    return label;
                  }
                }
              }
            },
            scales: {
              y: {
                ticks: {
                  callback: function(value) {
                    return '₹' + value;
                  }
                }
              }
            }
          }
        });
      }
      
      // Customer Acquisition Chart
      if (acquisitionCanvas) {
        new Chart(acquisitionCanvas, {
          type: 'bar',
          data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [
              {
                label: 'New Customers',
                data: [42, 38, 55, 48, 60, 65, 72, 68, 75, 80, 85, 92],
                backgroundColor: 'rgba(79, 70, 229, 0.8)'
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false
          }
        });
      }
      
      // Categories Chart
      if (categoriesCanvas) {
        new Chart(categoriesCanvas, {
          type: 'doughnut',
          data: {
            labels: ['Electronics', 'Clothing', 'Home & Kitchen', 'Books', 'Beauty'],
            datasets: [
              {
                data: [35, 25, 20, 10, 10],
                backgroundColor: [
                  'rgba(79, 70, 229, 0.8)',
                  'rgba(16, 185, 129, 0.8)',
                  'rgba(245, 158, 11, 0.8)',
                  'rgba(239, 68, 68, 0.8)',
                  'rgba(156, 163, 175, 0.8)'
                ]
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false
          }
        });
      }
      
      // Order Status Chart
      if (orderStatusCanvas) {
        new Chart(orderStatusCanvas, {
          type: 'pie',
          data: {
            labels: ['Completed', 'Processing', 'Failed'],
            datasets: [
              {
                data: [65, 25, 10],
                backgroundColor: [
                  'rgba(16, 185, 129, 0.8)',
                  'rgba(245, 158, 11, 0.8)',
                  'rgba(239, 68, 68, 0.8)'
                ]
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false
          }
        });
      }
    }
  }
  
  // Customer section functionality
  function loadCustomersData() {
    const tableBody = document.getElementById('customers-table-body');
    if (!tableBody) return;
    
    // Clear existing data
    tableBody.innerHTML = '';
    
    // In a real app, this would be an API call
    // For demonstration, we're using mock data
    const mockCustomers = [
      {
        id: 1,
        name: 'Rajesh Kumar',
        email: 'rajesh@example.com',
        phone: '+91 9876543210',
        orders: 12,
        spent: '₹35,650.00',
        status: 'Active',
        joined: 'Jan 15, 2023'
      },
      {
        id: 2,
        name: 'Priya Sharma',
        email: 'priya@example.com',
        phone: '+91 9876543211',
        orders: 8,
        spent: '₹28,420.50',
        status: 'Active',
        joined: 'Feb 3, 2023'
      },
      {
        id: 3,
        name: 'Amit Patel',
        email: 'amit@example.com',
        phone: '+91 9876543212',
        orders: 5,
        spent: '₹12,780.25',
        status: 'Active',
        joined: 'Mar 10, 2023'
      },
      {
        id: 4,
        name: 'Neha Gupta',
        email: 'neha@example.com',
        phone: '+91 9876543213',
        orders: 0,
        spent: '₹0.00',
        status: 'Inactive',
        joined: 'Apr 22, 2023'
      },
      {
        id: 5,
        name: 'Vikram Singh',
        email: 'vikram@example.com',
        phone: '+91 9876543214',
        orders: 3,
        spent: '₹8,950.00',
        status: 'Active',
        joined: 'May 5, 2023'
      },
      {
        id: 6,
        name: 'Anjali Verma',
        email: 'anjali@example.com',
        phone: '+91 9876543215',
        orders: 7,
        spent: '₹19,375.75',
        status: 'Active',
        joined: 'Jun 18, 2023'
      },
      {
        id: 7,
        name: 'Rahul Joshi',
        email: 'rahul@example.com',
        phone: '+91 9876543216',
        orders: 2,
        spent: '₹4,250.00',
        status: 'Active',
        joined: 'Jul 9, 2023'
      },
      {
        id: 8,
        name: 'Pooja Malhotra',
        email: 'pooja@example.com',
        phone: '+91 9876543217',
        orders: 0,
        spent: '₹0.00',
        status: 'Inactive',
        joined: 'Aug 27, 2023'
      }
    ];
    
    // Add all registered users to the customers list
    USERS.forEach(user => {
      // Skip if already in mock customers
      if (mockCustomers.some(customer => customer.email === user.email)) return;
      
      const userStats = generateRandomUserStats();
      
      mockCustomers.push({
        id: user.id + 100, // Ensure unique ID
        name: user.name,
        email: user.email,
        phone: user.phone || '+91 98765XXXXX',
        orders: userStats.totalOrders,
        spent: `₹${userStats.totalSpent.toLocaleString('en-IN')}`,
        status: userStats.totalOrders > 0 ? 'Active' : 'Inactive',
        joined: 'Apr 5, 2023' // Today's date for new users
      });
    });
    
    // Calculate pagination
    totalCustomerPages = Math.ceil(mockCustomers.length / customersPerPage);
    document.getElementById('total-pages').textContent = totalCustomerPages;
    
    // Get current page data
    const startIndex = (currentCustomersPage - 1) * customersPerPage;
    const endIndex = Math.min(startIndex + customersPerPage, mockCustomers.length);
    const currentPageCustomers = mockCustomers.slice(startIndex, endIndex);
    
    // Populate table
    currentPageCustomers.forEach(customer => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${customer.name}</td>
        <td>${customer.email}</td>
        <td>${customer.phone}</td>
        <td>${customer.orders}</td>
        <td>${customer.spent}</td>
        <td><span class="status-badge ${customer.status.toLowerCase() === 'active' ? 'active-status' : 'inactive-status'}">${customer.status}</span></td>
        <td>${customer.joined}</td>
      `;
      tableBody.appendChild(row);
    });
    
    // Update pagination
    document.getElementById('current-page').textContent = currentCustomersPage;
    document.getElementById('prev-page').disabled = currentCustomersPage === 1;
    document.getElementById('next-page').disabled = currentCustomersPage === totalCustomerPages;
  }
  
  // Pagination handlers
  document.getElementById('prev-page')?.addEventListener('click', function() {
    if (currentCustomersPage > 1) {
      currentCustomersPage--;
      loadCustomersData();
    }
  });
  
  document.getElementById('next-page')?.addEventListener('click', function() {
    if (currentCustomersPage < totalCustomerPages) {
      currentCustomersPage++;
      loadCustomersData();
    }
  });
  
  // Customer search functionality
  document.getElementById('customer-search')?.addEventListener('input', function(e) {
    const searchTerm = e.target.value.trim().toLowerCase();
    
    // In a real app, this would trigger an API call with the search term
    // For demonstration, we just log the search
    console.log(`Searching for: ${searchTerm}`);
    
    // Reset to first page when searching
    currentCustomersPage = 1;
    loadCustomersData();
  });
  
  // Mobile Sidebar Toggle
  function setupMobileMenu() {
    const isMobile = window.innerWidth < 768;
    
    if (isMobile) {
      sidebar.classList.remove('collapsed');
      sidebar.classList.remove('active');
      
      // Add a click event for the mobile logo to toggle sidebar
      document.querySelector('.mobile-logo')?.addEventListener('click', (e) => {
        e.preventDefault();
        sidebar.classList.toggle('active');
      });
      
      // Close sidebar when clicking outside
      document.addEventListener('click', (e) => {
        if (!sidebar.contains(e.target) && 
            e.target !== document.querySelector('.mobile-logo') && 
            sidebar.classList.contains('active')) {
          sidebar.classList.remove('active');
        }
      });
    }
  }
  
  // Setup Mobile Menu Functionality
  setupMobileMenu();
  
  // Handle window resize
  window.addEventListener('resize', setupMobileMenu);
  
  // Enable responsive tables for smaller screens
  const tableContainer = document.querySelector('.table-container');
  if (tableContainer) {
    tableContainer.addEventListener('scroll', function() {
      const maxScroll = tableContainer.scrollWidth - tableContainer.clientWidth;
      const currentScroll = tableContainer.scrollLeft;
      
      if (currentScroll > 0 && currentScroll < maxScroll) {
        tableContainer.classList.add('scrolling');
      } else {
        tableContainer.classList.remove('scrolling');
      }
    });
  }
  