import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup
    .string()
    .matches(/^\d{9,}$/, "Invalid phone number")
    .required("Phone is required"),
  alertRecipients: yup
    .array()
    .of(yup.string().email("Invalid email"))
    .min(1, "At least one email is required")
    .max(10, "Maximum 10 emails allowed"),
  criticalAlertThreshold: yup
    .number()
    .required("Threshold is required")
    .min(0, "Threshold must be at least 0"),
  customAlertThreshold: yup
    .number()
    .required("Threshold is required")
    .test(
      "is-less-than-balance",
      "Threshold must be less than your current balance (2 credits)",
      (value) => value < 2
    ),
});

const General = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      alertRecipients: [""],
      criticalAlertThreshold: "",
      customAlertThreshold: "",
    },
  });

  const [toggles, setToggles] = useState({
    toggle1: false,
    toggle2: false,
  });

  const handleToggle = (id) => {
    setToggles((prevState) => ({
      ...prevState,
      [id]: !prevState[id],
    }));
  };

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className=" p-6 bg-white rounded-lg shadow-md">
      <h4 className="text-xl font-semibold text-theme-red">
        Personal Information
      </h4>
      <p className="text-gray-600 mb-4">
        Update account information and details here.
      </p>
      <div className="space-y-4">
        <div className="flex space-x-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              {...register("name")}
              className="form-control form-control-sm mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            />
            {errors.name && (
              <p className="invalid-feedback block">{errors.name.message}</p>
            )}
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              {...register("email")}
              className="form-control form-control-sm mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            />
            {errors.email && (
              <p className="invalid-feedback block">{errors.email.message}</p>
            )}
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700">
              Phone Number
            </label>
            <input
              {...register("phone")}
              className="form-control form-control-sm mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            />
            {errors.phone && (
              <p className="invalid-feedback block">{errors.phone.message}</p>
            )}
          </div>
        </div>


      
<div className="flex justify-end"> 
        <button
          type="submit"
          onClick={handleSubmit(onSubmit)}
          className="btn btn-primary  "
        >
         <i className="fa fa-save"></i> Save
        </button>
        </div>
      </div>
    </div>
  );
};

export default General;
