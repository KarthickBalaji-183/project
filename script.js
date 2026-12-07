// =================================
// PLAYER SYSTEM - SCRIPT.JS
// =================================

const TEST_USERNAME = "tester";
const TEST_PASSWORD = "1234";
const STORAGE_ACCOUNTS_KEY = "player_accounts_v1";
const STORAGE_ACTIVE_USER_KEY = "player_active_user_v1";

let isTestingAccount = false;
let player = null;
let restInterval = null;
let recoveryInterval = null;
let restRemaining = 0;
let soundEnabled = true;

// DOM SECTIONS
const loginSection = document.getElementById("login-section");
const categorySection = document.getElementById("category-section");
const dashboardSection = document.getElementById("dashboard-section");
const notificationArea = document.getElementById("notification-area");

// =================================
// DEVELOPMENT AUTH HELPERS
// =================================

// Non-plaintext verifier for local development storage only (not production auth)
function hashCredential(username, password) {
    const input = `${username}::${password}::player-system-dev`;
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b9;
    for (let i = 0; i < input.length; i++) {
        const code = input.charCodeAt(i);
        h1 ^= code;
        h1 = Math.imul(h1, 0x01000193);
        h2 ^= code + i;
        h2 = Math.imul(h2, 0x85ebca6b);
    }
    return `${(h1 >>> 0).toString(16)}-${(h2 >>> 0).toString(16)}`;
}

