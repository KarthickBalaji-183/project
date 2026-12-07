// =================================
// PLAYER SYSTEM - DATA.JS
// =================================

// Internal rank mapping (buttons only display category names)
const ranks = {
    Beginner: "E Rank",
    Intermediate: "D Rank",
    Adaptive: "C Rank"
};

// XP reward rules
const xpRewards = {
    workoutPerExercise: 10,
    dailyQuest: 50,
    missionQuest: 30,
    recoveryQuest: 20
};

// Level progression settings
const levelSettings = {
    startingLevel: 1,
    startingXP: 0,
    xpRequired: 100
};

// Fixed Daily Quest (stays the same every day)
const dailyQuestData = {
    title: "GETTING READY TO BECOME STRONGER",
    reward: xpRewards.dailyQuest,
    tasks: [
        "Complete today's assigned workout.",
        "Take proper rest between sets.",
        "Complete today's session."
    ]
};

// Rotating Mission Quests (changes deterministically by completed sessions)
const missionQuests = [
    {
        name: "MISSION 01: FIRST STEP",
        description: "Complete today's home workout session at a steady, comfortable pace.",
        reward: xpRewards.missionQuest
    },
    {
        name: "MISSION 02: CONTROLLED BREATHING",
        description: "Respect every 30-second rest timer between sets without rushing.",
        reward: xpRewards.missionQuest
    },
    {
        name: "MISSION 03: STEADY FORM",
        description: "Focus on clean posture and controlled repetitions for every movement.",
        reward: xpRewards.missionQuest
    },
    {
        name: "MISSION 04: BALANCED RECOVERY",
        description: "Finish your assigned exercises and follow the cool-down guidance.",
        reward: xpRewards.missionQuest
    },
    {
        name: "MISSION 05: CONSISTENT PLAYER",
        description: "Complete your Daily Quest and record today's session in your log.",
        reward: xpRewards.missionQuest
    }
];

// Rest & recovery timings
const restSettings = {
    exerciseRest: 30,
    recoveryHours: 24,
    penaltyAfterHours: 48
};

// Gentle 48-hour Penalty Quest (Recovery-focused, never punitive)
const penaltyQuest = {
    name: "RECOVERY QUEST",
    description:
        "RECOVERY QUEST: Take a gentle recovery day. Try comfortable stretching or light walking. Rest if needed.",
    reward: xpRewards.recoveryQuest
};

// Warm-up & Cool-down guidance (home-safe, no equipment)
const guidanceData = {
    warmup: [
        "Roll your shoulders forward and backward gently for 20 seconds.",
        "March slowly in place and swing your arms comfortably for 30 seconds.",
        "Take 3 slow, deep breaths before starting Exercise 1."
    ],
    cooldown: [
        "Walk slowly around your room for 1 minute to let your heart rate settle.",
        "Gently stretch your chest, shoulders, and calves without forcing any stretch.",
        "Drink water and allow your body 24 hours to recover."
    ]
};

