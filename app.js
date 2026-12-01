(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const CHECKOUT_URL = ""; // Add the live product checkout URL after the seller account is configured.
  const MAX_COURSES = 12;
  let latestPlan = [];

  $("year").textContent = new Date().getFullYear();

  function number(id) {
    const value = Number($(id).value);
    return Number.isFinite(value) ? value : NaN;
  }
  function show(id, message) {
    const node = $(id);
    if (node) node.textContent = message;
  }
  function addCourseRow(credits = "", grade = "") {
    const count = $("courseRows").querySelectorAll(".course-row").length;
    if (count >= MAX_COURSES) {
      show("sgpaResult", "You can add up to 12 courses in one calculation.");
      return;
    }
    const row = document.createElement("div");
    row.className = "course-row";
    const creditsLabel = document.createElement("label");
    creditsLabel.append("Course " + (count + 1) + " credits");
    const creditsInput = document.createElement("input");
    creditsInput.className = "credits";
    creditsInput.type = "number";
    creditsInput.min = "0.5";
    creditsInput.max = "30";
    creditsInput.step = "0.5";
    creditsInput.value = credits;
    creditsLabel.append(creditsInput);

    const gradeLabel = document.createElement("label");
    gradeLabel.append("Grade points");
    const gradeInput = document.createElement("input");
    gradeInput.className = "grade";
    gradeInput.type = "number";
    gradeInput.min = "0";
    gradeInput.max = "10";
    gradeInput.step = "0.1";
    gradeInput.value = grade;
    gradeLabel.append(gradeInput);

    const remove = document.createElement("button");
    remove.className = "remove-row";
    remove.type = "button";
    remove.setAttribute("aria-label", "Remove course");
    remove.textContent = "×";
    row.append(creditsLabel, gradeLabel, remove);
    $("courseRows").append(row);
  }

  $("addCourse").addEventListener("click", () => addCourseRow(3, 8));
  $("courseRows").addEventListener("click", (event) => {
    const button = event.target.closest(".remove-row");
    if (!button) return;
    const rows = $("courseRows").querySelectorAll(".course-row");
    if (rows.length <= 1) {
      show("sgpaResult", "Keep at least one course in the calculation.");
      return;
    }
    button.closest(".course-row").remove();
    show("sgpaResult", "Course removed. Calculate again to update your SGPA.");
  });

  $("calcSgpa").addEventListener("click", () => {
    const rows = [...$("courseRows").querySelectorAll(".course-row")];
    let creditsTotal = 0;
    let pointsTotal = 0;
    for (const row of rows) {
      const credits = Number(row.querySelector(".credits").value);
      const grade = Number(row.querySelector(".grade").value);
      if (!Number.isFinite(credits) || credits <= 0 || credits > 30 ||
          !Number.isFinite(grade) || grade < 0 || grade > 10) {
        show("sgpaResult", "Check every course: credits must be above 0 and grade points must be 0–10.");
        return;
      }
      creditsTotal += credits;
      pointsTotal += credits * grade;
    }
    const sgpa = pointsTotal / creditsTotal;
    show("sgpaResult", "Estimated SGPA: " + sgpa.toFixed(2) + " / 10 · " +
      creditsTotal.toFixed(1) + " total credits");
  });

  $("calcCgpa").addEventListener("click", () => {
    const current = number("currentCgpa");
    const completed = number("completedCredits");
    const next = number("nextSgpa");
    const nextCredits = number("nextCredits");
    if (![current, completed, next, nextCredits].every(Number.isFinite) ||
        current < 0 || current > 10 || completed < 0 ||
        next < 0 || next > 10 || nextCredits <= 0) {
      show("cgpaResult", "Enter a current CGPA and next SGPA from 0–10, completed credits (0 or more), and next-semester credits above 0.");
      return;
    }
    if (completed + nextCredits <= 0) {
      show("cgpaResult", "Enter valid credit totals to calculate an estimate.");
      return;
    }
    const updated = (current * completed + next * nextCredits) / (completed + nextCredits);
    show("cgpaResult", "Projected CGPA: " + updated.toFixed(2) + " / 10 · estimate only; verify your university's grading rules.");
  });

  $("calcAttendance").addEventListener("click", () => {
    const attended = number("attended");
    const held = number("held");
    const target = number("targetAttendance");
    if (![attended, held, target].every(Number.isFinite) ||
        held <= 0 || attended < 0 || attended > held ||
        target <= 0 || target > 100) {
      show("attendanceResult", "Enter valid numbers: attended classes cannot exceed total classes, and the target must be 1–100%.");
      return;
    }
    const current = attended / held * 100;
    const maxMissed = Math.floor((attended * 100 / target) - held + 1e-9);
    if (maxMissed >= 0) {
      show("attendanceResult", "Current attendance: " + current.toFixed(1) + "%. You can miss up to " +
        maxMissed + " more class(es) and remain at or above " + target + "%, assuming no policy changes.");
    } else if (target === 100) {
      show("attendanceResult", "Current attendance: " + current.toFixed(1) + "%. A 100% target cannot be reached after any missed class; attend every remaining class to preserve your percentage.");
    } else {
      const needed = Math.ceil((target * held - attended * 100) / (100 - target));
      show("attendanceResult", "Current attendance: " + current.toFixed(1) + "%. Attend the next " +
        needed + " consecutive class(es) to reach " + target + "%, assuming no more absences.");
    }
  });

  $("calcCountdown").addEventListener("click", () => {
    const raw = $("examDate").value;
    if (!raw) {
      show("countdownResult", "Choose an exam date first.");
      return;
    }
    const [year, month, day] = raw.split("-").map(Number);
    const exam = new Date(year, month - 1, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const days = Math.round((exam.getTime() - today.getTime()) / 86400000);
    const name = $("examName").value.trim() || "Your exam";
    const strong = $("countdownResult").querySelector("strong");
    const span = $("countdownResult").querySelector("span");
    strong.textContent = days < 0 ? "Past" : days === 0 ? "TODAY" : String(days);
    span.textContent = days < 0 ? name + " date has passed." :
      days === 0 ? name + " is today. Focus on a calm final review." :
      "days until " + name + ". Choose the next small task and start.";
  });

  function makePlan() {
    const totalMinutes = Number($("studyMinutes").value);
    const count = Number($("subjectCount").value);
    if (!Number.isInteger(totalMinutes) || totalMinutes < 15 || totalMinutes > 900 ||
        !Number.isInteger(count) || count < 1 || count > 8) {
      show("studyPlan", "Choose 15–900 minutes and 1–8 subjects.");
      latestPlan = [];
      return;
    }
    const rawNames = $("subjectNames").value.split(",").map(s => s.trim()).filter(Boolean);
    const names = Array.from({length: count}, (_, i) => rawNames[i] || "Subject " + (i + 1));
    const breakMinutes = count > 1 ? Math.min(5 * (count - 1), Math.floor(totalMinutes / 4)) : 0;
    const available = totalMinutes - breakMinutes;
    const base = Math.floor(available / count);
    let remainder = available % count;
    latestPlan = names.map((name, index) => ({
      name,
      minutes: base + (remainder-- > 0 ? 1 : 0),
      done: false
    }));
    renderPlan();
    try { localStorage.setItem("campuskit-plan", JSON.stringify(latestPlan)); } catch (_) {}
  }
  function renderPlan() {
    const list = $("studyPlan");
    list.replaceChildren();
    if (!latestPlan.length) {
      const li = document.createElement("li");
      li.className = "empty-list";
      li.textContent = "Your study sessions will appear here.";
      list.append(li);
      return;
    }
    latestPlan.forEach((task, index) => {
      if (index > 0) {
        const breakLi = document.createElement("li");
        breakLi.className = "break-row";
        breakLi.textContent = "↳ 5-minute reset break";
        list.append(breakLi);
      }
      const li = document.createElement("li");
      if (task.done) li.classList.add("done");
      const check = document.createElement("input");
      check.type = "checkbox";
      check.checked = task.done;
      check.setAttribute("aria-label", "Mark " + task.name + " complete");
      check.addEventListener("change", () => {
        latestPlan[index].done = check.checked;
        try { localStorage.setItem("campuskit-plan", JSON.stringify(latestPlan)); } catch (_) {}
        renderPlan();
      });
      const label = document.createElement("span");
      label.textContent = task.name + " · " + task.minutes + " min";
      li.append(check, label);
      list.append(li);
    });
  }
  $("buildPlan").addEventListener("click", makePlan);
  $("downloadPlan").addEventListener("click", () => {
    if (!latestPlan.length) makePlan();
    if (!latestPlan.length) return;
    const now = new Date();
    const lines = [
      "CAMPUSKIT — TODAY'S STUDY PLAN",
      now.toLocaleDateString("en-IN", {weekday:"long", day:"numeric", month:"long", year:"numeric"}),
      "",
      ...latestPlan.map((task, i) => (task.done ? "[x] " : "[ ] ") + (i + 1) + ". " +
        task.name + " — " + task.minutes + " minutes"),
      "",
      "Keep the goal small. Start the first block."
    ];
    const blob = new Blob([lines.join("\n")], {type:"text/plain;charset=utf-8"});
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "campuskit-study-plan.txt";
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });

  try {
    const saved = JSON.parse(localStorage.getItem("campuskit-plan") || "[]");
    if (Array.isArray(saved) && saved.every(t => t && typeof t.name === "string" &&
      Number.isFinite(t.minutes) && typeof t.done === "boolean")) {
      latestPlan = saved.slice(0, 8);
      if (latestPlan.length) renderPlan();
    }
  } catch (_) {
    try { localStorage.removeItem("campuskit-plan"); } catch (_) {}
  }

  $("buyButton").addEventListener("click", (event) => {
    if (CHECKOUT_URL) {
      event.preventDefault();
      window.location.assign(CHECKOUT_URL);
      return;
    }
    event.preventDefault();
    window.alert("Checkout is not connected yet. The store needs a verified seller account and a real checkout link before customers can pay. No payment will be taken from this page.");
  });
})();