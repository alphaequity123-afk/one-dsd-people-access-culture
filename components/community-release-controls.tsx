"use client";

import { useEffect, useState, type ReactNode } from "react";
import styles from "./community-release.module.css";

/** The brief and the reference, one at a time. Both are in the page for search and print; one shows. */
export function ReleaseTabs({ panels }: { panels: Array<{ id: string; label: string; body: ReactNode }> }) {
  const [active, setActive] = useState(panels[0].id);
  useEffect(() => {
    // The plain links above the tabs ("The brief", "The reference") and old links land on the right tab.
    const pick = () => {
      const hash = window.location.hash.slice(1);
      const target = panels.find(panel => panel.id === hash || (hash && document.getElementById(hash)?.closest(`#${panel.id}`)));
      if (target) setActive(target.id);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, [panels]);
  return <div className={styles.tabs}>
    <div role="tablist" aria-label="Read" className={styles.tabList}>
      {panels.map(panel => <button key={panel.id} type="button" role="tab" id={`${panel.id}-tab`} aria-controls={panel.id}
        aria-selected={active === panel.id} tabIndex={active === panel.id ? 0 : -1} className={styles.tab}
        onClick={() => { setActive(panel.id); try { history.replaceState(null, "", `#${panel.id}`); } catch { /* address unchanged */ } }}
        onKeyDown={event => {
          if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
          const next = panels[(panels.findIndex(p => p.id === active) + (event.key === "ArrowRight" ? 1 : panels.length - 1)) % panels.length];
          setActive(next.id);
          document.getElementById(`${next.id}-tab`)?.focus();
        }}>{panel.label}</button>)}
    </div>
    {panels.map(panel => <div key={panel.id} role="tabpanel" id={panel.id} aria-labelledby={`${panel.id}-tab`} hidden={active !== panel.id} className={styles.panel}>
      {panel.body}
    </div>)}
  </div>;
}

/** One situation, shown a step at a time: the same treatment, seeing the difference, then adapting the work. */
export function StepReveal({ steps }: { steps: Array<{ label: string; body: ReactNode }> }) {
  const [shown, setShown] = useState(1);
  return <div className={styles.steps}>
    <ol className={styles.stepList}>
      {steps.slice(0, shown).map(step => <li key={step.label} className={styles.step}>
        <p className={styles.stepLabel}>{step.label}</p>
        <p>{step.body}</p>
      </li>)}
    </ol>
    {shown < steps.length ? <button type="button" className={styles.next} onClick={() => setShown(shown + 1)}>{steps[shown].label}</button> : null}
  </div>;
}