// Home-only exercises with detailed instructions & easier alternatives
const workouts = {
    Beginner: [
        {
            name: "Marching in Place",
            sets: 2,
            reps: 12,
            rest: 30,
            minSessions: 0,
            instructions: {
                startingPosition: "Stand tall with your feet hip-width apart and arms relaxed at your sides.",
                movement: "Lift one knee to a comfortable waist-below height while swinging the opposite arm, then alternate sides.",
                correctForm: "Keep your chest lifted, gaze forward, and land softly on the balls of your feet.",
                safety: "Keep the pace gentle. Stop or slow down immediately if you feel dizzy or out of breath."
            },
            easierAlternative: "Slow down the march or hold the back of a sturdy chair for balance."
        },
        {
            name: "Wall Push-ups",
            sets: 2,
            reps: 10,
            rest: 30,
            minSessions: 0,
            instructions: {
                startingPosition: "Stand about an arm's length from a wall, placing both palms flat on the wall at shoulder height.",
                movement: "Bend your elbows to bring your chest slowly toward the wall, pause briefly, then press back to the start.",
                correctForm: "Keep your body in a straight line from head to heels with elbows angled slightly downward.",
                safety: "Avoid locking your elbows at the top and stop if you feel sharp wrist or shoulder discomfort."
            },
            easierAlternative: "Step your feet closer to the wall to reduce resistance."
        },
        {
            name: "Chair Squats",
            sets: 2,
            reps: 8,
            rest: 30,
            minSessions: 0,
            instructions: {
                startingPosition: "Stand in front of a sturdy chair with feet shoulder-width apart and toes slightly turned out.",
                movement: "Push your hips back and bend your knees slowly until you lightly tap the chair, then stand back up.",
                correctForm: "Keep your weight balanced across your whole foot and your chest upright.",
                safety: "Do not drop quickly onto the chair; sit down fully and rest if your knees feel strained."
            },
            easierAlternative: "Use a slightly higher chair or push lightly off the armrests to stand."
        },
        {
            name: "Standing Knee Raises",
            sets: 2,
            reps: 10,
            rest: 30,
            minSessions: 0,
            instructions: {
                startingPosition: "Stand upright beside a wall or chair for light support, feet hip-width apart.",
                movement: "Slowly raise one knee toward hip height, lower it with control, and alternate legs.",
                correctForm: "Engage your core lightly without leaning backward as you lift your knee.",
                safety: "Only lift as high as is comfortable for your hips and lower back."
            },
            easierAlternative: "Lift each knee just a few inches off the floor while holding a wall."
        },
        {
            name: "Standing Calf Raises",
            sets: 2,
            reps: 10,
            rest: 30,
            minSessions: 2,
            instructions: {
                startingPosition: "Stand behind a sturdy chair with fingertips resting lightly on the backrest.",
                movement: "Press through the balls of your feet to lift your heels smoothly, pause for 1 second, then lower slowly.",
                correctForm: "Keep your ankles steady and avoid rolling outward onto your pinky toes.",
                safety: "Move slowly so your calves do not cramp; shake out your legs if needed."
            },
            easierAlternative: "Perform seated heel raises while sitting upright in a chair."
        }
    ],

    Intermediate: [
        {
            name: "Brisk Marching in Place",
            sets: 2,
            reps: 15,
            rest: 30,
            minSessions: 0,
            instructions: {
                startingPosition: "Stand upright with feet hip-width apart and elbows bent softly at 90 degrees.",
                movement: "Drive alternating knees up cleanly to mid-thigh height in a steady rhythm.",
                correctForm: "Keep your torso tall, core braced lightly, and shoulders relaxed away from your ears.",
                safety: "Breathe steadily throughout; never hold your breath during rhythmic movement."
            },
            easierAlternative: "Lower your knee height and switch to a relaxed walking pace."
        },
        {
            name: "Knee Push-up",
            sets: 2,
            reps: 15,
            rest: 30,
            minSessions: 0,
            instructions: {
                startingPosition: "Kneel on a soft mat or folded towel with hands placed slightly wider than shoulder-width.",
                movement: "Lower your chest slowly toward the floor until elbows bend near 90 degrees, then press smoothly back up.",
                correctForm: "Maintain a straight line from your head through your shoulders and hips to your knees.",
                safety: "Place a folded towel under your knees for comfort and stop if your lower back begins to sag."
            },
            easierAlternative: "Switch to Wall Push-ups or reduce to 8–10 comfortable repetitions."
        },
        {
            name: "Bodyweight Squats",
            sets: 2,
            reps: 12,
            rest: 30,
            minSessions: 0,
            instructions: {
                startingPosition: "Stand with feet shoulder-width apart and arms extended forward or hands clasped at chest height.",
                movement: "Sit your hips back and bend your knees to a comfortable depth, then press through your heels to stand.",
                correctForm: "Track your knees gently in line with your toes and keep your spine neutral.",
                safety: "Use only a pain-free range of motion; do not force deep squats."
            },
            easierAlternative: "Perform Chair Squats to limit depth and add support."
        },
        {
            name: "Standing Knee Raises",
            sets: 2,
            reps: 15,
            rest: 30,
            minSessions: 0,
            instructions: {
                startingPosition: "Stand tall with feet hip-width apart and hands lightly resting near your waist.",
                movement: "Lift one knee smoothly to hip level, pause briefly with balance, lower it, and switch sides.",
                correctForm: "Keep your standing leg slightly soft at the knee and your torso upright.",
                safety: "Keep a chair or wall within reach in case you need balance support."
            },
            easierAlternative: "Hold onto a wall lightly and perform 10 slower raises."
        },
        {
            name: "Glute Bridges",
            sets: 2,
            reps: 12,
            rest: 30,
            minSessions: 2,
            instructions: {
                startingPosition: "Lie flat on your back on a mat or carpet with knees bent and feet flat hip-width apart.",
                movement: "Press through your heels to lift your hips until thighs and torso align, pause, and lower slowly.",
                correctForm: "Squeeze your glutes gently at the top without arching your lower back excessively.",
                safety: "Keep your neck relaxed on the floor and stop if you feel cramping in your hamstrings."
            },
            easierAlternative: "Lift your hips only halfway up and take a brief pause between reps."
        }
    ],

    Adaptive: [
        {
            name: "High-Knee March",
            sets: 2,
            reps: 20,
            rest: 30,
            minSessions: 0,
            instructions: {
                startingPosition: "Stand tall in a clear space with feet hip-width apart and arms ready to swing.",
                movement: "Lift each knee smoothly toward waist height in a controlled, low-impact alternating march.",
                correctForm: "Keep your pelvis level, core engaged, and footfalls quiet on the floor.",
                safety: "No jumping required; slow down if your breathing becomes strained."
            },
            easierAlternative: "Reduce pace to a steady march with lower knee lifts."
        },
        {
            name: "Incline Push-ups",
            sets: 2,
            reps: 12,
            rest: 30,
            minSessions: 0,
            instructions: {
                startingPosition: "Place both hands firmly on the edge of a sturdy counter, desk, or stable sofa arm.",
                movement: "Lower your chest slowly toward the surface, keep elbows tucked near 45 degrees, and press back up.",
                correctForm: "Keep your body straight from head to heels and engage your core throughout.",
                safety: "Ensure the surface cannot slide or tip before placing your weight on it."
            },
            easierAlternative: "Use a wall instead of a lower surface, or switch to Knee Push-ups."
        },
        {
            name: "Bodyweight Squats",
            sets: 2,
            reps: 15,
            rest: 30,
            minSessions: 0,
            instructions: {
                startingPosition: "Stand with feet just outside hip-width, toes pointed slightly outward.",
                movement: "Lower smoothly into a controlled squat over 2 seconds, then drive evenly through your feet to stand.",
                correctForm: "Keep heels planted on the floor, chest open, and knees aligned with toes.",
                safety: "Stop short of any knee or hip pinching and rest between sets."
            },
            easierAlternative: "Narrow the range of motion to half-squats or use a chair behind you."
        },
        {
            name: "Supported Reverse Lunges",
            sets: 2,
            reps: 10,
            rest: 30,
            minSessions: 0,
            instructions: {
                startingPosition: "Stand tall beside a chair or wall for light fingertip balance, feet hip-width apart.",
                movement: "Step one foot comfortably backward, bend both knees gently, then step forward to return and switch legs.",
                correctForm: "Keep your front knee stacked over your ankle and torso upright.",
                safety: "Keep the step short if your knees feel sensitive; never drop your back knee hard onto the floor."
            },
            easierAlternative: "Perform small step-backs without bending the knees deeply."
        },
        {
            name: "Alternating Bird-Dog",
            sets: 2,
            reps: 12,
            rest: 30,
            minSessions: 2,
            instructions: {
                startingPosition: "Start on hands and knees on a soft mat, wrists under shoulders and knees under hips.",
                movement: "Slowly extend one arm forward and the opposite leg straight back, hold 1 second, return, and switch.",
                correctForm: "Keep your hips square to the floor and your gaze looking straight down.",
                safety: "Extend only your leg at first if balancing both limbs feels unsteady."
            },
            easierAlternative: "Slide one foot back along the floor without lifting your arm."
        }
    ]
};

// Achievements displayed in the Player Dashboard
const achievementDefinitions = [
    {
        id: "first_session",
        name: "First Session",
        description: "Complete your first home workout session."
    },
    {
        id: "first_quest",
        name: "First Quest Completed",
        description: "Complete your first Daily Quest or Mission Quest."
    },
    {
        id: "five_sessions",
        name: "Five Sessions Completed",
        description: "Complete 5 total workout sessions."
    },
    {
        id: "first_level_up",
        name: "First Level Up",
        description: "Reach Level 2 through consistent training."
    },
    {
        id: "consistency",
        name: "Consistency Achievement",
        description: "Complete 3 or more sessions without skipping recovery."
    }
];
