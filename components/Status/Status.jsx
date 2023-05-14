import React from "react";

const Status = ({ status = "pending" }) => {
  return (
    <>
      {status === "approved" && (
        <section
          style={{
            width: "fit-content",
            background: "rgba(69, 182, 141, 0.07)",
            border: "1px solid rgba(69, 182, 141, 0.5)",
            borderRadius: "100px",
            height:"100%",
          }}
          className="rounded-full flex px-2 py-1  text-sm"
        >
        Approved
        </section>
      )}

      {status === "pending" && (
        <section
          style={{
            width: "fit-content",
            background: "rgba(251, 183, 0, 0.05)",
            border: "1px solid rgba(251, 183, 0, 0.5)"
          }}
          className="rounded-full my-1 px-2 py-1  text-sm "
        >
          <span className="text-orange-500 ">Pending</span>
        </section>
      )}

      {status === "rejected" && (
        <section
          style={{
            width: "fit-content",
            background: 'rgba(251, 0, 0, 0.05)'
          }}
          className="rounded-full my-1 px-2 py-1  text-sm border border-red-300"
        >
          <span className="text-red-600 ">Rejected</span>
        </section>
      )}
    </>
  );
};

export default Status;
