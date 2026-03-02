import React from "react";
import { FormikErrors } from "formik";

const ErrorMessage = ({
  errorMessage = "",
}: {
  errorMessage: string | FormikErrors<Date>;
}): React.ReactNode => {
  return (
    <p
      style={{
        backgroundColor: "pink",
        color: "red",
        width: "auto",
        height: "30px",
        display: "block",
      }}
    >
      {errorMessage}
    </p>
  );
};

export default ErrorMessage;
