import { FormData } from "@/app/type/index";
import mongoose from "mongoose";

const viewFormData = async () => {
  try {
    const response = await fetch("/api/form", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || "Failed to fetch form data");
    }

    const data = await response.json();
    return data || [];
  } catch (error) {
    console.error("Error fetching form data:", error);
    return [];
  }
};

async function getUserEmail(_id: string) {
  fetch(`/api/getemailuser?id=${_id}`, {
    method: "get",
    headers: { "Content-Type": "application/json" },
  });
}

const deleteFormData = async (id: string) => {
  try {
    const response = await fetch(`/api/form?id=${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || "Failed to delete record");
    }

    const data = await response.json();
    return data.message || "Record deleted successfully";
  } catch (error) {
    console.error("Error deleting form data:", error);
    throw error;
  }
};

const updateFormData = async (id: string, newData: FormData) => {
  try {
    const response = await fetch("/api/form", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, ...newData }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || "Failed to update record");
    }

    const data = await response.json();
    return data.data || "Record updated successfully";
  } catch (error) {
    console.error("Error updating form data:", error);
    throw error;
  }
};

const insertFormData = async (newData: FormData) => {
  try {
    const response = await fetch("/api/form", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || "Failed to insert record");
    }

    const data = await response.json();
    return data.data || "Record inserted successfully";
  } catch (error) {
    console.error("Error inserting form data:", error);
    throw error;
  }
};

export {getUserEmail, viewFormData, deleteFormData, updateFormData, insertFormData };
