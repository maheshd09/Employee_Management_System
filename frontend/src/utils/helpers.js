export const ROLES = ["Software Engineer","Senior Engineer","Team Lead","Manager","HR","Designer","QA Engineer","DevOps Engineer","Product Manager","Intern"];
export const STATUSES = ["Active","Inactive","On Leave"];

export const validateEmployee = (data) => {
  const errors = {};
  if (!data.fullName?.trim())     errors.fullName     = "Full name is required";
  else if (data.fullName.trim().length < 2) errors.fullName = "Min 2 characters";
  if (!data.email?.trim())        errors.email        = "Email is required";
  else if (!/^\S+@\S+\.\S+$/.test(data.email)) errors.email = "Invalid email format";
  if (!data.mobileNumber?.trim()) errors.mobileNumber = "Mobile number is required";
  else if (!/^[6-9]\d{9}$/.test(data.mobileNumber)) errors.mobileNumber = "Enter valid 10-digit number";
  if (!data.role)                 errors.role         = "Role is required";
  if (!data.joiningDate)          errors.joiningDate  = "Joining date is required";
  if (data.salary && isNaN(data.salary)) errors.salary = "Must be a number";
  return errors;
};

export const formatDate = (d) => d ? new Date(d).toLocaleDateString("en-IN", { day:"2-digit", month:"short", year:"numeric" }) : "—";
export const formatSalary = (s) => s != null ? `₹${Number(s).toLocaleString("en-IN")}` : "—";
