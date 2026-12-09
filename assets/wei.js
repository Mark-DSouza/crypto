/* Exact ETH-unit tools using BigInt (no floating-point rounding).
   1 ether = 10^18 wei, 1 gwei = 10^9 wei.

   Component 1 — unit converter:
     <div class="wei-converter"></div>

   Component 2 — balance-prediction verifier (for anvil/cast exercises):
     <div class="balance-verifier" data-start-wei="10000000000000000000000"
          data-value-wei="1000000000000000000"></div>
   The learner pastes gasUsed and effectiveGasPrice from `cast receipt` and types
   their predicted sender balance in wei; the widget checks it exactly. */
(function () {
  const WEI = { wei: 1n, gwei: 10n ** 9n, ether: 10n ** 18n };

  // Parse "1.5" in a unit to wei, exactly.
  function toWei(str, unit) {
    const s = String(str).trim().replace(/[,_\s]/g, "");
    if (!/^\d*\.?\d*$/.test(s) || s === "" || s === ".") return null;
    const [int, frac = ""] = s.split(".");
    const decimals = WEI[unit].toString().length - 1;
    if (frac.length > decimals) return null;
    return BigInt(int || "0") * WEI[unit] + BigInt((frac + "0".repeat(decimals)).slice(0, decimals) || "0");
  }
  function fromWei(wei, unit) {
    const d = WEI[unit];
    const int = wei / d, rem = wei % d;
    if (rem === 0n) return int.toString();
    const decimals = d.toString().length - 1;
    return int + "." + rem.toString().padStart(decimals, "0").replace(/0+$/, "");
  }
  // Accept decimal or 0x-hex integers, ignoring trailing text like "(1 gwei)".
  function parseInt256(str) {
    const s = String(str).trim();
    const hex = s.match(/^0x[0-9a-fA-F]+/);
    if (hex) return BigInt(hex[0]);
    const dec = s.replace(/[,_]/g, "").match(/^\d+/);
    return dec ? BigInt(dec[0]) : null;
  }
  window.WeiUtils = { toWei, fromWei, parseInt256 };

  document.querySelectorAll(".wei-converter").forEach((el) => {
    el.classList.add("panel");
    el.innerHTML = `<h4>Unit converter</h4>
      <div class="tool">
      ${["ether", "gwei", "wei"].map((u) => `
        <div class="row" style="margin:0.3rem 0">
          <input type="text" data-unit="${u}" autocomplete="off"><span class="unit">${u}</span>
        </div>`).join("")}
      <p class="feedback"></p></div>`;
    const inputs = el.querySelectorAll("input");
    const fb = el.querySelector(".feedback");
    inputs.forEach((inp) => inp.addEventListener("input", () => {
      const wei = toWei(inp.value, inp.dataset.unit);
      if (wei === null) { fb.className = "feedback bad"; fb.textContent = inp.value ? "Not a valid amount for that unit." : ""; return; }
      fb.textContent = "";
      inputs.forEach((o) => { if (o !== inp) o.value = fromWei(wei, o.dataset.unit); });
    }));
  });

  document.querySelectorAll(".balance-verifier").forEach((el) => {
    const start = BigInt(el.dataset.startWei);
    const value = BigInt(el.dataset.valueWei);
    el.classList.add("panel");
    el.innerHTML = `<h4>Check your prediction</h4>
      <p style="margin:0 0 0.6rem;font-size:0.92rem">Sender started with <code>${fromWei(start, "ether")} ETH</code> and sent <code>${fromWei(value, "ether")} ETH</code>.</p>
      <div class="tool">
        <label>gasUsed (from the receipt)</label>
        <div class="row"><input type="text" data-f="gas" autocomplete="off"></div>
        <label style="margin-top:0.5rem">effectiveGasPrice (from the receipt, in wei)</label>
        <div class="row"><input type="text" data-f="price" autocomplete="off"></div>
        <label style="margin-top:0.5rem">Your predicted sender balance afterwards</label>
        <div class="row"><input type="text" data-f="guess" autocomplete="off"><span class="unit">wei</span><button type="button">Check</button></div>
        <p class="feedback"></p>
      </div>`;
    const get = (f) => el.querySelector(`input[data-f="${f}"]`);
    const fb = el.querySelector(".feedback");
    el.querySelector("button").addEventListener("click", () => {
      const gas = parseInt256(get("gas").value), price = parseInt256(get("price").value), guess = parseInt256(get("guess").value);
      if (gas === null || price === null || guess === null) { fb.className = "feedback bad"; fb.textContent = "Fill in all three fields with whole numbers."; return; }
      const fee = gas * price;
      const expected = start - value - fee;
      if (guess === expected) {
        fb.className = "feedback ok";
        fb.innerHTML = `Exactly right: fee = ${gas} × ${price} = ${fee} wei (${fromWei(fee, "gwei")} gwei). Now confirm it against the chain with <code>cast balance</code>.`;
      } else {
        const off = guess - expected;
        fb.className = "feedback bad";
        fb.innerHTML = `Off by ${off < 0n ? -off : off} wei. ` + (
          (off === fee || -off === fee) ? "That's exactly the fee: did you forget it, or add it instead of subtracting?" :
          (off === value || -off === value) ? "That's exactly the value sent: did you forget to subtract it?" :
          "Rebuild it: start − value − (gasUsed × effectiveGasPrice), all in wei.");
      }
    });
  });
})();
