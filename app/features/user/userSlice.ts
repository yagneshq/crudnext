import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "@/app/type/user";

const initialState: User = {
  userId: "",
  email: "",
  role: "",
};

const formSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state: User, action: PayloadAction<User>) => {
      state = action.payload;
    },
  },
});

export const { setUser } = formSlice.actions;
export default formSlice.reducer;
