/* Multiple-choice quiz component.
   Markup:
   <div class="quiz" data-answer="2" data-explain="Why the answer is right.">
     <p class="q">Question?</p>
     <ol><li>Option A</li><li>Option B</li><li>Option C</li><li>Option D</li></ol>
   </div>
   <p class="quiz-score"></p>   (optional; one per page, counts first attempts)
   data-answer is the 0-based index of the correct option. One attempt per
   question: the first answer locks it in (retrieval practice, not guessing). */
(function () {
  const quizzes = Array.from(document.querySelectorAll(".quiz"));
  let answered = 0, correct = 0;
  const scoreEl = document.querySelector(".quiz-score");
  const renderScore = () => {
    if (!scoreEl) return;
    scoreEl.textContent = answered === quizzes.length
      ? `Score: ${correct} / ${quizzes.length}. ${correct === quizzes.length ? "Clean sweep." : "Re-read the sections behind the misses, then try again tomorrow (reload resets)."}`
      : `${answered} of ${quizzes.length} answered.`;
  };
  quizzes.forEach((quiz) => {
    const answer = Number(quiz.dataset.answer);
    const items = Array.from(quiz.querySelectorAll("li"));
    const feedback = document.createElement("p");
    feedback.className = "feedback";
    quiz.appendChild(feedback);
    const buttons = items.map((li) => {
      const b = document.createElement("button");
      b.type = "button";
      b.innerHTML = li.innerHTML;
      li.innerHTML = "";
      li.appendChild(b);
      return b;
    });
    buttons.forEach((b, i) => b.addEventListener("click", () => {
      buttons.forEach((x) => (x.disabled = true));
      const ok = i === answer;
      answered++; if (ok) correct++;
      b.classList.add(ok ? "chosen-ok" : "chosen-bad");
      if (!ok) buttons[answer].classList.add("reveal");
      feedback.className = "feedback " + (ok ? "ok" : "bad");
      feedback.innerHTML = (ok ? "Correct. " : "Not quite. ") + (quiz.dataset.explain || "");
      renderScore();
    }));
  });
  renderScore();
})();
