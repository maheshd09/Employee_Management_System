import Employee from "../models/Employee.js";

export const getEmployees = async (req, res) => {
  try {
    const { page = 1, limit = 8, search = "", role = "", status = "" } = req.query;
    const query = {};
    if (search.trim()) query.$or = [{ fullName: { $regex: search, $options: "i" } }, { email: { $regex: search, $options: "i" } }];
    if (role)   query.role   = role;
    if (status) query.status = status;

    const skip = (Number(page) - 1) * Number(limit);
    const [data, total] = await Promise.all([
      Employee.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Employee.countDocuments(query),
    ]);
    res.json({ success: true, data, pagination: { total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / Number(limit)) } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

export const createEmployee = async (req, res) => {
  try {
    const emp = await Employee.create(req.body);
    res.status(201).json({ success: true, message: "Employee added successfully", data: emp });
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ success: false, message: "Email already exists" });
    if (err.name === "ValidationError") return res.status(400).json({ success: false, message: Object.values(err.errors)[0].message });
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updateEmployee = async (req, res) => {
  try {
    const emp = await Employee.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true, runValidators: true });
    if (!emp) return res.status(404).json({ success: false, message: "Employee not found" });
    res.json({ success: true, message: "Employee updated successfully", data: emp });
  } catch (err) {
    if (err.name === "ValidationError") return res.status(400).json({ success: false, message: Object.values(err.errors)[0].message });
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteEmployee = async (req, res) => {
  try {
    const emp = await Employee.findByIdAndUpdate(req.params.id, { isDeleted: true, deletedAt: new Date() }, { new: true });
    if (!emp) return res.status(404).json({ success: false, message: "Employee not found" });
    res.json({ success: true, message: "Employee deleted successfully" });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
