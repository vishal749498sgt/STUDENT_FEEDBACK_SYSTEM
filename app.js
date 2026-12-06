// Campus Voice: student submissions, browser storage, and the admin dashboard.
(() => {
  const STORAGE = {
    feedback: 'campusVoiceFeedback',
    courses: 'campusVoiceCourses',
    faculty: 'campusVoiceFaculty'
  };

  const defaultCourses = [
    'Introduction to Computer Science',
    'Data Structures & Algorithms',
    'Business Communication',
    'Environmental Science'
  ];
  const defaultFaculty = [
    'Dr. Maya Chen',
    'Prof. Daniel Brooks',
    'Dr. Aisha Rahman',
    'Prof. Ethan Patel'
  ];
  const categories = [{
      id: 'clarity',
      label: 'Teaching clarity & subject knowledge'
    },
    {
      id: 'materials',
      label: 'Course material & organization'
    },
    {
      id: 'communication',
      label: 'Communication & doubt clearing'
    },
    {
      id: 'satisfaction',
      label: 'Overall satisfaction'
    }
  ];

  const sampleFeedback = [{
      name: 'Jordan Lee',
      rollNumber: 'CS-2048',
      department: 'Computer Science',
      semester: 'Semester 4',
      course: defaultCourses[0],
      faculty: defaultFaculty[0],
      ratings: {
        clarity: 5,
        materials: 4,
        communication: 5,
        satisfaction: 5
      },
      comments: 'Complex ideas are explained clearly, and the practical examples make a real difference.',
      submittedAt: '2025-03-18T10:15:00.000Z'
    },
    {
      name: 'Amara Patel',
      rollNumber: 'CS-1932',
      department: 'Computer Science',
      semester: 'Semester 5',
      course: defaultCourses[1],
      faculty: defaultFaculty[0],
      ratings: {
        clarity: 4,
        materials: 5,
        communication: 4,
        satisfaction: 4
      },
      comments: 'Well-organized course materials. More time for in-class problem solving would be helpful.',
      submittedAt: '2025-03-17T14:20:00.000Z'
    },
    {
      name: 'Noah Williams',
      rollNumber: 'BM-2710',
      department: 'Business & Management',
      semester: 'Semester 3',
      course: defaultCourses[2],
      faculty: defaultFaculty[1],
      ratings: {
        clarity: 4,
        materials: 4,
        communication: 5,
        satisfaction: 4
      },
      comments: 'The discussions are engaging and it is easy to get help when needed.',
      submittedAt: '2025-03-16T09:05:00.000Z'
    },
    {
      name: 'Anonymous',
      rollNumber: '',
      department: 'Natural Sciences',
      semester: 'Semester 6',
      course: defaultCourses[3],
      faculty: defaultFaculty[2],
      ratings: {
        clarity: 3,
        materials: 4,
        communication: 3,
        satisfaction: 3
      },
      comments: 'The field examples are great. A weekly summary of key concepts could help.',
      submittedAt: '2025-03-15T12:45:00.000Z'
    },
    {
      name: 'Sofia Martinez',
      rollNumber: 'EN-1644',
      department: 'Engineering',
      semester: 'Semester 2',
      course: defaultCourses[0],
      faculty: defaultFaculty[3],
      ratings: {
        clarity: 5,
        materials: 4,
        communication: 4,
        satisfaction: 5
      },
      comments: 'Approachable instructor and a welcoming classroom.',
      submittedAt: '2025-03-14T16:30:00.000Z'
    },
    {
      name: 'Ethan Brooks',
      rollNumber: 'BM-3018',
      department: 'Business & Management',
      semester: 'Semester 7',
      course: defaultCourses[2],
      faculty: defaultFaculty[1],
      ratings: {
        clarity: 3,
        materials: 3,
        communication: 4,
        satisfaction: 3
      },
      comments: 'Useful subject matter; adding more current case studies would make it even stronger.',
      submittedAt: '2025-03-13T11:10:00.000Z'
    },
    {
      name: 'Priya Shah',
      rollNumber: 'CS-2281',
      department: 'Computer Science',
      semester: 'Semester 4',
      course: defaultCourses[1],
      faculty: defaultFaculty[3],
      ratings: {
        clarity: 4,
        materials: 5,
        communication: 4,
        satisfaction: 4
      },
      comments: 'The assignments connect well with the lecture content.',
      submittedAt: '2025-03-12T08:40:00.000Z'
    }
  ].map((entry, index) => ({
    ...entry,
    id: `sample-${index + 1}`
  }));

  function readList(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return Array.isArray(value) ? value : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function saveList(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn('This browser could not save Campus Voice data.', error);
      return false;
    }
  }

  let courses = readList(STORAGE.courses, defaultCourses);
  let faculty = readList(STORAGE.faculty, defaultFaculty);
  // Start a new browser profile with realistic examples; never overwrite existing responses.
  let feedback = readList(STORAGE.feedback, sampleFeedback).map((entry, index) => ({
    ...entry,
    id: entry.id || `response-${Date.now()}-${index}`,
    ratings: entry.ratings || {}
  }));
  saveList(STORAGE.courses, courses);
  saveList(STORAGE.faculty, faculty);
  saveList(STORAGE.feedback, feedback);

  const byId = (id) => document.getElementById(id);
  const courseSelect = byId('courseSelect');
  const facultySelect = byId('facultySelect');
  const ratingGroups = byId('ratingGroups');
  const form = byId('feedbackForm');

  function fillSelect(select, items, placeholder) {
    if (!select) return;
    const previous = select.value;
    select.replaceChildren(new Option(placeholder, ''));
    items.forEach((item) => select.add(new Option(item, item)));
    select.value = items.includes(previous) ? previous : '';
  }

  function refreshStudentChoices() {
    fillSelect(courseSelect, courses, 'Choose a course');
    fillSelect(facultySelect, faculty, 'Choose an instructor');
  }

  if (ratingGroups && form) {
    ratingGroups.innerHTML = categories.map((category) => `
      <div class="rating-row">
        <div class="rating-label">${category.label}<small>Choose 1 to 5 stars</small></div>
        <div class="rating-options" role="radiogroup" aria-label="${category.label}">
          ${[1, 2, 3, 4, 5].map((value) => `
            <span class="rating-choice">
              <input id="${category.id}-${value}" type="radio" name="rating-${category.id}" value="${value}" required aria-label="${value} ${value === 1 ? 'star' : 'stars'}">
              <label for="${category.id}-${value}" title="${value} ${value === 1 ? 'star' : 'stars'}">★</label>
            </span>`).join('')}
        </div>
      </div>`).join('');

    ratingGroups.querySelectorAll('.rating-row').forEach((row) => {
      const refreshStars = () => {
        const selected = Number(row.querySelector('input:checked')?.value || 0);
        row.querySelectorAll('.rating-choice').forEach((choice, index) => choice.classList.toggle('selected', index < selected));
      };
      row.querySelectorAll('input').forEach((input) => {
        input.addEventListener('change', refreshStars);
        input.addEventListener('focus', () => row.classList.add('rating-focused'));
        input.addEventListener('blur', () => row.classList.remove('rating-focused'));
      });
      row.querySelectorAll('.rating-choice').forEach((choice, index, choices) => {
        choice.addEventListener('mouseenter', () => choices.forEach((item, itemIndex) => item.classList.toggle('hovered', itemIndex <= index)));
        choice.addEventListener('mouseleave', () => choices.forEach((item) => item.classList.remove('hovered')));
      });
    });
  }

  refreshStudentChoices();

  const anonymousCheck = byId('anonymousCheck');
  const studentName = byId('studentName');
  const rollNumber = byId('rollNumber');

  function updateAnonymousFields() {
    const anonymous = Boolean(anonymousCheck?.checked);
    if (studentName) {
      studentName.required = !anonymous;
      studentName.disabled = anonymous;
    }
    if (rollNumber) {
      rollNumber.required = !anonymous;
      rollNumber.disabled = anonymous;
    }
  }
  anonymousCheck?.addEventListener('change', updateAnonymousFields);
  updateAnonymousFields();

  const comments = byId('comments');
  const charCount = byId('charCount');
  comments?.addEventListener('input', () => {
    if (charCount) charCount.textContent = String(comments.value.length);
  });
  byId('dismissSuccess')?.addEventListener('click', () => byId('successMessage')?.classList.add('hidden'));

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const ratings = Object.fromEntries(categories.map(({
      id
    }) => [id, Number(form.querySelector(`[name="rating-${id}"]:checked`)?.value || 0)]));
    const entry = {
      id: `response-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: anonymousCheck?.checked ? 'Anonymous' : studentName?.value.trim(),
      rollNumber: anonymousCheck?.checked ? '' : rollNumber?.value.trim(),
      department: byId('department')?.value || '',
      semester: byId('semester')?.value || '',
      course: courseSelect?.value || '',
      faculty: facultySelect?.value || '',
      ratings,
      comments: comments?.value.trim() || '',
      submittedAt: new Date().toISOString()
    };
    feedback.push(entry);
    saveList(STORAGE.feedback, feedback);
    form.reset();
    updateAnonymousFields();
    if (charCount) charCount.textContent = '0';
    ratingGroups?.querySelectorAll('.rating-row').forEach((row) => {
      row.querySelectorAll('.rating-choice').forEach((choice) => choice.classList.remove('selected', 'hovered'));
    });
    byId('successMessage')?.classList.remove('hidden');
    byId('successMessage')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
    if (adminIsOpen) refreshDashboard();
  });

  // Role switching and demo admin sign-in.
  const studentView = byId('studentView');
  const adminView = byId('adminView');
  const loginModal = byId('loginModal');
  const loginError = byId('loginError');
  const studentNav = byId('studentNav');
  const adminNav = byId('adminNav');
  const logoutBtn = byId('logoutBtn');
  let adminIsOpen = false;

  function showStudent() {
    adminIsOpen = false;
    studentView?.classList.remove('hidden');
    adminView?.classList.add('hidden');
    studentNav?.classList.add('active');
    adminNav?.classList.remove('active');
    logoutBtn?.classList.add('hidden');
    loginModal?.classList.add('hidden');
  }

  function showAdmin() {
    adminIsOpen = true;
    studentView?.classList.add('hidden');
    adminView?.classList.remove('hidden');
    studentNav?.classList.remove('active');
    adminNav?.classList.add('active');
    logoutBtn?.classList.remove('hidden');
    refreshDashboard();
    adminView?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
  studentNav?.addEventListener('click', showStudent);
  adminNav?.addEventListener('click', () => {
    loginError?.classList.add('hidden');
    loginModal?.classList.remove('hidden');
    byId('adminEmail')?.focus();
  });
  logoutBtn?.addEventListener('click', showStudent);
  byId('closeLogin')?.addEventListener('click', () => loginModal?.classList.add('hidden'));
  loginModal?.addEventListener('click', (event) => {
    if (event.target === loginModal) loginModal.classList.add('hidden');
  });
  byId('loginForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = byId('adminEmail')?.value.trim();
    const password = byId('adminPassword')?.value;
    if (email === 'admin@school.com' && password === 'admin123') {
      loginError?.classList.add('hidden');
      showAdmin();
    } else {
      loginError?.classList.remove('hidden');
    }
  });

  function averageRating(entry) {
    const values = categories.map(({
      id
    }) => Number(entry.ratings?.[id])).filter((value) => value >= 1 && value <= 5);
    return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
  }

  function safeText(value) {
    return value == null || value === '' ? '—' : String(value);
  }

  function addCell(row, className, value, tag = 'td') {
    const cell = document.createElement(tag);
    if (className) cell.className = className;
    cell.textContent = safeText(value);
    row.appendChild(cell);
    return cell;
  }

  function dateLabel(value) {
    if (!value) return '—';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '—' : date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  function refreshFilters() {
    const courseFilter = byId('filterCourse');
    const facultyFilter = byId('filterFaculty');
    if (courseFilter) {
      const current = courseFilter.value;
      courseFilter.replaceChildren(new Option('All courses', ''));
      [...new Set([...courses, ...feedback.map((entry) => entry.course).filter(Boolean)])].forEach((item) => courseFilter.add(new Option(item, item)));
      courseFilter.value = [...courseFilter.options].some((option) => option.value === current) ? current : '';
    }
    if (facultyFilter) {
      const current = facultyFilter.value;
      facultyFilter.replaceChildren(new Option('All faculty', ''));
      [...new Set([...faculty, ...feedback.map((entry) => entry.faculty).filter(Boolean)])].forEach((item) => facultyFilter.add(new Option(item, item)));
      facultyFilter.value = [...facultyFilter.options].some((option) => option.value === current) ? current : '';
    }
  }

  function renderFeedbackTable() {
    const tbody = byId('feedbackTableBody');
    if (!tbody) return;
    tbody.replaceChildren();
    const search = (byId('searchInput')?.value || '').trim().toLowerCase();
    const courseValue = byId('filterCourse')?.value || '';
    const facultyValue = byId('filterFaculty')?.value || '';
    const ratingValue = byId('filterRating')?.value || '';
    const matching = [...feedback].reverse().filter((entry) => {
      const searchable = [entry.name, entry.rollNumber, entry.department, entry.semester, entry.course, entry.faculty, entry.comments].join(' ').toLowerCase();
      const hasRating = !ratingValue || categories.some(({
        id
      }) => Number(entry.ratings?.[id]) === Number(ratingValue));
      return (!search || searchable.includes(search)) && (!courseValue || entry.course === courseValue) && (!facultyValue || entry.faculty === facultyValue) && hasRating;
    });

    matching.forEach((entry) => {
      const row = document.createElement('tr');
      const studentCell = document.createElement('td');
      studentCell.className = 'student-cell';
      const studentStrong = document.createElement('strong');
      studentStrong.textContent = safeText(entry.name);
      const studentSmall = document.createElement('small');
      studentSmall.textContent = entry.rollNumber ? `${entry.rollNumber} · ${safeText(entry.department)}` : `${safeText(entry.department)}${entry.semester ? ` · ${entry.semester}` : ''}`;
      studentCell.append(studentStrong, studentSmall);
      row.appendChild(studentCell);

      const courseCell = document.createElement('td');
      courseCell.className = 'course-cell';
      const courseStrong = document.createElement('strong');
      courseStrong.textContent = safeText(entry.course);
      const courseSmall = document.createElement('small');
      courseSmall.textContent = safeText(entry.faculty);
      courseCell.append(courseStrong, courseSmall);
      row.appendChild(courseCell);

      const ratingCell = document.createElement('td');
      const chip = document.createElement('span');
      chip.className = 'rating-chip';
      const ratingValueNode = document.createElement('span');
      ratingValueNode.textContent = '★';
      chip.append(ratingValueNode, document.createTextNode(` ${averageRating(entry).toFixed(1)}`));
      ratingCell.appendChild(chip);
      row.appendChild(ratingCell);
      addCell(row, 'comment-cell', entry.comments || 'No comment');
      addCell(row, 'date-cell', dateLabel(entry.submittedAt));
      const actionCell = document.createElement('td');
      const deleteButton = document.createElement('button');
      deleteButton.type = 'button';
      deleteButton.className = 'delete-btn';
      deleteButton.title = 'Delete feedback';
      deleteButton.setAttribute('aria-label', `Delete feedback from ${safeText(entry.name)}`);
      deleteButton.dataset.deleteId = entry.id;
      deleteButton.textContent = '×';
      actionCell.appendChild(deleteButton);
      row.appendChild(actionCell);
      tbody.appendChild(row);
    });

    const count = byId('resultCount');
    if (count) count.textContent = `${matching.length} ${matching.length === 1 ? 'response' : 'responses'}`;
    byId('emptyState')?.classList.toggle('hidden', matching.length > 0);
  }

  function updateMetrics() {
    const averages = feedback.map(averageRating).filter((value) => value > 0);
    const overall = averages.length ? averages.reduce((sum, value) => sum + value, 0) / averages.length : 0;
    if (byId('totalMetric')) byId('totalMetric').textContent = String(feedback.length);
    if (byId('averageMetric')) byId('averageMetric').textContent = overall.toFixed(1);
    if (byId('courseMetric')) byId('courseMetric').textContent = String(new Set(feedback.map((entry) => entry.course).filter(Boolean)).size);
    if (byId('facultyMetric')) byId('facultyMetric').textContent = String(new Set(feedback.map((entry) => entry.faculty).filter(Boolean)).size);
  }

  let facultyChart;
  let distributionChart;

  function renderCharts() {
    if (!window.Chart) return;
    const facultyCanvas = byId('facultyChart');
    const distributionCanvas = byId('distributionChart');
    if (!facultyCanvas || !distributionCanvas) return;
    const facultyNames = [...new Set(feedback.map((entry) => entry.faculty).filter(Boolean))];
    const facultyAverages = facultyNames.map((name) => {
      const entries = feedback.filter((entry) => entry.faculty === name).map(averageRating).filter((value) => value > 0);
      return entries.length ? entries.reduce((sum, value) => sum + value, 0) / entries.length : 0;
    });
    const distribution = [1, 2, 3, 4, 5].map((rating) => feedback.reduce((total, entry) => total + categories.filter(({
      id
    }) => Number(entry.ratings?.[id]) === rating).length, 0));
    facultyChart?.destroy();
    distributionChart?.destroy();
    facultyChart = new Chart(facultyCanvas, {
      type: 'bar',
      data: {
        labels: facultyNames,
        datasets: [{
          label: 'Average rating',
          data: facultyAverages,
          backgroundColor: '#4b9274',
          borderRadius: 5,
          maxBarThickness: 32
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label: (context) => ` ${context.parsed.y.toFixed(1)} / 5`
            }
          }
        },
        scales: {
          y: {
            min: 0,
            max: 5,
            ticks: {
              stepSize: 1
            },
            grid: {
              color: '#edf1ee'
            }
          },
          x: {
            grid: {
              display: false
            },
            ticks: {
              maxRotation: 25,
              minRotation: 0
            }
          }
        }
      }
    });
    distributionChart = new Chart(distributionCanvas, {
      type: 'doughnut',
      data: {
        labels: ['1 star', '2 stars', '3 stars', '4 stars', '5 stars'],
        datasets: [{
          data: distribution,
          backgroundColor: ['#d98171', '#e6a36d', '#e4c36d', '#8ebc98', '#43876d'],
          borderWidth: 2,
          borderColor: '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '64%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              usePointStyle: true,
              boxWidth: 7,
              padding: 13,
              font: {
                size: 9
              }
            }
          }
        }
      }
    });
  }

  function renderManagementList(list, values, type) {
    if (!list) return;
    list.replaceChildren();
    values.forEach((value) => {
      const item = document.createElement('li');
      const label = document.createElement('span');
      label.textContent = value;
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.setAttribute('aria-label', `Remove ${value}`);
      remove.dataset.removeType = type;
      remove.dataset.removeValue = value;
      remove.textContent = '×';
      item.append(label, remove);
      list.appendChild(item);
    });
    const count = byId(type === 'course' ? 'courseCount' : 'facultyCount');
    if (count) count.textContent = String(values.length);
  }

  function refreshDashboard() {
    refreshFilters();
    updateMetrics();
    renderFeedbackTable();
    renderManagementList(byId('courseList'), courses, 'course');
    renderManagementList(byId('facultyList'), faculty, 'faculty');
    renderCharts();
  }

  ['searchInput', 'filterCourse', 'filterFaculty', 'filterRating'].forEach((id) => {
    byId(id)?.addEventListener(id === 'searchInput' ? 'input' : 'change', renderFeedbackTable);
  });
  byId('feedbackTableBody')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-delete-id]');
    if (!button) return;
    feedback = feedback.filter((entry) => entry.id !== button.dataset.deleteId);
    saveList(STORAGE.feedback, feedback);
    refreshDashboard();
  });

  byId('courseAddForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = byId('newCourse');
    const value = input?.value.trim();
    if (!value || courses.some((item) => item.toLowerCase() === value.toLowerCase())) return;
    courses.push(value);
    saveList(STORAGE.courses, courses);
    input.value = '';
    refreshStudentChoices();
    refreshDashboard();
  });
  byId('facultyAddForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = byId('newFaculty');
    const value = input?.value.trim();
    if (!value || faculty.some((item) => item.toLowerCase() === value.toLowerCase())) return;
    faculty.push(value);
    saveList(STORAGE.faculty, faculty);
    input.value = '';
    refreshStudentChoices();
    refreshDashboard();
  });
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-remove-type]');
    if (!button) return;
    if (button.dataset.removeType === 'course') {
      courses = courses.filter((item) => item !== button.dataset.removeValue);
      saveList(STORAGE.courses, courses);
    } else {
      faculty = faculty.filter((item) => item !== button.dataset.removeValue);
      saveList(STORAGE.faculty, faculty);
    }
    refreshStudentChoices();
    refreshDashboard();
  });

  byId('exportBtn')?.addEventListener('click', () => {
    const headers = ['Student', 'Student ID', 'Department', 'Semester', 'Course', 'Faculty', ...categories.map(({
      label
    }) => label), 'Average rating', 'Comments', 'Submitted'];
    const quote = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;
    const rows = feedback.map((entry) => [
      entry.name, entry.rollNumber, entry.department, entry.semester, entry.course, entry.faculty,
      ...categories.map(({
        id
      }) => entry.ratings?.[id] || ''), averageRating(entry).toFixed(1), entry.comments, entry.submittedAt
    ]);
    const csv = [headers, ...rows].map((row) => row.map(quote).join(',')).join('\r\n');
    const blob = new Blob([`\uFEFF${csv}`], {
      type: 'text/csv;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `campus-voice-feedback-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });

  // The table and charts are ready as soon as the admin opens the dashboard.
  refreshDashboard();
})();
