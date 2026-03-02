"use client";
import React, { useEffect, useState } from "react";
import { viewFormData, deleteFormData } from "../utility/form";
import { useTransition } from "react";
import type { IFormData } from "@/lib/models/FormData";
import { useDispatch } from "react-redux";
import { redirect } from "next/navigation";
import {
  updateMode,
  clearMode,
  fillForm,
  clearForm,
} from "@/app/features/data/formSlice";
import revalidate from "../utility/revalidate";
import mongoose from "mongoose";
const View = () => {
  const [_, startTransition] = useTransition();
  const [selectList, setSelectList] = useState<string[]>([]);
  const [viewFormDataState, setViewFormDataState] = useState<IFormData[]>([]);
  const [role, setRole] = useState("");
  const selectAllCheckBox =
    selectList.length > 0 && selectList.length === viewFormDataState.length;

  const dispatch = useDispatch();

  // Fetch data from database on component mount
  const fetchData = async () => {
    const data = await viewFormData();

    startTransition(() => {
      setRole(data.role);
      setViewFormDataState(data.data);
    });
  };

  useEffect(() => {
    fetchData();
    revalidate();
  }, []);

  const handleChangeOfSelectOne = (
    event: React.ChangeEvent<HTMLInputElement>,
    key: string,
  ) => {
    const isChecked = event.target.checked;

    startTransition(() => {
      setSelectList((prevKeys) => {
        if (!isChecked) {
          return prevKeys.filter((e) => e != key);
        } else {
          // THEN will true
          if (!prevKeys.includes(key)) {
            return [...prevKeys, key];
          } else {
            return prevKeys.filter((e) => e != key);
          }
        }
      });
    });
  };

  const handleChangeOfSelectAll = () => {
    setSelectList(() => {
      if (selectAllCheckBox == true) {
        return [];
      } else {
        return viewFormDataState.map((e) => e._id.toString());
      }
    });
  };

  const handleChangeOfSelectAllDeleted = async () => {
    for (const id of selectList) {
      await deleteFormData(id);
    }

    setSelectList([]);
    await fetchData();
  };

  useEffect(() => {
    const getuser = async () => {
      // const cookie = await cookies();
      // const userId = cookie?.get("userId")?.value || "user";
      // const role = cookie?.get("role")?.value || "user";
      // setUser({ userId, role });
    };
    getuser();
  }, []);
  const [pastUser, setPastUser] = useState<unknown>(null);

  return (
    <div>
      <button onClick={handleChangeOfSelectAllDeleted}>
        {" "}
        Delete selected{" "}
      </button>

      <div>
        <table
          style={{
            backgroundColor: "grey",
            color: "purple",
            padding: "10px",
          }}
        >
          <thead
            style={{
              backgroundColor: "black",
              color: "white",
              padding: "10px",
            }}
          >
            <tr>
              <th>
                <input
                  type="checkbox"
                  name="selectall"
                  checked={selectAllCheckBox}
                  onChange={() => {
                    handleChangeOfSelectAll();
                  }}
                />
              </th>
              {/* {role == "admin" ? <th> userId </th> : null} */}
              <th>Sr no</th>
              <th>Name</th>
              <th>Date Of Birth</th>
              <th>City</th>
              <th>State</th>
              <th>Country</th>
              <th>Hobby</th>
              <th>Gender</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {(() => {
              let previousUser: string | null = null;

              return viewFormDataState.map((individualData, index) => {
                const showUserHeader =
                  role === "admin" && previousUser !== individualData.createdBy;

                previousUser = individualData.createdBy;

                return (
                  <React.Fragment key={individualData._id.toString()}>
                    {showUserHeader && (
                      <tr>
                        <td colSpan={13}>{individualData.createdBy}</td>
                      </tr>
                    )}

                    <tr>
                      <td>
                        <input
                          type="checkbox"
                          checked={selectList.includes(
                            individualData._id.toString(),
                          )}
                          onChange={(event) =>
                            handleChangeOfSelectOne(
                              event,
                              individualData._id.toString(),
                            )
                          }
                        />
                      </td>

                      <td>{index + 1}</td>
                      <td>{individualData.name}</td>
                      <td>{individualData.dateOfBirth}</td>
                      <td>{individualData.city}</td>
                      <td>{individualData.state}</td>
                      <td>{individualData.country}</td>
                      <td>
                        {Object.keys(individualData.hobby)
                          .filter(
                            (key) =>
                              individualData.hobby[
                                key as keyof typeof individualData.hobby
                              ],
                          )
                          .join(", ")}
                      </td>
                      <td>{individualData.gender}</td>
                      <td>{individualData.phone}</td>
                      <td>{individualData.email}</td>
                      <td>{individualData.address}</td>
                      <td>
                        <button
                          onClick={async () => {
                            await deleteFormData(individualData._id.toString());
                            dispatch(clearForm());
                            dispatch(clearMode());
                            await fetchData();
                          }}
                        >
                          Delete
                        </button>

                        <button
                          onClick={() => {
                            dispatch(updateMode(individualData._id.toString()));

                            const {
                              _id,
                              createdBy,
                              $locals,
                              $op,
                              $where,
                              baseModelName,
                              collection,
                              db,
                              errors,
                              isNew,
                              schema,
                              ...individualDatas
                            } = individualData;

                            dispatch(fillForm(individualDatas));
                            redirect("./form");
                          }}
                        >
                          Update
                        </button>
                      </td>
                    </tr>
                  </React.Fragment>
                );
              });
            })()}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default View;
