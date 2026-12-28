import { Complaint } from "../models/Complaint.js";

export async function createComplaint(req, res, next) {
  try {
    const { title, description, category, location } = req.body;

    if (!title || !description || !location) {
      return res.status(400).json({ message: "Title, description, and location are required" });
    }

    const complaint = await Complaint.create({
      title,
      description,
      category: category || "Other",
      location,
      createdBy: req.user._id,
    });

    await complaint.populate("createdBy", "name email role");
    res.status(201).json(complaint);
  } catch (err) {
    next(err);
  }
}

export async function getComplaints(req, res, next) {
  try {
    const filter = {};

    if (req.user.role !== "admin") {
      filter.createdBy = req.user._id;
    }
    if (req.query.status) {
      filter.status = req.query.status;
    }
    if (req.query.category) {
      filter.category = req.query.category;
    }

    const complaints = await Complaint.find(filter)
      .populate("createdBy", "name email role")
      .sort({ createdAt: -1 });

    res.json(complaints);
  } catch (err) {
    next(err);
  }
}

export async function getComplaintById(req, res, next) {
  try {
    const complaint = await Complaint.findById(req.params.id).populate("createdBy", "name email role");

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    if (req.user.role !== "admin" && complaint.createdBy._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Forbidden: cannot view this complaint" });
    }

    res.json(complaint);
  } catch (err) {
    next(err);
  }
}

export async function updateComplaint(req, res, next) {
  try {
    const { status, adminRemarks } = req.body;
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    if (status) complaint.status = status;
    if (adminRemarks !== undefined) complaint.adminRemarks = adminRemarks;

    await complaint.save();
    await complaint.populate("createdBy", "name email role");
    res.json(complaint);
  } catch (err) {
    next(err);
  }
}

export async function deleteComplaint(req, res, next) {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    const isOwner = complaint.createdBy.toString() === req.user._id.toString();
    if (req.user.role !== "admin" && !isOwner) {
      return res.status(403).json({ message: "Forbidden: cannot delete this complaint" });
    }

    await complaint.deleteOne();
    res.json({ message: "Complaint deleted" });
  } catch (err) {
    next(err);
  }
}