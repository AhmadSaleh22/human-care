"use client";

import { useEffect, useMemo, useState } from "react";
import { refugeesAPI } from "@/lib/api";
import Button from "@/components/common/Button";
import LoadingSpinner from "@/components/common/LoadingSpinner";

interface Refugee {
  id: number;
  name: string;
  age: number;
  gender: string;
  camp_location: string;
  registration_date: string;
}

interface RefugeesTableProps {
  onEdit?: (refugee: Refugee | null) => void;
  campFilter?: string;
}

export default function RefugeesTable({ onEdit, campFilter }: RefugeesTableProps) {
  const [refugees, setRefugees] = useState<Refugee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState<keyof Refugee>("name");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const itemsPerPage = 10;

  const fetchRefugees = async () => {
    try {
      setLoading(true);
      const data = await refugeesAPI.getAll();
      setRefugees(data as Refugee[]);
      setError(null);
    } catch (err) {
      setError("فشل في تحميل بيانات اللاجئين");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRefugees();
  }, []);

  const handleSearch = async (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);

    if (value.trim() === "") {
      await fetchRefugees();
      return;
    }

    try {
      setLoading(true);
      const results = await refugeesAPI.search(value);
      setRefugees(results as Refugee[]);
    } catch (err) {
      console.error("Search error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (field: keyof Refugee) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
      return;
    }

    setSortField(field);
    setSortDirection("asc");
  };

  const sortedRefugees = useMemo(() => {
    const sorted = [...refugees];
    sorted.sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];

      if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
      if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [refugees, sortField, sortDirection]);

  const filteredRefugees = useMemo(() => {
    if (!campFilter) return sortedRefugees;
    return sortedRefugees.filter((refugee) => refugee.camp_location === campFilter);
  }, [sortedRefugees, campFilter]);

  const paginatedRefugees = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredRefugees.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredRefugees, currentPage]);

  const totalPages = Math.max(1, Math.ceil(filteredRefugees.length / itemsPerPage));

  const handleDelete = async (id: number) => {
    if (!confirm("هل أنت متأكد من حذف هذا اللاجئ؟")) {
      return;
    }

    try {
      setDeletingId(id);
      await refugeesAPI.delete(id);
      await fetchRefugees();
    } catch (err) {
      alert("فشل في حذف اللاجئ");
    } finally {
      setDeletingId(null);
    }
  };

  const SortIcon = ({ field }: { field: keyof Refugee }) => {
    if (sortField !== field) return <span className="text-gray-300">↕️</span>;
    return sortDirection === "asc" ? <span>↑</span> : <span>↓</span>;
  };

  if (loading) return <LoadingSpinner />;

  if (error) {
    return <div className="rounded-2xl border border-red-100 bg-red-50 p-4 text-center text-red-600">{error}</div>;
  }

  return (
    <div className="glass-card overflow-hidden">
      <div className="border-b border-[rgba(17,122,58,0.08)] p-4 md:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              placeholder="🔍 بحث بالاسم أو المخيم..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="input-field pr-10"
            />
          </div>
          <Button variant="primary" size="sm" onClick={() => onEdit && onEdit(null)}>
            + إضافة لاجئ
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-[rgba(17,122,58,0.08)] text-right">
          <thead className="bg-[rgba(23,163,74,0.04)]">
            <tr>
              <th className="cursor-pointer px-4 py-3 text-sm font-bold text-[var(--heading-green)]" onClick={() => handleSort("name")}>
                الاسم <SortIcon field="name" />
              </th>
              <th className="cursor-pointer px-4 py-3 text-sm font-bold text-[var(--heading-green)]" onClick={() => handleSort("age")}>
                العمر <SortIcon field="age" />
              </th>
              <th className="cursor-pointer px-4 py-3 text-sm font-bold text-[var(--heading-green)]" onClick={() => handleSort("gender")}>
                الجنس <SortIcon field="gender" />
              </th>
              <th className="cursor-pointer px-4 py-3 text-sm font-bold text-[var(--heading-green)]" onClick={() => handleSort("camp_location")}>
                المخيم <SortIcon field="camp_location" />
              </th>
              <th className="cursor-pointer px-4 py-3 text-sm font-bold text-[var(--heading-green)]" onClick={() => handleSort("registration_date")}>
                تاريخ التسجيل <SortIcon field="registration_date" />
              </th>
              <th className="px-4 py-3 text-sm font-bold text-[var(--heading-green)]">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[rgba(17,122,58,0.06)] bg-white/70">
            {paginatedRefugees.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-[var(--body-green)]">
                  لا توجد نتائج لعرضها
                </td>
              </tr>
            ) : (
              paginatedRefugees.map((refugee) => (
                <tr key={refugee.id} className="transition-colors hover:bg-[rgba(23,163,74,0.04)]">
                  <td className="px-4 py-4 font-medium text-[var(--text-strong)]">{refugee.name}</td>
                  <td className="px-4 py-4 text-[var(--body-green)]">{refugee.age}</td>
                  <td className="px-4 py-4 text-[var(--body-green)]">{refugee.gender}</td>
                  <td className="px-4 py-4 text-[var(--body-green)]">{refugee.camp_location}</td>
                  <td className="px-4 py-4 text-[var(--body-green)]">{refugee.registration_date}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" onClick={() => onEdit && onEdit(refugee)}>
                        تعديل
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        isLoading={deletingId === refugee.id}
                        onClick={() => handleDelete(refugee.id)}
                      >
                        حذف
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-[rgba(17,122,58,0.08)] p-4">
        <p className="text-sm text-[var(--body-green)]">
          الصفحة {currentPage} من {totalPages}
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
          >
            السابق
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
          >
            التالي
          </Button>
        </div>
      </div>
    </div>
  );
}
