import React from "react";
import Reveal from "../components/Reveal";
import ContentState from "../components/ContentState";
import InlineText from "../components/InlineText";
import Subscribe from "../components/Subscribe";
import { useUpdates } from "../hooks/useUpdates";

export const formatMonth = (date) =>
  date ? new Date(date).toLocaleDateString("en-IN", { month: "short", year: "numeric" }) : "";

// One entry in the updates feed; also used on the home page.
export const UpdateItem = ({ update }) => (
  <li className="update">
    <time className="small-caps" dateTime={update.date}>{formatMonth(update.date)}</time>
    <div>
      <p className="mb-0"><InlineText text={update.body} /></p>
      {update.image && <img src={update.image} alt="" loading="lazy" className="update-img" />}
      {update.link && (
        <a href={update.link} target="_blank" rel="noopener noreferrer" className="link-arrow small mt-2 d-inline-flex">
          Read more <i className="bi bi-arrow-up-right" />
        </a>
      )}
    </div>
  </li>
);

const Updates = () => {
  const updatesQuery = useUpdates();
  const { updates } = updatesQuery;

  return (
    <div className="page">
      <div className="wrap wrap-narrow">
        <section className="welcome pt-3 pb-4">
          <div className="eyebrow">Updates</div>
          <h1 className="display">
            What's <em>new</em>.
          </h1>
          <p className="lede">Short notes on milestones, projects and life, newest first.</p>
        </section>

        <Reveal className="panel">
          <ContentState {...updatesQuery} empty={updates.length === 0} what="updates" emptyText="No updates yet." icon="bi-broadcast" />
          <ul className="updates">
            {updates.map((u) => (
              <UpdateItem key={u.id || u.date} update={u} />
            ))}
          </ul>
        </Reveal>

        <Subscribe title="Get updates by email" />
      </div>
    </div>
  );
};

export default Updates;
