/**
 * StuckNoMore - Analysis Engine
 * Logic-based classification (no heavy AI)
 * Classifies users into exactly ONE state
 */

import type {
  DiagnosisFormData,
  ClarityReport,
  UserState,
  Verdict,
  ActionPlanWeek,
} from "@/types";

const SCATTERED_KEYWORDS = [
  "everything",
  "multiple",
  "many",
  "several",
  "both",
  "frontend and backend",
  "full stack",
  "dsa and ml",
  "machine learning and web",
  "react and python and java",
];

const TECH_AREAS = ["frontend", "backend", "dsa", "algorithms", "ml", "ai", "web dev", "react", "node"];

export function analyzeDiagnosis(data: DiagnosisFormData): ClarityReport {
  const state = classifyState(data);
  const { verdict, honestFeedback, stopDoing, doNext, actionPlan, checkpointStatement } =
    generateReport(state, data);
  return {
    state,
    verdict,
    honestFeedback,
    stopDoing,
    doNext,
    actionPlan,
    checkpointStatement,
  };
}

function classifyState(data: DiagnosisFormData): UserState {
  const learning = data.learningNow.toLowerCase();
  const confusion = data.biggestConfusion.toLowerCase();
  const hardest = data.hardestThingNow.toLowerCase();

  // Too scattered: learning many things, few hours spread thin
  const isScattered =
    SCATTERED_KEYWORDS.some((k) => learning.includes(k)) ||
    (data.learningNow.split(",").length >= 3 && data.hoursPerWeek < 15);

  if (isScattered) return "too_scattered";

  // Too early: less than 2 months or very few hours
  if (data.learningSinceMonths < 2 && data.hoursPerWeek < 10) {
    return "too_early_to_judge";
  }

  // Almost job-ready: has projects, decent time invested, mentions confidence/doubt
  const confidenceKeywords = ["confidence", "doubt", "ready", "qualified", "impostor", "worthy"];
  const seemsReady =
    data.hasProjects &&
    data.learningSinceMonths >= 4 &&
    data.hoursPerWeek >= 10 &&
    (confidenceKeywords.some((k) => confusion.includes(k)) ||
      confidenceKeywords.some((k) => hardest.includes(k)));

  if (seemsReady) return "almost_job_ready";

  // Right direction, weak execution: knows what to do but not doing enough
  const weakExecution =
    data.hoursPerWeek < 10 ||
    !data.hasProjects ||
    (data.learningSinceMonths >= 3 && !data.hasProjects);

  if (weakExecution && data.learningSinceMonths >= 2) return "right_direction_weak_execution";

  // Right effort, wrong direction: working hard but learning wrong/outdated things
  const wrongDirection =
    data.hoursPerWeek >= 15 &&
    data.learningSinceMonths >= 4 &&
    !data.hasProjects &&
    (learning.includes("tutorial") || learning.includes("course") || learning.includes("theory"));

  if (wrongDirection) return "right_effort_wrong_direction";

  // Default: right direction, weak execution
  return "right_direction_weak_execution";
}

function generateReport(state: UserState, data: DiagnosisFormData): Omit<ClarityReport, "state"> {
  const base = getBaseContent(state, data);
  return {
    verdict: base.verdict,
    honestFeedback: base.honestFeedback,
    stopDoing: base.stopDoing,
    doNext: base.doNext,
    actionPlan: generateActionPlan(state, data),
    checkpointStatement: base.checkpointStatement,
  };
}

