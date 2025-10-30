import React, { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import DataTable from "../components/Table";
import axios from "axios";
import moment from "moment";


interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: boolean;
  joinDate: string;
  balance: number;
}

const AllUsers: React.FC = () => {
  const token = localStorage.getItem("accessToken");
  const [allCustomers, setAllCustomers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const getCustomers = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:4000/api/users/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setAllCustomers(res.data.data.users);
    } catch (error) {
      console.error("Error fetching customer data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCustomers();
  }, []);


  const handleDelete = (id: string) => {
    // Implement delete functionality here
    const confirmed = window.confirm("Are you sure you want to delete this user?");
    if (confirmed) {
        try {
          const response = axios.delete(`http://localhost:4000/api/users/${id}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          console.log("Delete response:", response);
          setAllCustomers(prevCustomers => prevCustomers.filter(user => user.id !== id));
        } catch (error) {
          console.error("Error deleting user:", error);
        }
    }
  };

  const columns = React.useMemo(
    () => [
      {
        Header: "Name",
        accessor: "name",
      },
      {
        Header: "Email",
        accessor: "email",
      },
      {
        Header: "Phone",
        accessor: "phone",
      },
      {
        Header: "Status",
        accessor: "status",
        Cell: ({ value }: { value: boolean }) => (
          <span
            className={`px-2 py-1 rounded-full text-white font-semibold text-sm ${
              value ? "bg-green-500" : "bg-red-500"
            }`}
          >
            {value ? "Active" : "Inactive"}
          </span>
        ),
      },
      {
        Header: "Join Date",
        accessor: "joinDate",
        Cell: ({ value }: { value: string }) => (
          <span>{moment(value).format("MMM DD, YYYY")}</span>
        ),
      },
      {
        Header: "Balance",
        accessor: "balance",
      },
      {
        Header: "Actions",
        accessor: "id",
        Cell: ({ value }: { value: string }) => (
          <div className="flex space-x-2">
            <button
              onClick={() => handleDelete(value)}
              className="p-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors duration-200"
              title="Delete Booking"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ),
      },
    ],
    []
  );

  return (
    <div className="flex w-full min-h-screen bg-gray-100">
      <div className="flex mt-20 flex-col w-full ml-0 xs:ml-16 pt-6 xs:pt-20 px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
            <span className="ml-3 text-gray-700 font-medium text-lg">Loading customers...</span>
          </div>
        ) : (
          <DataTable
            data={allCustomers}
            columns={columns}
            title="All Customers"
            placeholder="Filter by customer name, phone, or email"
          />
        )}
      </div>
    </div>
  );
};

export default AllUsers;
