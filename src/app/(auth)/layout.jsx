export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#FF6767] flex flex-col items-center justify-center py-20 sm:px-6 lg:px-20 bg-[url('/auth-bg.svg')] h-screen w-full bg-contain bg-center">
      <div className="">
      {children}
      </div>
    </div>
  );
}
