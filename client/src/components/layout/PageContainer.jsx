export default function PageContainer({ children }) {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-5 pb-28 sm:px-5 sm:py-6 md:px-6 md:py-8 md:pb-8">
      {children}
    </main>
  );
}
