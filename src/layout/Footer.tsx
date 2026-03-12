
export default function Footer() {
  return (
    <footer className="border-t border-neutral-200/60">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-neutral-400">
          &copy; {new Date().getFullYear()} Portfolio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
