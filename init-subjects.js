import mongoose from "mongoose";
import dotenv from "dotenv";
import { Subject } from "./models/index.js";

dotenv.config();

const subjects = [
  { code: "AMT305", name: "Introduction to Machine Learning", type: "Theory" },
  { code: "CST303", name: "Computer Networks", type: "Theory" },
  { code: "ADT301", name: "Foundation of Data Science", type: "Theory" },
  { code: "AIT307", name: "Introduction to Artificial Intelligence", type: "Theory" },
  { code: "CST309", name: "Management of Software System", type: "Theory" },
  { code: "MCN301", name: "Disaster Management", type: "Theory" },
  { code: "ADL331", name: "AI and Data Science Lab", type: "Lab" },
  { code: "CSL333", name: "Database Management System Lab", type: "Lab" }
];

async function initializeSubjects() {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/qr_attendance';
    await mongoose.connect(mongoUri);
    console.log("✅ MongoDB connected");

    // Clear existing subjects
    await Subject.deleteMany({});
    console.log("🗑️  Cleared existing subjects");

    // Insert new subjects
    await Subject.insertMany(subjects);
    console.log("✅ Subjects initialized successfully!");

    // Display subjects
    const allSubjects = await Subject.find().sort({ code: 1 });
    console.log("\n📚 Subjects in database:");
    allSubjects.forEach(subject => {
      console.log(`   ${subject.code} - ${subject.name} (${subject.type})`);
    });

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

initializeSubjects();
