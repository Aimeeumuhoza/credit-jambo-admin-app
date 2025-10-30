import React, { useEffect, useState } from "react";
import DataTable from "../components/Table";
import { Eye, CheckCircle, XCircle } from "lucide-react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

const AllLoans = () => {
  const [allLoans, setAllLoans] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("accessToken");

  const getLoans = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:4000/api/loans", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setAllLoans(res.data?.data?.loans || []);
    } catch (error) {
      console.error("Error fetching loans:", error);
      toast.error("Failed to load loans");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getLoans();
  }, []);

  const handleApprovePayment = async (id: string) => {
    try {
       await axios.put(
        `http://localhost:4000/api/loans/${id}/approve`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("Loan approved successfully");
      getLoans();
    } catch (error) {
      console.error("Error approving loan:", error);
      toast.warn("Failed to approve loan");
    }
  };

  const handleMarkDefault = async (id: string) => {
    try {
      await axios.put(
        `http://localhost:4000/api/loans/${id}/reject`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("Loan rejected successfully");
      getLoans();
    } catch (error) {
      console.error("Error rejecting loan:", error);
      toast.warn("Failed to reject loan");
    }
  };

  const handleViewDetails = (id: string) => {
    console.log(`View loan details for ID: ${id}`);
  };

  const totalLoans = allLoans.length;
  const totalAmount = allLoans.reduce(
    (sum, loan) => sum + (loan.loanAmount || 0),
    0
  );
  const totalOutstanding = allLoans.reduce(
    (sum, loan) => sum + (loan.remainingBalance || 0),
    0
  );
  const totalCollected = allLoans.reduce(
    (sum, loan) => sum + (loan.amountPaid || 0),
    0
  );

  const columns = React.useMemo(
    () => [
      {
        Header: "Customer",
        accessor: "user.name",
        Cell: ({ row }: any) => (
          <div className="flex items-center space-x-3">
            <h3 className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
              {row.original.user.user?.email.charAt(0).toUpperCase()}
            </h3>
            <div>
              <p className="font-medium text-gray-800">
                {row.original.user?.name}
              </p>
              <p className="text-xs text-gray-500">
                 {row.original.user?.email || "N/A"}
              </p>
            </div>
          </div>
        ),
      },
      {
        Header: "Loan Amount",
        accessor: "loanAmount",
        Cell: ({ value }: any) => (
          <span className="font-semibold text-gray-800">
            RWF {value?.toLocaleString()}
          </span>
        ),
      },
      {
        Header: "Interest Rate",
        accessor: "interestRate",
        Cell: ({ value }: any) => (
          <span className="text-blue-600 font-medium">{value}%</span>
        ),
      },
      {
        Header: "Duration",
        accessor: "duration",
        Cell: ({ value }: any) => `${value} months`,
      },
      {
        Header: "Amount Paid",
        accessor: "amountPaid",
        Cell: ({ value }: any) => (
          <span className="text-green-600 font-medium">
            RWF {value?.toLocaleString()}
          </span>
        ),
      },
      {
        Header: "Remaining",
        accessor: "remainingBalance",
        Cell: ({ value }: any) => (
          <span className="text-orange-600 font-medium">
            RWF {value?.toLocaleString()}
          </span>
        ),
      },
      {
        Header: "Purpose",
        accessor: "purpose",
        Cell: ({ value }: any) => (
          <span className="text-sm text-gray-600">{value}</span>
        ),
      },
      {
        Header: "Status",
        accessor: "status",
        Cell: ({ value }: any) => {
          const statusColors: Record<string, string> = {
            PENDING: "bg-yellow-100 text-yellow-700",
            APPROVED: "bg-blue-100 text-blue-700",
            ACTIVE: "bg-green-100 text-green-700",
            COMPLETED: "bg-gray-100 text-gray-700",
            REJECTED: "bg-red-100 text-red-700",
            DEFAULTED: "bg-black text-white",
          };
          return (
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                statusColors[value] || "bg-gray-100 text-gray-700"
              }`}
            >
              {value}
            </span>
          );
        },
      },
      {
        Header: "Next Payment",
        accessor: "nextPaymentDate",
        Cell: ({ value }: any) =>
          value ? (
            <span className="text-sm text-gray-600">
              {new Date(value).toLocaleDateString()}
            </span>
          ) : (
            <span className="text-sm text-gray-400">N/A</span>
          ),
      },
      {
        Header: "Actions",
        accessor: "id",
        Cell: ({ value }: any) => (
          <div className="flex space-x-2">
            <button
              onClick={() => handleViewDetails(value)}
              className="p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
              title="View Details"
            >
              <Eye size={16} />
            </button>
            <button
              onClick={() => handleApprovePayment(value)}
              className="p-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition"
              title="Approve Loan"
            >
              <CheckCircle size={16} />
            </button>
            <button
              onClick={() => handleMarkDefault(value)}
              className="p-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
              title="Reject Loan"
            >
              <XCircle size={16} />
            </button>
          </div>
        ),
      },
    ],
    []
  );

  return (
    <div className="w-full min-h-screen bg-gray-100 overflow-hidden">
      <ToastContainer position="top-center" autoClose={4000} />

      {/* ✅ Loading Spinner */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
          <span className="ml-3 text-gray-700 font-medium text-lg">
            Loading loans...
          </span>
        </div>
      ) : (
        <div className="flex flex-col w-full pt-6 md:pt-20 px-4 sm:px-6">
          <div className="md:ml-52 grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg shadow-md">
              <p className="text-sm text-gray-500">Total Loans</p>
              <p className="text-2xl font-bold text-gray-800">{totalLoans}</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <p className="text-sm text-gray-500">Total Disbursed</p>
              <p className="text-2xl font-bold text-blue-600">
                RWF {(totalAmount / 1_000_000).toFixed(1)}M
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <p className="text-sm text-gray-500">Total Outstanding</p>
              <p className="text-2xl font-bold text-orange-600">
                RWF {(totalOutstanding / 1_000_000).toFixed(1)}M
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <p className="text-sm text-gray-500">Total Collected</p>
              <p className="text-2xl font-bold text-green-600">
                RWF {(totalCollected / 1_000_000).toFixed(1)}M
              </p>
            </div>
          </div>

          {/* ✅ Loans Table */}
          <DataTable
            data={allLoans}
            columns={columns}
            title="All Loans"
            placeholder="Search by customer name, purpose, or status"
          />
        </div>
      )}
    </div>
  );
};

export default AllLoans;
