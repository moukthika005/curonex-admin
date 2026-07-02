// ===== Sidebar Navigation =====
document.querySelectorAll('.side-item').forEach(item => {
  item.addEventListener('click', function () {
    document.querySelectorAll('.side-item').forEach(i => i.classList.remove('active'));
    this.classList.add('active');
    console.log(`Navigating to: ${this.textContent.trim()}`);
  });
});

// ===== Stat Card "View all" Links =====
document.querySelectorAll('.stat-link').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const label = this.closest('.stat-card').querySelector('.stat-label').textContent;
    alert(`Viewing all: ${label}`);
  });
});

// ===== Week Selector for Chart =====
const weekSelect = document.querySelector('.week-select');
if (weekSelect) {
  weekSelect.addEventListener('change', function () {
    console.log(`Loading chart data for: ${this.value}`);
    // Replace with real data-fetch + chart re-render logic
  });
}

// ===== Recent Appointments "View all" =====
const viewAllAppointments = document.querySelector('.table-header .view-all-link');
if (viewAllAppointments) {
  viewAllAppointments.addEventListener('click', function (e) {
    e.preventDefault();
    alert('Navigating to all appointments...');
    // window.location.href = 'appointments.html';
  });
}

// ===== ICU View Details =====
const icuViewDetails = document.querySelector('.view-details-link');
if (icuViewDetails) {
  icuViewDetails.addEventListener('click', function (e) {
    e.preventDefault();
    alert('Navigating to ICU Bed details...');
    // window.location.href = 'icu-details.html';
  });
}

// ===== Manage Availability =====
const manageAvailability = document.querySelector('.manage-link');
if (manageAvailability) {
  manageAvailability.addEventListener('click', function (e) {
    e.preventDefault();
    alert('Navigating to Doctor Availability management...');
    // window.location.href = 'update-availability.html';
  });
}

// ===== View All Camps =====
const viewAllCamps = document.querySelector('.view-all-camps-link');
if (viewAllCamps) {
  viewAllCamps.addEventListener('click', function (e) {
    e.preventDefault();
    alert('Navigating to all camps...');
    // window.location.href = 'camps.html';
  });
}

// ===== Bell Notification Click =====
const bellWrap = document.querySelector('.bell-wrap');
if (bellWrap) {
  bellWrap.addEventListener('click', function () {
    alert('You have 2 new notifications.');
  });
}

// ===== Profile Dropdown =====
const userWrap = document.getElementById('userWrap');
const dropdownMenu = document.getElementById('dropdownMenu');
const chevronIcon = document.getElementById('chevronIcon');

if (userWrap && dropdownMenu) {
  userWrap.addEventListener('click', function (e) {
    e.stopPropagation();
    dropdownMenu.classList.toggle('show');
    chevronIcon.classList.toggle('rotated');
  });

  document.addEventListener('click', function (e) {
    if (!userWrap.contains(e.target)) {
      dropdownMenu.classList.remove('show');
      chevronIcon.classList.remove('rotated');
    }
  });

  document.getElementById('myProfileBtn').addEventListener('click', function (e) {
    e.preventDefault();
    alert('Navigating to My Profile...');
  });

  document.getElementById('settingsBtn').addEventListener('click', function (e) {
    e.preventDefault();
    alert('Navigating to Settings...');
  });

  document.getElementById('logoutBtn').addEventListener('click', function (e) {
    e.preventDefault();
    if (confirm('Are you sure you want to log out?')) {
      alert('Logged out successfully.');
    }
  });
}