function getBaseContent(
  state: UserState,
  data: DiagnosisFormData
): Omit<ClarityReport, "state" | "actionPlan"> {
  switch (state) {
    case "right_effort_wrong_direction":
      return {
        verdict: "switch",
        honestFeedback: `You've put in ${data.hoursPerWeek} hours/week for ${data.learningSinceMonths} months — that's real effort. But your energy is going into learning, not building. The job market cares about what you've built, not what courses you've finished.`,
        stopDoing: [
          "More tutorials or courses",
          "Learning new tech without building anything",
          "Chasing the next 'must-learn' framework",
          "Theory without practice",
        ],
        doNext: [
          "Pick ONE small project and finish it this week",
          "Deploy it (Vercel, Netlify, GitHub Pages — free)",
          "Add it to your resume and GitHub",
          "Start applying while you build the next one",
        ],
        checkpointStatement:
          "In 30 days, you should have at least 1 deployed project on your resume and 10+ applications sent.",
      };

    case "right_direction_weak_execution":
      return {
        verdict: "continue",
        honestFeedback: `You're on the right track with ${data.learningNow}. The issue isn't direction — it's consistency. ${data.hoursPerWeek} hours/week over ${data.learningSinceMonths} months isn't enough to build real skills. You need to commit or you'll stay stuck.`,
        stopDoing: [
          "Inconsistent learning (2 hours one week, 0 the next)",
          "Switching focus when it gets hard",
          "Learning without building",
          "Waiting for the 'right time' to start projects",
        ],
        doNext: [
          `Block ${Math.min(data.hoursPerWeek + 5, 20)} hours per week — same time, same days`,
          "Build ONE project from start to deploy",
          "Write code every single day, even if it's 30 minutes",
          "Track your hours — accountability works",
        ],
        checkpointStatement:
          "In 30 days, you should have a consistent schedule, 1 complete project, and a habit of coding daily.",
      };

    case "too_scattered":
      return {
        verdict: "narrow_focus",
        honestFeedback: `You're learning ${data.learningNow} — that's too many things at once. Spreading yourself thin means you'll never get good enough at any one thing to get a job. Pick one lane.`,
        stopDoing: [
          "Learning multiple domains simultaneously",
          "Adding new tech to your list",
          "Trying to be 'full stack' before being good at one thing",
          "Jumping to the next exciting thing",
        ],
        doNext: [
          "Choose ONE: Frontend OR Backend OR DSA (for product companies) OR ML — based on your degree and interest",
          "Drop everything else for 90 days",
          "Go deep: one tech, one project, one goal",
          "Finish one project before starting another",
        ],
        checkpointStatement:
          "In 30 days, you should have clearly chosen one focus area and built 1 complete project in that lane.",
      };

    case "too_early_to_judge":
      return {
        verdict: "continue",
        honestFeedback: `You've only been at this for ${data.learningSinceMonths} month(s) with ${data.hoursPerWeek} hours/week. That's not enough time or practice to know if you're on the right path. Keep going before you judge yourself.`,
        stopDoing: [
          "Comparing yourself to people who've been at it for years",
          "Doubting too early",
          "Switching direction because it feels hard",
          "Expecting results in weeks",
        ],
        doNext: [
          "Give it at least 3 months before re-evaluating",
          "Increase to 10+ hours/week if possible",
          "Start building something small — even a TODO app",
          "Focus on one area, not everything",
        ],
        checkpointStatement:
          "In 30 days, you should have a clear learning schedule and 1 small project in progress.",
      };

    case "almost_job_ready":
      return {
        verdict: "continue",
        honestFeedback: `You have projects, you've put in the time. The gap isn't skill — it's confidence. Many people feel like impostors even when they're ready. The only way to know is to apply.`,
        stopDoing: [
          "Waiting until you feel 'ready'",
          "More learning before applying",
          "Comparing yourself to seniors or experts",
          "Perfectionism on resumes or projects",
        ],
        doNext: [
          "Apply to 5 companies this week — no exceptions",
          "Get your resume reviewed (free: Reddit r/resumes, friends)",
          "Practice talking about your projects out loud",
          "Treat rejections as data, not verdicts",
        ],
        checkpointStatement:
          "In 30 days, you should have 20+ applications sent and at least 2–3 interview conversations.",
      };

    default:
      return getBaseContent("right_direction_weak_execution", data);
  }
}

