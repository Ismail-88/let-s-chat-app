export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <section className="min-h-screen bg-black text-white">
      {/* header / tabs / back button */}
      {children}
    </section>
  );
}
