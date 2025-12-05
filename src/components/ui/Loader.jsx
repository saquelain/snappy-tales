import { useEffect, useState } from 'react';

const Loader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
      <div className="text-center">
        {/* Logo Animation */}
        <div className="flex items-center justify-center gap-2 mb-4 animate-pulse">
          <div className="flex flex-col">
            <span className="w-12 h-2 bg-primary rounded animate-bounce"></span>
            <span className="w-12 h-2 bg-primary rounded mt-2 animate-bounce delay-100"></span>
          </div>
          <span className="text-3xl font-bold">SNAPPY TALES</span>
        </div>
        
        {/* Loading Spinner */}
        <div className="flex justify-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    </div>
  );
};

export default Loader;