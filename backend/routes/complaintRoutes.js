const express = require("express");
const router = express.Router();

const {
    createComplaint,
    getMyComplaints,
    getAllComplaints,
    updateComplaintStatus,
    deleteComplaint
} = require("../controllers/complaintController");

const { protect, authorize } = require("../middleware/authMiddleware");

router.post("/", protect, createComplaint);

router.get("/my", protect, getMyComplaints);

router.get("/", protect, authorize("staff", "admin"), getAllComplaints);

router.patch("/:id", protect, authorize("staff", "admin"), updateComplaintStatus);

router.delete("/:id", protect, deleteComplaint);

module.exports = router;