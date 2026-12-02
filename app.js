(() => {
  const STORAGE_KEY = 'top-progress-tracker-v1';

  const els = {
    pathSelect: document.getElementById('path-select'),
    finishDate: document.getElementById('finish-date'),
    finishSub: document.getElementById('finish-sub'),
    progressPercent: document.getElementById('progress-percent'),
    overallBar: document.getElementById('overall-bar'),
    progressCounts: document.getElementById('progress-counts'),
    milestoneName: document.getElementById('milestone-name'),
    milestoneSub: document.getElementById('milestone-sub'),
    hoursPerWeek: document.getElementById('hours-per-week'),
    daysPerWeek: document.getElementById('days-per-week'),
    speedFactor: document.getElementById('speed-factor'),
    startDate: document.getElementById('start-date'),
    paceNote: document.getElementById('pace-note'),
    actualPaceNote: document.getElementById('actual-pace-note'),
    dailySummary: document.getElementById('daily-summary'),
    dailyBudgetPill: document.getElementById('daily-budget-pill'),
    clearTodayBtn: document.getElementById('clear-today-btn'),
    dailyBar: document.getElementById('daily-bar'),
    undoBanner: document.getElementById('undo-banner'),
    undoBannerText: document.getElementById('undo-banner-text'),
    undoActionBtn: document.getElementById('undo-action-btn'),
    undoDismissBtn: document.getElementById('undo-dismiss-btn'),
    dailyList: document.getElementById('daily-list'),
    dailyFootnote: document.getElementById('daily-footnote'),
    activityTodayRing: document.getElementById('activity-today-ring'),
    activityTitle: document.getElementById('activity-title'),
    activityEditTitleBtn: document.getElementById('activity-edit-title-btn'),
    activityStreak: document.getElementById('activity-streak'),
    activityBest: document.getElementById('activity-best'),
    activityRate: document.getElementById('activity-rate'),
    heatmapWrap: document.getElementById('heatmap-wrap'),
    heatmapTooltip: document.getElementById('heatmap-tooltip'),
    heatmapMonths: document.getElementById('heatmap-months'),
    heatmapGrid: document.getElementById('heatmap-grid'),
    roadmapList: document.getElementById('roadmap-list'),
    curriculumList: document.getElementById('curriculum-list'),
    emptyState: document.getElementById('empty-state'),
    searchInput: document.getElementById('search-input'),
    toggleExpandAll: document.getElementById('toggle-expand-all'),
    saveStatus: document.getElementById('save-status'),
    exportBtn: document.getElementById('export-btn'),
    importInput: document.getElementById('import-input'),
    resetBtn: document.getElementById('reset-btn'),
    presetButtons: Array.from(document.querySelectorAll('.preset-btn')),
    filterButtons: Array.from(document.querySelectorAll('.filter-btn'))
  };

  function toISODate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getTodayISO() {
    return toISODate(new Date());
  }

  function parseLocalDate(isoStr) {
    if (!isoStr || !/^\d{4}-\d{2}-\d{2}$/.test(isoStr)) return null;
    const [y, m, d] = isoStr.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function addDays(baseDate, days) {
    const result = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
    result.setDate(result.getDate() + Math.round(days));
    return result;
  }

  function formatDate(date) {
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  function formatShortDate(date, refDate = new Date()) {
    const opts = { month: 'short', day: 'numeric' };
    if (date.getFullYear() !== refDate.getFullYear()) {
      opts.year = 'numeric';
    }
    return date.toLocaleDateString(undefined, opts);
  }

  function formatDateRange(startDate, endDate, refDate = new Date()) {
    if (toISODate(startDate) === toISODate(endDate)) {
      return formatShortDate(endDate, refDate);
    }
    return `${formatShortDate(startDate, refDate)} – ${formatShortDate(endDate, refDate)}`;
  }

  function getCompletedDate(itemId) {
    const val = state.completed[itemId];
    return typeof val === 'string' ? parseLocalDate(val) : null;
  }

  function sanitizeCompletedMap(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
    const out = {};
    Object.entries(raw).forEach(([id, val]) => {
      if (typeof val === 'string' && parseLocalDate(val)) {
        out[id] = val;
      } else if (val === true) {
        out[id] = true;
      }
    });
    return out;
  }

  function sanitizeItemLogs(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
    const out = {};
    Object.entries(raw).forEach(([id, entries]) => {
      if (!entries || typeof entries !== 'object' || Array.isArray(entries)) return;
      const cleanEntries = {};
      Object.entries(entries).forEach(([dateStr, hrs]) => {
        const val = Number(hrs);
        if (parseLocalDate(dateStr) && Number.isFinite(val) && val > 0) {
          cleanEntries[dateStr] = Math.round(val * 100) / 100;
        }
      });
      if (Object.keys(cleanEntries).length > 0) {
        out[id] = cleanEntries;
      }
    });
    return out;
  }

  function cloneItemLogs(logs) {
    const copy = {};
    Object.entries(logs || {}).forEach(([id, entries]) => {
      copy[id] = { ...entries };
    });
    return copy;
  }

  function formatDuration(weeks) {
    if (weeks <= 0) return 'Done';
    const days = Math.max(1, Math.ceil(weeks * 7));
    if (days < 14) return `~${days} day${days === 1 ? '' : 's'}`;
    if (weeks < 9) return `~${Math.ceil(weeks)} weeks`;
    const months = weeks / 4.345;
    if (months < 18) return `~${months.toFixed(1)} months (${Math.round(weeks)} wks)`;
    const years = months / 12;
    return `~${years.toFixed(1)} years (${Math.round(weeks)} wks)`;
  }

  function formatHours(hours) {
    const rounded = Math.round(hours * 10) / 10;
    return Number.isInteger(rounded) ? `${rounded}h` : `${rounded.toFixed(1)}h`;
  }

  function loadState() {
    const today = getTodayISO();
    const defaults = {
      pathId: 'full-stack-javascript',
      hoursPerWeek: 10,
      daysPerWeek: 5,
      speedFactor: 1.25,
      startDate: today,
      activityTitle: 'the-odin-project-daily-task',
      completed: {},
      itemLogs: {},
      completedToday: { date: today, ids: {} },
      openCourses: null
    };

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      const savedDays = Number(parsed.daysPerWeek);
      const savedToday = parsed.completedToday;
      const validToday =
        savedToday &&
          savedToday.date === today &&
          savedToday.ids &&
          typeof savedToday.ids === 'object'
          ? { date: today, ids: savedToday.ids }
          : { date: today, ids: {} };

      return {
        pathId: TOP_PATHS[parsed.pathId] ? parsed.pathId : defaults.pathId,
        hoursPerWeek: Number(parsed.hoursPerWeek) >= 0.5 ? Math.min(80, Number(parsed.hoursPerWeek)) : defaults.hoursPerWeek,
        daysPerWeek: Number.isInteger(savedDays) && savedDays >= 1 && savedDays <= 7 ? savedDays : defaults.daysPerWeek,
        speedFactor: [0.8, 1, 1.25].includes(Number(parsed.speedFactor)) ? Number(parsed.speedFactor) : defaults.speedFactor,
        startDate: parsed.startDate === '' ? '' : (parseLocalDate(parsed.startDate) ? parsed.startDate : defaults.startDate),
        activityTitle: typeof parsed.activityTitle === 'string' && parsed.activityTitle.trim()
          ? parsed.activityTitle.trim().slice(0, 60)
          : defaults.activityTitle,
        completed: sanitizeCompletedMap(parsed.completed),
        itemLogs: sanitizeItemLogs(parsed.itemLogs),
        completedToday: validToday,
        openCourses: parsed.openCourses && typeof parsed.openCourses === 'object' ? parsed.openCourses : null
      };
    } catch {
      return defaults;
    }
  }

  let state = loadState();
  let activeFilter = 'all';
  let searchQuery = '';
  let editingDateTarget = null;
  const undoStack = [];

  function cloneCompletedToday() {
    ensureTodayBucket();
    return {
      date: state.completedToday.date,
      ids: { ...state.completedToday.ids }
    };
  }

  function pushUndoSnapshot(label, sectionId = null) {
    undoStack.push({
      label,
      sectionId,
      completed: { ...state.completed },
      itemLogs: cloneItemLogs(state.itemLogs),
      completedToday: cloneCompletedToday(),
      openCourses: state.openCourses ? { ...state.openCourses } : null
    });
    if (undoStack.length > 10) undoStack.shift();
  }

  function applyUndo() {
    const snap = undoStack.pop();
    if (!snap) return;
    state.completed = { ...snap.completed };
    state.itemLogs = cloneItemLogs(snap.itemLogs);
    state.completedToday = {
      date: snap.completedToday.date,
      ids: { ...snap.completedToday.ids }
    };
    if (snap.openCourses) {
      state.openCourses = { ...snap.openCourses };
    }
    editingDateTarget = null;
    saveState();
    renderAll();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      els.saveStatus.textContent = `Saved locally (${now})`;
    } catch {
      els.saveStatus.textContent = 'Could not save to browser storage';
    }
  }

  function getActiveCourses() {
    const path = TOP_PATHS[state.pathId] || TOP_PATHS['full-stack-javascript'];
    return path.courseIds.map((id) => TOP_COURSES[id]).filter(Boolean);
  }

  function getCourseUrl(course) {
    if (course.id === 'foundations' || state.pathId !== 'full-stack-rails') {
      return course.url;
    }
    return course.url.replace('/paths/full-stack-javascript/', '/paths/full-stack-ruby-on-rails/');
  }

  function ensureDefaultOpenCourses(courses) {
    if (state.openCourses !== null) return;
    state.openCourses = {};
    const firstIncomplete = courses.find((course) =>
      course.sections.some((sec) => sec.items.some((item) => !state.completed[item.id]))
    );
    if (firstIncomplete) {
      state.openCourses[firstIncomplete.id] = true;
    } else if (courses[0]) {
      state.openCourses[courses[0].id] = true;
    }
  }

  function ensureTodayBucket() {
    const today = getTodayISO();
    if (!state.completedToday || state.completedToday.date !== today) {
      state.completedToday = { date: today, ids: {} };
    }
  }

  function setItemCompleted(itemId, checked, trackToday = true) {
    ensureTodayBucket();
    if (checked) {
      if (trackToday) {
        state.completed[itemId] = getTodayISO();
        state.completedToday.ids[itemId] = true;
      } else if (!state.completed[itemId]) {
        state.completed[itemId] = true;
      }
    } else {
      delete state.completed[itemId];
      delete state.completedToday.ids[itemId];
      if (editingDateTarget && editingDateTarget.itemId === itemId) {
        editingDateTarget = null;
      }
    }
  }

  function updateItemCompletionRange(itemId, fromISO, toISO, estHours) {
    const todayISO = getTodayISO();
    const fromDate = parseLocalDate(fromISO);
    const toDate = parseLocalDate(toISO);
    if (!fromDate || !toDate || fromISO > toISO || toISO > todayISO) return false;

    ensureTodayBucket();
    undoStack.length = 0;
    state.completed[itemId] = toISO;

    if (fromISO === toISO) {
      delete state.itemLogs[itemId];
      if (toISO === todayISO) {
        state.completedToday.ids[itemId] = true;
      } else {
        delete state.completedToday.ids[itemId];
      }
    } else {
      const spanDays = Math.floor((toDate - fromDate) / (1000 * 60 * 60 * 24)) + 1;
      const perDay = Math.max(0.05, Math.round((estHours / spanDays) * 100) / 100);
      const logs = {};
      for (let i = 0; i < spanDays; i += 1) {
        logs[toISODate(addDays(fromDate, i))] = perDay;
      }
      state.itemLogs[itemId] = logs;
      if (toISO === todayISO) {
        state.completedToday.ids[itemId] = true;
      } else {
        delete state.completedToday.ids[itemId];
      }
    }

    editingDateTarget = null;
    saveState();
    renderAll();
    return true;
  }

  function setItemDailyLog(itemId, dateISO, hours) {
    const todayISO = getTodayISO();
    if (!parseLocalDate(dateISO) || dateISO > todayISO) return false;
    const val = Number(hours);
    if (Number.isNaN(val) || val < 0) return false;

    undoStack.length = 0;
    if (val === 0) {
      if (state.itemLogs[itemId]) {
        delete state.itemLogs[itemId][dateISO];
        if (Object.keys(state.itemLogs[itemId]).length === 0) {
          delete state.itemLogs[itemId];
        }
      }
    } else {
      if (!state.itemLogs[itemId]) state.itemLogs[itemId] = {};
      state.itemLogs[itemId][dateISO] = Math.round(Math.min(24, val) * 100) / 100;
    }

    editingDateTarget = null;
    saveState();
    renderAll();
    return true;
  }

  function getItemLogSpan(itemId, completedDate, todayStart) {
    const logs = state.itemLogs[itemId] || {};
    const validDates = [];
    let loggedSum = 0;
    const todayISO = toISODate(todayStart);
    let todayLogged = 0;

    Object.entries(logs).forEach(([dateStr, hrs]) => {
      const d = parseLocalDate(dateStr);
      const val = Number(hrs);
      if (d && d <= todayStart && val > 0) {
        validDates.push(d);
        loggedSum += val;
        if (dateStr === todayISO) todayLogged = val;
      }
    });

    if (completedDate) validDates.push(completedDate);
    if (validDates.length === 0) {
      return { minDate: null, maxDate: null, loggedSum, todayLogged };
    }
    validDates.sort((a, b) => a - b);
    return {
      minDate: validDates[0],
      maxDate: completedDate || validDates[validDates.length - 1],
      loggedSum,
      todayLogged
    };
  }

  function createDateControl(item, completedDate, estHours, dailyHours, todayStart, context) {
    const span = getItemLogSpan(item.id, completedDate, todayStart);
    const minDate = span.minDate || completedDate;
    const maxDate = span.maxDate || completedDate;
    const isMultiDay = toISODate(minDate) < toISODate(maxDate);

    const isEditing =
      editingDateTarget &&
      editingDateTarget.itemId === item.id &&
      editingDateTarget.context === context &&
      editingDateTarget.mode !== 'log';

    if (!isEditing) {
      const dateBtn = document.createElement('button');
      dateBtn.type = 'button';
      dateBtn.className = 'badge-done-date';
      dateBtn.dataset.editDateId = item.id;
      const rangeLabel = formatDateRange(minDate, maxDate, todayStart);
      dateBtn.title = isMultiDay
        ? `Worked ${formatDate(minDate)} – ${formatDate(maxDate)} — click to change dates`
        : `Completed ${formatDate(maxDate)} — click to change date`;
      dateBtn.textContent = `Done ${rangeLabel} ✎`;
      dateBtn.addEventListener('click', () => {
        editingDateTarget = {
          itemId: item.id,
          context,
          mode: 'done',
          rangeMode: isMultiDay
        };
        renderAll();
        const container = context === 'daily' ? els.dailyList : els.curriculumList;
        const input = container.querySelector('.inline-date-input');
        if (input) input.focus({ preventScroll: true });
      });
      return dateBtn;
    }

    const wrap = document.createElement('span');
    wrap.className = 'inline-date-editor';

    const todayISO = getTodayISO();
    const yesterdayISO = toISODate(addDays(todayStart, -1));
    const showRange = Boolean(editingDateTarget.rangeMode);

    const fromInput = document.createElement('input');
    fromInput.type = 'date';
    fromInput.className = 'inline-date-input inline-date-from';
    fromInput.max = todayISO;
    fromInput.value = toISODate(minDate);
    fromInput.setAttribute('aria-label', `Start date for ${item.title}`);

    const toInput = document.createElement('input');
    toInput.type = 'date';
    toInput.className = 'inline-date-input inline-date-to';
    toInput.max = todayISO;
    toInput.value = toISODate(maxDate);
    toInput.setAttribute('aria-label', `Completion date for ${item.title}`);

    if (showRange) {
      const fromLbl = document.createElement('span');
      fromLbl.className = 'inline-date-label';
      fromLbl.textContent = 'From';
      const toLbl = document.createElement('span');
      toLbl.className = 'inline-date-label';
      toLbl.textContent = 'To';
      wrap.append(fromLbl, fromInput, toLbl, toInput);
    } else {
      wrap.append(toInput);
    }

    const yesterdayBtn = document.createElement('button');
    yesterdayBtn.type = 'button';
    yesterdayBtn.className = 'inline-date-btn inline-date-yesterday';
    yesterdayBtn.textContent = 'Yesterday';
    yesterdayBtn.addEventListener('click', () => {
      updateItemCompletionRange(item.id, yesterdayISO, yesterdayISO, estHours);
    });

    if (!showRange) {
      const rangeToggleBtn = document.createElement('button');
      rangeToggleBtn.type = 'button';
      rangeToggleBtn.className = 'inline-date-btn inline-date-range-toggle';
      rangeToggleBtn.textContent = 'Range';
      rangeToggleBtn.title = 'Set start and end dates for multi-day work';
      rangeToggleBtn.addEventListener('click', () => {
        editingDateTarget = { itemId: item.id, context, mode: 'done', rangeMode: true };
        renderAll();
      });
      wrap.append(yesterdayBtn, rangeToggleBtn);
    } else {
      wrap.append(yesterdayBtn);
    }

    const commitRange = () => {
      const toISO = toInput.value;
      let fromISO = showRange ? (fromInput.value || toISO) : toISO;
      if (fromISO > toISO) fromISO = toISO;
      updateItemCompletionRange(item.id, fromISO, toISO, estHours);
    };

    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'inline-date-btn inline-date-save';
    saveBtn.textContent = 'Save';
    saveBtn.addEventListener('click', commitRange);

    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'inline-date-btn inline-date-cancel';
    cancelBtn.textContent = '✕';
    cancelBtn.title = 'Cancel';
    cancelBtn.setAttribute('aria-label', 'Cancel editing date');
    cancelBtn.addEventListener('click', () => {
      editingDateTarget = null;
      renderAll();
    });

    [fromInput, toInput].forEach((inp) => {
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          commitRange();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          editingDateTarget = null;
          renderAll();
        }
      });
    });

    wrap.append(saveBtn, cancelBtn);
    return wrap;
  }

  function createInProgressLogControl(item, estHours, remainingItemHours, metrics, context) {
    const todayISO = toISODate(metrics.todayStart);
    const span = getItemLogSpan(item.id, null, metrics.todayStart);
    const isEditing =
      editingDateTarget &&
      editingDateTarget.itemId === item.id &&
      editingDateTarget.context === context &&
      editingDateTarget.mode === 'log';

    if (isEditing) {
      const wrap = document.createElement('span');
      wrap.className = 'inline-date-editor';

      const lbl = document.createElement('span');
      lbl.className = 'inline-date-label';
      lbl.textContent = 'Today (h)';

      const hrsInput = document.createElement('input');
      hrsInput.type = 'number';
      hrsInput.className = 'inline-hours-input';
      hrsInput.min = '0';
      hrsInput.max = '24';
      hrsInput.step = '0.5';
      hrsInput.value = String(span.todayLogged || Math.min(remainingItemHours, metrics.dailyHours));
      hrsInput.setAttribute('aria-label', `Hours logged today for ${item.title}`);

      const saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      saveBtn.className = 'inline-date-btn inline-date-save';
      saveBtn.textContent = 'Save';
      saveBtn.addEventListener('click', () => {
        setItemDailyLog(item.id, todayISO, hrsInput.value);
      });

      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'inline-date-btn';
      clearBtn.textContent = 'Clear today';
      clearBtn.addEventListener('click', () => {
        setItemDailyLog(item.id, todayISO, 0);
      });

      const cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'inline-date-btn inline-date-cancel';
      cancelBtn.textContent = '✕';
      cancelBtn.setAttribute('aria-label', 'Cancel editing hours');
      cancelBtn.addEventListener('click', () => {
        editingDateTarget = null;
        renderAll();
      });

      hrsInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          setItemDailyLog(item.id, todayISO, hrsInput.value);
        } else if (e.key === 'Escape') {
          e.preventDefault();
          editingDateTarget = null;
          renderAll();
        }
      });

      wrap.append(lbl, hrsInput, saveBtn);
      if (span.todayLogged > 0) wrap.append(clearBtn);
      wrap.append(cancelBtn);
      return [wrap];
    }

    const controls = [];
    if (span.loggedSum > 0 && span.minDate) {
      const dateText = formatDateRange(span.minDate, span.maxDate, metrics.todayStart);
      const pillBtn = document.createElement('button');
      pillBtn.type = 'button';
      pillBtn.className = 'badge-progress-log';
      pillBtn.title = `Logged ${formatHours(span.loggedSum)} of ${formatHours(estHours)} (${dateText}) — click to adjust today's hours`;
      pillBtn.textContent = `${formatHours(span.loggedSum)}/${formatHours(estHours)} · ${dateText} ✎`;
      pillBtn.addEventListener('click', () => {
        editingDateTarget = { itemId: item.id, context, mode: 'log' };
        renderAll();
        const container = context === 'daily' ? els.dailyList : els.curriculumList;
        const input = container.querySelector('.inline-hours-input');
        if (input) input.focus({ preventScroll: true });
      });
      controls.push(pillBtn);
    }

    if (
      context === 'daily' &&
      span.todayLogged === 0 &&
      remainingItemHours > 0.05 &&
      metrics.remainingTodayBudget > 0.05
    ) {
      const suggest = Math.max(
        0.1,
        Math.round(Math.min(remainingItemHours, metrics.remainingTodayBudget) * 10) / 10
      );
      const logBtn = document.createElement('button');
      logBtn.type = 'button';
      logBtn.className = 'log-today-btn';
      logBtn.title = `Log ${formatHours(suggest)} on this item for today without checking it off yet`;
      logBtn.textContent = `Log ${formatHours(suggest)} today`;
      logBtn.addEventListener('click', () => {
        setItemDailyLog(item.id, todayISO, suggest);
      });
      controls.push(logBtn);
    }

    return controls;
  }

  function computeMetrics(courses) {
    ensureTodayBucket();
    const factor = state.speedFactor;
    const weeklyHours = Math.max(0.5, Number(state.hoursPerWeek) || 10);
    const daysPerWeek = Math.min(7, Math.max(1, Number(state.daysPerWeek) || 5));
    const dailyHours = weeklyHours / daysPerWeek;
    const today = new Date();
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const todayISO = toISODate(todayStart);

    let totalItems = 0;
    let doneItems = 0;
    let totalProjects = 0;
    let doneProjects = 0;
    let totalHours = 0;
    let doneHours = 0;
    let todayHoursDone = 0;
    let todayItemsDone = 0;
    let cumulativeRemainingHours = 0;
    const todayDoneQueue = [];
    const uncheckedQueue = [];
    const datedEntries = [];

    const courseStats = courses.map((course) => {
      let cTotalItems = 0;
      let cDoneItems = 0;
      let cTotalHours = 0;
      let cDoneHours = 0;

      course.sections.forEach((section) => {
        section.items.forEach((item) => {
          const estHours = item.hours * factor;
          cTotalItems += 1;
          cTotalHours += estHours;
          if (item.type === 'project') totalProjects += 1;

          const itemLogs = state.itemLogs[item.id] || {};
          let loggedSum = 0;
          let todayLogged = 0;
          Object.entries(itemLogs).forEach(([dateStr, hrs]) => {
            const d = parseLocalDate(dateStr);
            const val = Number(hrs);
            if (d && d <= todayStart && val > 0) {
              loggedSum += val;
              if (dateStr === todayISO) todayLogged = val;
              datedEntries.push({ date: d, estHours: val });
            }
          });

          if (state.completed[item.id]) {
            cDoneItems += 1;
            cDoneHours += estHours;
            if (item.type === 'project') doneProjects += 1;
            const completedDate = getCompletedDate(item.id);
            const unloggedRemainder = Math.max(0, estHours - loggedSum);
            if (completedDate && completedDate <= todayStart && unloggedRemainder > 0) {
              datedEntries.push({ date: completedDate, estHours: unloggedRemainder });
            }
            const itemTodayHours = todayLogged + (state.completedToday.ids[item.id] ? unloggedRemainder : 0);
            if (itemTodayHours > 0 || state.completedToday.ids[item.id]) {
              todayHoursDone += itemTodayHours;
              todayItemsDone += 1;
              todayDoneQueue.push({
                item,
                courseId: course.id,
                courseTitle: course.title,
                sectionTitle: section.title,
                estHours,
                totalEstHours: estHours,
                remainingHours: 0
              });
            }
          } else {
            const partialDoneHours = Math.min(estHours, loggedSum);
            const itemRemainingHours = Math.max(0, estHours - partialDoneHours);
            cDoneHours += partialDoneHours;

            if (todayLogged > 0) {
              todayHoursDone += todayLogged;
              todayItemsDone += 1;
              todayDoneQueue.push({
                item,
                courseId: course.id,
                courseTitle: course.title,
                sectionTitle: section.title,
                estHours: itemRemainingHours,
                totalEstHours: estHours,
                remainingHours: itemRemainingHours
              });
            }

            uncheckedQueue.push({
              item,
              courseId: course.id,
              courseTitle: course.title,
              sectionTitle: section.title,
              estHours: itemRemainingHours,
              totalEstHours: estHours,
              remainingHours: itemRemainingHours
            });
          }
        });
      });

      const cRemainingHours = Math.max(0, cTotalHours - cDoneHours);
      cumulativeRemainingHours += cRemainingHours;

      totalItems += cTotalItems;
      doneItems += cDoneItems;
      totalHours += cTotalHours;
      doneHours += cDoneHours;

      const isComplete = cTotalItems > 0 && cDoneItems === cTotalItems;
      const weeksToCourseFinish = cumulativeRemainingHours / weeklyHours;
      const projectedDate = isComplete
        ? null
        : addDays(todayStart, Math.ceil(weeksToCourseFinish * 7));

      return {
        course,
        totalItems: cTotalItems,
        doneItems: cDoneItems,
        totalHours: cTotalHours,
        doneHours: cDoneHours,
        remainingHours: cRemainingHours,
        percent: cTotalItems > 0 ? Math.round((cDoneItems / cTotalItems) * 100) : 0,
        isComplete,
        projectedDate
      };
    });

    const remainingHours = Math.max(0, totalHours - doneHours);
    const weeksRemaining = remainingHours / weeklyHours;
    const finishDate = remainingHours === 0
      ? todayStart
      : addDays(todayStart, Math.ceil(weeksRemaining * 7));

    const goalReachedToday = todayHoursDone >= dailyHours - 0.01;
    const remainingTodayBudget = Math.max(0, dailyHours - todayHoursDone);
    const packBudget = goalReachedToday ? dailyHours : remainingTodayBudget;

    const todayQueue = [];
    if (uncheckedQueue.length > 0) {
      const first = uncheckedQueue[0];
      todayQueue.push(first);
      let acc = first.estHours;

      if (first.estHours < packBudget * 1.15) {
        for (let i = 1; i < uncheckedQueue.length; i += 1) {
          const next = uncheckedQueue[i];
          if (acc + next.estHours <= packBudget * 1.15) {
            todayQueue.push(next);
            acc += next.estHours;
          } else if (acc < packBudget * 0.75 && next.estHours <= packBudget * 1.35) {
            todayQueue.push(next);
            acc += next.estHours;
            break;
          } else {
            break;
          }
        }
      }
    }

    const todayTargetIds = new Set(goalReachedToday ? [] : todayQueue.map((entry) => entry.item.id));
    const studyDaysRemaining = remainingHours === 0 ? 0 : Math.ceil(remainingHours / dailyHours);

    let recentPace = null;
    if (datedEntries.length > 0 && remainingHours > 0) {
      let earliest = datedEntries[0].date;
      for (let i = 1; i < datedEntries.length; i += 1) {
        if (datedEntries[i].date < earliest) earliest = datedEntries[i].date;
      }
      const datedSpanDays = Math.floor((todayStart - earliest) / (1000 * 60 * 60 * 24));
      if (datedSpanDays >= 6) {
        const windowDays = Math.min(14, datedSpanDays + 1);
        const windowStart = addDays(todayStart, -(windowDays - 1));
        const recentHours = datedEntries
          .filter((entry) => entry.date >= windowStart)
          .reduce((sum, entry) => sum + entry.estHours, 0);
        const recentWeeklyHours = recentHours / (windowDays / 7);
        if (recentWeeklyHours >= 0.5 && recentWeeklyHours <= 80) {
          const recentWeeksLeft = remainingHours / recentWeeklyHours;
          recentPace = {
            windowDays,
            weeklyHours: recentWeeklyHours,
            finishDate: addDays(todayStart, Math.ceil(recentWeeksLeft * 7))
          };
        }
      }
    }

    return {
      totalItems,
      doneItems,
      totalProjects,
      doneProjects,
      totalHours,
      doneHours,
      remainingHours,
      percent: totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0,
      weeksRemaining,
      finishDate,
      weeklyHours,
      daysPerWeek,
      dailyHours,
      todayHoursDone,
      todayItemsDone,
      todayDoneQueue,
      uncheckedQueue,
      goalReachedToday,
      remainingTodayBudget,
      todayQueue,
      todayTargetIds,
      studyDaysRemaining,
      recentPace,
      todayStart,
      courseStats
    };
  }

  function renderSummary(metrics) {
    const isAllDone = metrics.totalItems > 0 && metrics.doneItems === metrics.totalItems;

    if (isAllDone) {
      els.finishDate.textContent = 'Completed!';
      els.finishSub.textContent = `All ${metrics.totalItems} items finished (${formatHours(metrics.totalHours)} est.)`;
    } else {
      els.finishDate.textContent = formatDate(metrics.finishDate);
      els.finishSub.textContent = `${formatDuration(metrics.weeksRemaining)} · ${formatHours(metrics.remainingHours)} left`;
    }

    els.progressPercent.textContent = `${metrics.percent}%`;
    els.overallBar.style.width = `${metrics.percent}%`;
    els.progressCounts.textContent =
      `${metrics.doneItems}/${metrics.totalItems} items (${metrics.doneProjects}/${metrics.totalProjects} projects) · ` +
      `${formatHours(metrics.doneHours)} / ${formatHours(metrics.totalHours)}`;

    const nextCourse = metrics.courseStats.find((cs) => !cs.isComplete);
    if (!nextCourse) {
      els.milestoneName.textContent = 'Path complete';
      els.milestoneSub.textContent = 'Ready for your next developer chapter!';
    } else {
      els.milestoneName.textContent = nextCourse.course.title;
      els.milestoneSub.textContent =
        `Finishes ~${formatDate(nextCourse.projectedDate)} · ${formatHours(nextCourse.remainingHours)} left`;
    }

    els.paceNote.textContent = isAllDone
      ? 'You have completed every lesson and project in this learning path.'
      : `At ${metrics.weeklyHours} hrs/week (${formatHours(metrics.dailyHours)}/day across ${metrics.daysPerWeek} ` +
      `study day${metrics.daysPerWeek === 1 ? '' : 's'}/week), you have about ${formatHours(metrics.remainingHours)} ` +
      `(~${metrics.studyDaysRemaining} study days) remaining.`;

    // Observed pace: start-date overall pace and/or recent 7-14 day dated pace
    const start = parseLocalDate(state.startDate);
    let overallPart = '';
    let catchUpNote = '';
    let overallFinish = null;

    if (start && !isAllDone && metrics.doneHours > 0) {
      const elapsedDays = Math.floor((metrics.todayStart - start) / (1000 * 60 * 60 * 24));
      if (elapsedDays >= 3) {
        const elapsedWeeks = elapsedDays / 7;
        const actualWeeklyHours = metrics.doneHours / elapsedWeeks;
        if (actualWeeklyHours >= 0.5 && actualWeeklyHours <= 80) {
          const actualWeeksLeft = metrics.remainingHours / actualWeeklyHours;
          overallFinish = addDays(metrics.todayStart, Math.ceil(actualWeeksLeft * 7));
          overallPart =
            `Observed pace since ${formatDate(start)}: ~${actualWeeklyHours.toFixed(1)} est. hrs/week ` +
            `(${formatHours(metrics.doneHours)} in ${elapsedDays} days)`;
        } else if (actualWeeklyHours > 80) {
          catchUpNote =
            `Note: ${formatHours(metrics.doneHours)} marked complete within ${elapsedDays} days since ${formatDate(start)} ` +
            `(looks like catch-up checkmarks — adjust "Started on" if you began earlier for an accurate observed pace).`;
        }
      }
    }

    if (!isAllDone && metrics.recentPace) {
      const rp = metrics.recentPace;
      const recentPart = `Recent (${rp.windowDays}d): ~${rp.weeklyHours.toFixed(1)} est. hrs/week → finish around ${formatDate(rp.finishDate)}`;
      els.actualPaceNote.hidden = false;
      els.actualPaceNote.textContent = overallPart
        ? `${overallPart} · ${recentPart}.`
        : `${recentPart}.`;
      return;
    }

    if (overallPart && overallFinish) {
      els.actualPaceNote.hidden = false;
      els.actualPaceNote.textContent = `${overallPart} → at this pace, you'd finish around ${formatDate(overallFinish)}.`;
      return;
    }

    if (catchUpNote) {
      els.actualPaceNote.hidden = false;
      els.actualPaceNote.textContent = catchUpNote;
      return;
    }

    els.actualPaceNote.hidden = true;
  }

  function renderDailyTarget(metrics) {
    const isAllDone = metrics.totalItems > 0 && metrics.doneItems === metrics.totalItems;
    const pct = Math.min(100, Math.round((metrics.todayHoursDone / metrics.dailyHours) * 100));

    els.dailyBar.style.width = `${isAllDone ? 100 : pct}%`;
    els.clearTodayBtn.hidden = metrics.todayItemsDone === 0;
    els.dailyList.innerHTML = '';

    const prevHint = els.dailyList.parentElement?.querySelector('.daily-next-hint');
    if (prevHint) prevHint.remove();

    els.dailyBudgetPill.classList.toggle('is-done', !isAllDone && metrics.goalReachedToday);
    els.dailyBudgetPill.textContent =
      metrics.todayItemsDone > 0
        ? `${formatHours(metrics.todayHoursDone)} / ${formatHours(metrics.dailyHours)} today`
        : `${formatHours(metrics.dailyHours)} / study day`;

    if (isAllDone) {
      els.dailySummary.textContent = 'Every lesson and project in this path is complete.';
      els.dailyFootnote.textContent = '';
      return;
    }

    const queue = metrics.todayQueue;
    const queueHours = queue.reduce((sum, entry) => sum + entry.estHours, 0);
    const itemsRemaining = metrics.totalItems - metrics.doneItems;

    if (metrics.goalReachedToday) {
      els.dailySummary.textContent =
        metrics.todayHoursDone > metrics.dailyHours * 1.5
          ? `Daily goal reached (${formatHours(metrics.todayHoursDone)} / ${formatHours(metrics.dailyHours)} today). ` +
          'Just catching up on older lessons? Click "Reset today\'s log" to restore today\'s checklist.'
          : `Daily goal reached! You completed ${formatHours(metrics.todayHoursDone)} today (target: ${formatHours(metrics.dailyHours)}).`;
    } else if (queue.length === 1 && queue[0].estHours > metrics.dailyHours * 1.15) {
      const targetForToday = metrics.todayHoursDone > 0 ? metrics.remainingTodayBudget : metrics.dailyHours;
      const daysForItem = Math.ceil(queue[0].estHours / metrics.dailyHours);
      els.dailySummary.textContent =
        `Put ${formatHours(targetForToday)} today toward this ${queue[0].item.type} ` +
        `(~${formatHours(queue[0].estHours)} total ≈ ${daysForItem} study days at ${formatHours(metrics.dailyHours)}/day):`;
    } else {
      const countText = queue.length === 1 ? 'this 1 item' : `these ${queue.length} items`;
      els.dailySummary.textContent =
        metrics.todayItemsDone > 0
          ? `Finish ${countText} (~${formatHours(queueHours)}) to complete today's ${formatHours(metrics.dailyHours)} target:`
          : `Complete ${countText} today (~${formatHours(queueHours)} total for your ${formatHours(metrics.dailyHours)}/day plan):`;
    }

    let displayEntries;
    if (metrics.goalReachedToday) {
      displayEntries = metrics.todayDoneQueue;
    } else {
      const seenIds = new Set(metrics.todayDoneQueue.map((entry) => entry.item.id));
      displayEntries = [
        ...metrics.todayDoneQueue,
        ...queue.filter((entry) => !seenIds.has(entry.item.id))
      ];
    }

    displayEntries.forEach(({ item, courseTitle, estHours, totalEstHours }) => {
      const isDone = Boolean(state.completed[item.id]);
      const completedDate = isDone ? getCompletedDate(item.id) : null;
      const fullEstHours = totalEstHours || estHours;
      const li = document.createElement('li');
      li.className = `item-row${isDone ? ' is-done' : ''}`;
      if (completedDate) {
        const span = getItemLogSpan(item.id, completedDate, metrics.todayStart);
        li.title =
          span.minDate && toISODate(span.minDate) < toISODate(completedDate)
            ? `Worked ${formatDate(span.minDate)} – ${formatDate(completedDate)}`
            : `Completed ${formatDate(completedDate)}`;
      }

      const label = document.createElement('label');
      label.className = 'item-label';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'item-checkbox';
      checkbox.dataset.dailyItemId = item.id;
      checkbox.checked = isDone;
      checkbox.addEventListener('change', () => {
        undoStack.length = 0;
        setItemCompleted(item.id, checkbox.checked, true);
        saveState();
        renderAll();
        const nextBox =
          els.dailyList.querySelector(`input.item-checkbox[data-daily-item-id="${CSS.escape(item.id)}"]`) ||
          els.dailyList.querySelector('input.item-checkbox');
        if (nextBox) nextBox.focus({ preventScroll: true });
      });

      const titleSpan = document.createElement('span');
      titleSpan.className = 'item-title';
      titleSpan.textContent = item.title;

      const courseMeta = document.createElement('span');
      courseMeta.className = 'daily-item-meta';
      courseMeta.textContent = `(${courseTitle})`;

      label.append(checkbox, titleSpan, courseMeta);

      const right = document.createElement('div');
      right.className = 'item-right';

      if (item.type === 'project') {
        const badge = document.createElement('span');
        badge.className = 'badge-project';
        badge.textContent = 'Project';
        right.appendChild(badge);
      }

      if (completedDate) {
        right.appendChild(createDateControl(item, completedDate, fullEstHours, metrics.dailyHours, metrics.todayStart, 'daily'));
      } else if (!isDone) {
        const logControls = createInProgressLogControl(item, fullEstHours, estHours, metrics, 'daily');
        logControls.forEach((ctrl) => right.appendChild(ctrl));
      }

      const hoursSpan = document.createElement('span');
      hoursSpan.className = 'item-hours';
      if (!isDone && estHours > metrics.dailyHours * 1.15) {
        const daysNeeded = Math.ceil(estHours / metrics.dailyHours);
        hoursSpan.textContent = estHours < fullEstHours
          ? `~${formatHours(estHours)} left (${daysNeeded}d)`
          : `~${formatHours(estHours)} (${daysNeeded}d)`;
      } else if (!isDone && estHours < fullEstHours) {
        hoursSpan.textContent = `~${formatHours(estHours)} left`;
      } else {
        hoursSpan.textContent = `~${formatHours(fullEstHours)}`;
      }
      right.appendChild(hoursSpan);

      li.append(label, right);
      els.dailyList.appendChild(li);
    });

    if (metrics.goalReachedToday && metrics.uncheckedQueue.length > 0 && els.dailyList.parentElement) {
      const nextUp = metrics.uncheckedQueue[0];
      const hint = document.createElement('div');
      hint.className = 'daily-next-hint';

      const hintText = document.createElement('span');
      hintText.append('Next up tomorrow: ');
      const strong = document.createElement('strong');
      strong.textContent = nextUp.item.title;
      hintText.append(strong, ` (${nextUp.courseTitle} · ~${formatHours(nextUp.estHours)})`);

      const jumpBtn = document.createElement('button');
      jumpBtn.type = 'button';
      jumpBtn.className = 'text-btn';
      jumpBtn.textContent = 'Jump to item';
      jumpBtn.addEventListener('click', () => {
        state.openCourses[nextUp.courseId] = true;
        saveState();
        renderAll();
        const targetBox = els.curriculumList.querySelector(
          `input.item-checkbox[data-item-id="${CSS.escape(nextUp.item.id)}"]`
        );
        if (targetBox) {
          targetBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
          targetBox.focus({ preventScroll: true });
        }
      });

      hint.append(hintText, jumpBtn);
      els.dailyList.parentElement.insertBefore(hint, els.dailyFootnote);
    }

    els.dailyFootnote.textContent =
      `Schedule: ${metrics.weeklyHours}h/week ÷ ${metrics.daysPerWeek} day${metrics.daysPerWeek === 1 ? '' : 's'} = ` +
      `${formatHours(metrics.dailyHours)}/day · ~${metrics.studyDaysRemaining} study days left (${itemsRemaining} items remaining).`;
  }

  function buildAllActivityByDate(todayStart) {
    const hoursByDate = {};
    const seenIds = new Set();
    const factor = state.speedFactor;
    const todayISO = toISODate(todayStart);

    Object.values(TOP_COURSES).forEach((course) => {
      course.sections.forEach((sec) => {
        sec.items.forEach((item) => {
          if (seenIds.has(item.id)) return;
          seenIds.add(item.id);
          const estHours = item.hours * factor;
          const logs = state.itemLogs[item.id] || {};
          let loggedSum = 0;

          Object.entries(logs).forEach(([dateStr, hrs]) => {
            const d = parseLocalDate(dateStr);
            const val = Number(hrs);
            if (d && d <= todayStart && val > 0) {
              hoursByDate[dateStr] = (hoursByDate[dateStr] || 0) + val;
              loggedSum += val;
            }
          });

          if (state.completed[item.id]) {
            const completedDate = getCompletedDate(item.id);
            const unloggedRemainder = Math.max(0, estHours - loggedSum);
            if (completedDate && completedDate <= todayStart && unloggedRemainder > 0) {
              const iso = toISODate(completedDate);
              hoursByDate[iso] = (hoursByDate[iso] || 0) + unloggedRemainder;
            } else if (state.completedToday.ids[item.id] && unloggedRemainder > 0) {
              hoursByDate[todayISO] = (hoursByDate[todayISO] || 0) + unloggedRemainder;
            }
          }
        });
      });
    });

    return hoursByDate;
  }

  function computeActivityStats(hoursByDate, todayStart, daysPerWeek) {
    const activeDates = Object.keys(hoursByDate)
      .filter((d) => hoursByDate[d] > 0)
      .sort();

    let currentStreak = 0;
    let cursor = todayStart;
    if (!(hoursByDate[toISODate(cursor)] > 0)) {
      cursor = addDays(todayStart, -1);
    }
    while (hoursByDate[toISODate(cursor)] > 0) {
      currentStreak += 1;
      cursor = addDays(cursor, -1);
    }

    let bestStreak = 0;
    let run = 0;
    let prevDate = null;
    activeDates.forEach((iso) => {
      const dt = parseLocalDate(iso);
      if (!dt) return;
      if (prevDate && Math.round((dt - prevDate) / 86400000) === 1) {
        run += 1;
      } else {
        run = 1;
      }
      if (run > bestStreak) bestStreak = run;
      prevDate = dt;
    });

    let consistencyPct = 0;
    let consistencyDetail = 'No study days logged yet';
    if (activeDates.length > 0) {
      const earliestActive = parseLocalDate(activeDates[0]);
      const startParsed = parseLocalDate(state.startDate);
      let baseline = startParsed && startParsed <= todayStart ? startParsed : earliestActive;
      if (earliestActive < baseline) baseline = earliestActive;
      const totalSpanDays = Math.floor((todayStart - baseline) / 86400000) + 1;
      const expectedDays = Math.max(1, Math.round(totalSpanDays * (daysPerWeek / 7)));
      consistencyPct = Math.min(100, Math.round((activeDates.length / expectedDays) * 100));
      consistencyDetail = `Studied ${activeDates.length} day${activeDates.length === 1 ? '' : 's'} out of ~${expectedDays} scheduled since ${formatDate(baseline)}`;
    }

    return { currentStreak, bestStreak, consistencyPct, consistencyDetail };
  }

  function renderActivityHeatmap(metrics) {
    const todayStart = metrics.todayStart;
    const todayISO = toISODate(todayStart);
    const hoursByDate = buildAllActivityByDate(todayStart);
    const stats = computeActivityStats(hoursByDate, todayStart, metrics.daysPerWeek);

    els.activityTitle.textContent = state.activityTitle || 'the-odin-project-daily-task';

    const todayDone = !metrics.totalItems
      ? false
      : (metrics.goalReachedToday || (hoursByDate[todayISO] || 0) >= metrics.dailyHours - 0.01);
    els.activityTodayRing.classList.toggle('is-done', todayDone);
    els.activityTodayRing.textContent = todayDone ? '✓' : '';
    els.activityTodayRing.title = todayDone
      ? "Today's study goal reached!"
      : "Jump to Today's Daily Target";

    els.activityStreak.classList.toggle('is-active', stats.currentStreak > 0);
    els.activityStreak.textContent = stats.currentStreak > 0
      ? `${stats.currentStreak} day streak`
      : 'No streak';
    els.activityBest.textContent = `Best: ${stats.bestStreak}`;
    els.activityRate.textContent = `${stats.consistencyPct}%`;
    els.activityRate.title = stats.consistencyDetail;

    const currentWeekSunday = addDays(todayStart, -todayStart.getDay());
    const gridStart = addDays(currentWeekSunday, -52 * 7);
    const totalWeeks = 53;

    els.heatmapMonths.innerHTML = '';
    els.heatmapGrid.innerHTML = '';
    els.heatmapTooltip.hidden = true;

    let lastLabelCol = -4;
    for (let w = 0; w < totalWeeks; w += 1) {
      const monthCell = document.createElement('span');
      monthCell.className = 'heatmap-month-label';

      let monthLabel = '';
      for (let d = 0; d < 7; d += 1) {
        const cellDate = addDays(gridStart, w * 7 + d);
        if (cellDate > todayStart) continue;
        if (cellDate.getDate() === 1) {
          monthLabel = cellDate.toLocaleDateString(undefined, { month: 'short' });
          break;
        }
      }
      if (monthLabel && w - lastLabelCol >= 3) {
        monthCell.textContent = monthLabel;
        lastLabelCol = w;
      }
      els.heatmapMonths.appendChild(monthCell);

      for (let d = 0; d < 7; d += 1) {
        const cellDate = addDays(gridStart, w * 7 + d);
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'heatmap-cell';

        if (cellDate > todayStart) {
          cell.classList.add('is-empty-slot');
          cell.tabIndex = -1;
          cell.setAttribute('aria-hidden', 'true');
          els.heatmapGrid.appendChild(cell);
          continue;
        }

        const iso = toISODate(cellDate);
        const hrs = hoursByDate[iso] || 0;
        let level = 0;
        if (hrs > 0) {
          if (hrs >= metrics.dailyHours - 0.01) level = 3;
          else if (hrs >= metrics.dailyHours * 0.6) level = 2;
          else level = 1;
        }

        if (level > 0) cell.classList.add(`level-${level}`);
        if (iso === todayISO) cell.classList.add('is-today');

        cell.dataset.date = iso;
        const label = hrs > 0
          ? `${formatDate(cellDate)} · ${formatHours(hrs)}`
          : formatDate(cellDate);
        cell.setAttribute('aria-label', label);

        const showTooltip = () => {
          els.heatmapTooltip.textContent = label;
          els.heatmapTooltip.hidden = false;
          const leftPx = Math.max(46, Math.min(34 + w * 15 + 6, 34 + 52 * 15 - 38));
          const topPx = 20 + d * 15 - 6;
          els.heatmapTooltip.style.left = `${leftPx}px`;
          els.heatmapTooltip.style.top = `${topPx}px`;
        };

        const hideTooltip = () => {
          els.heatmapTooltip.hidden = true;
        };

        cell.addEventListener('mouseenter', showTooltip);
        cell.addEventListener('focus', showTooltip);
        cell.addEventListener('mouseleave', hideTooltip);
        cell.addEventListener('blur', hideTooltip);

        els.heatmapGrid.appendChild(cell);
      }
    }
  }

  function renderRoadmap(metrics) {
    els.roadmapList.innerHTML = '';

    metrics.courseStats.forEach((cs) => {
      const row = document.createElement('div');
      row.className = `roadmap-row${cs.isComplete ? ' is-complete' : ''}`;
      row.setAttribute('role', 'button');
      row.setAttribute('tabindex', '0');
      row.setAttribute('title', `Jump to ${cs.course.title}`);

      const nameWrap = document.createElement('div');
      nameWrap.className = 'roadmap-name';
      nameWrap.textContent = cs.course.title;
      const countSpan = document.createElement('span');
      countSpan.className = 'roadmap-count';
      countSpan.textContent = `${cs.doneItems} / ${cs.totalItems} completed`;
      nameWrap.appendChild(countSpan);

      const barWrap = document.createElement('div');
      barWrap.className = 'roadmap-bar-wrap';
      const bar = document.createElement('div');
      bar.className = 'roadmap-bar';
      const fill = document.createElement('div');
      fill.className = 'roadmap-bar-fill';
      fill.style.width = `${cs.percent}%`;
      bar.appendChild(fill);
      const pct = document.createElement('span');
      pct.className = 'roadmap-pct';
      pct.textContent = `${cs.percent}%`;
      barWrap.append(bar, pct);

      const hrs = document.createElement('div');
      hrs.className = 'roadmap-hours';
      hrs.textContent = cs.isComplete ? '0h left' : `${formatHours(cs.remainingHours)} left`;

      const dateEl = document.createElement('div');
      dateEl.className = 'roadmap-date';
      dateEl.textContent = cs.isComplete ? 'Completed' : formatDate(cs.projectedDate);

      row.append(nameWrap, barWrap, hrs, dateEl);

      const jumpToCourse = () => {
        state.openCourses[cs.course.id] = true;
        saveState();
        renderAll();
        const target = document.getElementById(`course-${cs.course.id}`);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      row.addEventListener('click', jumpToCourse);
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          jumpToCourse();
        }
      });

      els.roadmapList.appendChild(row);
    });
  }

  function matchesFilter(item, section, course) {
    const isDone = Boolean(state.completed[item.id]);
    if (activeFilter === 'remaining' && isDone) return false;
    if (activeFilter === 'done' && !isDone) return false;
    if (activeFilter === 'projects' && item.type !== 'project') return false;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        section.title.toLowerCase().includes(q) ||
        course.title.toLowerCase().includes(q)
      );
    }
    return true;
  }

  function renderChecklist(metrics) {
    els.curriculumList.innerHTML = '';
    let visibleCourseCount = 0;
    const isSearchingOrFiltering = Boolean(searchQuery) || activeFilter !== 'all';

    metrics.courseStats.forEach((cs) => {
      const { course } = cs;
      const filteredSections = course.sections
        .map((sec) => ({
          section: sec,
          items: sec.items.filter((item) => matchesFilter(item, sec, course))
        }))
        .filter((entry) => entry.items.length > 0);

      if (filteredSections.length === 0) return;
      visibleCourseCount += 1;

      const isOpen = isSearchingOrFiltering ? true : Boolean(state.openCourses[course.id]);

      const courseBlock = document.createElement('div');
      courseBlock.className = `course-block${isOpen ? ' is-open' : ''}${cs.isComplete ? ' is-complete' : ''}`;
      courseBlock.id = `course-${course.id}`;

      const header = document.createElement('div');
      header.className = 'course-header';

      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'course-toggle';
      toggleBtn.setAttribute('aria-expanded', String(isOpen));

      const titleWrap = document.createElement('span');
      titleWrap.className = 'course-title-wrap';
      const chevron = document.createElement('span');
      chevron.className = 'chevron';
      chevron.textContent = '▶';
      const title = document.createElement('span');
      title.className = 'course-title';
      title.textContent = course.title;
      titleWrap.append(chevron, title);

      const meta = document.createElement('span');
      meta.className = 'course-meta';
      meta.textContent = `${cs.doneItems}/${cs.totalItems} · ${cs.isComplete ? 'Done' : `${formatHours(cs.remainingHours)} left`
        }`;

      toggleBtn.append(titleWrap, meta);
      toggleBtn.addEventListener('click', () => {
        state.openCourses[course.id] = !state.openCourses[course.id];
        saveState();
        renderAll();
      });

      const extLink = document.createElement('a');
      extLink.className = 'course-link';
      extLink.href = getCourseUrl(course);
      extLink.target = '_blank';
      extLink.rel = 'noopener noreferrer';
      extLink.textContent = 'Open on TOP ↗';

      header.append(toggleBtn, extLink);

      const body = document.createElement('div');
      body.className = 'course-body';

      filteredSections.forEach(({ section, items }) => {
        const secEl = document.createElement('div');
        secEl.className = 'module-section';

        const secTotal = section.items.length;
        const secDone = section.items.filter((i) => state.completed[i.id]).length;
        const allSecDone = secDone === secTotal;

        const secHeader = document.createElement('div');
        secHeader.className = 'module-header';

        const secTitle = document.createElement('span');
        secTitle.className = 'module-title';
        secTitle.textContent = section.title;

        const secActions = document.createElement('div');
        secActions.className = 'module-actions';

        const secCount = document.createElement('span');
        secCount.textContent = `${secDone}/${secTotal}`;

        secActions.append(secCount);

        if (!isSearchingOrFiltering) {
          const latestUndo = undoStack[undoStack.length - 1];
          if (latestUndo && latestUndo.sectionId === section.id) {
            const inlineUndoBtn = document.createElement('button');
            inlineUndoBtn.type = 'button';
            inlineUndoBtn.className = 'section-toggle-btn';
            inlineUndoBtn.textContent = 'Undo';
            inlineUndoBtn.addEventListener('click', applyUndo);
            secActions.append(inlineUndoBtn);
          }

          const secToggleBtn = document.createElement('button');
          secToggleBtn.type = 'button';
          secToggleBtn.className = 'section-toggle-btn';
          secToggleBtn.textContent = allSecDone ? 'Uncheck section' : 'Check section';
          secToggleBtn.addEventListener('click', () => {
            if (allSecDone) {
              const ok = confirm(`Uncheck all ${secTotal} items in "${section.title}"?`);
              if (!ok) return;
              pushUndoSnapshot(
                `Unchecked "${section.title}" (was ${secDone}/${secTotal}).`,
                section.id
              );
            } else {
              pushUndoSnapshot(
                `Checked all in "${section.title}" (was ${secDone}/${secTotal}).`,
                section.id
              );
            }
            section.items.forEach((item) => {
              setItemCompleted(item.id, !allSecDone, false);
            });
            saveState();
            renderAll();
          });
          secActions.append(secToggleBtn);
        }

        secHeader.append(secTitle, secActions);

        const ul = document.createElement('ul');
        ul.className = 'item-list';

        items.forEach((item) => {
          const isDone = Boolean(state.completed[item.id]);
          const completedDate = isDone ? getCompletedDate(item.id) : null;
          const estHours = item.hours * state.speedFactor;
          const span = getItemLogSpan(item.id, completedDate, metrics.todayStart);
          const itemRemainingHours = isDone ? 0 : Math.max(0, estHours - Math.min(estHours, span.loggedSum));

          const li = document.createElement('li');
          li.className = `item-row${isDone ? ' is-done' : ''}`;
          if (completedDate) {
            li.title =
              span.minDate && toISODate(span.minDate) < toISODate(completedDate)
                ? `Worked ${formatDate(span.minDate)} – ${formatDate(completedDate)}`
                : `Completed ${formatDate(completedDate)}`;
          }

          const label = document.createElement('label');
          label.className = 'item-label';

          const checkbox = document.createElement('input');
          checkbox.type = 'checkbox';
          checkbox.className = 'item-checkbox';
          checkbox.dataset.itemId = item.id;
          checkbox.checked = isDone;
          checkbox.addEventListener('change', () => {
            undoStack.length = 0;
            setItemCompleted(item.id, checkbox.checked, true);
            saveState();
            renderAll();
            const nextBox = els.curriculumList.querySelector(
              `input.item-checkbox[data-item-id="${CSS.escape(item.id)}"]`
            );
            if (nextBox) nextBox.focus({ preventScroll: true });
          });

          const itemTitle = document.createElement('span');
          itemTitle.className = 'item-title';
          itemTitle.textContent = item.title;

          label.append(checkbox, itemTitle);

          const right = document.createElement('div');
          right.className = 'item-right';

          if (!isDone && metrics.todayTargetIds.has(item.id)) {
            const todayBadge = document.createElement('span');
            todayBadge.className = 'badge-today';
            todayBadge.textContent = 'Today';
            right.appendChild(todayBadge);
          }

          if (item.type === 'project') {
            const badge = document.createElement('span');
            badge.className = 'badge-project';
            badge.textContent = 'Project';
            right.appendChild(badge);
          }

          if (completedDate) {
            right.appendChild(createDateControl(item, completedDate, estHours, metrics.dailyHours, metrics.todayStart, 'list'));
          } else if (!isDone && span.loggedSum > 0) {
            const logControls = createInProgressLogControl(item, estHours, itemRemainingHours, metrics, 'list');
            logControls.forEach((ctrl) => right.appendChild(ctrl));
          }

          const hoursSpan = document.createElement('span');
          hoursSpan.className = 'item-hours';
          hoursSpan.textContent = !isDone && span.loggedSum > 0
            ? `~${formatHours(itemRemainingHours)} left`
            : `~${formatHours(estHours)}`;
          right.appendChild(hoursSpan);

          li.append(label, right);
          ul.appendChild(li);
        });

        secEl.append(secHeader, ul);
        body.appendChild(secEl);
      });

      courseBlock.append(header, body);
      els.curriculumList.appendChild(courseBlock);
    });

    els.emptyState.hidden = visibleCourseCount > 0;
  }

  function syncControls(courses) {
    els.pathSelect.value = state.pathId;
    if (document.activeElement !== els.hoursPerWeek) {
      els.hoursPerWeek.value = state.hoursPerWeek;
    }
    els.daysPerWeek.value = String(state.daysPerWeek);
    els.speedFactor.value = String(state.speedFactor);
    if (document.activeElement !== els.startDate) {
      els.startDate.value = state.startDate;
    }

    els.presetButtons.forEach((btn) => {
      const val = Number(btn.dataset.hours);
      btn.classList.toggle('active', val === Number(state.hoursPerWeek));
    });

    els.filterButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.filter === activeFilter);
    });

    const anyClosed = courses.some((c) => !state.openCourses[c.id]);
    els.toggleExpandAll.textContent = anyClosed ? 'Expand all' : 'Collapse all';

    const latestUndo = undoStack[undoStack.length - 1];
    if (latestUndo) {
      els.undoBanner.hidden = false;
      els.undoBannerText.textContent = latestUndo.label;
    } else {
      els.undoBanner.hidden = true;
      els.undoBannerText.textContent = '';
    }
  }

  function renderAll() {
    const courses = getActiveCourses();
    ensureDefaultOpenCourses(courses);
    const metrics = computeMetrics(courses);
    syncControls(courses);
    renderSummary(metrics);
    renderDailyTarget(metrics);
    renderActivityHeatmap(metrics);
    renderRoadmap(metrics);
    renderChecklist(metrics);
  }

  // Event listeners
  els.pathSelect.addEventListener('change', () => {
    state.pathId = els.pathSelect.value;
    state.openCourses = null;
    saveState();
    renderAll();
  });

  els.hoursPerWeek.addEventListener('input', () => {
    const val = parseFloat(els.hoursPerWeek.value);
    if (!Number.isNaN(val) && val >= 0.5) {
      state.hoursPerWeek = Math.min(80, val);
      saveState();
      renderAll();
    }
  });

  els.hoursPerWeek.addEventListener('blur', () => {
    const val = parseFloat(els.hoursPerWeek.value);
    if (Number.isNaN(val) || val <= 0) {
      els.hoursPerWeek.value = state.hoursPerWeek;
    } else {
      state.hoursPerWeek = Math.min(80, Math.max(0.5, val));
      els.hoursPerWeek.value = state.hoursPerWeek;
      saveState();
      renderAll();
    }
  });

  els.presetButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.hoursPerWeek = Number(btn.dataset.hours);
      saveState();
      renderAll();
    });
  });

  els.daysPerWeek.addEventListener('change', () => {
    const days = Number(els.daysPerWeek.value);
    if (days >= 1 && days <= 7) {
      state.daysPerWeek = days;
      saveState();
      renderAll();
    }
  });

  els.speedFactor.addEventListener('change', () => {
    state.speedFactor = Number(els.speedFactor.value) || 1;
    saveState();
    renderAll();
  });

  function handleStartDateUpdate() {
    const val = els.startDate.value;
    if (val === '' && !els.startDate.validity?.badInput) {
      if (state.startDate !== '') {
        state.startDate = '';
        saveState();
        renderAll();
      }
      return;
    }
    if (parseLocalDate(val)) {
      state.startDate = val;
      saveState();
      renderAll();
    }
  }

  els.startDate.addEventListener('input', handleStartDateUpdate);
  els.startDate.addEventListener('change', handleStartDateUpdate);

  els.startDate.addEventListener('blur', () => {
    if (els.startDate.validity?.badInput) {
      els.startDate.value = state.startDate;
    } else if (els.startDate.value === '' && state.startDate !== '') {
      state.startDate = '';
      saveState();
      renderAll();
    }
  });

  els.searchInput.addEventListener('input', () => {
    searchQuery = els.searchInput.value.trim();
    renderAll();
  });

  els.filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      renderAll();
    });
  });

  els.toggleExpandAll.addEventListener('click', () => {
    const courses = getActiveCourses();
    const anyClosed = courses.some((c) => !state.openCourses[c.id]);
    courses.forEach((c) => {
      state.openCourses[c.id] = anyClosed;
    });
    saveState();
    renderAll();
  });

  els.exportBtn.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `odin-project-progress-${getTodayISO()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  els.importInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        const isPlainObject = imported && typeof imported === 'object' && !Array.isArray(imported);
        const hasTrackerKeys =
          isPlainObject &&
          (typeof imported.completed === 'object' || typeof imported.pathId === 'string');
        if (!hasTrackerKeys) throw new Error('Invalid backup format');
        localStorage.setItem(STORAGE_KEY, JSON.stringify(imported));
        state = loadState();
        undoStack.length = 0;
        editingDateTarget = null;
        renderAll();
      } catch {
        alert('Could not import backup. Please choose a valid JSON file exported from this tracker.');
      } finally {
        els.importInput.value = '';
      }
    };
    reader.readAsText(file);
  });

  els.undoActionBtn.addEventListener('click', applyUndo);

  els.activityTodayRing.addEventListener('click', () => {
    const dailyCard = document.querySelector('.daily-card');
    if (dailyCard) dailyCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  els.activityEditTitleBtn.addEventListener('click', () => {
    const next = prompt('Rename activity card:', state.activityTitle || 'the-odin-project-daily-task');
    if (next === null) return;
    const trimmed = next.trim().slice(0, 60);
    if (!trimmed) return;
    state.activityTitle = trimmed;
    saveState();
    renderAll();
  });

  els.undoDismissBtn.addEventListener('click', () => {
    undoStack.length = 0;
    renderAll();
  });

  els.clearTodayBtn.addEventListener('click', () => {
    ensureTodayBucket();
    const today = getTodayISO();
    Object.keys(state.completedToday.ids).forEach((id) => {
      if (state.completed[id] === today) {
        state.completed[id] = true;
      }
    });
    Object.keys(state.itemLogs).forEach((id) => {
      if (state.itemLogs[id] && state.itemLogs[id][today]) {
        delete state.itemLogs[id][today];
        if (Object.keys(state.itemLogs[id]).length === 0) {
          delete state.itemLogs[id];
        }
      }
    });
    state.completedToday.ids = {};
    editingDateTarget = null;
    saveState();
    renderAll();
  });

  els.resetBtn.addEventListener('click', () => {
    if (!confirm('Reset all checked lessons and projects?')) return;
    pushUndoSnapshot('Reset all progress.');
    state.completed = {};
    state.itemLogs = {};
    state.completedToday = { date: getTodayISO(), ids: {} };
    state.openCourses = null;
    editingDateTarget = null;
    saveState();
    renderAll();
  });

  renderAll();
})();
