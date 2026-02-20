/**
 * Calendar App - Main JavaScript
 * Features: Month view, Add/Edit/Delete events, Local Storage persistence
 */

// ==========================================
// State Management
// ==========================================

const state = {
    currentDate: new Date(),
    selectedDate: null,
    events: [],
    editingEventId: null
};

const STORAGE_KEY = 'calendar_events';

// ==========================================
// DOM Element References
// ==========================================

const elements = {
    monthYear: document.getElementById('month-year'),
    calendarDays: document.getElementById('calendar-days'),
    prevMonthBtn: document.getElementById('prev-month'),
    nextMonthBtn: document.getElementById('next-month'),
    todayBtn: document.getElementById('today-btn'),
    addEventBtn: document.getElementById('add-event-btn'),
    modal: document.getElementById('event-modal'),
    modalTitle: document.getElementById('modal-title'),
    eventForm: document.getElementById('event-form'),
    eventId: document.getElementById('event-id'),
    eventTitle: document.getElementById('event-title'),
    eventDate: document.getElementById('event-date'),
    eventTime: document.getElementById('event-time'),
    eventDescription: document.getElementById('event-description'),
    deleteEventBtn: document.getElementById('delete-event-btn'),
    closeBtn: document.querySelector('.close-btn'),
    errors: {
        title: document.getElementById('title-error'),
        date: document.getElementById('date-error'),
        time: document.getElementById('time-error')
    }
};

// ==========================================
// Local Storage Functions
// ==========================================

function loadEvents() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            state.events = JSON.parse(stored);
        }
    } catch (error) {
        console.error('Error loading events from localStorage:', error);
        state.events = [];
    }
}

function saveEvents() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.events));
    } catch (error) {
        console.error('Error saving events to localStorage:', error);
        if (error.name === 'QuotaExceededError') {
            alert('Storage limit exceeded. Please delete some events.');
        }
    }
}

// ==========================================
// Date Utility Functions
// ==========================================

function getMonthName(date) {
    return date.toLocaleString('default', { month: 'long' });
}

function getDaysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
    return new Date(year, month, 1).getDay();
}

