import { Request, Response } from 'express';
import Ticket from '../models/Ticket.model';
import User from '../models/User.model';
 
export const createTicket = async (
  req: Request & { user?: { userId: string; role: string } },
  res: Response
) => {
  try {
    const { title, description } = req.body as {
      title: string;
      description: string;
    };

    if (!title || !description) {
      return res.status(400).json({ message: 'Title & description required' });
    }

    
    const solvers = await User.find({
      role: 'solver',
      isActive: true,
    });

    if (solvers.length === 0) {
      return res.status(503).json({
        message: 'No solver available at the moment',
      });
    }

    
    let selectedSolver = solvers[0];
    let minTicketCount = Infinity;

    for (const solver of solvers) {
      const count = await Ticket.countDocuments({
        AssignedTo: solver._id,
        status: { $in: ['open', 'in_progress'] },
      });

      if (count < minTicketCount) {
        minTicketCount = count;
        selectedSolver = solver;
      }
    }

    
    const ticket = await Ticket.create({
      title,
      description,
      CreatedBy: req.user!.userId,
      AssignedTo: selectedSolver._id,
    });

    return res.status(201).json({
      message: 'Ticket created and auto-assigned',
      ticket,
      assignedSolver: {
        id: selectedSolver._id,
        username: selectedSolver.username,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create ticket' });
  }
};


export const getMyTickets = async (
  req: Request & { user?: { userId: string; role: string } },
  res: Response
) => {
  try {
    if(!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    if(req.user.role !== 'user') {
      return res.status(403).json({ message: 'it is a user route' });
    }
    const tickets = await Ticket.find({
      CreatedBy: req.user!.userId,
    })
      .populate('AssignedTo', 'username email')
      .sort({ createdAt: -1 });

    return res.status(200).json({ tickets });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch tickets' });
  }
};

/**
 * GET ASSIGNED TICKETS (SOLVER)
 */
export const getAssignedTickets = async (
  req: Request & { user?: { userId: string; role: string } },
  res: Response
) => {
  try {
    if(!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    const tickets = await Ticket.find({
      AssignedTo: req.user.userId,
    })
      .populate('CreatedBy', 'username email')
      .sort({ createdAt: -1 });

    return res.status(200).json({ tickets });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch assigned tickets' });
  }
};

/**
 * UPDATE TICKET STATUS (SOLVER)
 */
export const updateTicketStatus = async (
  req: Request & { user?: { userId: string; role: string } },
  res: Response
) => {
  try {
    if(!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    if(req.user.role !== 'solver') {
      return res.status(403).json({ message: 'it is a solver route' });
    }
    const { ticketId } = req.params;
    const { status } = req.body as {
      status: 'open' | 'in_progress' | 'closed';
    };

    if (!status) {
      return res.status(400).json({ message: 'Status required' });
    }

    const ticket = await Ticket.findOneAndUpdate(
      {
        _id: ticketId,
        AssignedTo: req.user.userId,
      },
      { status },
      { new: true }
    );

    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    return res.status(200).json({
      message: 'Ticket status updated',
      ticket,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update ticket' });
  }
};