function getStoredAccounts() {
    try {
        const raw = localStorage.getItem(STORAGE_ACCOUNTS_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch {
        return {};
    }
}

function savePlayer() {
    // Strictly never persist testing account data anywhere
    if (isTestingAccount || !player || player.isTester) {
        return;
    }

    const accounts = getStoredAccounts();
    accounts[player.username] = player;
    localStorage.setItem(STORAGE_ACCOUNTS_KEY, JSON.stringify(accounts));
    localStorage.setItem(STORAGE_ACTIVE_USER_KEY, player.username);
}

// =================================
// SOUND & SYSTEM NOTIFICATIONS
// =================================

function playSystemChime() {
    if (!soundEnabled) return;
    try {
        const audio = new Audio("assets/sounds/system-chime.wav");
        audio.volume = 0.25;
        const p = audio.play();
        if (p && typeof p.catch === "function") {
            p.catch(() => {});
        }
    } catch {
        // Ignore audio errors if blocked by browser policy
    }
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    document.getElementById("sound-toggle").textContent = `SOUND: ${soundEnabled ? "ON" : "OFF"}`;
}

function notify(title, body) {
    const toast = document.createElement("div");
    toast.className = "system-toast";

    const titleEl = document.createElement("div");
    titleEl.className = "system-toast-title";
    titleEl.textContent = title;

    const bodyEl = document.createElement("div");
    bodyEl.className = "system-toast-body";
    bodyEl.textContent = body || "";

    toast.append(titleEl);
    if (body) toast.append(bodyEl);

    notificationArea.appendChild(toast);
    while (notificationArea.children.length > 4) {
        notificationArea.removeChild(notificationArea.firstChild);
    }

    playSystemChime();

    setTimeout(() => {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 4500);
}

// =================================
// PLAYER FACTORY & LOGIN
// =================================

function createFreshPlayer(username, passwordHash, isTester) {
    return {
        username,
        passwordHash,
        isTester: Boolean(isTester),
        category: null,
        xp: levelSettings.startingXP,
        level: levelSettings.startingLevel,
        completedSessions: 0,
        questsCompletedCount: 0,
        lastSession: null,
        sessionStarted: false,
        sessionCompleted: false,
        currentWorkout: 0,
        currentSet: 1,
        gentleMode: false,
        dailyQuestCompleted: false,
        missionQuestCompleted: false,
        penaltyAckedForLastSession: false,
        recoveryNotified: false,
        unlockedAchievements: [],
        history: []
    };
}

function login() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const loginMessage = document.getElementById("login-message");

    if (!username || !password) {
        loginMessage.textContent = "Enter both username and password.";
        return;
    }

    // Testing account branch (memory-only, never stored)
    if (username === TEST_USERNAME) {
        if (password !== TEST_PASSWORD) {
            loginMessage.textContent = "Invalid password for testing account.";
            return;
        }
        isTestingAccount = true;
        player = createFreshPlayer("TEST PLAYER", null, true);
        loginMessage.textContent = "";
        notify("WELCOME, PLAYER.", "Temporary testing session initialized in memory.");
        showPlayer();
        return;
    }

    // Normal development account branch
    isTestingAccount = false;
    const accounts = getStoredAccounts();
    const passwordHash = hashCredential(username, password);
    const existing = accounts[username];

    if (existing) {
        if (existing.passwordHash !== passwordHash) {
            loginMessage.textContent = "Incorrect password for this player.";
            return;
        }
        player = existing;
    } else {
        player = createFreshPlayer(username, passwordHash, false);
        savePlayer();
    }

    loginMessage.textContent = "";
    notify("WELCOME, PLAYER.", `Logged in as ${player.username}.`);
    showPlayer();
}

// =================================
// VIEW & STATUS RENDERING
// =================================

function showPlayer() {
    loginSection.hidden = true;

    if (!player.category) {
        categorySection.hidden = false;
        dashboardSection.hidden = true;
        return;
    }

    categorySection.hidden = true;
    dashboardSection.hidden = false;

    document.getElementById("testing-banner").hidden = !isTestingAccount;

    renderStatus();
    renderDailyQuest();
    renderMissionQuest();
    renderWorkoutView();
    renderAchievements();
    renderHistory();
    startRecoveryLoop();

    if (!player.sessionCompleted) {
        notify("NEW QUEST AVAILABLE.", "Your Daily Quest is ready.");
        notify("NEW MISSION AVAILABLE.", getCurrentMission().name);
    }
}

function selectCategory(category) {
    if (!player || !ranks[category]) return;
    player.category = category;
    savePlayer();
    showPlayer();
}

function renderStatus() {
    document.getElementById("player-name").textContent = player.username;
    document.getElementById("player-rank").textContent = ranks[player.category] || "E Rank";
    document.getElementById("player-level").textContent = player.level;
    document.getElementById("player-xp").textContent = player.xp;
    document.getElementById("player-xp-max").textContent = levelSettings.xpRequired;
    document.getElementById("player-sessions").textContent = player.completedSessions;
    document.getElementById("player-category").textContent = player.category;

    const percent = Math.min(100, Math.round((player.xp / levelSettings.xpRequired) * 100));
    document.getElementById("xp-bar-fill").style.width = `${percent}%`;
}

// =================================
// DAILY & MISSION QUESTS
// =================================

function renderDailyQuest() {
    document.getElementById("daily-quest-title").textContent = dailyQuestData.title;
    document.getElementById("daily-quest-reward").textContent = dailyQuestData.reward;

    const listEl = document.getElementById("daily-quest-list");
    listEl.innerHTML = "";
    dailyQuestData.tasks.forEach((taskText) => {
        const li = document.createElement("li");
        li.textContent = taskText;
        listEl.appendChild(li);
    });

    const badge = document.getElementById("daily-quest-status");
    badge.textContent = player.dailyQuestCompleted ? "COMPLETED" : "ACTIVE";
    badge.className = `quest-badge ${player.dailyQuestCompleted ? "completed" : ""}`;
}

function getCurrentMission() {
    const index = player.completedSessions % missionQuests.length;
    return missionQuests[index];
}

function renderMissionQuest() {
    const mission = getCurrentMission();
    document.getElementById("mission-name").textContent = mission.name;
    document.getElementById("mission-description").textContent = mission.description;
    document.getElementById("mission-reward").textContent = mission.reward;

    const badge = document.getElementById("mission-status");
    badge.textContent = player.missionQuestCompleted ? "COMPLETED" : "ACTIVE";
    badge.className = `quest-badge ${player.missionQuestCompleted ? "completed" : ""}`;
}

// =================================
// WORKOUT SYSTEM (SINGLE EXERCISE + SET-BY-SET)
// =================================

function getActiveWorkoutList() {
    const baseList = workouts[player.category] || workouts.Beginner;
    const unlockedExercises = baseList.filter((ex) => (ex.minSessions || 0) <= player.completedSessions);

    // Safe gradual progression (+1 rep every 2 sessions, capped at +4, skipped in Gentle Pace)
    const bonusReps = player.gentleMode ? 0 : Math.min(4, Math.floor(player.completedSessions / 2));

    return unlockedExercises.map((ex) => ({
        ...ex,
        effectiveReps: ex.reps + bonusReps
    }));
}

function renderGuidanceList(listId, items) {
    const listEl = document.getElementById(listId);
    listEl.innerHTML = "";
    items.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        listEl.appendChild(li);
    });
}

