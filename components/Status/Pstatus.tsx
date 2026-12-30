const Pstatus = ({ status = "pending" }: { status?: string }) => {
  return (
    <>
      {status === "ready" && (
        <section
          style={{
            width: "fit-content",
            background: "rgba(69, 182, 141, 0.07)",
            border: "1px solid rgba(69, 182, 141, 0.5)",
            borderRadius: "100px",
            height: "100%",
          }}
          className="rounded-[25px] flex p-1 px-2  text-[10px]"
        >
          Spacious
        </section>
      )}

      {status === "pending" && (
        <section
          style={{
            width: "fit-content",
            background: "rgba(251, 183, 0, 0.05)",
            border: "1px solid #D4D4D4",
          }}
          className="rounded-[25px] my-1 p-1 px-2  text-[10px] "
        >
          <span className="text-[#58595B] ">Empty</span>
        </section>
      )}
      {status === "completed" && (
        <section
          style={{
            width: "fit-content",
            background: "rgba(251, 0, 0, 0.05)",
          }}
          className="rounded-[25px] my-1 p-1 px-2  text-[10px] border border-red-300"
        >
          <span className="text-orange-600 ">Completed</span>
        </section>
      )}

      {status === "expired" && (
        <section
          style={{
            width: "fit-content",
            background: "rgba(251, 0, 0, 0.05)",
          }}
          className="rounded-[25px] my-1 p-1 px-2  text-[10px] border border-red-300"
        >
          <span className="text-red-600 ">Closed</span>
        </section>
      )}
    </>
  );
};

export default Pstatus;
