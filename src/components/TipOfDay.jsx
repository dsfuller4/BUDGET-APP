import React, { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "budget_tip_dont_show";
const TIPS = [
  "Set a monthly target: allocate 50% needs, 30% wants, 20% savings/investments.",
  "Automate savings: move a fixed amount to savings on payday.",
  "Build a 3–6 month emergency fund before large investments.",
  "Track small recurring subscriptions quarterly; cancel unused services.",
  "Pay high-interest debt first (credit cards), then snowball smaller balances.",
  "Use dollar-cost averaging for long-term investing to reduce timing risk.",
  "Review your budget monthly and reassign categories to meet goals.",
  "Keep an investment emergency buffer separate from retirement accounts.",
  "Prioritize tax-advantaged accounts (401k/IRA) before taxable brokerage investing.",
  "Round up and save spare change into a separate savings account.",
];

function randIndex(exclude, len) {
  if (len <= 1) return 0;
  let i = Math.floor(Math.random() * len);
  if (i === exclude) i = (i + 1) % len;
  return i;
}

export default function TipOfDay() {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(() => Math.floor(Math.random() * TIPS.length));
  const [dontShow, setDontShow] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  });
  const btnRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, dontShow ? "1" : "0");
    } catch {}
    if (dontShow) setOpen(false);
  }, [dontShow]);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  if (dontShow) return null;

  return (
    <div className="tip-wrapper" style={{ display: "inline-block" }}>
      <button
        ref={btnRef}
        className="btn small tip-btn"
        aria-expanded={open}
        aria-controls="tip-of-day"
        onClick={() => setOpen((s) => !s)}
      >
        Tip of the day
      </button>

      {open && (
        <div
          id="tip-of-day"
          role="dialog"
          aria-live="polite"
          aria-label="Tip of the day"
          className="card tip-toast"
        >
          <div className="tip-text">{TIPS[idx]}</div>

          <div className="tip-actions">
            <label className="tip-checkbox">
              <input
                type="checkbox"
                checked={dontShow}
                onChange={(e) => setDontShow(e.target.checked)}
              />
              Don't show again
            </label>

            <div>
              <button
                className="btn small"
                onClick={() => setIdx((i) => randIndex(i, TIPS.length))}
              >
                New tip
              </button>

              <button
                ref={closeRef}
                className="btn small"
                onClick={() => setOpen(false)}
                style={{ marginLeft: "0.4rem" }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
