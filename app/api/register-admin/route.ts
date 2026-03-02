import connectDB from "@/lib/mongodb";
import User from "@/lib/models/User";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const POST = async (request: Request) => {
  try {
    await connectDB();
    const { email, password } = await request.json();

    if (!email || !password) {
      return Response.json(
        { success: false, error: "email and password required" },
        { status: 400 },
      );
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return Response.json(
        { success: false, error: "user already exists" },
        { status: 409 },
      );
    }

    const hashed = await bcrypt.hash(password, 10);
    
    const user = await User.create({ email, password: hashed, role: "admin" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string);
    const userObj = user.toObject();
    delete userObj.password;

    return Response.json(
      { success: true, data: userObj, token },
      { status: 201 },
    );
  } catch (error) {
    return Response.json(
      { success: false, error: (error as Error).message },
      { status: 500 },
    );
  }
};

export { POST };