function toggleGentleMode() {
    if (!player) return;
    player.gentleMode = !player.gentleMode;
    savePlayer();
    renderWorkoutView();
}

function renderWorkoutView() {
    const prePanel = document.getElementById("pre-workout-panel");
    const activePanel = document.getElementById("active-workout-panel");
    const cooldownPanel = document.getElementById("cooldown-panel");
    const progressBadge = document.getElementById("workout-progress-badge");
    const gentleBtn = document.getElementById("gentle-toggle-btn");

    const activeList = getActiveWorkoutList();

    // Completed state
    if (player.sessionCompleted) {
        prePanel.hidden = true;
        activePanel.hidden = true;
        cooldownPanel.hidden = false;
        progressBadge.textContent = "COMPLETED";
        progressBadge.className = "quest-badge completed";
        renderGuidanceList("cooldown-list", guidanceData.cooldown);
        return;
    }

    // Active set-by-set single-exercise view
    if (player.sessionStarted) {
        prePanel.hidden = true;
        activePanel.hidden = false;
        cooldownPanel.hidden = true;

        const exIndex = Math.min(player.currentWorkout, activeList.length - 1);
        const exercise = activeList[exIndex];
        const currentSet = Math.min(player.currentSet || 1, exercise.sets);

        progressBadge.textContent = "IN PROGRESS";
        progressBadge.className = "quest-badge";

        document.getElementById("exercise-step-label").textContent =
            `Exercise ${exIndex + 1}/${activeList.length}`;
        document.getElementById("set-step-label").textContent =
            `Set ${currentSet}/${exercise.sets}`;

        document.getElementById("exercise-title").textContent =
            `Exercise ${exIndex + 1}: ${exercise.name}`;
        document.getElementById("exercise-meta").textContent =
            `${exercise.sets} Sets × ${exercise.effectiveReps} Reps`;

        document.getElementById("inst-start").textContent = exercise.instructions.startingPosition;
        document.getElementById("inst-move").textContent = exercise.instructions.movement;
        document.getElementById("inst-form").textContent = exercise.instructions.correctForm;
        document.getElementById("inst-safety").textContent = exercise.instructions.safety;
        document.getElementById("inst-alternative").textContent = exercise.easierAlternative;

        const restBtn = document.getElementById("rest-button");
        const workoutMsg = document.getElementById("workout-message");
        const timerEl = document.getElementById("rest-timer");

        if (restInterval) {
            restBtn.disabled = true;
            workoutMsg.textContent = "Rest and breathe steadily until the timer completes.";
        } else {
            restBtn.disabled = false;
            timerEl.textContent = "";
            workoutMsg.textContent =
                `Complete Set ${currentSet} of ${exercise.sets} at a comfortable pace, then click REST.`;
        }
        return;
    }

    // Pre-workout state (before START WORKOUT is clicked)
    prePanel.hidden = false;
    activePanel.hidden = true;
    cooldownPanel.hidden = true;

    progressBadge.textContent = "READY";
    progressBadge.className = "quest-badge";

    renderGuidanceList("warmup-list", guidanceData.warmup);
    gentleBtn.textContent = `GENTLE PACE: ${player.gentleMode ? "ON" : "OFF"}`;

    const summary = document.getElementById("workout-summary-text");
    summary.textContent =
        `${player.category} Home Session: ${activeList.length} bodyweight exercises. One exercise is shown at a time.`;

    const startBtn = document.getElementById("start-workout-btn");
    startBtn.textContent = "START WORKOUT";
    startBtn.disabled = !canStartWorkoutNow();
}

