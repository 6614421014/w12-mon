import Link from "next/link";
import TableData from "@/components/tabledata";
import TagTableData from "@/components/tagtabledata";
import { Suspense } from "react";
import { Spinner } from "@/components/spinner";

export default function Home() {
  return (
    <div className="w-screen py-20 flex flex-col items-center gap-16">

      {/* ================= COMMUNITY SECTION ================= */}
      <div className="w-full max-w-6xl">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-3xl font-bold">Community Management</h1>

          <Link
            href="/community/create"
            className="btn btn-primary"
          >
            + Create Community
          </Link>
        </div>

        <div className="overflow-x-auto">
          <Suspense fallback={<Spinner />}>
            <TableData />
          </Suspense>
        </div>
      </div>


      {/* ================= TAG SECTION ================= */}
      <div className="w-full max-w-6xl">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-3xl font-bold">Tag Management</h1>

          <Link
            href="/tag/create"
            className="btn btn-success"
          >
            + Create Tag
          </Link>
        </div>

        <div className="overflow-x-auto">
          <Suspense fallback={<Spinner />}>
            <TagTableData />
          </Suspense>
        </div>
      </div>

    </div>
  );
}
