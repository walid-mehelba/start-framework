import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <nav className="h-[100px] bg-[#2C3E50]  align-middle text-white cursor-pointer sticky top-0 z-1">
        <div className="flex justify-between w-[80%] m-auto items-center h-[100%]">
          <h1 className="text-[32px]/[48px] font-[700]">
            <Link to="/">START FRAMEWORK</Link>
          </h1>
          <ul className="flex gap-10 text-[16px] font-[700]">
            <li>
              <Link className="focus:bg-[#1ABC9C] p-3 rounded" to="/about">
                ABOUT
              </Link>
            </li>
            <li>
              <Link className="focus:bg-[#1ABC9C] p-3 rounded" to="/portfolio">
                PORTFOLIO
              </Link>
            </li>
            <li>
              <Link className="focus:bg-[#1ABC9C] p-3 rounded" to="/contact">
                CONTACT
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}