function canStartWorkoutNow() {
    if (!player.lastSession) return true;
    const hoursPassed = (Date.now() - player.lastSession) / (1000 * 60 * 60);
    return hoursPassed >= restSettings.recoveryHours;
}

function startWorkout() {
    if (!player || player.sessionCompleted || restInterval) return;
    if (!canStartWorkoutNow()) {
        notify("RECOVERY IN PROGRESS.", "Wait until your 24-hour recovery finishes before training.");
        return;
    }

    player.sessionStarted = true;
    player.currentWorkout = 0;
    player.currentSet = 1;
    savePlayer();
    renderWorkoutView();
}

function pauseWorkout() {
    if (!player || !player.sessionStarted) return;
    if (restInterval) {
        clearInterval(restInterval);
        restInterval = null;
        restRemaining = 0;
    }
    player.sessionStarted = false;
    player.currentWorkout = 0;
    player.currentSet = 1;
    savePlayer();
    document.getElementById("rest-timer").textContent = "";
    renderWorkoutView();
    notify("SESSION PAUSED.", "Listening to your body comes first. Rest whenever needed.");
}

function handleRestClick() {
    if (!player || !player.sessionStarted || player.sessionCompleted) return;
    if (restInterval) return; // Prevent multiple timer instances

    const activeList = getActiveWorkoutList();
    const exercise = activeList[player.currentWorkout];
    if (!exercise) return;

    startRestTimer(exercise.rest || restSettings.exerciseRest);
}

function startRestTimer(seconds) {
    const restBtn = document.getElementById("rest-button");
    const timerEl = document.getElementById("rest-timer");
    const workoutMsg = document.getElementById("workout-message");

    restRemaining = seconds;
    restBtn.disabled = true;
    workoutMsg.textContent = "Rest and catch your breath. Next step unlocks when timer reaches 0.";
    timerEl.textContent = `REST: ${restRemaining}s`;

    restInterval = setInterval(() => {
        restRemaining--;

        if (restRemaining > 0) {
            timerEl.textContent = `REST: ${restRemaining}s`;
            return;
        }

        clearInterval(restInterval);
        restInterval = null;
        timerEl.textContent = "REST COMPLETE";
        advanceWorkoutAfterRest();
    }, 1000);
}

function advanceWorkoutAfterRest() {
    const activeList = getActiveWorkoutList();
    const exercise = activeList[player.currentWorkout];
    if (!exercise) return;

    // More sets remaining on current exercise -> advance to next set
    if (player.currentSet < exercise.sets) {
        player.currentSet += 1;
        savePlayer();
        renderWorkoutView();
        return;
    }

    // All sets & final rest for current exercise completed -> award exercise XP & unlock next
    addXP(xpRewards.workoutPerExercise);
    player.currentWorkout += 1;
    player.currentSet = 1;

    if (player.currentWorkout >= activeList.length) {
        finishSession(activeList.length);
        return;
    }

    savePlayer();
    renderStatus();
    renderWorkoutView();
}

