import { MoreHorizontal } from "lucide-react";
import RecentTransactions from "../components/RecentTransactions";
import axios from "axios";
import { useEffect, useState } from "react";

interface Loan {
  id: string;
  loanAmount: number;
  status: string;
  applicationDate: string;
  user: {
    name: string;
    phone: string;
    email: string;
  };
}

const Dashboard = () => {
  const [customers, setCustomers] = useState([]);
  const token = localStorage.getItem("accessToken");
  const [allDeposits, setAllDeposits] = useState<any[]>([]);
  const [totals, setTotals] = useState({ deposits: 0, withdrawals: 0 });
  const [recentLoans, setRecentLoans] = useState<any[]>([]);
  const [pendingReqests, setPendingRequests] = useState<number>(0);
  const [activeLoans, setActiveLoans] = useState<number>(0);
  const getCustomers = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/users/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCustomers(res.data.data.users);
    } catch (error) {
      console.error("Error fetching customer data:", error);
    }
  };

  const getDeposits = async () => {
    try {
      const res = await axios.get(
        "http://localhost:4000/api/savings/all-transactions",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const transactions = res.data?.data?.transactions || [];
      setAllDeposits(transactions);

      const totalDeposits = transactions
        .filter((t: any) => t.paymentType === "DEPOSIT")
        .reduce((sum: number, t: any) => sum + (t.amount || 0), 0);

      const totalWithdrawals = transactions
        .filter((t: any) => t.paymentType === "WITHDRAW")
        .reduce((sum: number, t: any) => sum + (t.amount || 0), 0);

      setTotals({
        deposits: totalDeposits,
        withdrawals: totalWithdrawals,
      });
    } catch (error) {
      console.error("Error fetching deposits:", error);
    }
  };

  const getLoans = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/loans", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const loans = res.data?.data?.loans || [];

      const sorted = loans.sort(
        (a: Loan, b: Loan) =>
          new Date(b.applicationDate).getTime() -
          new Date(a.applicationDate).getTime()
      );

      const pending = loans.filter((loan: Loan) => loan.status === "PENDING");
      setPendingRequests(pending.length);
      const active = loans.filter((loan: Loan) => loan.status === "ACTIVE");
      setActiveLoans(active.length);

      setRecentLoans(sorted.slice(0, 5));
    } catch (error) {
      console.error("Error fetching loans:", error);
    }
  };

  useEffect(() => {
    getCustomers();
    getDeposits();
    getLoans();
  }, []);

  console.log("Recent Loans:", recentLoans);

  const stats = [
    { label: "Total Customers", value: `${customers.length}`, icon: "👥" },
    {
      label: "Total Savings",
      value: `RWF ${totals.deposits - totals.withdrawals}`,
      icon: "💰",
    },
    { label: "Active Loans", value: `${activeLoans}`, icon: "📊" },
    { label: "Pending Requests", value: `${pendingReqests}`, icon: "⏳" },
    { label: "Total Deposits", value: `RWF ${totals.deposits}`, icon: "💵" },
    {
      label: "Total Withdrawal",
      value: `RWF ${totals.withdrawals}`,
      icon: "💵",
    },
  ];

  return (
    <div className="flex transition-all duration-300 w-full min-h-screen overflow-hidden bg-gray-100">
      <div className="flex flex-col w-full ml-8 mr-8 md:ml-52 md:mr-1 mt-20 p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold leading-9 text-gray-800">
            Dashboard Overview
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 mt-6">
          <div className="w-full">
            <div className="flex flex-col lg:flex-row gap-4 mb-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4"
                  >
                    <span className="text-3xl">{stat.icon}</span>
                    <div>
                      <h2 className="text-xl font-semibold">{stat.value}</h2>
                      <p className="text-gray-500 text-sm">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Deposits */}
              <div className="bg-white p-4 rounded-lg shadow-md w-full lg:w-1/4">
                <h2 className="text-lg font-semibold mb-4">Recent Deposits</h2>
                <div className="w-full h-[1px] bg-gray-200 mb-4"></div>
                <ul className="space-y-3">
                  {allDeposits.slice(0, 4).map((deposit) => (
                    <li
                      key={deposit.id}
                      className="flex justify-between items-center hover:bg-gray-50 p-2 rounded transition"
                    >
                      <div className="flex items-center space-x-3">
                        {/* Avatar */}
                        <h3 className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                          {deposit.user.name.charAt(0).toUpperCase()}
                        </h3>
                        <div>
                          <h3 className="text-gray-800 font-medium text-sm">
                            {deposit.user.name}
                          </h3>
                          <p className="text-green-600 font-semibold text-xs">
                            {deposit.amount}
                          </p>
                        </div>
                      </div>
                      <MoreHorizontal
                        size={18}
                        className="text-gray-400 cursor-pointer"
                      />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recent Loan Requests */}
              <div className="bg-white p-4 rounded-lg shadow-md w-full lg:w-1/3">
                <h2 className="text-lg font-semibold mb-4">
                  Recent Loan Requests
                </h2>
                <div className="w-full h-[1px] bg-gray-200 mb-4"></div>
                <ul className="space-y-3">
                  {recentLoans.map((loan) => (
                    <li
                      key={loan.id}
                      className="flex justify-between items-center hover:bg-gray-50 p-2 rounded transition"
                    >
                      <div className="flex items-center space-x-3">
                        {/* Avatar */}
                        <h3 className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                          {loan.user.name.charAt(0).toUpperCase()}
                        </h3>
                        <div>
                          <h3 className="text-gray-800 font-medium text-sm">
                            {loan.user.name}
                          </h3>
                          <p className="text-blue-600 font-semibold text-xs">
                            RWF {loan.loanAmount.toLocaleString()}
                          </p>
                          <p className="text-gray-500 text-xs">
                            {new Date(
                              loan.applicationDate
                            ).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          loan.status === "APPROVED"
                            ? "bg-green-100 text-green-700"
                            : loan.status === "ACTIVE"
                            ? "bg-blue-100 text-blue-700"
                            : loan.status === "PENDING"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {loan.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <RecentTransactions allTransactions={allDeposits} />
      </div>
    </div>
  );
};

export default Dashboard;
