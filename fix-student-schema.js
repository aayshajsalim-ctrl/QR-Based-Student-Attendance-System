import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

async function fixStudentSchema() {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/qr_attendance';
    await mongoose.connect(mongoUri);
    console.log("✅ MongoDB connected");

    const db = mongoose.connection.db;
    const collection = db.collection('students');

    // Get all indexes
    const indexes = await collection.indexes();
    console.log("\n📋 Current indexes:");
    indexes.forEach(index => {
      console.log(`   - ${JSON.stringify(index.key)} (${index.name})`);
    });

    // Drop the problematic studentId index if it exists
    try {
      await collection.dropIndex('studentId_1');
      console.log("\n✅ Dropped old 'studentId_1' index");
    } catch (error) {
      console.log("\n⚠️  'studentId_1' index not found or already dropped");
    }

    // Verify remaining indexes
    const remainingIndexes = await collection.indexes();
    console.log("\n📋 Remaining indexes:");
    remainingIndexes.forEach(index => {
      console.log(`   - ${JSON.stringify(index.key)} (${index.name})`);
    });

    console.log("\n✅ Schema fix completed!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

fixStudentSchema();
