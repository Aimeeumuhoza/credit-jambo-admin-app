import React, { useEffect, useState } from "react";
import axios from "axios";
import DataTable from "../components/Table";

const AllDeposits: React.FC = () => {
  const [allDeposits, setAllDeposits] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const token = localStorage.getItem("accessToken");

  const getDeposits = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:4000/api/savings/all-transactions", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setAllDeposits(res.data.data.transactions || []);
    } catch (error) {
      console.error("Error fetching deposits:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDeposits();
  }, []);

  const handleUpdate = (id: string) => {
    console.log(`Update transaction with ID: ${id}`);
  };

  const handleDelete = (id: string) => {
    console.log(`Delete transaction with ID: ${id}`);
  };

  const columns = React.useMemo(
    () => [
      {
        Header: "Customer Name",
        accessor: "user.name", 
      },
      {
        Header: "Amount",
        accessor: "amount",
        Cell: ({ value }: any) => <span>RWF{value.toLocaleString()}</span>,
      },
      {
        Header: "Transaction ID",
        accessor: "referenceId",
      },
      {
        Header: "Type",
        accessor: "paymentType",
        Cell: ({ value }: any) => (
          <span
            className={`px-3 py-1 rounded-full text-white font-semibold text-sm ${
              value === "DEPOSIT" ? "bg-green-500" : "bg-red-500"
            }`}
          >
            {value}
          </span>
        ),
      },
      {
        Header: "Created At",
        accessor: "createdAt",
        Cell: ({ value }: any) => new Date(value).toLocaleString(),
      },
      {
        Header: "Actions",
        accessor: "_id",
        Cell: ({ value }: any) => (
          <div className="flex space-x-2">
            <button
              onClick={() => handleUpdate(value)}
              className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
            >
              Update
            </button>
            <button
              onClick={() => handleDelete(value)}
              className="px-3 py-1 bg-red-500 text-white rounded-md text-sm hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        ),
      },
    ],
    []
  );

  return (
    <div className="w-full min-h-screen bg-gray-100 overflow-hidden">
      <div className="flex flex-col w-full ml-0 xs:ml-16 pt-6 xs:pt-20 px-4 sm:px-6">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
            <span className="ml-3 text-gray-700 font-medium text-lg">Loading deposits...</span>
          </div>
        ) : (
          <DataTable
            data={allDeposits}
            columns={columns}
            title="All Transactions"
            placeholder="Filter by customer name, amount, or transaction ID"
          />
        )}
      </div>
    </div>
  );
};

export default AllDeposits;
