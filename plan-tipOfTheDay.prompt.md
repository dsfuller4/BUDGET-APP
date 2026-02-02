{
"placement": "Top-right of the header (inside the header in src/App.jsx, placed after <h1> and before the header closing tag). This keeps the control globally visible without changing page flow and visually matches the small action buttons in the right column.",
"recommendedComponent": "src/components/TipOfDay.jsx",
"tips": [
"Set a monthly target: allocate 50% needs, 30% wants, 20% savings/investments.",
"Automate savings: move a fixed amount to savings on payday.",
"Build a 3–6 month emergency fund before large investments.",
"Track small recurring subscriptions quarterly; cancel unused services.",
"Pay high-interest debt first (credit cards), then snowball smaller balances.",
"Use dollar-cost averaging for long-term investing to reduce timing risk.",
"Review your budget monthly and reassign categories to meet goals.",
"Keep an investment emergency buffer separate from retirement accounts.",
"Prioritize tax-advantaged accounts (401k/IRA) before taxable brokerage investing.",
"Round up and save spare change into a separate savings account."
],
"fileChanges": [
{
"file": "src/components/TipOfDay.jsx",
"description": "New React component that renders the 'Tip of the day' button and inline toast/modal, manages tip selection, 'Don't show again' persistence, and accessibility attributes.",
"snippet": "import React, { useEffect, useRef, useState } from \"react\";\n\nconst STORAGE*KEY = \"budget_tip_dont_show\";\nconst TIPS = [\n \"Set a monthly target: allocate 50% needs, 30% wants, 20% savings/investments.\",\n \"Automate savings: move a fixed amount to savings on payday.\",\n \"Build a 3–6 month emergency fund before large investments.\",\n \"Track small recurring subscriptions quarterly; cancel unused services.\",\n \"Pay high-interest debt first (credit cards), then snowball smaller balances.\",\n \"Use dollar-cost averaging for long-term investing to reduce timing risk.\",\n \"Review your budget monthly and reassign categories to meet goals.\",\n \"Keep an investment emergency buffer separate from retirement accounts.\",\n \"Prioritize tax-advantaged accounts (401k/IRA) before taxable brokerage investing.\",\n \"Round up and save spare change into a separate savings account.\"\n];\n\nfunction randIndex(exclude, len) {\n if (len <= 1) return 0;\n let i = Math.floor(Math.random() * len);\n if (i === exclude) i = (i + 1) % len;\n return i;\n}\n\nexport default function TipOfDay() {\n const [open, setOpen] = useState(false);\n const [idx, setIdx] = useState(() => Math.floor(Math.random() _ TIPS.length));\n const [dontShow, setDontShow] = useState(() => localStorage.getItem(STORAGE_KEY) === \"1\");\n const btnRef = useRef(null);\n const closeRef = useRef(null);\n\n useEffect(() => {\n localStorage.setItem(STORAGE_KEY, dontShow ? \"1\" : \"0\");\n if (dontShow) setOpen(false);\n }, [dontShow]);\n\n useEffect(() => {\n if (open) closeRef.current?.focus();\n }, [open]);\n\n if (dontShow) return null;\n\n return (\n <div className=\"tip-wrapper\" style={{ display: \"inline-block\" }}>\n <button\n ref={btnRef}\n className=\"btn small tip-btn\"\n aria-expanded={open}\n aria-controls=\"tip-of-day\"\n onClick={() => setOpen((s) => !s)}\n >\n Tip of the day\n </button>\n\n {open && (\n <div\n id=\"tip-of-day\"\n role=\"dialog\"\n aria-live=\"polite\"\n aria-label=\"Tip of the day\"\n className=\"card tip-toast\"\n >\n <div className=\"tip-text\">{TIPS[idx]}</div>\n\n <div className=\"tip-actions\">\n <label className=\"tip-checkbox\">\n <input\n type=\"checkbox\"\n checked={dontShow}\n onChange={(e) => setDontShow(e.target.checked)}\n />\n Don't show again\n </label>\n\n <div>\n <button\n className=\"btn small\"\n onClick={() => setIdx((i) => randIndex(i, TIPS.length))}\n >\n New tip\n </button>\n\n <button\n ref={closeRef}\n className=\"btn small\"\n onClick={() => setOpen(false)}\n style={{ marginLeft: \"0.4rem\" }}\n >\n Close\n </button>\n </div>\n </div>\n </div>\n )}\n </div>\n );\n}\n"
},
{
"file": "src/App.jsx",
"description": "Import the new component and render it inside the header: add import line at top and insert <TipOfDay/> after <h1> in the header.",
"snippet": "// At top of file add near other imports:\nimport TipOfDay from \"./components/TipOfDay\";\n\n// Inside the header (approximate insertion point shown):\n<header className=\"topbar\">\n <h1>Budget App</h1>\n {/_ Add Tip button here, to the right of the title _/}\n <TipOfDay />\n</header>\n"
},
{
"file": "src/styles.css",
"description": "Add lightweight styles for the tip button and inline toast, reusing existing .btn and .card classes where possible.",
"snippet": "/_ Tip of the day UI _/\n.topbar{position:relative}\n.tip-btn{margin-left:0.75rem}\n\n/_ Inline toast positioned relative to header, reuse .card \_/\n.tip-toast{position:absolute;top:calc(100% + 0.5rem);right:1rem;width:320px;z-index:40;padding:0.75rem;border-radius:8px}\n.tip-text{font-size:0.95rem;color:#0f172a}\n.tip-actions{display:flex;align-items:center;justify-content:space-between;margin-top:0.5rem;gap:0.5rem}\n.tip-checkbox{display:flex;align-items:center;gap:0.4rem;font-size:0.9rem;color:var(--muted)}\n\n@media(max-width:600px){\n .tip-toast{right:0.5rem;left:0.5rem;width:auto}\n}\n"
}
],
"todoSteps": [
{
"step": "Create new component file TipOfDay.jsx with code snippet.",
"minutes": 12
},
{
"step": "Import TipOfDay in and insert in header.",
"minutes": 5
},
{
"step": "Append provided CSS to and adjust spacing.",
"minutes": 6
},
{
"step": "Manual test: click button, new tip, close, toggle 'Don't show again'.",
"minutes": 10
}
],
"optionalEnhancement": {
"description": "Fetch tips from a remote JSON endpoint and cache locally (falls back to embedded list); optionally allow user-submitted tips.",
"complexity": "Medium — requires CORS-enabled endpoint, caching logic, and error handling."
}
}
