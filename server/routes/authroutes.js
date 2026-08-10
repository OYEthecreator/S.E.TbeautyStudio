const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const User = require("../models/User");
const requireAuth = require("../middleware/authMiddleware");

const router = express.Router();

// ============================================================
// HELPERS
// ============================================================

function normalizePhone(raw) {
  let phone = raw.replace(/[\s()-]/g, "");

  if (phone.startsWith("0")) {
    phone = "+234" + phone.slice(1);
  } else if (phone.startsWith("234")) {
    phone = "+" + phone;
  } else if (!phone.startsWith("+")) {
    phone = "+234" + phone;
  }

  return phone;
}

function isStrongPassword(password) {
  return (
    typeof password === "string" &&
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[!@#$%^&*(),.?":{}|<>_\-\\[\]/;'`~+=]/.test(password)
  );
}

function serializeUser(user) {
  return {
    id: user._id,
    fullName: user.fullName,
    email: user.email || "",
    phone: user.phone || "",
    avatarUrl: user.avatarUrl || "",
  };
}

// ============================================================
// AVATAR UPLOAD CONFIG (local disk storage)
// ============================================================

const uploadDir = path.join(__dirname, "..", "uploads", "avatars");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname) || ".jpg";
    cb(null, `${req.user._id}-${Date.now()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("Only image files are allowed"));
    }
    cb(null, true);
  },
});

// ============================================================
// CREATE ACCOUNT
// ============================================================

router.post("/register", async (req, res) => {
  try {
    const { fullName, contact, password } = req.body;

    if (!fullName || !password || !contact) {
      return res.status(400).json({
        message: "Full name, email/phone, and password are required",
      });
    }

    const value = contact.trim();
    const isEmail = value.includes("@");

    let email;
    let phone;

    if (isEmail) {
      email = value.toLowerCase();
    } else {
      phone = normalizePhone(value);
    }

    if (email) {
      const existingEmail = await User.findOne({ email });
      if (existingEmail) {
        return res.status(409).json({
          message: "An account with this email already exists",
        });
      }
    }

    if (phone) {
      const existingPhone = await User.findOne({ phone });
      if (existingPhone) {
        return res.status(409).json({
          message: "An account with this phone number already exists",
        });
      }
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      fullName: fullName.trim(),
      email,
      phone,
      password: hashedPassword,
    });

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      message: "Account created successfully",
      token,
      user: serializeUser(user),
    });
  } catch (error) {
    console.error("Registration error:", error);

    res.status(500).json({
      message: "Something went wrong while creating the account",
    });
  }
});

// ============================================================
// SIGN IN
// ============================================================

router.post("/login", async (req, res) => {
  try {
    const { contact, password } = req.body;

    if (!contact || !password) {
      return res.status(400).json({
        message: "Email/phone and password are required",
      });
    }

    const value = contact.trim();

    let user;

    if (value.includes("@")) {
      user = await User.findOne({ email: value.toLowerCase() });
    } else {
      const phone = normalizePhone(value);
      user = await User.findOne({ phone });
    }

    if (!user) {
      return res.status(401).json({
        message: "Invalid email/phone or password",
      });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);

    if (!passwordMatches) {
      return res.status(401).json({
        message: "Invalid email/phone or password",
      });
    }

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      message: "Login successful",
      token,
      user: serializeUser(user),
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      message: "Something went wrong while signing in",
    });
  }
});

// ============================================================
// GET CURRENT USER (used by Navbar + Profile on load)
// ============================================================

router.get("/me", requireAuth, async (req, res) => {
  res.status(200).json({
    user: serializeUser(req.user),
  });
});

// ============================================================
// UPDATE PROFILE (name / email / phone)
// ============================================================

router.put("/update-profile", requireAuth, async (req, res) => {
  try {
    const { fullName, email, phone } = req.body;
    const updates = {};

    if (fullName !== undefined) {
      const trimmed = fullName.trim();

      if (!trimmed) {
        return res.status(400).json({
          message: "Full name cannot be empty",
        });
      }

      updates.fullName = trimmed;
    }

    if (email !== undefined && email.trim()) {
      const normalizedEmail = email.trim().toLowerCase();

      const existing = await User.findOne({
        email: normalizedEmail,
        _id: { $ne: req.user._id },
      });

      if (existing) {
        return res.status(409).json({
          message: "This email is already in use by another account",
        });
      }

      updates.email = normalizedEmail;
    }

    if (phone !== undefined && phone.trim()) {
      const normalizedPhone = normalizePhone(phone.trim());

      const existing = await User.findOne({
        phone: normalizedPhone,
        _id: { $ne: req.user._id },
      });

      if (existing) {
        return res.status(409).json({
          message: "This phone number is already in use by another account",
        });
      }

      updates.phone = normalizedPhone;
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      updates,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      message: "Profile updated successfully",
      user: serializeUser(updatedUser),
    });
  } catch (error) {
    console.error("Update profile error:", error);

    res.status(500).json({
      message: "Something went wrong while updating your profile",
    });
  }
});

// ============================================================
// UPDATE PASSWORD
// ============================================================

router.put("/update-password", requireAuth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        message: "Current password and new password are required",
      });
    }

    const user = await User.findById(req.user._id);

    const matches = await bcrypt.compare(currentPassword, user.password);

    if (!matches) {
      return res.status(401).json({
        message: "Current password is incorrect",
      });
    }

    if (!isStrongPassword(newPassword)) {
      return res.status(400).json({
        message:
          "New password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number, and a special character",
      });
    }

    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();

    res.status(200).json({
      message: "Password updated successfully",
    });
  } catch (error) {
    console.error("Update password error:", error);

    res.status(500).json({
      message: "Something went wrong while updating your password",
    });
  }
});

// ============================================================
// UPLOAD AVATAR
// ============================================================

router.post(
  "/upload-avatar",
  requireAuth,
  (req, res, next) => {
    upload.single("avatar")(req, res, (err) => {
      if (err) {
        return res.status(400).json({
          message: err.message || "We couldn't upload that image",
        });
      }
      next();
    });
  },
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          message: "No image file was provided",
        });
      }

      const avatarUrl = `/uploads/avatars/${req.file.filename}`;

      const updatedUser = await User.findByIdAndUpdate(
        req.user._id,
        { avatarUrl },
        { new: true }
      );

      res.status(200).json({
        message: "Profile photo updated",
        user: serializeUser(updatedUser),
      });
    } catch (error) {
      console.error("Avatar upload error:", error);

      res.status(500).json({
        message: "Something went wrong while uploading your photo",
      });
    }
  }
);

module.exports = router;