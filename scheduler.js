/* ==========================================================================
   scheduler.js – Dynamic Priority, Hours Account & Schedule Engine + i18n
   ========================================================================== */

const LANG_STORAGE_KEY = 'uni_smart_planner_lang_v1';

const I18N = {
  en: {
    appTitle: 'Uni Smart Planner',
    appSubtitle: 'Dynamic Study & Schedule Planner',
    // Navigation & Topbar
    navSchedule: 'Schedule',
    navSubjects: 'Modules',
    navSettings: 'Settings & Account',
    btnRecalc: 'Recalculate schedule from now',
    btnToggleTheme: 'Toggle dark / light mode',
    btnNewEntry: 'Create new (Task, Lecture, Exam, Event)',
    btnNewSubject: 'Add new module',
    btnNewShort: 'New',
    themeDark: 'Dark',
    themeLight: 'Light',
    // Weekdays & Dates
    wdFull1: 'Monday', wdFull2: 'Tuesday', wdFull3: 'Wednesday', wdFull4: 'Thursday',
    wdFull5: 'Friday', wdFull6: 'Saturday', wdFull7: 'Sunday',
    wdShort1: 'Mon', wdShort2: 'Tue', wdShort3: 'Wed', wdShort4: 'Thu',
    wdShort5: 'Fri', wdShort6: 'Sat', wdShort7: 'Sun',
    weekPrefix: 'W',
    today: 'Today',
    tomorrow: 'Tomorrow',
    inDays: 'in {n}d',
    inDaysLong: 'in {n} days',
    daysAgo: '{n}d ago',
    prevWeek: 'Previous week (Mon–Sun)',
    nextWeek: 'Next week (Mon–Sun)',
    jumpToday: 'Jump to current week',
    jumpDate: 'Jump to any date',
    allDay: 'All day',
    // Calendar blocks & tooltips
    dayOff: 'Day off',
    freeDay: 'Day off',
    freeTime: 'Free time',
    freeDaySubtitle: 'Study blocks disabled for today',
    allDayBlocked: 'All-day event',
    allDayBlockedSub: 'All-day event – no study blocks',
    crunchFlag: '≤23h',
    daySettingsTitle: 'Day settings (Day off, daily cap, lunch)',
    skippedRestoreTitle: 'Skipped lecture – click to restore',
    studyBlockTooltip: '{title} ({subject}) – drag to move, drag edge to resize, click for details',
    lectureBlockTooltip: '{title} ({subject}) – click for options',
    testBlockTooltip: '{title} – click to edit',
    eventBlockTooltip: '{title} – click to edit, drag edge to resize',
    freeBlockTooltip: '{title} – click to edit or delete, drag edge to resize',
    markDone: 'Mark task as completed',
    markAttended: 'Mark as attended',
    unmarkAttended: 'Undo attendance',
    transit: 'Transit',
    transitBefore: 'Before {title}',
    transitAfter: 'After {title}',
    transitBetween: 'Between {a} & {b}',
    transitTooltip: 'Transit ({min} min) – click to adjust',
    breakShort: 'Break',
    breakTitle: 'Break ({min} min)',
    breakTooltip: 'Break ({min} min) – click to adjust',
    lunchBreak: 'Lunch Break',
    dinnerBreak: 'Dinner Break',
    lunchShort: 'Lunch',
    dinnerShort: 'Dinner',
    mealTooltip: '{title} ({min} min) – click to adjust',
    clickToEdit: 'Click to edit',
    // Types & Labels
    typeTask: 'Task',
    typeLecture: 'Lecture',
    typeExam: 'Exam',
    typeBonusTest: 'Test',
    typeBonusTestFull: 'Test',
    typeAssignment: 'Assignment',
    typeEvent: 'Event',
    typeFreeTime: 'Free Time',
    typeTestExamTab: 'Exam / Test',
    typeEventFreeTab: 'Event / Free',
    badgeExam: 'EXAM',
    badgeBonus: 'TEST',
    badgeAssignment: 'ASSIGNMENT',
    badgeTask: 'TASK',
    prepPrefix: 'Prep',
    workPrefix: 'Work',
    deadlinePrefix: 'Due',
    onlineLecture: 'Online lecture',
    onlineNoTransit: 'no transit',
    lectureDefault: 'Lecture',
    eventDefault: 'Event',
    freeBlockSub: 'Blocked free time – no tasks scheduled here',
    subjectFallback: 'Module',
    noSubject: 'No module',
    // Priority & Scheduler reasons
    noSubjectsHint: 'No modules yet – add them under Modules',
    prioTooltipBoost: '{day} · Priority #{rank} · Score: {total} (Base {base} + Boost +{boost}: {reasons})',
    prioTooltipBase: '{day} · Base Priority #{rank} (Score: {total})',
    reasonItem: '{label} "{title}" {when}',
    deferredUntil: 'Postponed until {date}',
    deferredLead: 'Starts {days} days before {kind} (from {date})',
    examPassed: 'Exam date already passed',
    // Relevance labels
    rel1: '1 – Very low',
    rel2: '2 – Low',
    rel3: '3 – Normal',
    rel4: '4 – Important',
    rel5: '5 – Very important',
    relShort: 'Prio {n}/5',
    // Welcome / Empty states
    welcomeTitle: 'Welcome to Uni Smart Planner',
    welcomeSub: 'Add your modules under Modules, or click directly in the calendar to create entries.',
    welcomeBtn: 'Add Modules',
    emptySubjects: 'No modules yet – click + in the top bar to add your first module.',
    emptySubjectItems: 'No upcoming exams, tests, or open tasks',
    // Modules Split-View
    groupExams: 'Exams',
    groupTestsSubs: 'Tests & Assignments',
    groupOpenTasks: 'Open Tasks',
    hoursAccount: 'Workload',
    hoursGoalInfo: 'Target: {cp} CP × {perCp}h',
    hoursBreakdown: '{lec}h lectures · {task}h tasks',
    hoursUnit: 'h',
    duePrefix: 'Due {date}',
    btnMoveUp: 'Up',
    btnMoveDown: 'Down',
    btnEdit: 'Edit',
    btnDelete: 'Delete',
    btnNewForSubject: 'New',
    titleNewForSubject: 'Create task, exam, test, or lecture for this module',
    // Common Form & Modal labels
    cancel: 'Cancel',
    save: 'Save',
    saveChanges: 'Save Changes',
    create: 'Create',
    close: 'Close',
    title: 'Title',
    name: 'Name',
    subject: 'Module',
    effortMin: 'Effort (minutes)',
    relevance: 'Priority / Relevance (1–5)',
    difficulty: 'Difficulty (1–5)',
    dueDateOpt: 'Deadline (optional)',
    linkedTestOpt: 'Linked Exam / Test (optional)',
    generalTaskOpt: '– General task –',
    waitLeadWindow: 'Wait until exam prep window before scheduling',
    date: 'Date',
    dateFrom: 'Start Date',
    dateTo: 'End Date',
    startTime: 'Start Time',
    endTime: 'End Time',
    time: 'Time',
    startOrDueTime: 'Start / Due Time',
    weekday: 'Weekday',
    weekdayWeekly: 'Weekday (weekly)',
    roomOpt: 'Room / Location (optional)',
    roomPlaceholder: 'Room or Online',
    onlineCheck: 'Online session (no transit time)',
    transitBeforeLbl: 'Transit BEFORE (min)',
    transitAfterLbl: 'Transit AFTER (min)',
    allDayCheck: 'All day',
    allDayEventOnly: 'All day (Event only)',
    noTransitCheck: 'No transit time',
    durationOnSite: 'Duration (min)',
    prepHours: 'Prep Effort (hours)',
    prepHoursOpen: 'Remaining Prep Effort (hours)',
    leadDays: 'Lead Time (days before)',
    kind: 'Type',
    color: 'Color',
    cpLabel: 'Credit Points (CP)',
    cpLabelWithHours: 'Credit Points (CP · 1 CP = {h}h)',
    // Modals: Task
    modalEditTask: 'Edit Task',
    workedMin: 'Completed (min)',
    remainingMin: 'Remaining (min)',
    btnBlockDone: 'Complete block ({min}m)',
    btnQuickWork: '+{min}m worked',
    btnQuickAddRem: '+{min}m remaining',
    pinSectionTitle: 'Pinned Time Slot',
    btnUnpin: 'Unpin',
    pinDate: 'Date',
    pinStart: 'Start Time',
    pinHint: 'Leave empty for automatic scheduling. Set date & time to pin this task.',
    btnTomorrow: 'Tomorrow',
    btnNextWeek: 'Next Week',
    btnKeepSlotFree: 'Block as Free Time',
    btnDeleteTask: 'Delete Task',
    // Modals: Lecture
    quickActionsFor: 'Quick actions for {date}',
    btnMarkAttendedHrs: 'Mark Attended (+{hrs}h)',
    btnUndoAttendedHrs: 'Undo Attendance (-{hrs}h)',
    btnSkipToday: 'Skip Today',
    btnDeleteLecture: 'Delete Lecture',
    // Modals: Test / Event / Freeblock / Module / Create
    modalEditTest: 'Edit Exam / Test / Assignment',
    modalEditEvent: 'Edit Event',
    modalFreeBlock: 'Free Time ({date})',
    btnRemoveFreeBlock: 'Remove Free Block',
    modalCreate: 'Create New',
    modalCreateSubject: 'New Module',
    modalEditSubject: 'Edit Module',
    btnCreateSubject: 'Add Module',
    needSubjectTask: 'Please add a module under Modules first to create tasks.',
    needSubjectLecture: 'Please add a module under Modules first to add lectures.',
    needSubjectTest: 'Please add a module under Modules first to add exams or tests.',
    pinToSlotCheck: 'Pin to this time slot',
    freeTimeNoTransitOpt: 'Free Time (no transit)',
    eventKindOpt: 'Event',
    phTask: 'e.g. Problem Set 5',
    phLecture: 'e.g. Lecture / Tutorial',
    phTest: 'e.g. Calculus Exam',
    phEvent: 'e.g. Gym, Doctor, Free time',
    phSubject: 'e.g. Linear Algebra',
    // Modals: Buffer, Break, Day, Progress
    modalTransit: 'Adjust Transit ({date})',
    modalTransitDesc: 'Set transit to 0 minutes if you stay on campus or attend online so study blocks can be scheduled immediately.',
    transitDurLbl: 'Transit duration (minutes, 0 = none)',
    btnZeroTransit: '0 min (None)',
    applyLectureWeekly: 'Apply permanently to this weekly lecture',
    modalBreak: 'Adjust Break ({date})',
    breakDurLbl: 'Break duration (minutes, 0 = skip)',
    btnZeroBreak: '0 min (Skip)',
    applyDayBreaks: 'Apply to all breaks on this day',
    modalDay: 'Customize Day: {date}',
    dayFreeBlockHead: 'Block Free Time',
    quickMorning: 'Morning (08:30–13:00)',
    quickAfternoon: 'Afternoon (13:00–17:30)',
    quickEvening: 'Evening (17:00–20:30)',
    morningTitle: 'Morning free',
    afternoonTitle: 'Afternoon free',
    eveningTitle: 'Evening free',
    noteOpt: 'Note (optional)',
    btnAddFreeBlock: 'Block Time',
    dayOffCheck: 'Keep entire day free (0 min study)',
    maxStudyLbl: 'Max study time today in min (empty = default {def} min / {fmt})',
    maxStudyPh: 'Default ({def} min)',
    onlyHrs: '{h}h ({m}m)',
    defaultLbl: 'Default ({fmt})',
    lunchTodayLbl: 'Lunch break today (min, 0 = none)',
    lunchFixedLbl: 'Fixed lunch start (optional)',
    btnResetDay: 'Reset Day',
    btnSaveDay: 'Save Day Settings',
    modalProgress: 'Log Progress & Remaining Time',
    progressMeta: 'Task: {title} ({subject}) · Logged: {worked} · Remaining: {rem}',
    justWorkedLbl: 'Minutes worked just now (credited to module)',
    remNowLbl: 'Minutes still remaining',
    btnSaveRecalc: 'Save & Recalculate',
    // Settings & Account
    settingsLangTitle: 'Language',
    settingsLangDesc: 'Choose the display language for the entire application.',
    settingsScheduleTitle: 'Schedule, Breaks & Credit Points',
    hoursPerCpLbl: 'Hours per 1 CP (Default: 30)',
    examLeadLbl: 'Exam Prep Lead Time (days)',
    bonusLeadLbl: 'Test / Assignment Lead Time (days)',
    dayStartLbl: 'Normal Day Start',
    dayEndLbl: 'Normal Day End',
    crunchEndLbl: 'Exam Crunch Cutoff',
    maxDailyStudyLbl: 'Max Daily Study (min)',
    maxBlockMinLbl: 'Max Study Block Length (min)',
    minBreakLbl: 'Short Break Between Blocks (min)',
    longBreakLbl: 'Long Break After 2 Blocks (min)',
    transitDefaultLbl: 'Default Transit Time (min)',
    lunchDefaultLbl: 'Default Lunch Break (min)',
    dinnerDefaultLbl: 'Default Dinner Break (min)',
    horizonLbl: 'Planning Horizon (days)',
    btnSaveSettings: 'Save Settings & Recalculate',
    accountTitle: 'Account & Sync',
    btnLogout: 'Sign Out',
    signedInAs: 'Signed in as:',
    syncStatus: 'Sync:',
    syncServerActive: 'Netlify Server Sync active (auto-sync across devices)',
    syncLocalMode: 'Local / users.json mode',
    btnExportUsers: 'Download users.json',
    btnExportJson: 'Export Backup',
    btnImportJson: 'Import Backup',
    savedAccountsTitle: 'Saved Accounts ({n})',
    noAccounts: 'No accounts found.',
    btnDeleteAccount: 'Delete Account',
    btnResetAll: 'Clear All Data of Current Account',
    sourceLocal: 'Local / users.json',
    sourceServer: 'Netlify Server',
    cloudSaved: 'Synced',
    cloudActive: 'Server Sync',
    // Login
    loginSub: 'Sign in or create a new account',
    loginDesc: 'Enter your username and password. Existing accounts will be signed in; new usernames are created automatically.',
    username: 'Username',
    password: 'Password',
    btnLogin: 'Sign In / Open Account',
    errWrongPassword: 'Incorrect password for this username.',
    errLoginFailed: 'Sign in failed.',
    // Confirm dialogs
    confirmDeleteAccount: 'Permanently delete account "{user}"?',
    confirmResetAll: 'Reset all schedule data for this account?',
    // Toasts
    toastDarkOn: 'Dark mode enabled',
    toastLightOn: 'Light mode enabled',
    toastLoggedOut: 'Signed out.',
    toastAccountDeleted: 'Account "{user}" deleted.',
    toastUsersExported: 'users.json downloaded.',
    toastBackupExported: 'Backup file downloaded.',
    toastBackupImported: 'Backup imported successfully.',
    toastInvalidJson: 'Invalid JSON file.',
    toastRecalc: 'Schedule recalculated from now.',
    toastSignedIn: 'Signed in as {user}',
    toastDayReset: 'Day overrides for {date} reset.',
    toastTaskDone: '"{title}" completed (+{dur} logged to {subject}).',
    toastTaskPostponed: '"{title}" postponed until {date}.',
    toastTaskNextWeek: '"{title}" moved to next week (from {date}).',
    toastTaskUnpinned: 'Unpinned "{title}" – returned to automatic scheduling.',
    toastTaskDeleted: 'Task deleted and schedule updated.',
    toastTaskUpdated: 'Task "{title}" updated.',
    toastTaskPinnedSave: 'Task "{title}" pinned to {date}, {time}.',
    toastTaskCreated: 'Task "{title}" created.',
    toastTaskCreatedPinned: 'Task "{title}" created and pinned.',
    toastTaskDragged: '"{title}" scheduled from {date}, {time}.',
    toastTaskResized: '"{title}" resized to {dur} (remaining: {rem}).',
    toastEventResized: 'Event "{title}" resized to {start}–{end}.',
    toastFreeResized: 'Free time resized to {start}–{end}.',
    toastSlotKeptFree: '{start}–{end} blocked as free time.',
    toastFreeUpdated: 'Free time updated.',
    toastFreeRemoved: 'Free time block removed.',
    toastFreeCreated: 'Free time "{title}" created.',
    toastLecAttended: 'Lecture attended (+{dur} logged to {subject}).',
    toastLecUnattended: 'Lecture attendance removed.',
    toastLecSkipped: 'Lecture skipped for this day – free time rescheduled.',
    toastLecRestored: 'Lecture restored to schedule.',
    toastLecCreated: 'Lecture "{title}" created.',
    toastLecUpdated: 'Lecture "{title}" updated.',
    toastLecDeleted: 'Lecture removed.',
    toastTestCreated: '"{title}" added.',
    toastTestUpdated: '"{title}" updated.',
    toastTestDeleted: 'Entry removed and priorities recalculated.',
    toastEventCreated: 'Event "{title}" added.',
    toastEventUpdated: 'Event "{title}" updated.',
    toastEventDeleted: 'Event removed.',
    toastSubjCreated: 'Module "{name}" created.',
    toastSubjUpdated: 'Module "{name}" updated.',
    toastSubjDeleted: 'Module deleted.',
    toastSubjRankChanged: 'Module priority order updated.',
    toastSettingsSaved: 'Settings saved and schedule recalculated.',
    toastTransitDeleted: 'Transit time removed.',
    toastTransitSet: 'Transit time set to {min} min.',
    toastBreakDeleted: 'Break removed.',
    toastBreakSet: 'Break set to {min} min.',
    toastDaySaved: 'Day settings for {date} saved.',
    toastDayOff: '{date} marked as day off.',
    toastDayOn: '{date} restored to normal scheduling.',
    toastProgressSaved: 'Saved. Remaining: {rem}.',
    toastProgressSavedWorked: 'Saved (+{min}m logged to {subject}). Remaining: {rem}.',
    toastLangChanged: 'Language switched to English.',
    toastResetAll: 'All data cleared.',
    // Validation toasts
    valNeedName: 'Please enter a module name.',
    valNeedTitle: 'Please enter a title.',
    valNeedSubject: 'Please create a module first.',
    valEndAfterStart: 'End time must be after start time.'
  },
  de: {
    appTitle: 'Uni Smart-Planer',
    appSubtitle: 'Dynamischer Lern- & Terminplan',
    // Navigation & Topbar
    navSchedule: 'Wochenplan',
    navSubjects: 'Module',
    navSettings: 'Einstellungen & Account',
    btnRecalc: 'Plan ab jetzt neu berechnen',
    btnToggleTheme: 'Zwischen Darkmode und Lightmode wechseln',
    btnNewEntry: 'Neu erstellen (Aufgabe, Vorlesung, Klausur, Termin)',
    btnNewSubject: 'Neues Modul anlegen',
    btnNewShort: 'Neu',
    themeDark: 'Dark',
    themeLight: 'Light',
    // Weekdays & Dates
    wdFull1: 'Montag', wdFull2: 'Dienstag', wdFull3: 'Mittwoch', wdFull4: 'Donnerstag',
    wdFull5: 'Freitag', wdFull6: 'Samstag', wdFull7: 'Sonntag',
    wdShort1: 'Mo', wdShort2: 'Di', wdShort3: 'Mi', wdShort4: 'Do',
    wdShort5: 'Fr', wdShort6: 'Sa', wdShort7: 'So',
    weekPrefix: 'KW ',
    today: 'Heute',
    tomorrow: 'Morgen',
    inDays: 'in {n} T.',
    inDaysLong: 'in {n} Tagen',
    daysAgo: 'vor {n} T.',
    prevWeek: 'Vorherige Woche (Mo–So)',
    nextWeek: 'Nächste Woche (Mo–So)',
    jumpToday: 'Zur aktuellen Woche springen',
    jumpDate: 'Zu beliebigem Datum springen',
    allDay: 'Ganztägig',
    // Calendar blocks & tooltips
    dayOff: 'Frei',
    freeDay: 'Freier Tag',
    freeTime: 'Freizeit',
    freeDaySubtitle: 'Keine Lernblöcke an diesem Tag',
    allDayBlocked: 'Ganztägiger Termin',
    allDayBlockedSub: 'Ganztägig blockiert – keine Lernblöcke',
    crunchFlag: '≤23h',
    daySettingsTitle: 'Tag anpassen (Tag frei, Pensum, Mittagspause)',
    skippedRestoreTitle: 'Vorlesung gestrichen – klicken zum Wiederherstellen',
    studyBlockTooltip: '{title} ({subject}) – ziehen zum Verschieben, Rand ziehen für Dauer, klicken für Details',
    lectureBlockTooltip: '{title} ({subject}) – klicken für Optionen',
    testBlockTooltip: '{title} – klicken zum Bearbeiten',
    eventBlockTooltip: '{title} – klicken zum Bearbeiten, Rand ziehen für Dauer',
    freeBlockTooltip: '{title} – klicken zum Bearbeiten/Löschen, Rand ziehen für Dauer',
    markDone: 'Aufgabe als erledigt abhaken',
    markAttended: 'Als besucht markieren',
    unmarkAttended: 'Besuch zurücknehmen',
    transit: 'Wegzeit',
    transitBefore: 'Vor {title}',
    transitAfter: 'Nach {title}',
    transitBetween: 'Zwischen {a} & {b}',
    transitTooltip: 'Wegzeit ({min} Min.) – klicken zum Anpassen',
    breakShort: 'Pause',
    breakTitle: 'Pause ({min} Min.)',
    breakTooltip: 'Pause ({min} Min.) – klicken zum Anpassen',
    lunchBreak: 'Mittagspause',
    dinnerBreak: 'Abendpause',
    lunchShort: 'Mittag',
    dinnerShort: 'Abend',
    mealTooltip: '{title} ({min} Min.) – klicken zum Anpassen',
    clickToEdit: 'Klicken zum Bearbeiten',
    // Types & Labels
    typeTask: 'Aufgabe',
    typeLecture: 'Vorlesung',
    typeExam: 'Klausur',
    typeBonusTest: 'Test',
    typeBonusTestFull: 'Test',
    typeAssignment: 'Abgabe',
    typeEvent: 'Termin',
    typeFreeTime: 'Freizeit',
    typeTestExamTab: 'Klausur / Test',
    typeEventFreeTab: 'Termin / Freizeit',
    badgeExam: 'KLAUSUR',
    badgeBonus: 'TEST',
    badgeAssignment: 'ABGABE',
    badgeTask: 'AUFGABE',
    prepPrefix: 'Vorbereitung',
    workPrefix: 'Bearbeitung',
    deadlinePrefix: 'Frist',
    onlineLecture: 'Online-Vorlesung',
    onlineNoTransit: 'keine Wegzeit',
    lectureDefault: 'Vorlesung',
    eventDefault: 'Termin',
    freeBlockSub: 'Freigehaltener Zeitraum – keine Aufgaben hier',
    subjectFallback: 'Modul',
    noSubject: 'Kein Modul',
    // Priority & Scheduler reasons
    noSubjectsHint: 'Noch keine Module – unter Module anlegen',
    prioTooltipBoost: '{day} · Priorität #{rank} · Score: {total} (Basis {base} + Boost +{boost}: {reasons})',
    prioTooltipBase: '{day} · Grund-Priorität Platz {rank} (Score: {total})',
    reasonItem: '{label} „{title}“ {when}',
    deferredUntil: 'Verschoben auf ab {date}',
    deferredLead: 'Startet erst {days} Tage vor {kind} (ab {date})',
    examPassed: 'Prüfungstermin bereits vorbei',
    // Relevance labels
    rel1: '1 – Sehr gering',
    rel2: '2 – Eher gering',
    rel3: '3 – Normal',
    rel4: '4 – Wichtig',
    rel5: '5 – Sehr wichtig',
    relShort: 'Rel {n}/5',
    // Welcome / Empty states
    welcomeTitle: 'Willkommen im Uni Smart-Planer',
    welcomeSub: 'Lege unter Module deine Module an oder klicke direkt in den Kalender, um Einträge zu erstellen.',
    welcomeBtn: 'Module anlegen',
    emptySubjects: 'Noch keine Module angelegt – klicke oben rechts auf +, um dein erstes Modul hinzuzufügen.',
    emptySubjectItems: 'Keine anstehenden Termine oder offenen Aufgaben',
    // Modules Split-View
    groupExams: 'Klausuren',
    groupTestsSubs: 'Tests & Abgaben',
    groupOpenTasks: 'Offene Aufgaben',
    hoursAccount: 'Aufwand',
    hoursGoalInfo: 'Soll: {cp} CP × {perCp} Std.',
    hoursBreakdown: '{lec} Std. Vorlesungen · {task} Std. Aufgaben',
    hoursUnit: 'Std.',
    duePrefix: 'Frist {date}',
    btnMoveUp: 'Höher',
    btnMoveDown: 'Tiefer',
    btnEdit: 'Bearbeiten',
    btnDelete: 'Löschen',
    btnNewForSubject: 'Neu',
    titleNewForSubject: 'Aufgabe, Klausur, Test oder Vorlesung für dieses Modul anlegen',
    // Common Form & Modal labels
    cancel: 'Abbrechen',
    save: 'Speichern',
    saveChanges: 'Änderungen speichern',
    create: 'Erstellen',
    close: 'Schließen',
    title: 'Titel',
    name: 'Name',
    subject: 'Modul',
    effortMin: 'Aufwand (Minuten)',
    relevance: 'Relevanz / Priorität (1–5)',
    difficulty: 'Schwierigkeit (1–5)',
    dueDateOpt: 'Frist / Abgabe (optional)',
    linkedTestOpt: 'Verknüpfte Klausur / Test (optional)',
    generalTaskOpt: '– Allgemeine Aufgabe –',
    waitLeadWindow: 'Erst im Vorlauffenster vor der Prüfung einplanen',
    date: 'Datum',
    dateFrom: 'Datum (Von)',
    dateTo: 'Bis Datum',
    startTime: 'Startzeit',
    endTime: 'Endzeit',
    time: 'Uhrzeit',
    startOrDueTime: 'Startzeit / Frist',
    weekday: 'Wochentag',
    weekdayWeekly: 'Wochentag (wöchentlich)',
    roomOpt: 'Raum / Ort (optional)',
    roomPlaceholder: 'Raum oder Online',
    onlineCheck: 'Online-Veranstaltung (keine Wegzeit)',
    transitBeforeLbl: 'Wegzeit VOR Vorlesung (Min.)',
    transitAfterLbl: 'Wegzeit NACH Vorlesung (Min.)',
    allDayCheck: 'Ganztägig',
    allDayEventOnly: 'Ganztägig (nur für Termin)',
    noTransitCheck: 'Ohne Wegzeit',
    durationOnSite: 'Dauer vor Ort (Min.)',
    prepHours: 'Vorbereitungsaufwand (Std.)',
    prepHoursOpen: 'Offener Vorbereitungsaufwand (Std.)',
    leadDays: 'Vorlaufzeit (Tage vorher)',
    kind: 'Art',
    color: 'Farbe',
    cpLabel: 'Credit Points (CP)',
    cpLabelWithHours: 'Credit Points (CP · 1 CP = {h} Std.)',
    // Modals: Task
    modalEditTask: 'Aufgabe bearbeiten',
    workedMin: 'Bereits bearbeitet (Min.)',
    remainingMin: 'Benötigte Restzeit (Min.)',
    btnBlockDone: 'Block ({min}m) erledigt',
    btnQuickWork: '+{min}m gearbeitet',
    btnQuickAddRem: '+{min}m Restzeit',
    pinSectionTitle: 'Fester Wunsch-Zeitpunkt',
    btnUnpin: 'Fixierung lösen',
    pinDate: 'Wunsch-Datum',
    pinStart: 'Wunsch-Startzeit',
    pinHint: 'Leer lassen für automatische Einplanung. Mit Datum & Uhrzeit wird die Aufgabe ab dort angepinnt.',
    btnTomorrow: 'Auf morgen',
    btnNextWeek: 'Nächste Woche',
    btnKeepSlotFree: 'Zeitraum als Freizeit freihalten',
    btnDeleteTask: 'Aufgabe löschen',
    // Modals: Lecture
    quickActionsFor: 'Schnellaktionen für {date}',
    btnMarkAttendedHrs: 'Als besucht markieren (+{hrs} Std.)',
    btnUndoAttendedHrs: 'Besuch zurücknehmen (-{hrs} Std.)',
    btnSkipToday: 'Gehe ich heute nicht hin',
    btnDeleteLecture: 'Vorlesung löschen',
    // Modals: Test / Event / Freeblock / Module / Create
    modalEditTest: 'Klausur / Test / Abgabe bearbeiten',
    modalEditEvent: 'Termin bearbeiten',
    modalFreeBlock: 'Freizeit ({date})',
    btnRemoveFreeBlock: 'Freigabe aufheben',
    modalCreate: 'Neu erstellen',
    modalCreateSubject: 'Neues Modul anlegen',
    modalEditSubject: 'Modul bearbeiten',
    btnCreateSubject: 'Modul anlegen',
    needSubjectTask: 'Bitte lege zuerst unter Module ein Modul an, um Aufgaben hinzuzufügen.',
    needSubjectLecture: 'Bitte lege zuerst unter Module ein Modul an, um Vorlesungen hinzuzufügen.',
    needSubjectTest: 'Bitte lege zuerst unter Module ein Modul an, um Klausuren oder Tests einzutragen.',
    pinToSlotCheck: 'Fest auf diesen Zeitpunkt anpinnen',
    freeTimeNoTransitOpt: 'Freizeit (ohne Wegzeit)',
    eventKindOpt: 'Termin',
    phTask: 'z. B. Übungsblatt 5',
    phLecture: 'z. B. Vorlesung / Übung',
    phTest: 'z. B. Klausur Analysis',
    phEvent: 'z. B. Sport, Arzttermin, Freizeit',
    phSubject: 'z. B. Technische Mechanik',
    // Modals: Buffer, Break, Day, Progress
    modalTransit: 'Wegzeit anpassen ({date})',
    modalTransitDesc: 'Setze die Wegzeit auf 0 Minuten, wenn du in der Uni bleibst oder online teilnimmst, damit dort sofort gelernt werden kann.',
    transitDurLbl: 'Dauer dieser Wegzeit (Minuten, 0 = gelöscht)',
    btnZeroTransit: '0 Min. (Keine)',
    applyLectureWeekly: 'Dauerhaft für diese wöchentliche Vorlesung übernehmen',
    modalBreak: 'Pause anpassen ({date})',
    breakDurLbl: 'Dauer dieser Pause (Minuten, 0 = überspringen)',
    btnZeroBreak: '0 Min. (Überspringen)',
    applyDayBreaks: 'Für alle Pausen an diesem Tag übernehmen',
    modalDay: 'Tag anpassen: {date}',
    dayFreeBlockHead: 'Zeitraum als Freizeit freihalten',
    quickMorning: 'Vormittag (08:30–13:00)',
    quickAfternoon: 'Nachmittag (13:00–17:30)',
    quickEvening: 'Abend (17:00–20:30)',
    morningTitle: 'Vormittag frei',
    afternoonTitle: 'Nachmittag frei',
    eveningTitle: 'Abend frei',
    noteOpt: 'Notiz (optional)',
    btnAddFreeBlock: 'Block freihalten',
    dayOffCheck: 'Kompletten Tag freihalten (0 Min. Lernzeit)',
    maxStudyLbl: 'Max. Lernpensum heute in Min. (leer = Standard {def} Min. / {fmt})',
    maxStudyPh: 'Standard ({def} Min.)',
    onlyHrs: '{h} Std. ({m}m)',
    defaultLbl: 'Standard ({fmt})',
    lunchTodayLbl: 'Mittagspause heute (Min., 0 = keine)',
    lunchFixedLbl: 'Feste Uhrzeit Mittagspause (optional)',
    btnResetDay: 'Tag zurücksetzen',
    btnSaveDay: 'Tages-Einstellungen speichern',
    modalProgress: 'Fortschritt & Restzeit verbuchen',
    progressMeta: 'Aufgabe: {title} ({subject}) · Verbucht: {worked} · Offen: {rem}',
    justWorkedLbl: 'Gerade gearbeitete Minuten (werden dem Modul gutgeschrieben)',
    remNowLbl: 'Noch benötigte Restzeit (Minuten)',
    btnSaveRecalc: 'Speichern & neu berechnen',
    // Settings & Account
    settingsLangTitle: 'Sprache',
    settingsLangDesc: 'Wähle die Anzeigesprache für die gesamte App.',
    settingsScheduleTitle: 'Tagesrhythmus, Pausen & Credit Points',
    hoursPerCpLbl: 'Stunden pro 1 CP (Standard: 30)',
    examLeadLbl: 'Klausur-Vorlaufzeit (Tage)',
    bonusLeadLbl: 'Test-/Abgabe-Vorlaufzeit (Tage)',
    dayStartLbl: 'Normaler Tagesstart',
    dayEndLbl: 'Normales Tagesende',
    crunchEndLbl: 'Ausnahme-Limit vor Klausuren',
    maxDailyStudyLbl: 'Max. Lernpensum / Tag (Min.)',
    maxBlockMinLbl: 'Max. Länge pro Lernblock (Min.)',
    minBreakLbl: 'Kurze Pause zwischen Blöcken (Min.)',
    longBreakLbl: 'Große Pause nach 2 Blöcken (Min.)',
    transitDefaultLbl: 'Standard-Wegzeit (Min.)',
    lunchDefaultLbl: 'Standard-Mittagspause (Min.)',
    dinnerDefaultLbl: 'Standard-Abendpause (Min.)',
    horizonLbl: 'Planungs-Horizont (Tage)',
    btnSaveSettings: 'Einstellungen speichern & neu berechnen',
    accountTitle: 'Benutzerkonto & Sync',
    btnLogout: 'Abmelden',
    signedInAs: 'Eingeloggt als:',
    syncStatus: 'Sync:',
    syncServerActive: 'Netlify Server-Sync aktiv (automatischer Abgleich zwischen Geräten)',
    syncLocalMode: 'Lokaler / users.json Modus',
    btnExportUsers: 'users.json herunterladen',
    btnExportJson: 'Backup exportieren',
    btnImportJson: 'Backup importieren',
    savedAccountsTitle: 'Gespeicherte Accounts ({n})',
    noAccounts: 'Keine Accounts gefunden.',
    btnDeleteAccount: 'Account löschen',
    btnResetAll: 'Alle Plan-Daten des aktuellen Accounts leeren',
    sourceLocal: 'Lokal / users.json',
    sourceServer: 'Netlify Server',
    cloudSaved: 'Gespeichert',
    cloudActive: 'Server-Sync',
    // Login
    loginSub: 'Anmelden oder neues Konto starten',
    loginDesc: 'Gib deinen Benutzernamen und dein Passwort ein. Bestehende Konten werden angemeldet; neue Namen werden automatisch erstellt.',
    username: 'Benutzername',
    password: 'Passwort',
    btnLogin: 'Anmelden / Konto öffnen',
    errWrongPassword: 'Falsches Passwort für diesen Benutzernamen.',
    errLoginFailed: 'Anmeldung fehlgeschlagen.',
    // Confirm dialogs
    confirmDeleteAccount: 'Account „{user}“ wirklich komplett löschen?',
    confirmResetAll: 'Wirklich alle Plan-Daten dieses Accounts zurücksetzen?',
    // Toasts
    toastDarkOn: 'Darkmode aktiviert',
    toastLightOn: 'Lightmode aktiviert',
    toastLoggedOut: 'Abgemeldet.',
    toastAccountDeleted: 'Account „{user}“ gelöscht.',
    toastUsersExported: 'users.json heruntergeladen.',
    toastBackupExported: 'Backup-Datei heruntergeladen.',
    toastBackupImported: 'Backup erfolgreich importiert.',
    toastInvalidJson: 'Ungültige JSON-Datei.',
    toastRecalc: 'Plan ab jetzt neu berechnet.',
    toastSignedIn: 'Angemeldet als {user}',
    toastDayReset: 'Tages-Anpassungen für {date} zurückgesetzt.',
    toastTaskDone: '„{title}“ erledigt (+{dur} auf {subject} gebucht).',
    toastTaskPostponed: '„{title}“ auf ab {date} verschoben.',
    toastTaskNextWeek: '„{title}“ in die nächste Woche (ab {date}) verschoben.',
    toastTaskUnpinned: 'Fixierung von „{title}“ gelöst – wird wieder automatisch eingeplant.',
    toastTaskDeleted: 'Aufgabe gelöscht und Plan aktualisiert.',
    toastTaskUpdated: 'Aufgabe „{title}“ aktualisiert.',
    toastTaskPinnedSave: 'Aufgabe „{title}“ auf {date}, {time} gespeichert.',
    toastTaskCreated: 'Aufgabe „{title}“ erstellt.',
    toastTaskCreatedPinned: 'Aufgabe „{title}“ erstellt und angepinnt.',
    toastTaskDragged: '„{title}“ ab {date}, {time} eingeplant.',
    toastTaskResized: '„{title}“ auf {dur} angepasst (Restzeit: {rem}).',
    toastEventResized: 'Termin „{title}“ auf {start}–{end} angepasst.',
    toastFreeResized: 'Freizeit auf {start}–{end} angepasst.',
    toastSlotKeptFree: '{start}–{end} als Freizeit freigehalten.',
    toastFreeUpdated: 'Freizeit aktualisiert.',
    toastFreeRemoved: 'Freizeit-Block entfernt.',
    toastFreeCreated: 'Freizeit „{title}“ erstellt.',
    toastLecAttended: 'Vorlesung besucht (+{dur} für {subject} gutgeschrieben).',
    toastLecUnattended: 'Vorlesungs-Besuch zurückgenommen.',
    toastLecSkipped: 'Vorlesung für diesen Tag gestrichen – freie Zeit neu verplant.',
    toastLecRestored: 'Vorlesung wieder im Plan aktiviert.',
    toastLecCreated: 'Vorlesung „{title}“ erstellt.',
    toastLecUpdated: 'Vorlesung „{title}“ aktualisiert.',
    toastLecDeleted: 'Vorlesung entfernt.',
    toastTestCreated: '„{title}“ eingetragen.',
    toastTestUpdated: '„{title}“ aktualisiert.',
    toastTestDeleted: 'Eintrag entfernt und Prioritäten neu berechnet.',
    toastEventCreated: 'Termin „{title}“ eingetragen.',
    toastEventUpdated: 'Termin „{title}“ aktualisiert.',
    toastEventDeleted: 'Termin entfernt.',
    toastSubjCreated: 'Modul „{name}“ angelegt.',
    toastSubjUpdated: 'Modul „{name}“ aktualisiert.',
    toastSubjDeleted: 'Modul gelöscht.',
    toastSubjRankChanged: 'Grund-Priorität der Module angepasst.',
    toastSettingsSaved: 'Einstellungen gespeichert und Plan neu berechnet.',
    toastTransitDeleted: 'Wegzeit gelöscht.',
    toastTransitSet: 'Wegzeit auf {min} Min. gesetzt.',
    toastBreakDeleted: 'Pause gelöscht.',
    toastBreakSet: 'Pause auf {min} Min. gesetzt.',
    toastDaySaved: 'Tages-Einstellungen für {date} gespeichert.',
    toastDayOff: '{date} als freien Tag markiert.',
    toastDayOn: '{date} wird wieder normal beplant.',
    toastProgressSaved: 'Gespeichert. Restzeit: {rem}.',
    toastProgressSavedWorked: 'Gespeichert (+{min}m für {subject} gebucht). Restzeit: {rem}.',
    toastLangChanged: 'Sprache auf Deutsch umgestellt.',
    toastResetAll: 'Alle Daten zurückgesetzt.',
    // Validation toasts
    valNeedName: 'Bitte gib einen Modulnamen ein.',
    valNeedTitle: 'Bitte gib einen Titel ein.',
    valNeedSubject: 'Bitte lege zuerst ein Modul an.',
    valEndAfterStart: 'Die Endzeit muss nach der Startzeit liegen.'
  }
};

