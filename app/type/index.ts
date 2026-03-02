export type FormData = {
  name: string;
  dateOfBirth: string;
  city: string;
  state: string;
  country: string;
  hobby: {
    reading: boolean;
    singing: boolean;
  };
  gender: string;
  phone: number;
  email: string;
  address: string;
};

export type Mode = {
  modeName: string;
  id: string;
  isSuccess: boolean;
};

export type FormState = {
  formData: FormData;
  mode: Mode;
};