function generateActionPlan(state: UserState, data: DiagnosisFormData): ActionPlanWeek[] {
  const plans: Record<UserState, ActionPlanWeek[]> = {
    right_effort_wrong_direction: [
      {
        week: 1,
        focus: "Build, don't learn",
        tasks: [
          "Choose 1 project: Todo app, Weather app, or Portfolio",
          "Build 80% of it — ignore perfection",
          "Commit code daily to GitHub",
        ],
      },
      {
        week: 2,
        focus: "Finish and deploy",
        tasks: [
          "Complete the project",
          "Deploy (Vercel/Netlify)",
          "Add to resume and LinkedIn",
        ],
      },
      {
        week: 3,
        focus: "Apply + build next",
        tasks: [
          "Send 10 applications",
          "Start a 2nd, slightly harder project",
          "Document what you're building",
        ],
      },
      {
        week: 4,
        focus: "Momentum",
        tasks: [
          "Another 10 applications",
          "Finish 2nd project or get close",
          "Ask for 1 resume review",
        ],
      },
    ],
    right_direction_weak_execution: [
      {
        week: 1,
        focus: "Lock in your schedule",
        tasks: [
          "Block fixed hours (e.g., 7–9 PM daily)",
          "Build for 1 hour minimum every day",
          "Pick one project to focus on",
        ],
      },
      {
        week: 2,
        focus: "Consistency over volume",
        tasks: [
          "7 days of code — no zeros",
          "Project at 50% completion",
          "Track hours in a spreadsheet",
        ],
      },
      {
        week: 3,
        focus: "Finish the project",
        tasks: [
          "Deploy the project",
          "Add to GitHub and resume",
          "Continue daily coding",
        ],
      },
      {
        week: 4,
        focus: "Build the habit",
        tasks: [
          "Start project #2",
          "Maintain 10+ hours/week",
          "One week without missing a day",
        ],
      },
    ],
    too_scattered: [
      {
        week: 1,
        focus: "Choose one lane",
        tasks: [
          "Write down: Frontend / Backend / DSA / ML",
          "Pick ONE — no 'and' or 'both'",
          "Uninstall or archive everything else",
        ],
      },
      {
        week: 2,
        focus: "Go deep",
        tasks: [
          "One tech stack only",
          "One tutorial or course — finish it",
          "Start one project in that stack",
        ],
      },
      {
        week: 3,
        focus: "Build",
        tasks: ["Complete the project", "Deploy it", "Add to portfolio"],
      },
      {
        week: 4,
        focus: "Stay narrow",
        tasks: [
          "No new tech this month",
          "Improve the existing project",
          "Plan project #2 in same stack",
        ],
      },
    ],
    too_early_to_judge: [
      {
        week: 1,
        focus: "Set the base",
        tasks: [
          "Fix your schedule: 10 hours/week minimum",
          "Choose one learning path",
          "Start a simple project (TODO, calculator)",
        ],
      },
      {
        week: 2,
        focus: "Build the habit",
        tasks: [
          "Code 5 days minimum",
          "Project at 30% done",
          "No switching — stay on one thing",
        ],
      },
      {
        week: 3,
        focus: "Progress",
        tasks: [
          "Project at 70% done",
          "10+ hours again",
          "Document your learning",
        ],
      },
      {
        week: 4,
        focus: "First milestone",
        tasks: [
          "Finish and deploy the project",
          "Reflect: what felt hard?",
          "Plan month 2",
        ],
      },
    ],
    almost_job_ready: [
      {
        week: 1,
        focus: "Apply now",
        tasks: [
          "Apply to 5 companies",
          "Get resume reviewed",
          "Prep 2-min project pitch",
        ],
      },
      {
        week: 2,
        focus: "Volume",
        tasks: [
          "10 more applications",
          "Practice mock interview (friend or YouTube)",
          "Track applications in a sheet",
        ],
      },
      {
        week: 3,
        focus: "Follow up",
        tasks: [
          "Reply to any recruiter emails",
          "10 more applications",
          "Improve project demos if needed",
        ],
      },
      {
        week: 4,
        focus: "Keep going",
        tasks: [
          "20+ total applications",
          "Any interview = win",
          "Iterate based on feedback",
        ],
      },
    ],
  };
  return plans[state];
}
