// ============================================================
// app.js — a small, simulated product demo for the prototype.
// No camera, AI model, account, or cloud service is connected.
// ============================================================

(function () {
  "use strict";

  document.title = STARTUP.name + " — The smarter cat flap";
  document.getElementById("tagline-first").textContent = STARTUP.tagline[0];
  document.getElementById("tagline-second").textContent = STARTUP.tagline[1];
  document.getElementById("pitch").textContent = STARTUP.pitch;
  document.getElementById("hardware-price").textContent = STARTUP.hardwarePrice;
  document.getElementById("subscription-price").textContent = STARTUP.subscriptionPrice;
  document.getElementById("subscription-cadence").textContent = STARTUP.subscriptionCadence;

  const reportPeriodButtons = document.querySelectorAll(".period-button");
  const activityChart = document.getElementById("activity-chart");
  const chartDetail = document.getElementById("chart-detail");
  const reportFields = {
    date: document.getElementById("report-date"),
    visits: document.getElementById("report-visits"),
    pauses: document.getElementById("report-pauses"),
    busiest: document.getElementById("report-busy"),
    chartTitle: document.getElementById("chart-title"),
    chartCaption: document.getElementById("chart-caption"),
    insight: document.getElementById("report-insight")
  };

  function renderActivityReport(period) {
    const report = ACTIVITY_REPORTS[period];
    if (!report) {
      return;
    }

    reportFields.date.textContent = report.date;
    reportFields.visits.textContent = report.visits;
    reportFields.pauses.textContent = report.pauses;
    reportFields.busiest.textContent = report.busiest;
    reportFields.chartTitle.textContent = report.chartTitle;
    reportFields.chartCaption.textContent = report.chartCaption;
    reportFields.insight.textContent = report.insight;
    activityChart.setAttribute("aria-label", report.chartLabel);

    reportPeriodButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", button.dataset.period === period ? "true" : "false");
    });

    const highestCount = report.bars.reduce(function (highest, bar) {
      return Math.max(highest, bar.value);
    }, 0);
    const busiestIndex = report.bars.findIndex(function (bar) {
      return bar.value === highestCount;
    });
    const chartColumns = report.bars.map(function (bar, index) {
      const column = document.createElement("button");
      column.type = "button";
      column.className = "chart-column" + (index === busiestIndex ? " is-selected" : "");
      column.setAttribute("aria-pressed", index === busiestIndex ? "true" : "false");
      column.setAttribute("aria-label", bar.label + ": " + bar.value + " door visits");

      const count = document.createElement("span");
      count.className = "chart-count";
      count.textContent = bar.value;

      const rail = document.createElement("span");
      rail.className = "chart-rail";
      const fill = document.createElement("span");
      fill.className = "chart-fill";
      fill.style.height = (highestCount === 0 ? 4 : Math.max(4, bar.value / highestCount * 100)) + "%";
      rail.appendChild(fill);

      const label = document.createElement("span");
      label.className = "chart-label";
      label.textContent = bar.label;

      column.append(count, rail, label);
      column.addEventListener("click", function () {
        activityChart.querySelectorAll(".chart-column").forEach(function (otherColumn) {
          const selected = otherColumn === column;
          otherColumn.classList.toggle("is-selected", selected);
          otherColumn.setAttribute("aria-pressed", selected ? "true" : "false");
        });
        chartDetail.textContent = bar.label + ": " + bar.value + " door visits";
      });
      return column;
    });

    activityChart.replaceChildren.apply(activityChart, chartColumns);
    const busiestBar = report.bars[busiestIndex];
    chartDetail.textContent = busiestBar.label + ": " + busiestBar.value + " door visits";
  }

  reportPeriodButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      renderActivityReport(button.dataset.period);
    });
  });
  renderActivityReport("week");

  let visitor = "miso";
  let carryingPrey = false;

  const visitorButtons = document.querySelectorAll(".scenario-button");
  const preyToggle = document.getElementById("prey-toggle");
  const preyDescription = document.getElementById("prey-description");
  const scanButton = document.getElementById("scan-button");
  const scanButtonLabel = document.getElementById("scan-button-label");
  const scanResult = document.getElementById("scan-result");
  const resultIcon = document.getElementById("result-icon");
  const resultTitle = document.getElementById("result-title");
  const resultMessage = document.getElementById("result-message");
  const latchState = document.getElementById("latch-state");
  const scanLabel = document.querySelector(".scan-text");
  const deviceScene = document.querySelector(".device-scene");
  const faceProgress = document.getElementById("face-progress");
  const preyProgress = document.getElementById("prey-progress");

  function resetResult() {
    scanResult.dataset.state = "idle";
    deviceScene.dataset.door = "idle";
    resultIcon.textContent = "♡";
    resultTitle.textContent = "Ready when you are";
    resultMessage.textContent = "Run a scan to see if the flap opens.";
    latchState.textContent = "WAITING";
    scanLabel.textContent = visitor === "miso" ? "MISO · READY TO SCAN" : "NEW VISITOR · READY TO SCAN";
    faceProgress.classList.remove("is-active", "is-done");
    preyProgress.classList.remove("is-active", "is-done");
  }

  function setControlsDisabled(disabled) {
    visitorButtons.forEach(function (button) {
      button.disabled = disabled;
    });
    preyToggle.disabled = disabled;
    scanButton.disabled = disabled;
  }

  visitorButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      visitor = button.dataset.visitor;
      visitorButtons.forEach(function (choice) {
        choice.setAttribute("aria-pressed", choice === button ? "true" : "false");
      });
      resetResult();
    });
  });

  preyToggle.addEventListener("click", function () {
    carryingPrey = !carryingPrey;
    preyToggle.setAttribute("aria-checked", carryingPrey ? "true" : "false");
    preyDescription.textContent = carryingPrey ? "Yep, catch in tow" : "Nope, empty paws";
    resetResult();
  });

  scanButton.addEventListener("click", function () {
    setControlsDisabled(true);
    scanButton.setAttribute("aria-busy", "true");
    scanButtonLabel.textContent = "Checking the doorstep…";
    deviceScene.classList.add("is-scanning");
    faceProgress.classList.add("is-active");
    scanLabel.textContent = visitor === "miso" ? "CHECKING MISO..." : "CHECKING VISITOR...";
    scanResult.dataset.state = "scanning";
    resultIcon.textContent = "…";
    resultTitle.textContent = "A quick little check";
    resultMessage.textContent = "Matching a face, then checking for a catch.";
    latchState.textContent = "SCANNING";

    window.setTimeout(function () {
      faceProgress.classList.remove("is-active");
      faceProgress.classList.add("is-done");
      preyProgress.classList.add("is-active");
    }, 420);

    window.setTimeout(function () {
      let outcome;
      if (visitor !== "miso") {
        outcome = {
          state: "unknown",
          icon: "×",
          title: "Not Miso’s profile",
          message: "This neighbor cat isn’t on the guest list. The flap stays locked.",
          latch: "LOCKED",
          label: "VISITOR · NO MATCH"
        };
      } else if (carryingPrey) {
        outcome = {
          state: "blocked",
          icon: "!",
          title: "A little catch detected",
          message: "Miso is recognized, but there’s a mouse in tow. Drop it and scan again.",
          latch: "LOCKED",
          label: "MISO · CATCH DETECTED"
        };
      } else {
        outcome = {
          state: "approved",
          icon: "✓",
          title: "Come on in, Miso!",
          message: "Right face, empty paws. The flap is opening.",
          latch: "UNLOCKED",
          label: "MISO · FACE MATCH"
        };
      }

      scanResult.dataset.state = outcome.state;
      deviceScene.dataset.door = outcome.state;
      resultIcon.textContent = outcome.icon;
      resultTitle.textContent = outcome.title;
      resultMessage.textContent = outcome.message;
      latchState.textContent = outcome.latch;
      scanLabel.textContent = outcome.label;
      faceProgress.classList.remove("is-active");
      faceProgress.classList.add("is-done");
      preyProgress.classList.remove("is-active");
      preyProgress.classList.add("is-done");
      deviceScene.classList.remove("is-scanning");
      setControlsDisabled(false);
      scanButton.removeAttribute("aria-busy");
      scanButtonLabel.textContent = "Scan again";
    }, 900);
  });
})();
