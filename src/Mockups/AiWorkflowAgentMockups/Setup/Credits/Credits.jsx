import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  customAmount: yup
    .number()
    .required("Amount is required")
    .min(1, "Amount must be at least 1"),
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

const Credits = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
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
    <div className="p-6 bg-white rounded-lg shadow-md">
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label htmlFor="" className="block text-sm font-medium text-gray-700">
            Total Minutes Used
          </label>
          <div className="col-span-1 bg-gray-200 rounded-full">
            <div
              className="bg-blue-600 text-center rounded-full"
              style={{ width: "80%" }}
            >
              <span className="text-white text-xs">80</span>
            </div>
          </div>
        </div>
        <div>
          <label htmlFor="" className="block text-sm font-medium text-gray-700">
            Total Minutes Left
          </label>
          <div className="col-span-1 bg-gray-200 rounded-full">
            <div
              className="bg-blue-600 text-center rounded-full"
              style={{ width: "30%" }}
            >
              <span className="text-white text-xs">30</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mb-4 p-4 bg-gray-100 rounded-lg">
        <div className="text-sm text-gray-600">
          <h4 className="text-lg font-semibold"> Current Balance</h4>

          <p>
            {" "}
            AI Agent bills at $0.13/minute, pro-rated to the exact second, and only
            for call time (dial time excluded)
          </p>
        </div>
        <div className="text-xl font-bold text-gray-800">2.00 credits</div>
      </div>

      <div className="mb-4">
        <h4 className="text-theme-red font-semibold mb-2">Purchase Credits</h4>
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg shadow">
            <p className="text-lg font-bold">$10</p>
            <p className="text-sm text-gray-600">
              110+ minutes of call time. Priority queue.
            </p>
            <button className="mt-2 w-full bg-gray-800 text-white py-2 rounded-lg">
              <i className="ri-shopping-cart-2-line"></i> Purchase
            </button>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg shadow">
            <p className="text-lg font-bold">$20</p>
            <p className="text-sm text-gray-600">
              220+ minutes of call time. Priority queue.
            </p>
            <button className="mt-2 w-full bg-gray-800 text-white py-2 rounded-lg">
              <i className="ri-shopping-cart-2-line"></i> Purchase
            </button>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg shadow">
            <p className="text-lg font-bold">$50</p>
            <p className="text-sm text-gray-600">
              Almost 9 hours of call time. Priority queue.
            </p>
            <button className="mt-2 w-full bg-gray-800 text-white py-2 rounded-lg">
              <i className="ri-shopping-cart-2-line"></i> Purchase
            </button>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="">
        <div className="mb-4 ">
          <div className="">
            <h4 className="text-theme-red font-semibold mb-2">Custom Amount</h4>
            <label htmlFor="customAmount">Amount ($)</label>

            <div className="grid grid-cols-1 gap-4">
              <div className="col-span-1">
                <div className="flex">
                  <input
                    type="number"
                    {...register("customAmount")}
                    className=" p-2 rounded-end-0 w-100 border-end-0 border rounded-lg"
                    placeholder="Amount ($)"
                  />
                  <button
                    type="button"
                    className="bg-gray-800 ms-0 col-span-5 text-nowrap border-gray-800 border-1 rounded-start-0 text-white py-2 px-4 rounded-lg"
                  >
                    Purchase 50 credits ($50)
                  </button>
                </div>

                {errors.customAmount && (
                  <p className="invalid-feedback block">
                    {errors.customAmount.message}
                  </p>
                )}
              </div>

              <div className="col-span-1 ">
                <h4 className="text-xl font-semibold text-theme-red mb-2 ">
                  Credits Alert Settings
                </h4>
                <div className="flex flex-col gap-3">
                  <div className=" rounded-md">
                    <label className="block text-sm font-medium text-gray-700">
                      Alert recipients
                    </label>
                    <input
                      {...register("alertRecipients")}
                      className=" p-2 w-100 border rounded-lg"
                      placeholder="johndoe@itptek.com"
                    />
                    {errors.alertRecipients && (
                      <p className="invalid-feedback block">
                        {errors.alertRecipients.message}
                      </p>
                    )}
                  </div>

                  <div className=" bg-gray-50 rounded-md">
                    <div className=" p-3">
                      <div className="flex justify-between">
                        <div>
                          <label className="block text-sm font-medium text-gray-700">
                            Critical Alert
                          </label>
                          <p className="text-xs text-gray-600">
                            Enable alerts when credits reach zero
                          </p>
                        </div>

                        <div className="form-check flex items-center gap-2 form-switch ">
                          <input
                            className="form-check-input m-0 !w-[40px] !h-[20px]"
                            type="checkbox"
                            {...register("criticalAlertThreshold")}
                            id="toggle1"
                            checked={toggles.toggle1}
                            onChange={() => handleToggle("toggle1")}
                          />
                          <label htmlFor="toggle1">
                            {toggles.toggle1 ? "Enable" : "Disable"}
                          </label>
                        </div>
                      </div>
                      {errors.criticalAlertThreshold && (
                        <p className="invalid-feedback block">
                          {errors.criticalAlertThreshold.message}
                        </p>
                      )}
                    </div>
                    <hr />
                    <div className=" p-3">
                      <div className="flex justify-between">
                        <div>
                          <label className="block text-sm font-medium text-gray-700">
                            Custom Alert
                          </label>
                          <p className="text-xs text-gray-600">
                            Set your own threshold for early warning
                            notifications
                          </p>
                        </div>

                        <div className="form-check flex items-center gap-2 form-switch ">
                          <input
                            className="form-check-input m-0 !w-[40px] !h-[20px]"
                            type="checkbox"
                            {...register("customAlertThreshold")}
                            id="toggle1"
                            checked={toggles.toggle2}
                            onChange={() => handleToggle("toggle2")}
                          />
                          <label htmlFor="toggle2">
                            {toggles.toggle2 ? "Enable" : "Disable"}
                          </label>
                        </div>
                      </div>
                      {errors.customAlertThreshold && (
                        <p className="invalid-feedback block">
                          {errors.customAlertThreshold.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="">
                    <label className="block text-sm font-medium text-gray-700">
                      Alert threshold
                    </label>
                    <div className="grid grid-cols-5 gap-2 items-center">
                      <input
                        type="number"
                        {...register("customAlertThreshold")}
                        className="form-control col-span-1  form-control-sm mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                      />
                      <p className="text-xs text-gray-600">Credits remaining</p>
                    </div>
                    {errors.customAlertThreshold && (
                      <p className="invalid-feedback block">
                        {errors.customAlertThreshold.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button type="submit" className="btn !bg-gray-800 text-white  ">
            <i className="fa fa-save"></i> Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default Credits;
