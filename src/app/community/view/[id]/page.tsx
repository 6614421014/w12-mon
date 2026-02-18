"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "next/navigation";

type Community = {
  id: number;
  name: string;
  location?: string | null;
  district?: string | null;
  province?: string | null;
};

export default function ViewCommunityPage() {
  const { id } = useParams();
  const [communityData, setCommunity] = useState<Community | null>(null);

  useEffect(() => {
    if (id) {
      fetchCommunity();
    }
  }, [id]);

  const fetchCommunity = async () => {
    try {
      const result = await axios.get(
        `http://127.0.0.1:3000/api/community/${id}`
      );
      setCommunity(result.data);
    } catch (err) {
      console.log("Something Wrong", err);
    }
  };

  if (!communityData) {
    return <div className="text-center mt-10">Loading...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto mt-5">
      <h1 className="text-2xl text-center mb-4 font-bold">
        View Community
      </h1>

      <table className="table table-zebra w-full">
        <thead className="text-sm text-gray-700 uppercase bg-gray-50">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Location</th>
            <th>District</th>
            <th>Province</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>{communityData.id}</td>
            <td>{communityData.name}</td>
            <td>{communityData.location ?? "-"}</td>
            <td>{communityData.district ?? "-"}</td>
            <td>{communityData.province ?? "-"}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
