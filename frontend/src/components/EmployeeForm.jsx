import React, { useState, useEffect } from "react";
import { createEmployee, updateEmployee } from "../services/api.js";
import { validateEmployee, ROLES, STATUSES } from "../utils/helpers.js";
import toast from "react-hot-toast";

const Field = ({ label, error, required, children }) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs font-semibold text-gray-600">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {children}
    {error && <p className="text-xs text-red-500 flex items-center gap-1">⚠ {error}</p>}
  </div>
);

const inputCls = (err) =>
  `w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 transition ${
    err ? "border-red-400 bg-red-50 focus:ring-red-300" : "border-gray-300 focus:ring-purple-400"
  }`;

const EMPTY = { fullName:"", email:"", mobileNumber:"", role:"", joiningDate:"", address:"", salary:"", status:"Active" };

const EmployeeForm = ({ employee, onSuccess, onCancel }) => {
  const [form, setForm]       = useState(EMPTY);
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);
  const isEdit = Boolean(employee?._id);

  useEffect(() => {
    if (employee) {
      setForm({
        fullName:     employee.fullName || "",
        email:        employee.email || "",
        mobileNumber: employee.mobileNumber || "",
        role:         employee.role || "",
        joiningDate:  employee.joiningDate ? employee.joiningDate.split("T")[0] : "",
        address:      employee.address || "",
        salary:       employee.salary ?? "",
        status:       employee.status || "Active",
      });
    } else setForm(EMPTY);
    setErrors({});
  }, [employee]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validateEmployee(form);
    if (Object.keys(errs).length) { setErrors(errs); toast.error("Please fix the errors"); return; }
    setLoading(true);
    try {
      const payload = { ...form, salary: form.salary !== "" ? Number(form.salary) : undefined };
      if (isEdit) { await updateEmployee(employee._id, payload); toast.success("Employee updated! ✨"); }
      else        { await createEmployee(payload); toast.success("Employee added! 🎉"); }
      onSuccess();
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    } finally { setLoading(false); }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Field label="Full Name" error={errors.fullName} required>
          <input name="fullName" value={form.fullName} onChange={onChange} placeholder="John Doe" className={inputCls(errors.fullName)} />
        </Field>
        <Field label="Email" error={errors.email} required>
          <input name="email" type="email" value={form.email} onChange={onChange} placeholder="john@company.com" className={inputCls(errors.email)} disabled={isEdit} />
        </Field>
        <Field label="Mobile Number" error={errors.mobileNumber} required>
          <input name="mobileNumber" value={form.mobileNumber} onChange={onChange} placeholder="9876543210" maxLength={10} className={inputCls(errors.mobileNumber)} />
        </Field>
        <Field label="Role" error={errors.role} required>
          <select name="role" value={form.role} onChange={onChange} className={inputCls(errors.role)}>
            <option value="">— Select Role —</option>
            {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </Field>
        <Field label="Joining Date" error={errors.joiningDate} required>
          <input name="joiningDate" type="date" value={form.joiningDate} onChange={onChange} className={inputCls(errors.joiningDate)} />
        </Field>
        <Field label="Status">
          <select name="status" value={form.status} onChange={onChange} className={inputCls(false)}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Salary (₹)" error={errors.salary}>
          <input name="salary" type="number" value={form.salary} onChange={onChange} placeholder="50000" min="0" className={inputCls(errors.salary)} />
        </Field>
        <Field label="Address">
          <input name="address" value={form.address} onChange={onChange} placeholder="City, State" className={inputCls(false)} />
        </Field>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} disabled={loading}
          className="px-5 py-2 rounded-lg border border-gray-300 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition">
          Cancel
        </button>
        <button type="submit" disabled={loading}
          className="px-6 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white font-semibold text-sm flex items-center gap-2 shadow transition">
          {loading && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full spin" />}
          {loading ? "Saving..." : isEdit ? "Update Employee" : "Add Employee"}
        </button>
      </div>
    </form>
  );
};

export default EmployeeForm;
