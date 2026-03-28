import React from 'react';

const SkeletonLoader: React.FC = () => {
  return (
    <div className="w-full h-full animate-pulse space-y-6">
      <div className="h-8 w-1/4 bg-muted rounded-lg"></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 bg-muted rounded-xl"></div>
        ))}
      </div>
      <div className="h-64 bg-muted rounded-xl"></div>
    </div>
  );
};

export default SkeletonLoader;