let CURRENT_LANG = (() => {
  try {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(LANG_STORAGE_KEY) : null;
    if (saved === 'de' || saved === 'en') return saved;
  } catch (e) {}
  return 'en';
})();

function getLang() {
  if (CURRENT_LANG === 'de' || CURRENT_LANG === 'en') return CURRENT_LANG;
  try {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(LANG_STORAGE_KEY) : null;
    if (saved === 'de' || saved === 'en') {
      CURRENT_LANG = saved;
      return CURRENT_LANG;
    }
  } catch (e) {}
  return 'en';
}

function setLang(lang) {
  CURRENT_LANG = (lang === 'de') ? 'de' : 'en';
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(LANG_STORAGE_KEY, CURRENT_LANG);
  } catch (e) {}
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.lang = CURRENT_LANG;
    document.title = `${t('appTitle')} – ${t('appSubtitle')}`;
  }
  return CURRENT_LANG;
}

function t(key, vars) {
  const dict = I18N[getLang()] || I18N.en;
  let str = dict[key] !== undefined ? dict[key] : (I18N.en[key] !== undefined ? I18N.en[key] : key);
  if (vars && typeof vars === 'object') {
    for (const [k, v] of Object.entries(vars)) {
      str = str.split(`{${k}}`).join(String(v == null ? '' : v));
    }
  }
  return str;
}

