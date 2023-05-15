import { useState } from "react";
import { MdKeyboardArrowUp, MdKeyboardArrowDown } from "react-icons/md";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const NavItem = ({ menuName, icon, subMenus, mainRoute }) => {
  const [subOpen, setSubOpen] = useState(false);
  return (
    <section className={`relative px-3 flex-col justify-between items-center py-3`}>
      <Link
        href={mainRoute ? mainRoute : '/'}
        onClick={() => setSubOpen(!subOpen)}
        className="flex justify-between items-center"
      >
        <div className={`flex justify-center items-center gap-2 ${subOpen && 'text-[#0A5F6B]'}`} >
        {icon}
{menuName}
        </div>
        { subMenus !== false ? subOpen ? <MdKeyboardArrowUp /> : <MdKeyboardArrowDown />: '' }
      </Link>
      { subMenus!== false && <AnimatePresence>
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
          className={`flex flex-col pl-8 leading-10 my-2  rounded-[15px]  ${ subOpen && ' bg-[#fafafa]'}`}
        >
          {subMenus!==false && subMenus.map((subMenu,i)=>(
            <Link className='text-[12px]' href={subMenu.route}>{subMenu.name}</Link>
          ))}
        </motion.section>
      )}
      </AnimatePresence>}
    </section>
  );
};

export default NavItem;
