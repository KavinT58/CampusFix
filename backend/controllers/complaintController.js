const Complaint = require("../models/Complaint");

const allowedCategories = [
    "Electrical",
    "Network",
    "Classroom",
    "Maintenance",
    "Hostel",
    "Water Supply",
    "Other"
];

const allowedPriorities = ["Low", "Medium", "High"];

const createComplaint = async (req, res) => {
    try {
        const { title, description, category, priority } = req.body;

        if (!title?.trim() || !description?.trim() || !category) {
            return res.status(400).json({
                success: false,
                message: "Please provide title, description and category"
            });
        }

        if (title.trim().length > 120 || description.trim().length > 2000) {
            return res.status(400).json({
                success: false,
                message: "Title must be at most 120 characters and description at most 2000 characters"
            });
        }

        if (!allowedCategories.includes(category) || !allowedPriorities.includes(priority || "Medium")) {
            return res.status(400).json({
                success: false,
                message: "Invalid category or priority"
            });
        }

        const complaint = await Complaint.create({
            title,
            description,
            category,
            priority: priority || "Medium",
            student: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Complaint submitted successfully",
            complaint
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getMyComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find({
            student: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: complaints.length,
            complaints
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getAllComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find()
            .populate("student", "name email department")
            .populate("assignedStaff", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: complaints.length,
            complaints
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateComplaintStatus = async (req, res) => {
    try {
        const { status, assignedStaff } = req.body;
        const allowedStatuses = ["Pending", "In Progress", "Resolved", "Rejected"];

        if (status && !allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid complaint status"
            });
        }

        const complaint = await Complaint.findByIdAndUpdate(
            req.params.id,
            {
                ...(status && { status }),
                ...(assignedStaff && { assignedStaff })
            },
            { new: true, runValidators: true }
        );

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: "Complaint not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Complaint updated successfully",
            complaint
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findOneAndDelete({
            _id: req.params.id,
            student: req.user.id
        });

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: "Complaint not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Complaint deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createComplaint,
    getMyComplaints,
    getAllComplaints,
    updateComplaintStatus,
    deleteComplaint
};