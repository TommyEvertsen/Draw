import { BsGearFill } from "react-icons/bs";

const Header = () => {
  return (
    <div className="headerWrapper">
      <div className="header bg-slate-600 p-2 h-10 flex items-center justify-end ">
        <BsGearFill className="text-white hover:text-slate-300 cursor-pointer" />
      </div>
    </div>
  );
};

export default Header;
