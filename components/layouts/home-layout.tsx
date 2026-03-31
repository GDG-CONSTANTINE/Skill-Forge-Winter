function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#f7f5ee] text-[#151515]">
      <div className="app-canvas" />
      <main className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-col px-4 pb-16 sm:px-6 md:px-8 lg:px-12">
        {children}
      </main>
    </div>
  );
}

export default HomeLayout;
