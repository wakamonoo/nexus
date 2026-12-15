
import express from "express";
import clientPromise from "../lib/mongodb.js";
import { v4 as uuidv4 } from "uuid";

const router = express.Router();

router.post("/addFeedback", async (req, res) => {
  try {
    const { userId, rating, review } = req.body;

    const client = await clientPromise;
    const mongodb = process.env.MONGODB;
    const db = client.db(mongodb);

    const newFeedback = {
      feedbackId: `feedback-${uuidv4()}`,
      userId,
      rating,
      review,
      createdAt: new Date(),
    };

    await db.collection("feedbacks").updateOne(
      { feedbackId: newFeedback.feedbackId },
      {
        $setOnInsert: newFeedback,
      },
      { upsert: true },
    );

    res.status(200).json({
      message: "success, feedback posted",
      feedback: newFeedback,
    });
  } catch (err) {
    console.error(err);
    res.status(401).json({ error: "failed to submit feedback" });
  }
});

router.delete("/deleteFeedback", async (req, res) => {
  try {
    const { feedbackId, userId } = req.body;

    if (!feedbackId || !userId) {
      return res.status(400).json({
        error: "feedbackId and userId are required",
      });
    }

    const client = await clientPromise;
    const mongodb = process.env.MONGODB;
    const db = client.db(mongodb);

    const result = await db.collection("feedbacks").deleteOne({
      feedbackId,
      userId,
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({
        error: "feedback not found or unauthorized",
      });
    }

    res.status(200).json({
      message: "success, feedback deleted",
      feedbackId,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "failed to delete feedback",
    });
  }
});

export default router;
