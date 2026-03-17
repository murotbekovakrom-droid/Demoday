import React, { useState } from "react";
import { Button, Card, Typography, IconButton } from "@material-tailwind/react";
import { Link } from "react-router-dom";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import instance from "../components/utils/axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

function Dashboard() {
  const [dark, setDark] = useState(false);
  const queryClient = useQueryClient();

  const TABLE_HEAD = ["Name", "Phone number", "Address", "Action"];

  const getContacts = async () => {
    const res = await instance.get("/Admin");
    return res.data;
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ["contacts"],
    queryFn: getContacts,
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await instance.delete(`/Admin/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
    },
  });

  const toggleDark = () => {
    setDark(!dark);
    document.documentElement.classList.toggle("dark");
  };

  if (isLoading)
    return (
      <h1 className="text-center text-indigo-600 font-bold mt-20">Loading...</h1>
    );
  if (error)
    return (
      <h1 className="text-center text-red-600 font-bold mt-20">{error.message}</h1>
    );

  return (
    <div
      className={`min-h-screen py-10 transition-colors duration-500 ${
        dark
          ? "bg-gray-900 text-gray-200"
          : "bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 text-gray-900"
      }`}
    >
      {/* Dark mode toggle icon */}
      <div className="flex justify-end px-8 mb-6">
        <IconButton
          size="md"
          className="bg-indigo-500 text-white hover:bg-indigo-600 shadow-md"
          onClick={toggleDark}
        >
          {dark ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
        </IconButton>
      </div>

      <div className="flex justify-center px-4">
        <Card
          className={`w-full max-w-[1400px] h-[calc(100vh-120px)] p-6 lg:p-8 shadow-2xl rounded-2xl border transition-colors duration-300 overflow-auto ${
            dark ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-white"
          }`}
        >
          <table className="w-full text-left border-collapse min-w-[1200px]">
            <thead>
              <tr className={`${dark ? "bg-gray-700" : "bg-indigo-200"}`}>
                {TABLE_HEAD.map((head) => (
                  <th
                    key={head}
                    className={`p-4 font-semibold uppercase tracking-wide text-sm ${
                      dark ? "text-gray-200" : "text-gray-700"
                    }`}
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data?.map((item) => (
                <tr
                  key={item.id}
                  className={`border-b transition-colors duration-300 ${
                    dark
                      ? "border-gray-600 hover:bg-gray-700"
                      : "border-gray-200 hover:bg-indigo-50"
                  }`}
                >
                  <td className="p-4 font-medium">{item.name || "N/A"}</td>
                  <td className="p-4">{item.phone || "N/A"}</td>
                  <td className="p-4">{item.address || "N/A"}</td>
                  <td className="p-4 flex flex-col sm:flex-row justify-start sm:justify-center gap-2 sm:gap-3">
                    <Link to={`/inbox/${item.id}`}>
                      <Button
                        size="sm"
                        className="bg-orange-500 hover:bg-orange-600 text-white shadow-md rounded-lg transition-colors"
                      >
                        Edit
                      </Button>
                    </Link>
                    <Button
                      size="sm"
                      className="bg-red-500 hover:bg-red-600 text-white shadow-md rounded-lg transition-colors"
                      onClick={() => deleteMutation.mutate(item.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}

              {data?.length === 0 && (
                <tr>
                  <td
                    colSpan={TABLE_HEAD.length}
                    className={`p-6 text-center ${
                      dark ? "text-gray-300" : "text-gray-500"
                    }`}
                  >
                    No contacts available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}

export default Dashboard;