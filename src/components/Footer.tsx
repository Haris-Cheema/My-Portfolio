export default function Footer() {
  return (
    <footer className="bg-darker py-8 border-t border-white/5 mt-20">
      <div className="container mx-auto px-6 max-w-6xl text-center">
        <p className="text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} Software & Game Developer. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
