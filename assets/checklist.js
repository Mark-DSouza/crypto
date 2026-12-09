/* Real-world step checklist with progress saved in localStorage.
   Markup:
   <ol class="checklist" data-key="lesson-0001-anvil">
     <li><span class="step-title">Step title</span> …details…</li>
   </ol>
   <p class="checklist-progress" data-for="lesson-0001-anvil"></p>  (optional) */
(function () {
  document.querySelectorAll("ol.checklist").forEach((list) => {
    const key = "checklist:" + (list.dataset.key || location.pathname);
    let state = {};
    try { state = JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) {}
    const items = Array.from(list.children);
    const progress = document.querySelector(`.checklist-progress[data-for="${list.dataset.key}"]`);
    const render = () => {
      const done = items.filter((li, i) => state[i]).length;
      if (progress) progress.textContent = done === items.length
        ? `All ${items.length} steps done. Nice work.`
        : `${done} of ${items.length} steps done.`;
    };
    items.forEach((li, i) => {
      const title = li.querySelector(".step-title") || li;
      const cb = document.createElement("input");
      cb.type = "checkbox"; cb.checked = !!state[i];
      cb.setAttribute("aria-label", "Mark step done");
      li.classList.toggle("done", cb.checked);
      cb.addEventListener("change", () => {
        state[i] = cb.checked;
        li.classList.toggle("done", cb.checked);
        try { localStorage.setItem(key, JSON.stringify(state)); } catch (e) {}
        render();
      });
      title.prepend(cb);
    });
    render();
  });
})();
