import connectDB from "@/lib/mongodb";
import FormData from "@/lib/models/FormData";
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import User from "@/lib/models/User";

const GET = async () => {
  try {
    await connectDB();
    try {
      const cookieStore = await cookies();
      const token = cookieStore.get("token")?.value;
      const screat = new TextEncoder().encode(process.env.JWT_SECRET);
      const { payload } = await jwtVerify(token as string, screat);
      const userId = payload.id;
      if (!userId) {
        return NextResponse.json(
          { success: false, error: "Unauthorized" },
          { status: 401 },
        );
      }
      const user = await User.findOne({ _id: userId });
      if (user.role == "admin") {
        const records = await FormData.find({}).sort({
          createdBy: 1,
          _id: 1,
        });
        return NextResponse.json(
          {
            role: "admin",
            success: true,
            data: records,
          },
          { status: 200 },
        );
      } else {
        const records = await FormData.find({ createdBy: userId }).sort({
          _id: 1,
        });
        return NextResponse.json(
          { role: "user", success: true, data: records },
          { status: 200 },
        );
      }
    } catch (err) {
      console.error("token is given ");
    }
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: (error as Error).message,
      },
      { status: 500 },
    );
  }
};

const DELETE = async (request: Request) => {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { success: false, error: "id required" },
        { status: 400 },
      );
    }
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    const screat = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token as string, screat);
    const userId = payload.id;
    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }
    const user = await User.findOne({ _id: userId });

    if (user.role == "admin") {
      const record = await FormData.findByIdAndDelete(id);
      if (!record) {
        return NextResponse.json(
          { success: false, error: "record not found" },
          { status: 404 },
        );
      }
      revalidateTag("viewFormData", "max");
      return NextResponse.json(
        { success: true, message: "record deleted" },
        { status: 200 },
      );
    }

    const doc = await FormData.findById(id);
    if (doc.createdBy != userId) {
      return NextResponse.json(
        { success: false, error: "unautorized aceess by anther user!" },
        { status: 404 },
      );
    }

    const record = await FormData.findByIdAndDelete(id);
    if (!record) {
      return NextResponse.json(
        { success: false, error: "record not found" },
        { status: 404 },
      );
    }
    revalidateTag("viewFormData", "max");
    return NextResponse.json(
      { success: true, message: "record deleted" },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 },
    );
  }
};

const PUT = async (request: Request) => {
  try {
    await connectDB();
    const body = await request.json();
    const { id, ...updateData } = body;
    if (!id) {
      return NextResponse.json(
        { success: false, error: "id required" },
        { status: 400 },
      );
    }
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    const screat = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token as string, screat);
    const userId = payload.id;
    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }
    const user = await User.findOne({ _id: userId });
    if (user.role == "admin") {
      const record = await FormData.findByIdAndUpdate(id, updateData, {
        new: true,
      });
      if (!record) {
        return NextResponse.json(
          { success: false, error: "record not found" },
          { status: 404 },
        );
      }
      revalidateTag("viewFormData", "max");
      return NextResponse.json(
        { success: true, message: "record updated" },
        { status: 200 },
      );
    }
    const doc = await FormData.findById(id);
    if (doc.createdBy != userId) {
      return NextResponse.json(
        { success: false, error: "unautorized aceess by anther user!" },
        { status: 404 },
      );
    }
    const record = await FormData.findByIdAndUpdate(id, updateData, {
      new: true,
    });
    if (!record) {
      return NextResponse.json(
        { success: false, error: "record not found" },
        { status: 404 },
      );
    }
    revalidateTag("viewFormData", "max");
    return NextResponse.json(
      { success: true, message: "record updated" },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 400 },
    );
  }
};

const POST = async (request: Request) => {
  try {
    await connectDB();
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    if (!token) {
      return NextResponse.json(
        { success: false, error: "Unauthorized user can't insert no token" },
        { status: 401 },
      );
    }
    const screat = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token as string, screat);
    const userId = payload.id;
    const user = await User.findOne({ _id: userId });
    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Unauthorized user can't insert " },
        { status: 401 },
      );
    }
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized  user can't insert " },
        { status: 401 },
      );
    }
    const body = await request.json();
    const record = await FormData.create({ ...body, createdBy: userId });
    revalidateTag("viewFormData", "max");
    return NextResponse.json({ success: true, data: record }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 400 },
    );
  }
};

export { GET, DELETE, PUT, POST };