function formatDateString(year, month, day) {
    const m = String(month + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${year}-${m}-${d}`;
}

function isSameDay(date1, date2) {
    return date1.getFullYear() === date2.getFullYear() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getDate() === date2.getDate();
}

function parseDateString(dateStr) {
    const [year, month, day] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
}

// ==========================================
// Event Management Functions
// ==========================================

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function getEventsForDate(dateStr) {
    return state.events
        .filter(event => event.date === dateStr)
        .sort((a, b) => {
            if (!a.time && !b.time) return 0;
            if (!a.time) return 1;
            if (!b.time) return -1;
            return a.time.localeCompare(b.time);
        });
}

function addEvent(eventData) {
    const event = {
        id: generateId(),
        ...eventData
    };
    state.events.push(event);
    saveEvents();
    return event;
}

function updateEvent(id, eventData) {
    const index = state.events.findIndex(e => e.id === id);
    if (index !== -1) {
        state.events[index] = { ...state.events[index], ...eventData };
        saveEvents();
        return true;
    }
    return false;
}

function deleteEvent(id) {
    const index = state.events.findIndex(e => e.id === id);
    if (index !== -1) {
        state.events.splice(index, 1);
        saveEvents();
        return true;
    }
    return false;
}

// ==========================================
// Calendar Rendering
// ==========================================

function renderCalendar() {
    const year = state.currentDate.getFullYear();
    const month = state.currentDate.getMonth();

    // Update header
    elements.monthYear.textContent = `${getMonthName(state.currentDate)} ${year}`;

    // Clear previous days
    elements.calendarDays.innerHTML = '';

    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const daysInPrevMonth = getDaysInMonth(year, month - 1);

    const today = new Date();

    // Previous month days
    for (let i = firstDay - 1; i >= 0; i--) {
        const day = daysInPrevMonth - i;
        const cell = createDayCell(day, true, null);
        elements.calendarDays.appendChild(cell);
    }

    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const isToday = isSameDay(date, today);
        const cell = createDayCell(day, false, isToday);
        elements.calendarDays.appendChild(cell);
    }

    // Next month days to fill grid
    const totalCells = elements.calendarDays.children.length;
    const remainingCells = 42 - totalCells; // 6 rows * 7 columns

    for (let day = 1; day <= remainingCells; day++) {
        const cell = createDayCell(day, true, null);
        elements.calendarDays.appendChild(cell);
    }
}

function createDayCell(day, isOtherMonth, isToday) {
    const cell = document.createElement('div');
    cell.className = 'day-cell';

    if (isOtherMonth) {
        cell.classList.add('other-month');
    }
    if (isToday) {
        cell.classList.add('today');
    }

    const dayNumber = document.createElement('div');
    dayNumber.className = 'day-number';
    dayNumber.textContent = day;
    cell.appendChild(dayNumber);

    // Calculate date for this cell
    const year = state.currentDate.getFullYear();
    const month = state.currentDate.getMonth();
    let cellDate;

    if (isOtherMonth) {
        // Determine if this is from previous or next month
        const firstDay = getFirstDayOfMonth(year, month);
        const daysInMonth = getDaysInMonth(year, month);
        const totalCells = firstDay + daysInMonth;

        if (cell.compareDocumentPosition && cell.parentElement) {
            // This logic is tricky, simpler approach: check position in grid
            const dayHeaders = document.querySelectorAll('.day-header');
            if (dayHeaders.length > 0) {
                // Use simpler approach
            }
        }

        // Simpler: check if day > 20 (previous month) or < 15 (next month)
        if (day > 20) {
            cellDate = new Date(year, month - 1, day);
        } else {
            cellDate = new Date(year, month + 1, day);
        }
    } else {
        cellDate = new Date(year, month, day);
    }

    const dateStr = formatDateString(
        cellDate.getFullYear(),
        cellDate.getMonth(),
        cellDate.getDate()
    );

    // Store date on cell for click handling
    cell.dataset.date = dateStr;

    // Add events container
    const eventsContainer = document.createElement('div');
    eventsContainer.className = 'day-events';
    cell.appendChild(eventsContainer);

    // Load and display events
    const dayEvents = getEventsForDate(dateStr);
    const maxVisibleEvents = 3;

    dayEvents.slice(0, maxVisibleEvents).forEach(event => {
        const eventEl = document.createElement('div');
        eventEl.className = 'event-item';
        eventEl.textContent = event.title;
        eventEl.dataset.eventId = event.id;
        eventEl.addEventListener('click', (e) => {
            e.stopPropagation();
            openEditModal(event);
        });
        eventsContainer.appendChild(eventEl);
    });

    if (dayEvents.length > maxVisibleEvents) {
        const moreEl = document.createElement('div');
        moreEl.className = 'event-more';
        moreEl.textContent = `+${dayEvents.length - maxVisibleEvents} more`;
        eventsContainer.appendChild(moreEl);
    }

    // Click to add event
    cell.addEventListener('click', () => openAddModal(dateStr));

    return cell;
}

// ==========================================
// Modal Functions
// ==========================================

function openModal() {
    elements.modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    elements.modal.classList.remove('active');
    document.body.style.overflow = '';
    resetForm();
}

function resetForm() {
    elements.eventForm.reset();
    elements.eventId.value = '';
    elements.editingEventId = null;
    elements.deleteEventBtn.classList.add('hidden');
    elements.modalTitle.textContent = 'Add Event';
    clearErrors();
}

function clearErrors() {
    Object.values(elements.errors).forEach(el => el.textContent = '');
    elements.eventTitle.classList.remove('error-field');
    elements.eventDate.classList.remove('error-field');
    elements.eventTime.classList.remove('error-field');
}

function showError(field, message) {
    elements.errors[field].textContent = message;
    const inputMap = {
        title: elements.eventTitle,
        date: elements.eventDate,
        time: elements.eventTime
    };
    if (inputMap[field]) {
        inputMap[field].classList.add('error-field');
    }
}

function openAddModal(dateStr = null) {
    resetForm();
    if (dateStr) {
        elements.eventDate.value = dateStr;
    } else {
        // Default to today
        const today = new Date();
        elements.eventDate.value = formatDateString(
            today.getFullYear(),
            today.getMonth(),
            today.getDate()
        );
    }
    openModal();
}

function openEditModal(event) {
    resetForm();
    state.editingEventId = event.id;
    elements.eventId.value = event.id;
    elements.eventTitle.value = event.title;
    elements.eventDate.value = event.date;
    elements.eventTime.value = event.time || '';
    elements.eventDescription.value = event.description || '';
    elements.modalTitle.textContent = 'Edit Event';
    elements.deleteEventBtn.classList.remove('hidden');
    openModal();
}

// ==========================================
// Validation
// ==========================================

function validateForm() {
    clearErrors();
    let isValid = true;

    // Title validation
    const title = elements.eventTitle.value.trim();
    if (!title) {
        showError('title', 'Title is required');
        isValid = false;
    } else if (title.length > 100) {
        showError('title', 'Title must be less than 100 characters');
        isValid = false;
    }

    // Date validation
    const date = elements.eventDate.value;
    if (!date) {
        showError('date', 'Date is required');
        isValid = false;
    } else {
        const dateObj = new Date(date);
        if (isNaN(dateObj.getTime())) {
            showError('date', 'Invalid date format');
            isValid = false;
        }
    }

    // Time validation (optional)
    const time = elements.eventTime.value;
    if (time) {
        const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
        if (!timeRegex.test(time)) {
            showError('time', 'Invalid time format (use HH:MM)');
            isValid = false;
        }
    }

    return isValid;
}

// ==========================================
// Event Handlers
// ==========================================

function handleFormSubmit(e) {
    e.preventDefault();

    if (!validateForm()) {
        return;
    }

    const eventData = {
        title: elements.eventTitle.value.trim(),
        date: elements.eventDate.value,
        time: elements.eventTime.value || null,
        description: elements.eventDescription.value.trim() || null
    };

    if (state.editingEventId) {
        updateEvent(state.editingEventId, eventData);
    } else {
        addEvent(eventData);
    }

    closeModal();
    renderCalendar();
}

function handleDeleteEvent() {
    if (state.editingEventId) {
        if (confirm('Are you sure you want to delete this event?')) {
            deleteEvent(state.editingEventId);
            closeModal();
            renderCalendar();
        }
    }
}

function navigateMonth(direction) {
    const newDate = new Date(state.currentDate);
    newDate.setMonth(newDate.getMonth() + direction);
    state.currentDate = newDate;
    renderCalendar();
}

function goToToday() {
    state.currentDate = new Date();
    renderCalendar();
}

// ==========================================
// Initialization
// ==========================================

function init() {
    // Load events from storage
    loadEvents();

    // Initial render
    renderCalendar();

    // Event listeners
    elements.prevMonthBtn.addEventListener('click', () => navigateMonth(-1));
    elements.nextMonthBtn.addEventListener('click', () => navigateMonth(1));
    elements.todayBtn.addEventListener('click', goToToday);
    elements.addEventBtn.addEventListener('click', () => openAddModal());
    elements.closeBtn.addEventListener('click', closeModal);
    elements.deleteEventBtn.addEventListener('click', handleDeleteEvent);
    elements.eventForm.addEventListener('submit', handleFormSubmit);

    // Close modal on overlay click
    elements.modal.addEventListener('click', (e) => {
        if (e.target === elements.modal) {
            closeModal();
        }
    });

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && elements.modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// Start the app
init();