function finishSession(exerciseCount) {
    const mission = getCurrentMission();
    const totalSessionXP =
        exerciseCount * xpRewards.workoutPerExercise +
        dailyQuestData.reward +
        mission.reward;

    player.sessionCompleted = true;
    player.sessionStarted = false;
    player.currentWorkout = 0;
    player.currentSet = 1;
    player.completedSessions += 1;
    player.lastSession = Date.now();
    player.dailyQuestCompleted = true;
    player.missionQuestCompleted = true;
    player.questsCompletedCount = (player.questsCompletedCount || 0) + 2;
    player.penaltyAckedForLastSession = false;
    player.recoveryNotified = false;

    addXP(dailyQuestData.reward + mission.reward);
    evaluateAchievements();

    player.history.unshift({
        date: new Date().toLocaleString(),
        category: player.category,
        level: player.level,
        xpEarned: totalSessionXP,
        questsCompleted: ["Daily Quest", mission.name]
    });

    savePlayer();

    notify("QUEST COMPLETED.", `Daily Quest & ${mission.name} completed (+${dailyQuestData.reward + mission.reward} XP).`);
    renderStatus();
    renderDailyQuest();
    renderMissionQuest();
    renderWorkoutView();
    renderAchievements();
    renderHistory();
    updateRecoveryDisplay();
}

// =================================
// XP, LEVEL & ACHIEVEMENTS
// =================================

function addXP(amount) {
    player.xp += amount;
    let leveledUp = false;

    while (player.xp >= levelSettings.xpRequired) {
        player.xp -= levelSettings.xpRequired;
        player.level += 1;
        leveledUp = true;
    }

    if (leveledUp) {
        notify("LEVEL UP.", `You reached Level ${player.level}!`);
    }
    evaluateAchievements();
    savePlayer();
}

function evaluateAchievements() {
    const unlock = (id) => {
        if (!player.unlockedAchievements.includes(id)) {
            player.unlockedAchievements.push(id);
        }
    };

    if (player.completedSessions >= 1) unlock("first_session");
    if ((player.questsCompletedCount || 0) >= 1) unlock("first_quest");
    if (player.completedSessions >= 5) unlock("five_sessions");
    if (player.level >= 2) unlock("first_level_up");
    if (player.completedSessions >= 3) unlock("consistency");
}

function renderAchievements() {
    const container = document.getElementById("achievements-list");
    container.innerHTML = "";

    achievementDefinitions.forEach((ach) => {
        const isUnlocked = player.unlockedAchievements.includes(ach.id);
        const card = document.createElement("div");
        card.className = `achievement-card ${isUnlocked ? "unlocked" : ""}`;

        const title = document.createElement("strong");
        title.textContent = `${isUnlocked ? "★ " : ""}${ach.name}`;

        const desc = document.createElement("p");
        desc.textContent = ach.description;

        card.append(title, desc);
        container.appendChild(card);
    });
}

// =================================
// RECOVERY & 48-HOUR PENALTY QUEST
// =================================

