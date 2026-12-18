const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema(
    {
        complaintId: {
            type: String,
            unique: true
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        category: {
            type: String,
            required: true,
            enum: [
                "Electrical",
                "Network",
                "Classroom",
                "Maintenance",
                "Hostel",
                "Water Supply",
                "Other"
            ]
        },

        priority: {
            type: String,
            enum: ["Low", "Medium", "High"],
            default: "Medium"
        },

        status: {
            type: String,
            enum: ["Pending", "In Progress", "Resolved", "Rejected"],
            default: "Pending"
        },

        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        assignedStaff: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        }
    },
    {
        timestamps: true
    }
);

complaintSchema.pre("validate", async function () {
    if (!this.complaintId) {
        const count = await mongoose.model("Complaint").countDocuments();
        this.complaintId = `CF${String(count + 1).padStart(3, "0")}`;
    }
});

module.exports = mongoose.model("Complaint", complaintSchema);