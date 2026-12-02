import { Router, type Request, type Response } from "express";
import mongoose from "mongoose";
import Hotel from "../models/Hotels.js";
import type {
  BookingType,
  HotelType,
  PaymentItentResponse,
} from "../shared/types.js";
import Stripe from "stripe";
import verifyToken from "../middleware/auth.js";

const stripe = new Stripe(process.env.STRIPE_API_KEY as string);

const router = Router();

router.post("/", async (req: Request, res: Response) => {
  const lastId = req.body.lastId;
  const limit = Number(req.body.limit) || 10;
  const query: any = {};

  if (lastId) {
    query._id = { $lt: new mongoose.Types.ObjectId(lastId) };
  }

  try {
    const hotels: HotelType[] = await Hotel.find(query)
      .sort({ _id: -1 })
      .limit(limit);

    const lastHotel = hotels.at(-1);

    return res.json({
      data: hotels,
      pages: {
        limit,
        nextCursor: lastHotel ? lastHotel._id.toString() : null,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "SERVER ERROR",
    });
  }
});

router.post(
  "/:hotelId/booking/payment-intent",
  verifyToken,
  async (req: Request, res: Response) => {
    try {
      const { totalOfNights } = req.body;
      const { hotelId } = req.params;
      const user = req.userId;

      const hotel = await Hotel.findById(hotelId);

      if (!hotel) {
        return res.status(400).json({
          message: "Hotel doesnt exists",
        });
      }

      const totalCost = totalOfNights * hotel.price;

      console.log(totalOfNights);
      console.log(totalCost);

      const stripeIntent = await stripe.paymentIntents.create({
        amount: Math.round(totalCost * 100),
        currency: "php",
        metadata: {
          user,
          hotelId: hotel._id.toString(),
        },
      });

      if (!stripeIntent.client_secret) {
        return res.status(500).json({
          message: "Something went wrong with stripe.",
        });
      }

      const response: PaymentItentResponse = {
        paymentIntentId: stripeIntent.id,
        clientSecret: stripeIntent.client_secret.toString(),
        totalCost,
      };

      res.send(response);
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Something went wront",
      });
    }
  },
);

router.post(
  "/:hotelId/booking/payment-confirmation",
  verifyToken,
  async (req: Request, res: Response) => {
    try {
      const { hotelId } = req.params;
      const { paymentIntentId } = req.body;
      const user = req.userId;

      const paymentIntent = await stripe.paymentIntents.retrieve(
        paymentIntentId as string,
      );

      if (!paymentIntent) {
        return res.status(400).json({
          message: "No payment intent found",
        });
      }

      const hotel = await Hotel.findById(hotelId);

      if (!hotel) {
        return res.status(400).json({
          message: "No hotel found",
        });
      }

      if (
        paymentIntent.metadata.hotelId !== hotelId ||
        paymentIntent.metadata.user !== user
      ) {
        return res.status(400).json({
          message: "Payment mismatch",
        });
      }

      if (paymentIntent.status !== "succeeded") {
        return res.status(400).json({
          message: "Payment needed",
        });
      }

      const booking: BookingType = {
        ...req.body,
        userId: user,
      };

      hotel.bookings.push(booking);
      await hotel.save();

      res.json({
        message: "Payment complete",
      });
    } catch (error) {
      res.status(500).json({
        message: "Something went wrong making a payment. please try again",
      });
    }
  },
);

export default router;
