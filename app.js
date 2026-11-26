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

  const scenarios = {
    miso: {
      state: "approved",
      icon: "✓",
      title: "Entry approved",
      message: "Miso is recognized. No prey detected.",
      latch: "UNLOCKED"
    },
    prey: {
      state: "blocked",
      icon: "!",
      title: "Catch detected",
      message: "A mouse spotted. The flap stays locked until it’s dropped.",
      latch: "LOCKED"
    },
    stranger: {
      state: "unknown",
      icon: "×",
      title: "Visitor not recognized",
      message: "This face doesn't match Miso. No entry granted.",
      latch: "LOCKED"
    }
  };

  const result = document.getElementById("scan-result");
  const resultIcon = document.getElementById("result-icon");
  const resultTitle = document.getElementById("result-title");
  const resultMessage = document.getElementById("result-message");
  const latchState = document.getElementById("latch-state");

  document.querySelectorAll(".scenario-button").forEach(function (button) {
    button.addEventListener("click", function () {
      const scenario = scenarios[button.dataset.scenario];
      if (!scenario) {
        return;
      }

      document.querySelectorAll(".scenario-button").forEach(function (choice) {
        choice.setAttribute("aria-pressed", choice === button ? "true" : "false");
      });

      result.dataset.state = scenario.state;
      resultIcon.textContent = scenario.icon;
      resultTitle.textContent = scenario.title;
      resultMessage.textContent = scenario.message;
      latchState.textContent = scenario.latch;
    });
  });
})();
