
import type { Project } from "@/lib/types";

const ProjectCard = ({ project }: { project: Project }) => {


  return (
    <div className="flex flex-col border border-dimborder hover:border-gotimate cursor-pointer transition-all duration-400 hover:shadow-md rounded-[25px] gap-[10px] p-5">
      <h1 className="text-darkgot text-2xl">{project.name}</h1>
      <p className="text-dimgot text-sm">
      {project.description}
      </p>
      <section className="flex items-end w-full">
        <h2 className="text-darkgot text-2xl ">{project.total_reward}</h2>
        <p className="text-dimgot mx-2 text-sm">GTM / per project</p>
      </section>
      <section
        style={{ width: "fit-content" }}
        className="text-gotimate py-1 bg-[#fafafa] rounded-full my-1 p-4  text-sm "
      >
        <span className="text-gotimate font-semibold">{project.questionniaresCount}</span>
        <span className="px-2">Questions</span>
      </section>
      <div className="flex justify-between">
        <span className="text-base font-medium text-dimgot dark:text-white"></span>
        <span className="text-sm font-medium text-dimgot dark:text-white">
          {project.userAnswerQustionniare}%
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-[7px] dark:bg-gray-700">
        <div
          className="bg-[#05697E] h-[7px] rounded-full"
          style={{
            width: `${project.userAnswerQustionniare}%`,
            background:
              "linear-gradient(0deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.1)), linear-gradient(270deg, rgba(5, 105, 126, 0.5) 22.96%, rgba(31, 45, 61, 0.5) 100%)",
          }}
        ></div>
      </div>
    </div>
  );
};

export default ProjectCard;
