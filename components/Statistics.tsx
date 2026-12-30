import { CurveChart } from "./Charts";

const Statistics = () => {
  return (
    <section className="relative flex flex-col md:flex-row gap-7 pb-6">
      {/* chart one */}
      <section className="flex flex-col flex-1 gap-[10px] max-h-[300px] bg-white shadow-md p-5 rounded-[25px]">
        <h1 className="text-darkgot text-2xl">Reward History</h1>
        <p className="text-dimgot text-sm">
          Total rewards you have earned in the last 7 days based on the GTM.
        </p>
        <CurveChart />
      </section>

      {/* chart two */}
      <section className="flex flex-col flex-1 gap-[10px] max-h-[300px] bg-white shadow-md p-5 rounded-[25px]">
        <h1 className="text-darkgot text-2xl">Questionnaires History</h1>
        <p className="text-dimgot text-sm">
          The number of answered questionnaires in the last 7 days.
        </p>
        <CurveChart />
      </section>
    </section>
  );
};

export default Statistics;
