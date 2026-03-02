import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FormData, FormState, Mode } from "@/app/type/index";
 
const INITFormData: FormData = {
  name: "",
  dateOfBirth: "",
  city: "",
  state: "",
  country: "",

  hobby: {
    reading: false,
    singing: false,
  },
  gender: "male",
  phone: 0,
  email: "",
  address: "",
};

const INITMode: Mode = {
  modeName: "idle",
  id: "",
  isSuccess: false,
};

const initialState: FormState = {
  formData: INITFormData,
  mode: INITMode,
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    updateMode: (state: FormState, action: PayloadAction<string>) => {
      state.mode.id = action.payload;
      state.mode.modeName = "update";
    },
    insertMode: (state: FormState): void => {
      state.mode.id = "";
      state.mode.modeName = "idle";
    },
    successMode: (state: FormState): void => {
      state.mode.isSuccess = true;
    },
    clearMode: (state: FormState): void => {
      state.mode.id = "";
      state.mode.modeName = "idle";
      state.mode.isSuccess = false;
    },
    fillForm: (state: FormState, action: PayloadAction<FormData>): void => {
      state.formData = action.payload;
    },
    clearForm: (state: FormState): void => {
      state.formData = INITFormData;
    },

    // addToAllData: (state: FormState, action: PayloadAction<FormData>) => {
    //   state.allData.push(action.payload);
    // },
    // deleteToAllData: (state: FormState, action: PayloadAction<string>) => {
    //   state.allData = state.allData.filter(
    //     (item) => item.id !== action.payload,
    //   );
    // },
    // deleteToAllDatas: (state: FormState, action: PayloadAction<string[]>) => {
    //   state.allData = state.allData.filter(
    //     (item) => !action.payload.includes(item.id),
    //   );
    // },
    // updateToAllData: (
    //   state: FormState,
    //   action: PayloadAction<{ id: string; newFormData: Partial<FormData> }>,
    // ) => {
    //    state.allData.filter((item) => action.payload.id === item.id).
    // },
  },
});

export const {
  updateMode,
  insertMode,
  successMode,
  clearMode,
  fillForm,
  clearForm,
} = formSlice.actions;
export default formSlice.reducer;
