import React, { useState } from "react";
import { sculptureList } from "./data";

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const [showMore, setShowMore] = useState(false);

  let item = sculptureList[index];

  const hasNext = index < sculptureList.length - 1;
  const hasPrev = index > 0;

  const handleNext = () => {
    setIndex(index + 1);
  };

  const handlePrev = () => {
    setIndex(index - 1);
  };

  const handleShowMore = () => {
    setShowMore(!showMore);
  };

  return (
    <div>
      <section>
        {hasPrev && <button onClick={handlePrev}>Prev</button>}
        {hasNext && <button onClick={handleNext}>Next</button>}
      </section>
      <h2>{item.name}</h2>
      <p>{item.artist}</p>
      <h3>
        {index + 1} of {sculptureList.length}
      </h3>
      <section>
        {showMore && <p>{item.description}</p>}
        <button onClick={handleShowMore}>
          {showMore ? "Hide" : "Show"} More
        </button>
      </section>
      <img src={item.url} />
    </div>
  );
}
