"use client";

import { RootState } from "@/app/app/store";
import { FormData } from "@/app/type/index";
import * as Yup from "yup";
import { Formik, Form, Field, FormikErrors, FormikTouched } from "formik";
import ErrorMessage from "@/app/(frontend)/_components/ErrorMessage";
import { startTransition, useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";
 
import {
  successMode,
  clearMode,
  clearForm,
  fillForm,
} from "@/app/features/data/formSlice";
import { updateFormData, insertFormData, viewFormData } from "../utility/form";
import { fetchID } from "@/app/actions";

const Page = () => {
  const { formData, mode } = useSelector((state: RootState) => state.form);
  const dispatch = useDispatch();
  const [userid, setUserid] = useState("");

  useEffect(() => {
    const setid = async () => {
      const id = await fetchID();
      setUserid(id);
    };
    setid();
  }, []);

  const countryList = [
    {
      name: "India",
      state: [
        {
          name: "gujarat",
          city: ["surat", "ahmedabad", "vadodara"],
        },
        {
          name: "Karnataka",
          city: ["Bengaluru", "Mysore", "Mangalore"],
        },
        {
          name: "Telangana",
          city: ["Hyderabad", "Warangal", "Nizamabad"],
        },
      ],
    },
    {
      name: "Canada",
      state: [
        {
          name: "Ontario",
          city: ["Toronto", "Ottawa", "Hamilton"],
        },
        {
          name: "British Columbia",
          city: ["Vancouver", "Victoria", "Surrey"],
        },
        {
          name: "Alberta",
          city: ["Calgary", "Edmonton", "Red Deer"],
        },
      ],
    },
    {
      name: "Australia",
      state: [
        {
          name: "New South Wales",
          city: ["Sydney", "Newcastle", "Wollongong"],
        },
        {
          name: "Victoria",
          city: ["Melbourne", "Geelong", "Ballarat"],
        },
        {
          name: "Queensland",
          city: ["Brisbane", "Gold Coast", "Cairns"],
        },
      ],
    },
  ];

  const validatePhone = (val: number) => {
    let err;
    if (!/^[0-9]{10}$/.test(val.toString())) {
      err = "phone number invalid";
    }
    return err;
  };
  const registrationSchema = Yup.object().shape({
    name: Yup.string()
      .min(2, "too short")
      .max(29, "big !!")
      .required(" name is required  "),
    dateOfBirth: Yup.string().required(" date of birth is needed"),
    city: Yup.string().required("city needed"),
    state: Yup.string().required("state requied"),
    country: Yup.string().required("country required"),
    gender: Yup.string().required("please select gender mendatory"),
    email: Yup.string().email("Invalid email"),
    address: Yup.string()
      .required("enter adress")
      .min(2, "atleast write 2 chars")
      .max(500, "not more than 500 chars"),
  });

  return (
    <div>
      <Formik
        enableReinitialize
        initialValues={
          mode.modeName == "update"
            ? formData
            : {
                name: "",
                dateOfBirth: "",
                city: "",
                state: "",
                country: "",
                hobby: { reading: false, singing: false },
                gender: "male",
                phone: 0,
                email: "",
                address: "",
                user: userid,
              }
        }
        validationSchema={registrationSchema}
        onSubmit={async (
          values: FormData,
          { resetForm }: { resetForm: ({}) => void },
        ) => {
          try {
            if (mode.modeName == "update") {
              await updateFormData(mode.id, values);
            } else if (mode.modeName == "idle") {
              // const insert = async () => {
              const user: string = await fetchID();
              await insertFormData({ ...values, user });
              // };
            }

            dispatch(successMode());
            dispatch(clearMode());
            dispatch(clearForm());

            resetForm({
              values: {
                name: "",
                dateOfBirth: "",
                city: "",
                state: "",
                country: "",
                hobby: { reading: false, singing: false },
                gender: "male" as const,
                phone: 0,
                email: "",
                address: "",
                user: userid,
              },
            });
          } catch (error) {
            console.error("Error submitting form:", error);
          }
        }}
      >
        {({
          values,
          errors,
          touched,
          setFieldValue,
          resetForm,
        }: {
          values: FormData;
          errors: FormikErrors<FormData>;
          touched: FormikTouched<FormData>;
          setFieldValue: (field: string, value: unknown) => void;
          resetForm: (values?: { values: FormData }) => void;
        }) => (
          <Form>
            <Field type="hidden" name="user" value={userid} />
            {/* Name */}
            <div>
              <label>Name:</label>
              <Field name="name" />

              {errors.name && touched.name ? (
                <ErrorMessage errorMessage={errors.name} />
              ) : null}
            </div>

            {/* DOB */}
            <div>
              <label>Date Of Birth:</label>
              <Field type="date" name="dateOfBirth" />

              {errors.dateOfBirth && touched.dateOfBirth ? (
                <ErrorMessage errorMessage={errors.dateOfBirth} />
              ) : null}
            </div>

            {/* Country */}
            <div>
              <label>Country:</label>
              <Field
                as="select"
                name="country"
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                  setFieldValue("country", e.target.value);
                  setFieldValue("state", "");
                  setFieldValue("city", "");
                }}
              >
                <option value="">Select Country</option>
                {countryList.map((c, i) => (
                  <option key={i} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </Field>

              {errors.country && touched.country ? (
                <ErrorMessage errorMessage={errors.country} />
              ) : null}
            </div>

            {/* State */}
            <div>
              <label>State:</label>
              <Field
                as="select"
                name="state"
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                  setFieldValue("state", e.target.value);
                  setFieldValue("city", "");
                }}
              >
                <option value="">Select State</option>
                {values.country &&
                  countryList
                    .find((c) => c.name === values.country)
                    ?.state.map((s, i) => (
                      <option key={i} value={s.name}>
                        {s.name}
                      </option>
                    ))}
              </Field>

              {errors.state && touched.state ? (
                <ErrorMessage errorMessage={errors.state} />
              ) : null}
            </div>

            {/* City */}
            <div>
              <label>City:</label>
              <Field as="select" name="city">
                <option value="">Select City</option>
                {values.country &&
                  values.state &&
                  countryList
                    .find((c) => c.name === values.country)
                    ?.state.find((s) => s.name === values.state)
                    ?.city.map((city, i) => (
                      <option key={i} value={city}>
                        {city}
                      </option>
                    ))}
              </Field>

              {errors.city && touched.city ? (
                <ErrorMessage errorMessage={errors.city} />
              ) : null}
            </div>

            {/* Hobby */}
            <div>
              <label>
                Hobby:
                <label>
                  <Field type="checkbox" name="hobby.reading" />
                  Reading
                </label>
                <label>
                  <Field type="checkbox" name="hobby.singing" />
                  Singing
                </label>
              </label>
            </div>

            {/* Gender */}
            <div>
              <label>Gender:</label>

              <label>
                <Field type="radio" name="gender" value="male" />
                Male
              </label>

              <label>
                <Field type="radio" name="gender" value="female" />
                Female
              </label>

              {errors.gender && touched.gender ? (
                <ErrorMessage errorMessage={errors.gender} />
              ) : null}
            </div>

            {/* Phone */}
            <div>
              <label>Phone:</label>
              <Field name="phone" validate={validatePhone} />

              {errors.phone && touched.phone ? (
                <ErrorMessage errorMessage={errors.phone} />
              ) : null}
            </div>

            {/* Email */}
            <div>
              <label>Email:</label>
              <Field name="email" />

              {errors.email && touched.email ? (
                <ErrorMessage errorMessage={errors.email} />
              ) : null}
            </div>

            {/* Address */}
            <div>
              <label>Address:</label>
              <Field as="textarea" name="address" rows={4} />

              {errors.address && touched.address ? (
                <ErrorMessage errorMessage={errors.address} />
              ) : null}
            </div>

            <button type="submit">
              {mode.modeName != "update" ? "Submit" : "Update "}
            </button>
            <button
              type="button"
              onClick={() => {
                resetForm({
                  values: {
                    name: "",
                    dateOfBirth: "",
                    city: "",
                    state: "",
                    country: "",
                    hobby: { reading: false, singing: false },
                    gender: "male" as const,
                    phone: 0,
                    email: "",
                    address: "",
                    user: userid,
                  } as FormData,
                });
                dispatch(clearMode());
              }}
            >
              Clear
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Page;
