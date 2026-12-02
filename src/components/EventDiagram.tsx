import { Fragment } from "react";
import { diagram } from "@/config/profile";
import Eyebrow from "./Eyebrow";

/**
 * Fluxo orientado a eventos, ilustrativo. O CSS fica em globals.css (.diag).
 * No celular, as dicas abrem ao tocar (foco do teclado também funciona).
 */
export default function EventDiagram() {
  const last = diagram.length - 1;

  return (
    <div
      className="diag min-w-0 flex-[1_1_440px] rounded-md border border-line bg-surface px-5 pb-7 pt-5"
      role="group"
      aria-label="Illustrative event-driven flow"
    >
      <Eyebrow className="mb-14 !text-muted">
        Event-driven flow · illustrative
      </Eyebrow>
      <div className="dgrid">
        {diagram.map((node, i) => (
          <Fragment key={node.label}>
            {i > 0 && (
              <div
                className={`darrow ${i === last ? "darrow-v" : ""}`}
                aria-hidden="true"
              >
                <i style={{ animationDelay: `${(i - 1) * 0.25}s` }} />
              </div>
            )}
            <div
              className={`dnode ${node.highlight ? "dnode-hi" : ""} ${
                i >= 2 ? "dnode-r" : ""
              }`}
              tabIndex={0}
              role="img"
              aria-label={`${node.label}: ${node.tip}`}
              data-tip={node.tip}
            >
              {node.label}
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
