import { useState } from "react";
import { MdKeyboardArrowUp, MdKeyboardArrowDown } from "react-icons/md";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const NavItem = ({ menuName, icon, subMenus }) => {
  const [subOpen, setSubOpen] = useState(false);
  return (


    <section className={`relative px-3 flex-col justify-between ${ subOpen && ' bg-[#d2cfcf96]'} rounded-[15px] py-5 my-2`}>
      <Link
        href="/dashboard"
        onClick={() => setSubOpen(!subOpen)}
        className="flex justify-between items-center pb-2 "
      >
        <div className={`flex justify-center items-center gap-2 ${subOpen && 'text-[#0A5F6B]'}`} >
        {icon}
{menuName}
        </div>
        {subOpen ? <MdKeyboardArrowUp /> : <MdKeyboardArrowDown />}
      </Link>
      <AnimatePresence>
      {subOpen && (
        <motion.section
        key="content"
        initial="collapsed"
        animate="open"
        exit="collapsed"
        variants={{
          open: { opacity: 1, height: "auto" },
          collapsed: { opacity: 0, height: 0 }
        }}
        transition={{ duration: 0.1 }}
          className="flex flex-col pl-8 leading-10"
        >
          <Link href="/dashboard">sub menu 1</Link>
          <Link href="/dashboard">sub menu 2</Link>
          <Link href="/dashboard">sub menu 3</Link>
        </motion.section>
      )}
      </AnimatePresence>
    </section>
  );
};

export default NavItem;
