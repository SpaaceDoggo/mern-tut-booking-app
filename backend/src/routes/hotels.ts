import { Router, type Request, type Response } from "express";
import mongoose from "mongoose";
import Hotel from "../models/Hotels.js";
import type { HotelType } from "../shared/types.js";

const router = Router();

router.post("/", async (req: Request, res: Response) => {
  const  lastId  = req.body.lastId;
  const limit = Number(req.body.limit) || 10;
  const query: any = {};

  if (lastId) {
    query._id = { $lt: new mongoose.Types.ObjectId(lastId) };
  }
console.log("INFINITE")
  try {
    const hotels:HotelType[] = await Hotel.find(query).sort({ _id: -1 }).limit(limit);
    const hotelsCount = await Hotel.find().countDocuments();
    console.log(hotels[hotels.length - 1]?._id);
    console.log(lastId, 'LL')
    const lastHotel = hotels.at(-1);
    
    console.log("hotels");
    return res.json({
        data: hotels,
        pages: {
            limit,
            nextCursor: lastHotel ? lastHotel._id.toString() : null,
        }
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({
        message: "SERVER ERROR"
    })
  }
});

export default router;
