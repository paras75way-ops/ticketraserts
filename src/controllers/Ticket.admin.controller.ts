import { Request, Response } from 'express';
import Ticket from '../models/Ticket.model';
 //can add activity log redis for chaching and db model and enqueue data model for activity log
 export const getAllActivity = async (
  req: Request & { user?: { userId: string; role: string } },
  res: Response
) => {
  try {
    // 🔒 Auth guard
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // 🔒 Admin guard
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Admins only" });
    }

    const tickets = await Ticket.find()
      .populate("CreatedBy", "username email role")
      .populate("AssignedTo", "username email role")
      .sort({ updatedAt: -1 });

    const activity = tickets.map((ticket) => ({
      ticketId: ticket._id,
      title: ticket.title,
      status: ticket.status,
      createdAt: ticket.createdAt,
      updatedAt: ticket.updatedAt,

      createdBy: ticket.CreatedBy,
      assignedTo: ticket.AssignedTo,

      // 🧠 derived activity
      activity: [
        {
          type: "CREATED",
          at: ticket.createdAt,
          by: ticket.CreatedBy,
        },
        ...(ticket.AssignedTo
          ? [
              {
                type: "ASSIGNED",
                at: ticket.updatedAt,
                by: ticket.AssignedTo,
              },
            ]
          : []),
        {
          type: "STATUS",
          value: ticket.status,
          at: ticket.updatedAt,
        },
      ],
    }));

    return res.status(200).json({ activity });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch activity" });
  }
};