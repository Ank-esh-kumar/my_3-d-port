import React from 'react';

const TitleHeader = ({ title, sub }) => {
  return (
    <div className="flex flex-col gap-2 mb-10">
      <h2 className="text-4xl md:text-5xl font-bold text-white">
        {title}
      </h2>
      <p className="text-gray-400 text-lg">
        {sub}
      </p>
    </div>
  );
};

export default TitleHeader;