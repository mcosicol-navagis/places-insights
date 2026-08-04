"use client";
import Image from "next/image";
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-8 px-6 text-center text-sm text-slate-600">
      <a href="https://navagis.com/" target="_blank">
        <Image
          src="/assets/images/Navagis_Logo.png"
          alt="Navagis"
          width={1280}
          height={281}
          className="h-6 sm:h-8.5 w-auto mx-auto mb-4 object-contain"
          priority
        />
      </a>
      <p>
        © Copyright {year}{" "}
        <a
          href="https://navagis.com/"
          target="_blank"
          className="hover:text-gray-800 hover:underline"
        >
          Navagis
        </a>{" "}
        | Software Location &amp; Cloud Solutions | Powered by Google Cloud
        Platform
      </p>
      <p className="mt-1">
        1-888-208-1060 | Jackson • San Francisco • Tokyo • Manila • Cebu •
        Singapore
      </p>
      <p className="mt-1">
        <a
          href="https://navagis.com/privacy-policy-2/"
          target="_blank"
          className="hover:underline"
        >
          Privacy Policy
        </a>{" "}
        |{" "}
        <a
          href="https://navagis.com/information-security-policy/"
          target="_blank"
          className="hover:underline"
        >
          Information Security Policy
        </a>
      </p>
    </footer>
  );
}
