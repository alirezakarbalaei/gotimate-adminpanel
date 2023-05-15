import Status from "../Status/Status";
import { useState, useEffect } from "react";
import { useGetLastQuestionaryQuery } from "@/redux/api/QuestionaryApi";
import { RiChat3Line } from "react-icons/ri";
import DefaultTooltip from "../Tooltips/DefaultTooltip";
import useUnixTimeConverter from '@/hooks/useUnixTimeConverter'
import moment from 'moment'
import useExcerpt from '@/hooks/useExcerpt';

const LastQuestionaries = () => {
  const [isShown, setIsShown] = useState(false);
  const {
    data: lastQuestionaries = {},
    isLoading,
    isSuccess,
  } = useGetLastQuestionaryQuery();
  const [data, setData] = useState();

  
  useEffect(() => {
    if (isSuccess) {
      setData(Object.values(lastQuestionaries.data.content));
    }
  }, [isLoading]);

  return (
    <section className="rounded-[25px] w-full p-7 text-darkgot bg-white shadow-lg ">
      {/* top div */}
      <section className="relative flex justify-between items-center mb-3">
        <h1>Last Questionaries</h1>
        {/* <button
        type="button"
        className="flex gap-2 items-center  hover:bg-gray-400 px-3 text-[14px] h-[40px] stroke-darkgot hover:stroke-white hover:text-white transition-all rounded-[30px]"
      >
        All Projects
        <svg
          width="7"
          height="11"
          viewBox="0 0 7 11"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1.625 1.125L6 5.5L1.625 9.875"
            stroke="inherit"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button> */}
      </section>

      <div className="relative overflow-x-auto ">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead className=" py-4">
            <tr className="bg-white text-center border-b dark:bg-gray-800 dark:border-gray-700">
              <th scope="col" className="text-left py-3">
                Questionary Name
              </th>
              <th scope="col" className=" py-3">
                Reward
              </th>
              <th scope="col" className=" py-3">
                Project Name
              </th>
              <th scope="col" className=" py-3">
                Status
              </th>
              <th scope="col" className=" py-3">
                Created at
              </th>
              <th scope="col" className=" py-3">
                Description
              </th>
              <th scope="col" className="py-3" style={{ width: "fit-content" }}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="text-center">
            {data?.map((questionary, i) => (
              <tr key={i}>
                <td scope="row" className=" text-left font-semibold">
                  {questionary.questionnaire_name}
                </td>
                <td className=" py-4">{questionary.reward} GTM</td>
                <td className=" py-4 my-auto">{questionary.project.name}</td>
                <td className="flex justify-center py-4">
                  <Status status={`${questionary.user_answer_status.status}`} />
                </td>
                <td className=" py-4">{moment(questionary.created_at * 1000).format("yyyy/mm/DD hh:MM:ss")}</td>
                <td className=" py-4">{questionary.description}</td>
                <td
                  onMouseEnter={() => setIsShown(true)}
                  onMouseLeave={() => setIsShown(false)}
                  className=" py-4 flex justify-center items-center"
                >
                 <DefaultTooltip tooltip={`${questionary.user_answer_status.message}`} >
                    <RiChat3Line />
                 </DefaultTooltip>
                
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default LastQuestionaries;
