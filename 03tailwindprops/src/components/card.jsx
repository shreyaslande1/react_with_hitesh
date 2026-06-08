import { useState, useEffect } from "react";

export default function ProgressBar({username,progrestxt="hiii"}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 50);

    return () => clearInterval(timer);
  }, []);
  console.log(username)
  return (
    <div className="p-8 w-full bg-white">
      <h3 className="text-xl font-semibold mb-6">
        Progress Bars
      </h3>

      <div className="space-y-8">
        {/* Linear Progress */}
        <div>
          <h4 className="text-lg font-medium mb-4">
            Linear Progress
          </h4>

          <div>
            <div className="flex justify-between mb-2">
              <span>{progrestxt}</span>
              <span>{progress}%</span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Circular Progress */}
        <div>
          <h4 className="text-lg font-medium mb-4">
            {username}
          </h4>

          <div className="relative w-20 h-20">
            <svg
              className="w-20 h-20 -rotate-90"
              viewBox="0 0 100 100"
            >
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="lightgray"
                strokeWidth="8"
                fill="none"
              />

              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="blue"
                strokeWidth="8"
                fill="none"
                strokeDasharray={2 * Math.PI * 40}
                strokeDashoffset={
                  2 * Math.PI * 40 * (1 - progress / 100)
                }
              />
            </svg>

            <div className="absolute inset-0 flex items-center justify-center">
              {progress}%
            </div>
          </div>
        </div>

        {/* Skeleton Loader */}
        <div>
          <h4 className="text-lg font-medium mb-4">
            Skeleton Loader
          </h4>

          <div className="animate-pulse flex gap-4">
            <div className="h-12 w-12 rounded-full bg-gray-300"></div>

            <div className="flex-1">
              <div className="h-4 w-3/4 bg-gray-300 rounded mb-2"></div>
              <div className="h-3 bg-gray-300 rounded mb-2"></div>
              <div className="h-3 w-5/6 bg-gray-300 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}