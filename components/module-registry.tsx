"use client";

import { useState } from "react";

import { ModuleCard } from "@/components/module-card";
import { modules } from "@/lib/site-data";

const statusFilters = ["All", "Released", "In Development", "Roadmap"] as const;
const sourceFilters = ["All", "Official", "Community"] as const;
const typeFilters = ["All", "Framework", "Survival", "Legacy", "Economy"] as const;

export function ModuleRegistry() {
  const [status, setStatus] = useState<(typeof statusFilters)[number]>("All");
  const [source, setSource] = useState<(typeof sourceFilters)[number]>("All");
  const [type, setType] = useState<(typeof typeFilters)[number]>("All");

  const filteredModules = modules.filter((module) => {
    const matchesStatus = status === "All" || module.releaseState === status;
    const matchesSource = source === "All" || module.source === source;
    const matchesType = type === "All" || module.gameplayType === type;

    return matchesStatus && matchesSource && matchesType;
  });

  return (
    <div className="registry-shell">
      <div className="registry-filters surface">
        <div className="filter-group">
          <span className="filter-label">Status</span>
          <div className="filter-row">
            {statusFilters.map((option) => (
              <button
                key={option}
                type="button"
                className={status === option ? "filter-pill active" : "filter-pill"}
                onClick={() => setStatus(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-label">Source</span>
          <div className="filter-row">
            {sourceFilters.map((option) => (
              <button
                key={option}
                type="button"
                className={source === option ? "filter-pill active" : "filter-pill"}
                onClick={() => setSource(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-label">Gameplay Type</span>
          <div className="filter-row">
            {typeFilters.map((option) => (
              <button
                key={option}
                type="button"
                className={type === option ? "filter-pill active" : "filter-pill"}
                onClick={() => setType(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="registry-summary">
        <p className="section-copy">
          {filteredModules.length} module{filteredModules.length === 1 ? "" : "s"} match the
          current filter set.
        </p>
      </div>

      {filteredModules.length ? (
        <div className="module-grid">
          {filteredModules.map((module) => (
            <ModuleCard key={module.slug} module={module} />
          ))}
        </div>
      ) : (
        <div className="surface empty-state">
          <h3>No modules match this filter set.</h3>
          <p className="card-copy">
            Challenge Mode is growing as an ecosystem. Try another filter or open the creator
            guide to start building new module tracks.
          </p>
        </div>
      )}
    </div>
  );
}
