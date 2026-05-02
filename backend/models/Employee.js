import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  fullName:     { type: String, required: [true, "Full name is required"], trim: true },
  email:        { type: String, required: [true, "Email is required"], unique: true, lowercase: true, trim: true },
  mobileNumber: { type: String, required: [true, "Mobile number is required"], match: [/^[6-9]\d{9}$/, "Enter valid 10-digit mobile"] },
  role: {
    type: String, required: [true, "Role is required"],
    enum: ["Software Engineer","Senior Engineer","Team Lead","Manager","HR","Designer","QA Engineer","DevOps Engineer","Product Manager","Intern"],
  },
  joiningDate:  { type: Date, required: [true, "Joining date is required"] },
  address:      { type: String, trim: true },
  salary:       { type: Number, min: 0 },
  status:       { type: String, enum: ["Active","Inactive","On Leave"], default: "Active" },
  isDeleted:    { type: Boolean, default: false },
  deletedAt:    { type: Date, default: null },
}, { timestamps: true });

employeeSchema.pre(/^find/, function (next) {
  if (!this.getOptions().includeDeleted) this.where({ isDeleted: false });
  next();
});

export default mongoose.model("Employee", employeeSchema);
