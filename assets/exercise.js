/* Numeric-answer exercise component.
   Markup:
   <div class="exercise" data-answer="1.499748" data-unit="ETH"
        data-hint="Shown after a wrong answer." data-explain="Shown once correct.">
     <label>Question text</label>
   </div>
   Optional: data-tol (absolute tolerance, default 1e-9).
   Accepts commas/underscores/spaces as digit separators. Unlimited attempts;
   the hint appears after the first miss, the worked answer after the third. */
(function () {
  const parse = (s) => Number(String(s).replace(/[,_\s]/g, ""));
  document.querySelectorAll(".exercise").forEach((ex) => {
    const answer = Number(ex.dataset.answer);
    const tol = ex.dataset.tol ? Number(ex.dataset.tol) : 1e-9;
    const row = document.createElement("div");
    row.className = "row";
    const input = document.createElement("input");
    input.type = "text"; input.inputMode = "decimal"; input.autocomplete = "off";
    const unit = document.createElement("span");
    unit.className = "unit"; unit.textContent = ex.dataset.unit || "";
    const btn = document.createElement("button");
    btn.type = "button"; btn.textContent = "Check";
    const fb = document.createElement("p");
    fb.className = "feedback";
    row.append(input, unit, btn);
    ex.append(row, fb);
    let misses = 0;
    const check = () => {
      const v = parse(input.value);
      if (input.value.trim() === "" || Number.isNaN(v)) {
        fb.className = "feedback bad"; fb.textContent = "Enter a number."; return;
      }
      if (Math.abs(v - answer) <= tol) {
        input.className = "ok"; input.disabled = true; btn.disabled = true;
        fb.className = "feedback ok";
        fb.innerHTML = "Correct. " + (ex.dataset.explain || "");
      } else {
        misses++;
        input.className = "bad";
        fb.className = "feedback bad";
        fb.innerHTML = misses >= 3
          ? `Answer: <strong>${ex.dataset.answer} ${ex.dataset.unit || ""}</strong>. ${ex.dataset.explain || ""}`
          : "Not yet. " + (ex.dataset.hint || "Try again.");
      }
    };
    btn.addEventListener("click", check);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
  });
})();