function getDateLocale() {
  return getLang() === 'de' ? 'de-DE' : 'en-GB';
}

function getWeekdayName(isoDay) {
  return t(`wdFull${isoDay}`);
}

function getWeekdayShort(isoDay) {
  return t(`wdShort${isoDay}`);
}

function getRelevanceLabel(r) {
  return t(`rel${Math.max(1, Math.min(5, Number(r) || 3))}`);
}

const DEFAULT_SUBJECTS = [];

const DEFAULT_SETTINGS = {
  horizonDays: 10,          // 10 Tage (~1,5 Wochen)
  dayStart: '08:30',        // Normaler Start am Morgen
  dayEnd: '20:00',          // Normales Feierabend-Ende
  crunchEnd: '23:00',       // Absolutes Ausnahme-Limit vor Tests/Klausuren
  maxDailyStudyMin: 300,    // Normales Tagespensum (5 Std. netto)
  crunchDailyStudyMin: 450, // Ausnahme-Tagespensum vor akuten Tests (7,5 Std. netto)
  maxBlockMin: 60,          // Maximale Länge eines einzelnen Lernblocks (Min.)
  minBreakMin: 15,          // Mindestpause zwischen zwei Lernblöcken (15 Min.)
  longBreakMin: 30,         // Größere Pause nach 2 Blöcken am Stück (30 Min.)
  transitBufferMin: 20,     // Standard-Wegezeit vor & nach Präsenz-Vorlesungen (Min.)
  afternoonBreakMin: 75,    // Automatische Essens- & Nachmittagspause (75 Min. = 1,25 Std.)
  dinnerBreakMin: 45,       // Automatische Abendessenspause bei Spätschichten (45 Min.)
  hoursPerCp: 30,           // Standardmäßig 30 Stunden Aufwand pro 1 Credit Point (CP)
  examPrepLeadDays: 14,     // Klausurvorbereitung startet erst X Tage vor der Klausur
  bonusPrepLeadDays: 7,     // Bonustest-/Wochenabgabe-Vorbereitung startet X Tage vorher
  todayStartOverride: ''    // Optional: manuelle Startuhrzeit für heute
};

