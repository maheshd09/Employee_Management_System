import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getEmployees, deleteEmployee } from "../services/api.js";
import { ROLES, STATUSES, formatDate, formatSalary } from "../utils/helpers.js";
import EmployeeForm from "../components/EmployeeForm.jsx";
import Modal from "../components/Modal.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import toast from "react-hot-toast";


const Avatar = ({ name }) => {
  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
  const colors = ["bg-purple-100 text-purple-700","bg-teal-100 text-teal-700","bg-orange-100 text-orange-700","bg-pink-100 text-pink-700","bg-blue-100 text-blue-700"];
  const cls = colors[name.charCodeAt(0) % colors.length];
  return <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${cls}`}>{initials}</div>;
};

 const StatusBadge = ({ status }) => {
  const cls = {
    Active:     "bg-green-100 text-green-700",
    Inactive:   "bg-red-100 text-red-700",
    "On Leave": "bg-yellow-100 text-yellow-700",
  }[status] || "bg-gray-100 text-gray-600";
  return <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${cls}`}>{status}</span>;
};

 
const StatCard = ({ icon, label, value, iconBg }) => (
  <div className="bg-white rounded-xl p-5 flex items-center gap-4 shadow-sm border border-gray-100 flex-1">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 ${iconBg}`}>{icon}</div>
    <div>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
      <p className="text-sm text-gray-400">{label}</p>
    </div>
  </div>
);

 
const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [employees, setEmployees]       = useState([]);
  const [loading, setLoading]           = useState(false);
  const [pagination, setPagination]     = useState({ total:0, page:1, limit:8, totalPages:1 });
  const [filters, setFilters]           = useState({ search:"", role:"", status:"", page:1 });
  const [modalOpen, setModalOpen]       = useState(false);
  const [editEmployee, setEditEmployee] = useState(null);
  const [confirmId, setConfirmId]       = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await getEmployees({ ...filters, limit: 8 });
      setEmployees(data.data);
      setPagination(data.pagination);
    } catch (err) {
      toast.error(err.message || "Failed to fetch");
    } finally { setLoading(false); }
  }, [filters]);

  useEffect(() => { fetchEmployees(); }, [fetchEmployees]);

  const handleDelete = async () => {
    try {
      await deleteEmployee(confirmId);
      toast.success("Employee deleted");
      setConfirmId(null);
      fetchEmployees();
    } catch (err) { toast.error(err.message); }
  };

  const handleLogout = () => { logout(); navigate("/login"); };
  const openAdd      = () => { setEditEmployee(null); setModalOpen(true); };
  const openEdit     = (emp) => { setEditEmployee(emp); setModalOpen(true); };
  const closeModal   = () => { setModalOpen(false); setEditEmployee(null); };

  const updateFilter = (key, val) => setFilters((p) => ({ ...p, [key]: val, page: 1 }));

  const initials = user?.name?.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase() || "HR";
  const active   = employees.filter((e) => e.status === "Active").length;
  const onLeave  = employees.filter((e) => e.status === "On Leave").length;
  const inactive = employees.filter((e) => e.status === "Inactive").length;

  return (
    <div className="min-h-screen bg-gray-50">

      
      <header className="bg-purple-700 shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
           
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center text-lg">🏢</div>
            <div>
              <h1 className="text-white font-bold text-lg leading-none">EmpManager</h1>
              <p className="text-purple-200 text-xs">HR Management System</p>
            </div>
          </div>

          
          <div className="flex items-center gap-3">
            <button onClick={openAdd}
              className="flex items-center gap-2 px-4 py-2 bg-white text-purple-700 font-bold text-sm rounded-lg hover:bg-purple-50 transition shadow">
              + Add Employee
            </button>

          
            <div className="relative">
              <button onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 transition">
                <div className="w-8 h-8 rounded-full bg-orange-400 flex items-center justify-center text-white text-xs font-bold">{initials}</div>
                <div className="text-left hidden sm:block">
                  <p className="text-white text-xs font-semibold">{user?.name}</p>
                  <p className="text-purple-200 text-xs capitalize">{user?.role}</p>
                </div>
                <span className="text-purple-200 text-xs">▼</span>
              </button>

              {showDropdown && (
                <div className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-xl border border-gray-100 min-w-[180px] z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="font-semibold text-sm text-gray-800">{user?.name}</p>
                    <p className="text-xs text-gray-400">{user?.email}</p>
                  </div>
                  <button onClick={handleLogout}
                    className="w-full px-4 py-3 text-left text-sm font-semibold text-red-500 hover:bg-red-50 flex items-center gap-2 transition">
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      
      <main className="max-w-7xl mx-auto px-6 py-8">

        
        <div className="flex gap-4 flex-wrap mb-8">
          <StatCard icon="👥" label="Total Employees" value={pagination.total} iconBg="bg-purple-100" />
          <StatCard icon="✅" label="Active"           value={active}           iconBg="bg-green-100" />
          <StatCard icon="🏖️" label="On Leave"         value={onLeave}          iconBg="bg-yellow-100" />
          <StatCard icon="⛔" label="Inactive"         value={inactive}         iconBg="bg-red-100" />
        </div>

       
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

          
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-800">All Employees</h2>
            <p className="text-sm text-gray-400">{pagination.total} total records</p>
          </div>

          
          <div className="px-6 py-3 bg-gray-50 border-b border-gray-100 flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
              <input value={filters.search} onChange={(e) => updateFilter("search", e.target.value)}
                placeholder="Search by name or email..."
                className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white" />
            </div>
            <select value={filters.role} onChange={(e) => updateFilter("role", e.target.value)}
              className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white min-w-[140px]">
              <option value="">All Roles</option>
              {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
            <select value={filters.status} onChange={(e) => updateFilter("status", e.target.value)}
              className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white min-w-[130px]">
              <option value="">All Statuses</option>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            {(filters.search || filters.role || filters.status) && (
              <button onClick={() => setFilters({ search:"", role:"", status:"", page:1 })}
                className="px-3 py-2 text-sm text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-100 transition">✕ Clear</button>
            )}
          </div>

         
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="w-10 h-10 border-4 border-purple-100 border-t-purple-600 rounded-full spin" />
            </div>
          ) : employees.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-5xl mb-3">👥</div>
              <h3 className="font-semibold text-gray-600">No employees found</h3>
              <p className="text-sm text-gray-400 mt-1">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    <th className="px-4 py-3 text-left">Employee</th>
                    <th className="px-4 py-3 text-left">Mobile</th>
                    <th className="px-4 py-3 text-left">Role</th>
                    <th className="px-4 py-3 text-left">Joined</th>
                    <th className="px-4 py-3 text-left">Salary</th>
                    <th className="px-4 py-3 text-left">Status</th>
                    <th className="px-4 py-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {employees.map((emp, i) => (
                    <tr key={emp._id} className="hover:bg-purple-50/40 transition animate-in" style={{ animationDelay: `${i * 0.04}s` }}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <Avatar name={emp.fullName} />
                          <div>
                            <p className="font-semibold text-sm text-gray-800">{emp.fullName}</p>
                            <p className="text-xs text-gray-400">{emp.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500">{emp.mobileNumber}</td>
                      <td className="px-4 py-3">
                        <span className="px-2.5 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">{emp.role}</span>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500">{formatDate(emp.joiningDate)}</td>
                      <td className="px-4 py-3 text-sm font-semibold text-teal-600">{formatSalary(emp.salary)}</td>
                      <td className="px-4 py-3"><StatusBadge status={emp.status} /></td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button onClick={() => openEdit(emp)}
                            className="w-8 h-8 rounded-lg border border-gray-200 hover:border-purple-400 hover:bg-purple-50 flex items-center justify-center text-sm transition" title="Edit">✏️</button>
                          <button onClick={() => setConfirmId(emp._id)}
                            className="w-8 h-8 rounded-lg border border-gray-200 hover:border-red-400 hover:bg-red-50 flex items-center justify-center text-sm transition" title="Delete">🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

           
          {pagination.totalPages > 1 && (
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between flex-wrap gap-3">
              <p className="text-sm text-gray-400">
                Showing <strong>{(pagination.page-1)*pagination.limit+1}–{Math.min(pagination.page*pagination.limit, pagination.total)}</strong> of <strong>{pagination.total}</strong>
              </p>
              <div className="flex gap-1.5">
                <button onClick={() => setFilters(p=>({...p,page:p.page-1}))} disabled={pagination.page===1}
                  className="px-3 py-1.5 text-sm font-semibold rounded-lg border border-gray-200 disabled:opacity-40 hover:bg-gray-50 transition">← Prev</button>
                {[...Array(pagination.totalPages)].map((_,i)=>(
                  <button key={i+1} onClick={() => setFilters(p=>({...p,page:i+1}))}
                    className={`px-3 py-1.5 text-sm font-semibold rounded-lg transition ${pagination.page===i+1 ? "bg-purple-600 text-white border-purple-600" : "border border-gray-200 hover:bg-gray-50"}`}>{i+1}</button>
                ))}
                <button onClick={() => setFilters(p=>({...p,page:p.page+1}))} disabled={pagination.page===pagination.totalPages}
                  className="px-3 py-1.5 text-sm font-semibold rounded-lg border border-gray-200 disabled:opacity-40 hover:bg-gray-50 transition">Next →</button>
              </div>
            </div>
          )}
        </div>
      </main>

      
      <Modal isOpen={modalOpen} onClose={closeModal} title={editEmployee ? "Edit Employee" : "Add New Employee"}>
        <EmployeeForm employee={editEmployee} onSuccess={() => { closeModal(); fetchEmployees(); }} onCancel={closeModal} />
      </Modal>

      <ConfirmDialog isOpen={Boolean(confirmId)} name={employees.find(e=>e._id===confirmId)?.fullName}
        onConfirm={handleDelete} onCancel={() => setConfirmId(null)} />

      {showDropdown && <div onClick={() => setShowDropdown(false)} className="fixed inset-0 z-30" />}
    </div>
  );
};

export default Dashboard;
