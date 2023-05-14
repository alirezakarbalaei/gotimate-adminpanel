
const ProjectCard = ({project}) => {


  return (
    <div className="flex flex-col gap-[10px] p-5">
      <h1 className="text-darkgot text-2xl">{project.name}</h1>
      <p className="text-dimgot text-sm">
      {project.description}
      </p>
      <section className="flex items-center w-full">
        <h2 className="text-darkgot text-2xl ">{project.total_reward}</h2>
        <p className="text-dimgot mx-2 text-sm">GTM / per project</p>
      </section>
      <section
        style={{ width: "fit-content" }}
        className="text-gotimate py-1 bg-[#fafafa] rounded-full my-1 p-4  text-sm "
      >
        <span className="text-gotimate font-semibold">{project.questionniaresCount}</span>
        <span className="px-2">question</span>
      </section>
      <div className="flex justify-between mb-1">
        <span className="text-base font-medium text-blue-700 dark:text-white"></span>
        <span className="text-sm font-medium text-blue-700 dark:text-white">
          {project.userAnswerQustionniare}%
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
        <div
          className="bg-[#05697E] h-2.5 rounded-full"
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
