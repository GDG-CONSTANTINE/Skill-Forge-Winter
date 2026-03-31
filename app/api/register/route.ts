import { NextRequest, NextResponse } from "next/server";
import { workshopIndex } from "@/data/workshops";
import { connectToDatabase } from "@/lib/mongodb";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const roleOptions = new Set(["Student", "Engineer", "Founder", "Designer", "Researcher"]);
const experienceOptions = new Set(["Beginner", "Intermediate", "Advanced"]);

async function POST(request: NextRequest) {
  try {
    const client = await connectToDatabase();
    if (!client) {
      return NextResponse.json(
        {
          error:
            "Registration backend is not configured yet. Add MONGODB_URI in .env.local and retry.",
        },
        { status: 503 }
      );
    }

    const db = client.db("registrationsdb");
    const registrationsCollection = db.collection("registrations");

    const payload = await request.json();

    const fullName = String(payload.fullName ?? "").trim();
    const email = String(payload.email ?? "").trim().toLowerCase();
    const city = String(payload.city ?? "").trim();
    const role = String(payload.role ?? "").trim();
    const experienceLevel = String(payload.experienceLevel ?? "").trim();
    const workshopId = String(payload.workshopId ?? "").trim();

    if (
      fullName.length < 2 ||
      !emailRegex.test(email) ||
      city.length < 2 ||
      !roleOptions.has(role) ||
      !experienceOptions.has(experienceLevel) ||
      !workshopId
    ) {
      return NextResponse.json(
        { error: "Invalid registration payload. Please review all fields." },
        { status: 400 }
      );
    }

    const workshop = workshopIndex.get(workshopId);

    if (!workshop) {
      return NextResponse.json(
        { error: "Workshop not found." },
        { status: 404 }
      );
    }

    const alreadyRegistered = await registrationsCollection.findOne({
      workshopId,
      email,
    });

    if (alreadyRegistered) {
      return NextResponse.json(
        { error: "This email is already registered for the selected workshop." },
        { status: 409 }
      );
    }

    const workshopJoiningCount = await registrationsCollection.countDocuments({
      workshopId,
    });

    if (workshopJoiningCount >= workshop.capacity) {
      return NextResponse.json(
        { error: "This workshop is already full." },
        { status: 409 }
      );
    }

    const document = {
      fullName,
      email,
      city,
      role,
      experienceLevel,
      workshopId,
      workshopTitle: workshop.title,
      workshopTopic: workshop.topic,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await registrationsCollection.insertOne(document);

    return NextResponse.json(
      {
        success: true,
        id: result.insertedId.toString(),
        message: "Registration created successfully",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating registration:", error);
    return NextResponse.json(
      { error: "Registration service is temporarily unavailable. Please try again in a moment." },
      { status: 503 }
    );
  }
}

async function GET() {
  try {
    const client = await connectToDatabase();
    if (!client) {
      return NextResponse.json(
        {
          success: true,
          data: [],
          message:
            "Registration stats are temporarily unavailable. Returning empty counts for preview mode.",
        },
        { status: 200 }
      );
    }

    const db = client.db("registrationsdb");
    const registrationsCollection = db.collection("registrations");

    const aggregation = registrationsCollection.aggregate([
      {
        $group: {
          _id: "$workshopId",
          count: { $sum: 1 },
          registrants: {
            $push: {
              fullName: "$fullName",
              email: "$email",
            },
          },
        },
      },
      {
        $sort: {
          count: -1,
        },
      },
      {
        $project: {
          _id: 0,
          workshopId: "$_id",
          count: 1,
          registrants: 1,
        },
      },
    ]);

    const count = await aggregation.toArray();

    return NextResponse.json(
      {
        success: true,
        data: count,
        message: "Registrations fetched successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching registrations count:", error);
    return NextResponse.json(
      {
        success: true,
        data: [],
        message:
          "Registration stats are temporarily unavailable. Returning empty counts for preview mode.",
      },
      { status: 200 }
    );
  }
}

export { POST, GET };
