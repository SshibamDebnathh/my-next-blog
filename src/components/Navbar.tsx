import React from "react";
import Link from "next/link";


const Navbar = () => {
  return (
    <nav className="w-full bg-gray-900 text-white py-4">
      <div className="max-w-5xl mx-auto px-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">
          <Link href="/">My Next Blog</Link>
        </h1>
        <ul className="flex gap-6">
          <li>
            <Link href="/" className="hover:text-gray-300">Home</Link>
          </li>
          <li>
            <Link href="/blog" className="hover:text-gray-300">Blog</Link>
          </li>
          
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
