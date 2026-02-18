"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

type CommunityRow = {
  id: number;
  name: string;
  location?: string | null;
  district?: string | null;
  province?: string | null;
};

export default function Community() {
  const [communityData, setCommunityData] = useState<CommunityRow[]>([]);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const result = await axios.get<CommunityRow[]>(
          "http://localhost:3000/api/community"
        );
        if (!cancelled) {
          setCommunityData(result.data);
        }
      } catch (err) {
        console.error("Something Wrong", err);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`http://localhost:3000/api/community/${id}`);
      setCommunityData((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  return (
    <div className="p-5">
      <h1 className="text-2xl mb-4 font-bold">Community List</h1>

      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead className="text-sm text-gray-700 uppercase bg-gray-50">
          <tr className="text-black">
            <th className="py-3 px-6 border">#</th>
            <th className="py-3 px-6 border">Name</th>
            <th className="py-3 px-6 border">Location</th>
            <th className="py-3 px-6 border">District</th>
            <th className="py-3 px-6 border">Province</th>
            <th className="py-3 px-6 border text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {communityData.map((rs, index) => (
            <tr key={rs.id} className="bg-white border-b text-black">
              <td className="py-3 px-6 border">{index + 1}</td>
              <td className="py-3 px-6 border">{rs.name}</td>
              <td className="py-3 px-6 border">{rs.location ?? "-"}</td>
              <td className="py-3 px-6 border">{rs.district ?? "-"}</td>
              <td className="py-3 px-6 border">{rs.province ?? "-"}</td>
              <td className="py-3 px-6 border text-center">
                <div className="flex justify-center gap-2">
                  <Link
                    href={`/community/view/${rs.id}`}
                    className="btn btn-info"
                  >
                    View
                  </Link>

                  <Link
                    href={`/community/edit/${rs.id}`}
                    className="btn btn-primary"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(rs.id)}
                    className="btn btn-secondary"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {communityData.length === 0 && (
            <tr>
              <td
                colSpan={6}
                className="text-center py-5 text-gray-500"
              >
                No Data Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
