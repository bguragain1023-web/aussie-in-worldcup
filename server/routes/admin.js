import express from "express";
import Document from "../models/documents.js";
import { adminAuth } from "../middleware/adminAuth.js";
import { ingestDocument } from "../services/rag.js";
import { deleteChunksByDocumentId } from "../services/vectorStore.js";
import bcrypt from "bcrypt";
import User from "../models/user.js";
import { signJWT } from "../utils/jwt.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // must be plain strings, so nobody can send {"$ne": null} and match any user
    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    }).select("+passwordHash");

    // same message for wrong email or wrong password, so attackers can't tell which emails exist
    const isMatch = user && (await bcrypt.compare(password, user.passwordHash));
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = signJWT({ sub: user._id.toString(), role: user.role });

    res.json({
      status: "success",
      message: "Login successful",
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      status: "error",
      message: "Server error during login, please try again",
    });
  }
});

router.post("/upload", adminAuth, async (req, res) => {
  try {
    const { title, type, content } = req.body;

    if (req.role === "demo") {
      return res.status(403).json({
        message:
          "Demo user cannot perform this operation, try again with admin password",
      });
    }
    const doc = await Document.create({
      title,
      type,
      content,
    });

    await ingestDocument(title, content, type, doc._id.toString());

    const chunk = Math.ceil(content.length / 400);
    await Document.findByIdAndUpdate(doc._id, { chunkCount: chunk });

    res.status(201).json({
      message: "document succesfully uploaded",
      document: {
        id: doc._id,
        type: doc.type,
        title: doc.title,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "error uploading file from server",
      error: error.message,
    });
  }
});

router.get("/documents", adminAuth, async (req, res) => {
  try {
    const documents = await Document.find().select("-content");

    res.json({ documents, role: req.role });
  } catch (error) {
    res.status(500).json({
      message: "error retrieving documents from server",
      error: error.message,
    });
  }
});

router.delete("/documents/:id", adminAuth, async (req, res) => {
  try {
    const { id } = req.params;

    if (req.role === "demo") {
      return res.status(403).json({
        message:
          "Demo user cannot perform this operation, try again with admin password",
      });
    }
    await Document.findByIdAndDelete(id);

    const cleanId = String(id).trim();

    await deleteChunksByDocumentId(cleanId);

    res.json({ message: "Document deleted successsfully frm both databases" });
  } catch (error) {
    console.error("Delete route error:", error.message);
    res.status(500).json({
      message: "server error",
      error: error.message,
    });
  }
});

export default router;
