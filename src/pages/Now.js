import React from "react";
import { useOutletContext } from "react-router-dom";
import Reveal from "../components/Reveal";
import LazyMarkdown from "../components/LazyMarkdown";

const Now = () => {
  const { settings } = useOutletContext();
  const { body, updated } = settings.nowPage || {};
  const updatedLabel = updated
    ? new Date(updated).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
    : null;

  return (
    <div className="page">
      <div className="wrap article">
        <section className="welcome pt-3 pb-4">
          <div className="eyebrow">Now</div>
          <h1 className="display">
            What I'm doing <em>now</em>.
          </h1>
          {updatedLabel && <p className="small-caps">Updated {updatedLabel}</p>}
        </section>
        <Reveal className="panel">
          <LazyMarkdown text={body} className="article-body" />
        </Reveal>
      </div>
    </div>
  );
};

export default Now;