/* --- Hilfsfunktionen für Datum & Uhrzeit --- */

function toDateStr(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function addDays(dateStr, days) {
  const d = new Date(dateStr + 'T12:00:00');
  d.setDate(d.getDate() + days);
  return toDateStr(d);
}

function daysBetween(d1Str, d2Str) {
  const a = new Date(d1Str + 'T00:00:00');
  const b = new Date(d2Str + 'T00:00:00');
  return Math.round((b - a) / 86400000);
}

function getWeekdayIso(dateStr) {
  const d = new Date(dateStr + 'T12:00:00').getDay();
  return d === 0 ? 7 : d;
}

function getNextMondayStr(fromDateStr) {
  const w = getWeekdayIso(fromDateStr);
  const daysUntilNextMon = (8 - w) || 7;
  return addDays(fromDateStr, daysUntilNextMon);
}

function getMondayOfWeek(dateStr) {
  const w = getWeekdayIso(dateStr);
  return addDays(dateStr, -(w - 1));
}

function getSundayOfWeek(dateStr) {
  return addDays(getMondayOfWeek(dateStr), 6);
}

function getIsoWeekNumber(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  const dayNum = d.getDay() || 7;
  d.setDate(d.getDate() + 4 - dayNum);
  const yearStart = new Date(d.getFullYear(), 0, 1);
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

function timeToMin(tStr) {
  if (!tStr) return 0;
  const [h, m] = tStr.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

function minToTime(min) {
  const clamped = Math.max(0, Math.min(24 * 60, Math.round(min)));
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function formatDuration(min) {
  const m = Math.round(min);
  if (getLang() === 'de') {
    if (m < 60) return `${m} Min.`;
    const h = Math.floor(m / 60);
    const rem = m % 60;
    return rem ? `${h} Std. ${rem} Min.` : `${h} Std.`;
  }
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const rem = m % 60;
  return rem ? `${h}h ${rem}m` : `${h}h`;
}

function formatHoursDecimal(min) {
  const hrs = (Number(min) || 0) / 60;
  if (Number.isInteger(hrs)) return String(hrs);
  const fixed = hrs.toFixed(1);
  return getLang() === 'de' ? fixed.replace('.', ',') : fixed;
}

/* --- Online-Erkennung für Vorlesungen (keine Wegezeit bei Online-Terminen!) --- */

function isLectureOnline(lec) {
  if (!lec) return false;
  if (typeof lec.isOnline === 'boolean') return lec.isOnline;
  const roomStr = String(lec.room || '').trim().toLowerCase();
  const titleStr = String(lec.title || '').trim().toLowerCase();
  if (/^(online|zoom|teams|webex|zuhause|home|digital|video|livestream|stream)$/i.test(roomStr)) return true;
  if (roomStr.includes('online') || roomStr.includes('zoom') || roomStr.includes('teams') || roomStr.includes('zuhause')) return true;
  if (titleStr.includes('(online)') || titleStr.includes('- online')) return true;
  return false;
}

/* --- Prüft, ob eine Aufgabe ein reiner Vorbereitungs-Block ist, der erst X Tage vor der Prüfung starten soll --- */

function shouldTaskWaitForLeadWindow(task) {
  if (!task || !task.testId) return false;
  if (task.forceActiveNow) return false;
  if (typeof task.waitForLeadWindow === 'boolean') return task.waitForLeadWindow;
  // Rückwärtskompatibilität: Nur automatisch generierte "Vorbereitung: ..." / "Bearbeitung: ..." Aufgaben warten auf das Vorlauffenster.
  // Normale Übungsaufgaben (wie "Vorrechen Aufgabe 5" oder "Tutoriums Aufgabe 05") starten sofort!
  return !!(task.isTestPrep && /^(Vorbereitung|Bearbeitung|Prep|Work):/i.test(String(task.title || '').trim()));
}

/* --- Stundenkonto-Berechnung pro Fach (Besuchte Vorlesungen + Bearbeitete Aufgaben) --- */

function computeSubjectHoursAccount(subject, state) {
  const hoursPerCp = Number(state.settings?.hoursPerCp) || 30;
  const cp = Number(subject.cp) ?? 6;
  const requiredHours = cp * hoursPerCp;

  let taskMinutes = 0;
  for (const t of (state.tasks || [])) {
    if (t.subjectId !== subject.id) continue;
    if (typeof t.workedMinutes === 'number') {
      taskMinutes += Math.max(0, t.workedMinutes);
    } else if (t.done) {
      taskMinutes += Math.max(0, Number(t.totalMinutes) || 0);
    } else {
      const tot = Number(t.totalMinutes) || 0;
      const rem = Number(t.remainingMinutes) || 0;
      if (tot > rem) taskMinutes += (tot - rem);
    }
  }

  let lectureMinutes = 0;
  const lecStatus = state.lectureStatus || {};
  for (const [key, status] of Object.entries(lecStatus)) {
    if (status !== 'attended') continue;
    const sepIdx = key.lastIndexOf('__');
    if (sepIdx < 0) continue;
    const lecId = key.slice(0, sepIdx);
    const lec = (state.lectures || []).find(l => l.id === lecId);
    if (lec && lec.subjectId === subject.id) {
      const dur = Math.max(0, timeToMin(lec.end) - timeToMin(lec.start));
      lectureMinutes += dur;
    }
  }

  const totalMinutes = taskMinutes + lectureMinutes;
  const workedHours = totalMinutes / 60;

  return {
    cp,
    hoursPerCp,
    taskMinutes,
    lectureMinutes,
    totalMinutes,
    workedHours,
    requiredHours,
    isGoalMet: workedHours >= requiredHours
  };
}

function getTestLeadDays(test, settings) {
  if (test.leadDays && Number(test.leadDays) > 0) return Number(test.leadDays);
  if (test.type === 'exam') return Number(settings?.examPrepLeadDays) || 14;
  return Number(settings?.bonusPrepLeadDays) || 7;
}

/* --- Dynamische Prioritäts-Berechnung pro Fach und Tag --- */

function computeSubjectPriorityForDate(subject, dateStr, state) {
  const totalSubjects = Math.max(1, state.subjects.length);
  const rank = subject.baseRank || 1;
  // Platz #1 bekommt den höchsten Basis-Score, Platz #N den niedrigsten
  const baseScore = (totalSubjects - rank + 1) * 15;

  let boostScore = 0;
  const reasons = [];

  const upcomingTests = (state.tests || []).filter(t => t.subjectId === subject.id && t.date >= dateStr);

  for (const test of upcomingTests) {
    const deltaDays = daysBetween(dateStr, test.date);
    const leadDays = getTestLeadDays(test, state.settings);

    if (deltaDays > leadDays) continue;

    const rel = Number(test.relevance) || 3;
    const diff = Number(test.difficulty) || 3;
    const weight = (0.3 + 0.7 * (rel / 5)) * (0.3 + 0.7 * (diff / 5)) * 3.2;

    const isExam = test.type === 'exam';
    let rawBoost = 0;

    if (isExam) {
      rawBoost = (240 / Math.pow(deltaDays + 0.9, 1.15)) * weight;
    } else if (test.type === 'bonus_submission') {
      rawBoost = (130 / Math.pow(deltaDays + 0.8, 1.25)) * weight;
    } else {
      rawBoost = (145 / Math.pow(deltaDays + 0.65, 1.45)) * weight;
    }

    if (deltaDays === 0) {
      rawBoost *= 0.85;
    }

    boostScore += rawBoost;
    const label = isExam ? t('typeExam') : (test.type === 'bonus_submission' ? t('typeAssignment') : t('typeBonusTest'));
    const dayText = deltaDays === 0 ? t('today').toLowerCase() : deltaDays === 1 ? t('tomorrow').toLowerCase() : t('inDaysLong', { n: deltaDays });
    reasons.push(t('reasonItem', { label, title: test.title, when: dayText }));
  }

  return {
    subjectId: subject.id,
    subjectName: subject.name,
    color: subject.color,
    baseRank: rank,
    baseScore: Math.round(baseScore),
    boostScore: Math.round(boostScore),
    totalScore: Math.round(baseScore + boostScore),
    reasons
  };
}

function getRankedSubjectsForDate(dateStr, state) {
  const list = (state.subjects || []).map(s => computeSubjectPriorityForDate(s, dateStr, state));
  list.sort((a, b) => {
    if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
    return a.baseRank - b.baseRank;
  });
  return list;
}

/* --- Individuelle Aufgaben-Priorität (1 = Sehr gering bis 5 = Sehr wichtig) --- */

function computeTaskEffectiveScore(task, dateStr, subjPrio, state) {
  const baseSubjScore = subjPrio ? subjPrio.baseScore : 45;
  const subjBoost = subjPrio ? subjPrio.boostScore : 0;
  const taskRel = Math.max(1, Math.min(5, Number(task.relevance) || 3));

  // Klare, starke Staffelung:
  // 5/5 (Sehr wichtig) steht immer deutlich über 3/5 (Normal) und erst recht weit über 2/5 (Eher gering) oder 1/5 (Sehr gering)!
  const relMultipliers = { 1: 0.35, 2: 0.60, 3: 1.00, 4: 1.25, 5: 1.50 };
  const relOffsets     = { 1: -80,  2: -45,  3: 0,    4: 55,   5: 115  };

  const mult = relMultipliers[taskRel] ?? 1.0;
  const offset = relOffsets[taskRel] ?? 0;

  // Aufgaben mit geringer Relevanz (1/5 oder 2/5, z.B. "Skript lesen") bekommen kaum Prüfungs-Boost,
  // damit wichtige Übungen (4/5, 5/5) und andere Fächer immer Vorrang haben.
  const boostFactor = taskRel >= 4 ? 1.15 : (taskRel === 3 ? 1.0 : 0.2);

  let score = Math.round(baseSubjScore * mult + offset + subjBoost * boostFactor);

  if (task.due) {
    const dDue = daysBetween(dateStr, task.due);
    let maxDueLookahead = 7;
    if (task.testId) {
      const linkedTest = (state.tests || []).find(x => x.id === task.testId);
      if (linkedTest) maxDueLookahead = getTestLeadDays(linkedTest, state.settings);
    }

    if (dDue < 0) {
      score += 220;
    } else if (dDue <= maxDueLookahead) {
      const dueWeight = 0.5 + 0.25 * taskRel;
      score += Math.round((115 * dueWeight) / (dDue + 0.8));
    }
  }

  if (task.isTestPrep && taskRel >= 3) {
    score += 12;
  }

  return score;
}

/* --- Intervall-Arithmetik --- */

function subtractInterval(freeList, bStart, bEnd) {
  if (bEnd <= bStart) return freeList;
  const result = [];
  for (const [fStart, fEnd] of freeList) {
    if (bEnd <= fStart || bStart >= fEnd) {
      result.push([fStart, fEnd]);
    } else {
      if (bStart > fStart) result.push([fStart, bStart]);
      if (bEnd < fEnd) result.push([bEnd, fEnd]);
    }
  }
  return result;
}

function findAutomaticBreakWindow(freeList, prefStart, prefEnd, durationMin) {
  let bestSlot = null;
  let bestScore = -Infinity;

  for (const [fStart, fEnd] of freeList) {
    const overlapStart = Math.max(fStart, prefStart);
    const overlapEnd = Math.min(fEnd, prefEnd);
    if (overlapEnd - overlapStart >= durationMin) {
      const idealCenter = (prefStart + prefEnd) / 2;
      let candidateStart = Math.round((idealCenter - durationMin / 2) / 5) * 5;
      candidateStart = Math.max(overlapStart, Math.min(overlapEnd - durationMin, candidateStart));

      if (candidateStart - fStart < 30) candidateStart = fStart;
      else if (fEnd - (candidateStart + durationMin) < 30) candidateStart = fEnd - durationMin;

      const distFromIdeal = Math.abs((candidateStart + durationMin / 2) - idealCenter);
      const score = 1000 - distFromIdeal;
      if (score > bestScore) {
        bestScore = score;
        bestSlot = [candidateStart, candidateStart + durationMin];
      }
    }
  }
  return bestSlot;
}

function isTaskEligibleOnDate(task, dateStr, state) {
  const effectiveNotBefore = (task.pinnedSlot && task.pinnedSlot.dateStr && (!task.notBefore || task.pinnedSlot.dateStr > task.notBefore))
    ? task.pinnedSlot.dateStr
    : task.notBefore;

  if (effectiveNotBefore && dateStr < effectiveNotBefore) {
    return { eligible: false, reason: t('deferredUntil', { date: effectiveNotBefore }) };
  }

  if (task.testId && shouldTaskWaitForLeadWindow(task)) {
    const linkedTest = (state.tests || []).find(x => x.id === task.testId);
    if (linkedTest) {
      const deltaDays = daysBetween(dateStr, linkedTest.date);
      const leadDays = getTestLeadDays(linkedTest, state.settings);
      if (deltaDays > leadDays) {
        const startPrepDate = addDays(linkedTest.date, -leadDays);
        const kindStr = linkedTest.type === 'exam' ? t('typeExam') : (linkedTest.type === 'bonus_submission' ? t('typeAssignment') : t('typeBonusTest'));
        return {
          eligible: false,
          isLeadDeferred: true,
          deferredUntil: startPrepDate,
          reason: t('deferredLead', { days: leadDays, kind: kindStr, date: startPrepDate })
        };
      }
      if (deltaDays < 0) {
        return { eligible: false, reason: t('examPassed') };
      }
    }
  }

  return { eligible: true };
}

/* --- Überlappungsfreie Wegezeiten (Buffer) zwischen festen Terminen --- */

function buildNonOverlappingBuffers(realFixedBlocks, bufferOverrides, dateStr) {
  const bufferBlocks = [];
  if (!realFixedBlocks || realFixedBlocks.length === 0) return bufferBlocks;

  const sorted = [...realFixedBlocks].sort((a, b) => (a.startMin - b.startMin) || (a.endMin - b.endMin));

  const getBeforeMin = (blk) => {
    const k = `${blk.blockKey}__before`;
    const raw = bufferOverrides[k] !== undefined ? Number(bufferOverrides[k]) : (blk.transitBeforeMin || 0);
    return Math.max(0, isNaN(raw) ? 0 : raw);
  };

  const getAfterMin = (blk) => {
    const k = `${blk.blockKey}__after`;
    const raw = bufferOverrides[k] !== undefined ? Number(bufferOverrides[k]) : (blk.transitAfterMin || 0);
    return Math.max(0, isNaN(raw) ? 0 : raw);
  };

  // 1. Wegezeit vor dem ersten Termin
  const firstBlk = sorted[0];
  const firstBefore = getBeforeMin(firstBlk);
  if (firstBefore > 0) {
    const bufStart = Math.max(0, firstBlk.startMin - firstBefore);
    if (firstBlk.startMin - bufStart >= 5) {
      bufferBlocks.push({
        type: 'buffer',
        bufferKey: `${firstBlk.blockKey}__before`,
        secondaryBufferKey: '',
        lectureId: firstBlk.lectureId || '',
        position: 'before',
        dateStr,
        startMin: bufStart,
        endMin: firstBlk.startMin,
        configuredMin: firstBefore,
        title: t('transit'),
        subtitle: t('transitBefore', { title: firstBlk.title })
      });
    }
  }

  // 2. Lücken zwischen aufeinanderfolgenden festen Terminen sauber ohne Überlappung füllen
  let tailBlk = firstBlk;
  for (let i = 1; i < sorted.length; i++) {
    const curr = sorted[i];

    if (curr.startMin > tailBlk.endMin) {
      const gapStart = tailBlk.endMin;
      const gapEnd = curr.startMin;
      const gap = gapEnd - gapStart;

      const rawAfter = getAfterMin(tailBlk);
      const rawBefore = getBeforeMin(curr);
      const afterKey = `${tailBlk.blockKey}__after`;
      const beforeKey = `${curr.blockKey}__before`;

      if (gap >= 5) {
        if (rawAfter > 0 && rawBefore > 0 && gap <= rawAfter + rawBefore) {
          // Lücke ist kleiner/gleich Summe beider Puffer -> zu einem einzigen Pufferblock zusammenfassen
          bufferBlocks.push({
            type: 'buffer',
            bufferKey: afterKey,
            secondaryBufferKey: beforeKey,
            lectureId: tailBlk.lectureId || curr.lectureId || '',
            position: tailBlk.lectureId ? 'after' : (curr.lectureId ? 'before' : ''),
            dateStr,
            startMin: gapStart,
            endMin: gapEnd,
            configuredMin: gap,
            title: t('transit'),
            subtitle: t('transitBetween', { a: tailBlk.title, b: curr.title })
          });
        } else {
          if (rawAfter > 0) {
            const bufAfterEnd = Math.min(gapEnd, gapStart + rawAfter);
            if (bufAfterEnd - gapStart >= 5) {
              bufferBlocks.push({
                type: 'buffer',
                bufferKey: afterKey,
                secondaryBufferKey: '',
                lectureId: tailBlk.lectureId || '',
                position: 'after',
                dateStr,
                startMin: gapStart,
                endMin: bufAfterEnd,
                configuredMin: rawAfter,
                title: t('transit'),
                subtitle: t('transitAfter', { title: tailBlk.title })
              });
            }
          }
          if (rawBefore > 0) {
            const bufBeforeStart = Math.max(gapStart, gapEnd - rawBefore);
            if (gapEnd - bufBeforeStart >= 5) {
              bufferBlocks.push({
                type: 'buffer',
                bufferKey: beforeKey,
                secondaryBufferKey: '',
                lectureId: curr.lectureId || '',
                position: 'before',
                dateStr,
                startMin: bufBeforeStart,
                endMin: gapEnd,
                configuredMin: rawBefore,
                title: t('transit'),
                subtitle: t('transitBefore', { title: curr.title })
              });
            }
          }
        }
      }
    }

    if (curr.endMin >= tailBlk.endMin) {
      tailBlk = curr;
    }
  }

  // 3. Wegezeit nach dem spätesten Termin
  const lastAfter = getAfterMin(tailBlk);
  if (lastAfter > 0) {
    const bufAfterEnd = Math.min(24 * 60, tailBlk.endMin + lastAfter);
    if (bufAfterEnd - tailBlk.endMin >= 5) {
      bufferBlocks.push({
        type: 'buffer',
        bufferKey: `${tailBlk.blockKey}__after`,
        secondaryBufferKey: '',
        lectureId: tailBlk.lectureId || '',
        position: 'after',
        dateStr,
        startMin: tailBlk.endMin,
        endMin: bufAfterEnd,
        configuredMin: lastAfter,
        title: t('transit'),
        subtitle: t('transitAfter', { title: tailBlk.title })
      });
    }
  }

  return bufferBlocks;
}

/* --- Feste Tagesblöcke (Vorlesungen, Events, Freizeitblöcke, Tests) für ein Datum sammeln --- */

function collectDayFixedData(dateStr, state, settings, lecStatus, dayOvr) {
  const weekday = getWeekdayIso(dateStr);
  const defaultTransitMin = Number(settings.transitBufferMin) ?? 20;
  const freeBlocks = Array.isArray(dayOvr.freeBlocks) ? dayOvr.freeBlocks : [];
  const bufferOverrides = dayOvr.bufferOverrides || {};

  const dayEvents = (state.events || []).filter(ev => {
    const s = ev.startDate || ev.date;
    const e = ev.endDate || s;
    return s && dateStr >= s && dateStr <= e;
  });
  const fullDayEvent = dayEvents.find(ev => ev.allDay);

  const fixedBlocks = [];
  const skippedLecturesToday = [];

  if (fullDayEvent) {
    return {
      weekday,
      fullDayEvent,
      fixedBlocks,
      bufferBlocks: [],
      realFixedBlocks: [],
      skippedLecturesToday
    };
  }

  // 1. Wöchentliche Vorlesungen an diesem Wochentag
  const dayLectures = (state.lectures || []).filter(l => Number(l.weekday) === weekday);
  for (const lec of dayLectures) {
    const statusKey = `${lec.id}__${dateStr}`;
    const curStatus = lecStatus[statusKey] || 'planned';

    if (curStatus === 'skipped') {
      skippedLecturesToday.push({
        lectureId: lec.id,
        dateStr,
        title: lec.title,
        start: lec.start,
        end: lec.end,
        subjectId: lec.subjectId
      });
      continue;
    }

    const sMin = timeToMin(lec.start);
    const eMin = timeToMin(lec.end);
    const subj = (state.subjects || []).find(s => s.id === lec.subjectId);
    const online = isLectureOnline(lec);

    const defaultBefore = online ? 0 : (lec.transitBeforeMin !== undefined && lec.transitBeforeMin !== null && lec.transitBeforeMin !== '' ? Number(lec.transitBeforeMin) : defaultTransitMin);
    const defaultAfter  = online ? 0 : (lec.transitAfterMin !== undefined && lec.transitAfterMin !== null && lec.transitAfterMin !== '' ? Number(lec.transitAfterMin) : defaultTransitMin);

    if (eMin > sMin) {
      fixedBlocks.push({
        type: 'lecture',
        blockKey: `lec_${lec.id}`,
        lectureId: lec.id,
        dateStr,
        subjectId: lec.subjectId || '',
        subjectName: subj ? subj.name : '',
        color: subj ? subj.color : '#64748b',
        attendanceStatus: curStatus,
        startMin: sMin,
        endMin: eMin,
        durationMin: eMin - sMin,
        title: lec.title,
        room: lec.room || '',
        isOnline: online,
        subtitle: online
          ? `${t('onlineLecture')}${lec.room && lec.room.toLowerCase() !== 'online' ? ` · ${lec.room}` : ''} (${t('onlineNoTransit')})`
          : (lec.room ? `${t('lectureDefault')} · ${lec.room}` : t('lectureDefault')),
        transitBeforeMin: Math.max(0, defaultBefore),
        transitAfterMin: Math.max(0, defaultAfter)
      });
    }
  }

  // 2. Außer-Haus-Termine
  for (const ev of dayEvents) {
    if (!ev.allDay && ev.start && ev.end) {
      const sMin = timeToMin(ev.start);
      const eMin = timeToMin(ev.end);
      const hasTransit = ev.needsTransit !== false;
      if (eMin > sMin) {
        fixedBlocks.push({
          type: 'event',
          blockKey: `ev_${ev.id}`,
          eventId: ev.id,
          dateStr,
          startMin: sMin,
          endMin: eMin,
          title: ev.title,
          subtitle: t('eventDefault'),
          transitBeforeMin: hasTransit ? defaultTransitMin : 0,
          transitAfterMin: hasTransit ? defaultTransitMin : 0
        });
      }
    }
  }

  // 3. Manuell freigehaltene Freizeit-Blöcke (ohne Wegzeit)
  for (const fb of freeBlocks) {
    const sMin = Number(fb.startMin) || 0;
    const eMin = Number(fb.endMin) || 0;
    if (eMin > sMin) {
      fixedBlocks.push({
        type: 'freeblock',
        blockKey: `fb_${fb.id}`,
        freeBlockId: fb.id,
        dateStr,
        startMin: sMin,
        endMin: eMin,
        title: fb.title || t('freeTime'),
        subtitle: t('freeBlockSub'),
        transitBeforeMin: 0,
        transitAfterMin: 0
      });
    }
  }

  // 4. Prüfungen & Abgaben an diesem Tag
  const dayTests = (state.tests || []).filter(t => t.date === dateStr);
  for (const test of dayTests) {
    const subj = (state.subjects || []).find(s => s.id === test.subjectId);
    if (test.type === 'bonus_submission') {
      const dueMin = timeToMin(test.start || '18:00');
      fixedBlocks.push({
        type: 'test',
        blockKey: `test_${test.id}`,
        testId: test.id,
        dateStr,
        isSubmissionDeadline: true,
        startMin: dueMin,
        endMin: dueMin,
        title: `${t('deadlinePrefix')}: ${test.title}`,
        subtitle: `${subj ? subj.name : ''} · ${t('typeAssignment')}`,
        color: subj ? subj.color : '#f59e0b',
        transitBeforeMin: 0,
        transitAfterMin: 0
      });
    } else {
      const sMin = timeToMin(test.start || '10:00');
      const dur = Number(test.durationMin) || (test.type === 'exam' ? 120 : 45);
      const eMin = sMin + dur;
      fixedBlocks.push({
        type: 'test',
        blockKey: `test_${test.id}`,
        testId: test.id,
        dateStr,
        startMin: sMin,
        endMin: eMin,
        title: `${test.type === 'exam' ? t('typeExam') : t('typeBonusTest')}: ${test.title}`,
        subtitle: `${subj ? subj.name : ''}`,
        color: subj ? subj.color : '#ef4444',
        transitBeforeMin: defaultTransitMin,
        transitAfterMin: defaultTransitMin
      });
    }
  }

  fixedBlocks.sort((a, b) => a.startMin - b.startMin);
  const realFixedBlocks = fixedBlocks.filter(b => b.endMin > b.startMin);
  const bufferBlocks = buildNonOverlappingBuffers(realFixedBlocks, bufferOverrides, dateStr);

  return {
    weekday,
    fullDayEvent: null,
    fixedBlocks,
    bufferBlocks,
    realFixedBlocks,
    skippedLecturesToday
  };
}

/* --- Haupt-Algorithmus: Dynamischen Wochen- & Lernplan berechnen --- */

function generateSchedule(state, targetEndDate, targetStartDate) {
  const settings = Object.assign({}, DEFAULT_SETTINGS, state.settings || {});
  const defaultHorizon = Number(settings.horizonDays) || 10;
  const todayStr = toDateStr(new Date());
  const lecStatus = state.lectureStatus || {};
  const dayOverridesAll = state.dayOverrides || {};

  // Dynamischer Horizont: Unterstützt beliebige 7-Tage-Bereiche (nicht nur Mo–So) und rechnet immer mindestens bis targetEndDate
  const defaultEndStr = addDays(todayStr, defaultHorizon - 1);
  const displayEnd = targetEndDate || getSundayOfWeek(todayStr);
  const displayStart = targetStartDate || addDays(displayEnd, -6);

  const requestedFutureEnd = displayEnd > defaultEndStr ? displayEnd : defaultEndStr;
  const maxAutoEnd = addDays(todayStr, 120);
  const autoEndStr = requestedFutureEnd > maxAutoEnd ? maxAutoEnd : requestedFutureEnd;
  const horizon = Math.max(1, daysBetween(todayStr, autoEndStr) + 1);

  const activeTasks = (state.tasks || [])
    .filter(t => !t.done && (Number(t.remainingMinutes) || 0) > 0)
    .map(t => ({
      id: t.id,
      title: t.title,
      subjectId: t.subjectId,
      due: t.due || '',
      testId: t.testId || '',
      relevance: Number(t.relevance) || 3,
      notBefore: t.notBefore || '',
      notBeforeMin: (t.notBeforeMin !== undefined && t.notBeforeMin !== null && t.notBeforeMin !== '') ? Number(t.notBeforeMin) : null,
      totalMinutes: Number(t.totalMinutes) || Number(t.remainingMinutes) || 60,
      remainingMinutes: Number(t.remainingMinutes) || 60,
      workedMinutes: Number(t.workedMinutes) || 0,
      isTestPrep: !!t.isTestPrep,
      waitForLeadWindow: shouldTaskWaitForLeadWindow(t),
      forceActiveNow: !!t.forceActiveNow,
      pinnedSlot: (t.pinnedSlot && t.pinnedSlot.dateStr && typeof t.pinnedSlot.startMin === 'number')
        ? { dateStr: String(t.pinnedSlot.dateStr), startMin: Number(t.pinnedSlot.startMin) }
        : null,
      pinnedDurationMin: (t.pinnedDurationMin !== undefined && t.pinnedDurationMin !== null && Number(t.pinnedDurationMin) > 0)
        ? Number(t.pinnedDurationMin)
        : null
    }));

  const maxBlockMin = Number(settings.maxBlockMin) || 60;
  const defaultMinBreakMin = Number(settings.minBreakMin) ?? 15;
  const defaultLongBreakMin = Number(settings.longBreakMin) ?? 30;
  const defaultAfternoonBreakMin = Number(settings.afternoonBreakMin) ?? 75;
  const dinnerBreakMin = Number(settings.dinnerBreakMin) ?? 45;

  // Angepinnte Lernblöcke vorab reservieren, damit frühere Tage sie nicht wegplanen
  // Bei mehrteiligen Aufgaben gilt der Wunsch-Termin als frühester Startpunkt für die gesamte Aufgabe!
  const pinnedByDate = new Map();
  for (const task of activeTasks) {
    if (!task.pinnedSlot || task.remainingMinutes <= 0) continue;
    const pDate = task.pinnedSlot.dateStr;
    const pStart = Math.max(0, Math.min(24 * 60 - 15, Math.round(task.pinnedSlot.startMin)));
    const isInDisplayRange = pDate >= displayStart && pDate <= displayEnd;
    if (pDate >= todayStr || isInDisplayRange) {
      const targetLen = task.pinnedDurationMin ? task.pinnedDurationMin : maxBlockMin;
      const pinnedLen = Math.min(task.remainingMinutes, targetLen);
      if (pinnedLen > 0) {
        task.remainingMinutes -= pinnedLen;
        // Frühester Startpunkt für alle übrigen Blöcke derselben Aufgabe
        if (!task.notBefore || pDate > task.notBefore) {
          task.notBefore = pDate;
          task.notBeforeMin = pStart + pinnedLen;
        } else if (task.notBefore === pDate) {
          task.notBeforeMin = Math.max(task.notBeforeMin ?? 0, pStart + pinnedLen);
        }
        if (!pinnedByDate.has(pDate)) pinnedByDate.set(pDate, []);
        pinnedByDate.get(pDate).push({
          task,
          startMin: pStart,
          durationMin: pinnedLen
        });
      }
    }
  }

  const buildPinnedBlocksForDate = (dateStr, subjScoreMap) => {
    const entries = pinnedByDate.get(dateStr) || [];
    const blocks = [];
    for (const entry of entries) {
      const task = entry.task;
      const subj = (state.subjects || []).find(s => s.id === task.subjectId);
      const subjPrio = subjScoreMap.get(task.subjectId);
      const score = computeTaskEffectiveScore(task, dateStr, subjPrio, state);
      const pStart = Math.max(0, Math.min(24 * 60 - 15, Math.round(entry.startMin)));
      const pEnd = Math.min(24 * 60, pStart + entry.durationMin);
      blocks.push({
        type: 'study',
        dateStr,
        startMin: pStart,
        endMin: pEnd,
        durationMin: pEnd - pStart,
        taskId: task.id,
        title: task.title,
        taskRelevance: task.relevance,
        subjectId: task.subjectId,
        subjectName: subj ? subj.name : t('subjectFallback'),
        color: subj ? subj.color : '#3b82f6',
        priorityScore: score,
        isBoosted: subjPrio && subjPrio.boostScore >= 25,
        isCrunchBlock: false,
        isPinned: true,
        remainingAfterBlock: Math.max(0, task.remainingMinutes)
      });
    }
    blocks.sort((a, b) => a.startMin - b.startMin);
    return blocks;
  };

  const days = [];
  const daysByDate = {};

  // Helfer für vergangene Tage (oder ferne Wochen jenseits autoEndStr): zeigt Vorlesungen, Events, Tests, Freizeitblöcke, Puffer & ggf. angepinnte Blöcke
  const buildFixedOnlyDay = (dateStr) => {
    const dayOvr = dayOverridesAll[dateStr] || {};
    const rankedSubjects = getRankedSubjectsForDate(dateStr, state);
    const subjScoreMap = new Map(rankedSubjects.map(r => [r.subjectId, r]));
    const collected = collectDayFixedData(dateStr, state, settings, lecStatus, dayOvr);
    const pinnedBlocks = buildPinnedBlocksForDate(dateStr, subjScoreMap);
    const timeline = [];

    if (collected.fullDayEvent) {
      timeline.push({
        type: 'event',
        eventId: collected.fullDayEvent.id,
        startMin: timeToMin(settings.dayStart),
        endMin: timeToMin(settings.dayEnd),
        title: collected.fullDayEvent.title || t('allDayBlocked'),
        subtitle: t('allDayBlocked'),
        allDay: true
      });
    } else {
      for (const b of collected.fixedBlocks) timeline.push(b);
      for (const b of collected.bufferBlocks) timeline.push(b);
    }
    for (const p of pinnedBlocks) timeline.push(p);
    timeline.sort((a, b) => a.startMin - b.startMin);

    const dayObj = {
      dateStr,
      weekday: collected.weekday,
      isToday: dateStr === todayStr,
      isPast: dateStr < todayStr,
      isCrunch: false,
      allDayBlocked: !!collected.fullDayEvent,
      isDayOff: !!dayOvr.isDayOff,
      maxStudyOverride: dayOvr.maxStudyMin ?? null,
      rankedSubjects,
      timeline,
      skippedLecturesToday: collected.skippedLecturesToday,
      studyMinutesPlanned: pinnedBlocks.reduce((acc, b) => acc + b.durationMin, 0)
    };
    days.push(dayObj);
    daysByDate[dateStr] = dayObj;
  };

  // A. Vergangene Tage im aktuell angezeigten 7-Tage-Fenster (vor heute) aufbauen
  const displaySpanDays = Math.max(1, Math.min(31, daysBetween(displayStart, displayEnd) + 1));
  for (let i = 0; i < displaySpanDays; i++) {
    const dStr = addDays(displayStart, i);
    if (dStr < todayStr) {
      buildFixedOnlyDay(dStr);
    }
  }

  // B. Heutiger Tag + Zukunft bis autoEndStr dynamisch berechnen
  for (let dIdx = 0; dIdx < horizon; dIdx++) {
    const dateStr = addDays(todayStr, dIdx);
    const isToday = dIdx === 0;
    const dayOvr = dayOverridesAll[dateStr] || {};
    const breakOverrides = dayOvr.breakOverrides || {};
    const isDayOff = !!dayOvr.isDayOff;

    const rankedSubjects = getRankedSubjectsForDate(dateStr, state);
    const subjScoreMap = new Map(rankedSubjects.map(r => [r.subjectId, r]));
    const collected = collectDayFixedData(dateStr, state, settings, lecStatus, dayOvr);
    const pinnedBlocks = buildPinnedBlocksForDate(dateStr, subjScoreMap);

    const timeline = [];
    const pinnedStudyMin = pinnedBlocks.reduce((acc, b) => acc + b.durationMin, 0);

    if (collected.fullDayEvent) {
      timeline.push({
        type: 'event',
        eventId: collected.fullDayEvent.id,
        startMin: timeToMin(settings.dayStart),
        endMin: timeToMin(settings.dayEnd),
        title: collected.fullDayEvent.title || t('allDayBlocked'),
        subtitle: t('allDayBlockedSub'),
        allDay: true
      });
      for (const p of pinnedBlocks) timeline.push(p);
      timeline.sort((a, b) => a.startMin - b.startMin);

      const dayObj = {
        dateStr,
        weekday: collected.weekday,
        isToday,
        isPast: false,
        isCrunch: false,
        allDayBlocked: true,
        isDayOff,
        maxStudyOverride: dayOvr.maxStudyMin ?? null,
        rankedSubjects,
        timeline,
        skippedLecturesToday: collected.skippedLecturesToday,
        studyMinutesPlanned: pinnedStudyMin
      };
      days.push(dayObj);
      daysByDate[dateStr] = dayObj;
      continue;
    }

    let dayStartMin = timeToMin(settings.dayStart);
    if (isToday) {
      if (settings.todayStartOverride) {
        dayStartMin = Math.max(dayStartMin, timeToMin(settings.todayStartOverride));
      } else {
        const now = new Date();
        const nowMin = Math.ceil((now.getHours() * 60 + now.getMinutes()) / 15) * 15;
        dayStartMin = Math.max(dayStartMin, nowMin);
      }
    }

    const normalEndMin = timeToMin(settings.dayEnd);
    const crunchEndMin = timeToMin(settings.crunchEnd || '23:00');

    for (const b of collected.fixedBlocks) timeline.push(b);
    for (const b of collected.bufferBlocks) timeline.push(b);
    for (const p of pinnedBlocks) timeline.push(p);

    const buildFreeIntervals = (wStart, wEnd, extraBlocked) => {
      if (wEnd <= wStart) return [];
      let free = [[wStart, wEnd]];
      for (const b of collected.realFixedBlocks) free = subtractInterval(free, b.startMin, b.endMin);
      for (const b of collected.bufferBlocks) free = subtractInterval(free, b.startMin, b.endMin);
      for (const p of pinnedBlocks) free = subtractInterval(free, p.startMin, p.endMin);
      for (const b of (extraBlocked || [])) free = subtractInterval(free, b.startMin, b.endMin);
      return free.filter(([s, e]) => e - s >= 15);
    };

    // Automatische oder individuell angepasste Essens- & Nachmittagspause
    const autoMeals = [];
    const lunchDur = dayOvr.lunchDurationMin !== undefined && dayOvr.lunchDurationMin !== null
      ? Number(dayOvr.lunchDurationMin)
      : defaultAfternoonBreakMin;

    if (dayStartMin < 15 * 60 + 30 && lunchDur > 0 && !isDayOff) {
      let lunchSlot = null;
      if (dayOvr.lunchStartMin !== undefined && dayOvr.lunchStartMin !== null && dayOvr.lunchStartMin !== '') {
        const customStart = Number(dayOvr.lunchStartMin);
        lunchSlot = [customStart, customStart + lunchDur];
      } else {
        const prelimFree = buildFreeIntervals(Math.max(dayStartMin, 11 * 60 + 30), Math.max(normalEndMin, 17 * 60), []);
        lunchSlot = findAutomaticBreakWindow(prelimFree, 12 * 60, 16 * 60 + 30, lunchDur);
      }

      if (lunchSlot) {
        const mealBlock = {
          type: 'meal',
          mealKey: 'lunch',
          dateStr,
          startMin: lunchSlot[0],
          endMin: lunchSlot[1],
          durationMin: lunchDur,
          title: t('lunchBreak'),
          subtitle: t('clickToEdit')
        };
        autoMeals.push(mealBlock);
        timeline.push(mealBlock);
      }
    }

    // Falls "Tag frei" aktiviert ist -> keine automatischen Lernblöcke an diesem Tag einplanen!
    if (isDayOff) {
      timeline.push({
        type: 'freeblock',
        isFullDayOffBanner: true,
        dateStr,
        startMin: dayStartMin,
        endMin: normalEndMin,
        allDay: true,
        title: t('freeDay'),
        subtitle: t('freeDaySubtitle')
      });
      timeline.sort((a, b) => a.startMin - b.startMin);
      const dayObj = {
        dateStr,
        weekday: collected.weekday,
        isToday,
        isPast: false,
        isCrunch: false,
        allDayBlocked: false,
        isDayOff: true,
        maxStudyOverride: dayOvr.maxStudyMin ?? null,
        rankedSubjects,
        timeline,
        skippedLecturesToday: collected.skippedLecturesToday,
        studyMinutesPlanned: pinnedStudyMin
      };
      days.push(dayObj);
      daysByDate[dateStr] = dayObj;
      continue;
    }

    const pickBestTaskForDay = (currentSlotStartMin) => {
      let bestTask = null;
      let bestScore = -Infinity;

      for (const task of activeTasks) {
        if (task.remainingMinutes <= 0) continue;

        const elig = isTaskEligibleOnDate(task, dateStr, state);
        if (!elig.eligible) continue;

        // Früheste Startuhrzeit (notBeforeMin) am Starttag respektieren (z. B. Folgeblöcke nach angepinntem Block)
        if (task.notBefore === dateStr && task.notBeforeMin !== null && currentSlotStartMin < task.notBeforeMin) {
          continue;
        }

        if (task.testId) {
          const linkedTest = (state.tests || []).find(x => x.id === task.testId);
          if (linkedTest && linkedTest.date === dateStr && currentSlotStartMin >= timeToMin(linkedTest.start || '10:00')) {
            continue;
          }
        }

        const subjPrio = subjScoreMap.get(task.subjectId);
        const score = computeTaskEffectiveScore(task, dateStr, subjPrio, state);

        if (score > bestScore) {
          bestScore = score;
          bestTask = task;
        }
      }
      return bestTask ? { task: bestTask, score: bestScore } : null;
    };

    let studyMinutesToday = pinnedStudyMin;
    let consecutiveBlocks = 0;
    let breakSlotIndex = 0;

    const maxNormalStudy = (dayOvr.maxStudyMin !== undefined && dayOvr.maxStudyMin !== null && dayOvr.maxStudyMin !== '')
      ? Number(dayOvr.maxStudyMin)
      : (Number(settings.maxDailyStudyMin) || 300);

    const scheduleIntoFreeWindows = (freeWindows, dailyCapMin, isCrunchWindow = false) => {
      for (const [winStart, winEnd] of freeWindows) {
        let cursor = winStart;
        consecutiveBlocks = 0;

        while (cursor + 15 <= winEnd && studyMinutesToday < dailyCapMin) {
          const pick = pickBestTaskForDay(cursor);
          if (!pick) {
            // Prüfen, ob eine Aufgabe erst später innerhalb desselben freien Fensters (notBeforeMin) starten darf
            let nextUnlockMin = Infinity;
            for (const t of activeTasks) {
              if (t.remainingMinutes <= 0) continue;
              if (t.notBefore === dateStr && t.notBeforeMin !== null && t.notBeforeMin > cursor && t.notBeforeMin + 15 <= winEnd) {
                if (isTaskEligibleOnDate(t, dateStr, state).eligible) {
                  nextUnlockMin = Math.min(nextUnlockMin, t.notBeforeMin);
                }
              }
            }
            if (nextUnlockMin < Infinity) {
              cursor = nextUnlockMin;
              continue;
            }
            break;
          }

          const { task, score } = pick;
          const availInWindow = winEnd - cursor;
          const availInCap = dailyCapMin - studyMinutesToday;

          let blockLen = Math.min(task.remainingMinutes, maxBlockMin, availInWindow, availInCap);

          if (task.remainingMinutes - blockLen > 0 && task.remainingMinutes - blockLen < 15) {
            const needed = task.remainingMinutes;
            if (needed <= availInWindow && needed <= availInCap + 15) {
              blockLen = needed;
            }
          }

          if (blockLen < 15 && blockLen < task.remainingMinutes) break;

          const subj = (state.subjects || []).find(s => s.id === task.subjectId);
          const subjPrio = subjScoreMap.get(task.subjectId);

          timeline.push({
            type: 'study',
            dateStr,
            startMin: cursor,
            endMin: cursor + blockLen,
            durationMin: blockLen,
            taskId: task.id,
            title: task.title,
            taskRelevance: task.relevance,
            subjectId: task.subjectId,
            subjectName: subj ? subj.name : t('subjectFallback'),
            color: subj ? subj.color : '#3b82f6',
            priorityScore: score,
            isBoosted: subjPrio && subjPrio.boostScore >= 25,
            isCrunchBlock: isCrunchWindow,
            isPinned: false,
            remainingAfterBlock: Math.max(0, task.remainingMinutes - blockLen)
          });

          task.remainingMinutes -= blockLen;
          studyMinutesToday += blockLen;
          cursor += blockLen;
          consecutiveBlocks++;

          const moreTasksWaiting = activeTasks.some(t => t.remainingMinutes > 0 && isTaskEligibleOnDate(t, dateStr, state).eligible);
          if (moreTasksWaiting && studyMinutesToday < dailyCapMin) {
            breakSlotIndex++;
            const breakKey = `brk_${breakSlotIndex}`;
            const defaultBrk = (consecutiveBlocks >= 2 || blockLen >= 60) ? defaultLongBreakMin : defaultMinBreakMin;
            const customDayBrk = (dayOvr.studyBreakMin !== undefined && dayOvr.studyBreakMin !== null && dayOvr.studyBreakMin !== '')
              ? Number(dayOvr.studyBreakMin)
              : defaultBrk;
            const breakLen = breakOverrides[breakKey] !== undefined
              ? Number(breakOverrides[breakKey])
              : customDayBrk;

            if (breakLen <= 0) {
              continue;
            }

            if (cursor + breakLen + 15 <= winEnd) {
              timeline.push({
                type: 'break',
                breakKey,
                dateStr,
                startMin: cursor,
                endMin: cursor + breakLen,
                durationMin: breakLen,
                title: t('breakTitle', { min: breakLen }),
                subtitle: t('clickToEdit')
              });
              cursor += breakLen;
            } else {
              break;
            }
          }
        }
      }
    };

    const normalFree = buildFreeIntervals(dayStartMin, normalEndMin, autoMeals);
    scheduleIntoFreeWindows(normalFree, maxNormalStudy, false);

    // Crunch-Mode nur, wenn an diesem Tag kein manuelles Weniger-Limit gesetzt wurde
    const hasManualDailyCap = (dayOvr.maxStudyMin !== undefined && dayOvr.maxStudyMin !== null && dayOvr.maxStudyMin !== '');
    const hasUrgentTestSoon = (state.tests || []).some(t => {
      const diff = daysBetween(dateStr, t.date);
      return diff >= 0 && diff <= 2;
    });
    const hasUrgentTaskDeadlineSoon = activeTasks.some(t => {
      if (!t.due || t.remainingMinutes <= 0) return false;
      if (!isTaskEligibleOnDate(t, dateStr, state).eligible) return false;
      const diff = daysBetween(dateStr, t.due);
      return diff >= 0 && diff <= 1;
    });

    let isCrunch = false;
    const stillUrgentWorkLeft = activeTasks.some(t => {
      if (t.remainingMinutes <= 0) return false;
      if (!isTaskEligibleOnDate(t, dateStr, state).eligible) return false;
      if (t.due && daysBetween(dateStr, t.due) <= 1) return true;
      const sp = subjScoreMap.get(t.subjectId);
      return sp && sp.boostScore >= 55;
    });

    if (!hasManualDailyCap && (hasUrgentTestSoon || hasUrgentTaskDeadlineSoon) && stillUrgentWorkLeft && crunchEndMin > normalEndMin) {
      const eveStart = Math.max(dayStartMin, normalEndMin);
      if (crunchEndMin - eveStart >= 45) {
        const dinnerBlock = {
          type: 'meal',
          mealKey: 'dinner',
          dateStr,
          startMin: eveStart,
          endMin: Math.min(crunchEndMin, eveStart + dinnerBreakMin),
          durationMin: dinnerBreakMin,
          title: t('dinnerBreak'),
          subtitle: t('clickToEdit')
        };
        autoMeals.push(dinnerBlock);
        timeline.push(dinnerBlock);

        const crunchFree = buildFreeIntervals(dinnerBlock.endMin, crunchEndMin, autoMeals);
        const beforeMin = studyMinutesToday;
        scheduleIntoFreeWindows(crunchFree, Number(settings.crunchDailyStudyMin) || 450, true);
        if (studyMinutesToday > beforeMin) {
          isCrunch = true;
        } else {
          const idx = timeline.indexOf(dinnerBlock);
          if (idx >= 0) timeline.splice(idx, 1);
        }
      }
    }

    timeline.sort((a, b) => a.startMin - b.startMin);

    const dayObj = {
      dateStr,
      weekday: collected.weekday,
      isToday,
      isPast: false,
      isCrunch,
      allDayBlocked: false,
      isDayOff: false,
      maxStudyOverride: dayOvr.maxStudyMin ?? null,
      rankedSubjects,
      timeline,
      skippedLecturesToday: collected.skippedLecturesToday,
      studyMinutesPlanned: studyMinutesToday
    };
    days.push(dayObj);
    daysByDate[dateStr] = dayObj;
  }

  // C. Falls der Nutzer sehr weit in die Zukunft springt (> maxAutoEnd), feste Termine im angezeigten Bereich trotzdem anzeigen
  for (let i = 0; i < displaySpanDays; i++) {
    const dStr = addDays(displayStart, i);
    if (!daysByDate[dStr]) {
      buildFixedOnlyDay(dStr);
    }
  }

  days.sort((a, b) => a.dateStr.localeCompare(b.dateStr));

  const lastDayStr = autoEndStr;
  const deferredFutureTasks = [];
  const unscheduledTasks = [];

  for (const t of activeTasks) {
    if (t.remainingMinutes <= 0) continue;
    const eligEnd = isTaskEligibleOnDate(t, lastDayStr, state);
    if (!eligEnd.eligible) {
      deferredFutureTasks.push({ ...t, deferReason: eligEnd.reason });
    } else {
      unscheduledTasks.push(t);
    }
  }

  return {
    generatedAt: new Date().toISOString(),
    horizonDays: horizon,
    days,
    daysByDate,
    unscheduledTasks,
    deferredFutureTasks
  };
}