function formatRemainingTime(ms) {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function startRecoveryLoop() {
    if (recoveryInterval) {
        clearInterval(recoveryInterval);
        recoveryInterval = null;
    }
    updateRecoveryDisplay();
    recoveryInterval = setInterval(updateRecoveryDisplay, 1000);
}

function updateRecoveryDisplay() {
    if (!player) return;

    const statusEl = document.getElementById("recovery-status");
    const badgeEl = document.getElementById("recovery-badge");
    const nextBtn = document.getElementById("next-session-btn");
    const penaltyBox = document.getElementById("penalty-quest-box");

    if (!player.lastSession) {
        statusEl.textContent = "Ready for your first home workout session.";
        badgeEl.textContent = "READY";
        badgeEl.className = "quest-badge completed";
        nextBtn.hidden = true;
        penaltyBox.hidden = true;
        return;
    }

    const elapsedMs = Date.now() - player.lastSession;
    const recoveryMs = restSettings.recoveryHours * 60 * 60 * 1000;
    const penaltyMs = restSettings.penaltyAfterHours * 60 * 60 * 1000;

    // 48-hour absence triggers gentle Recovery Quest
    if (elapsedMs >= penaltyMs && !player.penaltyAckedForLastSession) {
        penaltyBox.hidden = false;
        document.getElementById("penalty-description").textContent = penaltyQuest.description;
        document.getElementById("penalty-reward").textContent = penaltyQuest.reward;
    } else {
        penaltyBox.hidden = true;
    }

    if (elapsedMs >= recoveryMs) {
        badgeEl.textContent = "COMPLETE";
        badgeEl.className = "quest-badge completed";
        statusEl.textContent = "24-hour recovery complete. You may begin your next session whenever you feel ready.";
        nextBtn.hidden = !player.sessionCompleted;

        if (!player.recoveryNotified && player.sessionCompleted) {
            player.recoveryNotified = true;
            savePlayer();
            notify("RECOVERY COMPLETE.", "Your 24-hour recovery period has finished.");
        }
    } else {
        const remainingMs = recoveryMs - elapsedMs;
        badgeEl.textContent = "RECOVERING";
        badgeEl.className = "quest-badge warning";
        statusEl.textContent = `Recovery countdown: ${formatRemainingTime(remainingMs)} remaining.`;
        nextBtn.hidden = true;
    }
}

function completePenaltyQuest() {
    if (!player) return;
    player.penaltyAckedForLastSession = true;
    player.questsCompletedCount = (player.questsCompletedCount || 0) + 1;
    addXP(penaltyQuest.reward);
    evaluateAchievements();
    savePlayer();

    notify("QUEST COMPLETED.", `Recovery Quest completed (+${penaltyQuest.reward} XP).`);
    renderStatus();
    renderAchievements();
    updateRecoveryDisplay();
}

function startNextSession() {
    if (!player || !canStartWorkoutNow()) {
        notify("RECOVERY IN PROGRESS.", "Recovery period is not complete yet.");
        return;
    }

    player.sessionCompleted = false;
    player.sessionStarted = false;
    player.dailyQuestCompleted = false;
    player.missionQuestCompleted = false;
    player.recoveryNotified = false;
    player.currentWorkout = 0;
    player.currentSet = 1;
    savePlayer();

    showPlayer();
}

// =================================
// WORKOUT HISTORY
// =================================

function renderHistory() {
    const historyEl = document.getElementById("history-list");
    historyEl.innerHTML = "";

    if (!player.history || player.history.length === 0) {
        const empty = document.createElement("p");
        empty.className = "muted-text";
        empty.textContent = "No completed sessions yet.";
        historyEl.appendChild(empty);
        return;
    }

    player.history.forEach((entry) => {
        const item = document.createElement("div");
        item.className = "history-item";
        const dateEl = document.createElement("strong");
        dateEl.textContent = entry.date;
        const details = document.createTextNode(
            ` — ${entry.category} | Level ${entry.level} | +${entry.xpEarned} XP | Quests: ${entry.questsCompleted.join(", ")}`
        );
        item.append(dateEl, details);
        historyEl.appendChild(item);
    });
}

// =================================
// LOGOUT SYSTEM
// =================================

function logout() {
    if (restInterval) {
        clearInterval(restInterval);
        restInterval = null;
    }
    if (recoveryInterval) {
        clearInterval(recoveryInterval);
        recoveryInterval = null;
    }
    restRemaining = 0;

    if (isTestingAccount) {
        player = null;
        isTestingAccount = false;
    } else {
        savePlayer();
        localStorage.removeItem(STORAGE_ACTIVE_USER_KEY);
        player = null;
    }

    notificationArea.innerHTML = "";
    loginSection.hidden = false;
    categorySection.hidden = true;
    dashboardSection.hidden = true;

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    document.getElementById("login-message").textContent = "";
    document.getElementById("rest-timer").textContent = "";
}

// =================================
// AUTO LOGIN (NORMAL ACCOUNTS ONLY)
// =================================

(function initAutoLogin() {
    const activeUsername = localStorage.getItem(STORAGE_ACTIVE_USER_KEY);
    if (!activeUsername || activeUsername === TEST_USERNAME) {
        return;
    }

    const accounts = getStoredAccounts();
    const savedPlayer = accounts[activeUsername];
    if (savedPlayer && !savedPlayer.isTester) {
        isTestingAccount = false;
        player = savedPlayer;
        showPlayer();
    }
})();
