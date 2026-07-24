export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-8 px-6 text-center text-sm text-slate-600">
      <p>
        © Copyright {year} Navagis | Software Location &amp; Cloud Solutions |
        Powered by Google Cloud Platform
      </p>
      <p className="mt-1">
        1-888-208-1060 | Jackson • San Francisco • Tokyo • Manila • Cebu •
        Singapore
      </p>
      <p className="mt-1">
        <a href="#" className="hover:underline">
          Privacy Policy
        </a>{" "}
        |{" "}
        <a href="#" className="hover:underline">
          Information Security Policy
        </a>
      </p>
    </footer>
  );
}
