import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import CreditsAlertSettings from "./CreditsAlertSettings";
import { useDispatch, useSelector } from "react-redux";
import {
  GetCreditsInfo,
  PurchaseCredits,
} from "../../../../../Redux/Thunks/Admin/AIWorkFlowAgentThunks";
import Loader from "../../../../../Utility/Loader/Loader";
import { Spinner } from "react-bootstrap";

const schema = yup.object().shape({
  Amount: yup
    .string()
    .required("Amount is required")
    .typeError("Amount must be a number")
    .min(1, "Amount must be at least 1"),
});

const packageOptions = [
  {
    amount: 10,
    label: 10,
    minutes: "110+ minutes of call time",
    buttonKey: "purchase_credits1",
  },
  {
    amount: 20,
    label: 20,
    minutes: "220+ minutes of call time",
    buttonKey: "purchase_credits2",
  },
  {
    amount: 50,
    label: 50,
    minutes: "Almost 9 hours of call time",
    buttonKey: "purchase_credits3",
  },
];

const Credits = () => {
  const dispatch = useDispatch();

  const getCreditsInfoData = useSelector(
    (state) => state.aiWorkflowAgent?.get_credits_info
  );
  const {
    purchase_credits,
    purchase_credits1,
    purchase_credits2,
    purchase_credits3,
  } = useSelector((state) => state.apiStatus.loading);
  console.log(
    "purchase_credits",
    useSelector((state) => state.apiStatus.loading)
  );
  const loading = useSelector(
    (state) => state?.aiWorkflowAgent?.loading?.GetCreditsInfo
  );

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const creditsInfo = () => {
    dispatch(GetCreditsInfo());
  };

  // Dispatch to fetch credits info on mount
  useEffect(() => {
    creditsInfo();
  }, [dispatch]);

  // On purchase button click, update the Amount input and submit form
  const handlePurchaseClick = (amount) => {
    setValue("Amount", amount, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const onSubmit = async (data) => {
    console.log("purchase_credits:", data);
    const amount = { Amount: parseFloat(data.Amount) };
    const buttonKey = data.buttonKey;
    // Handle your purchase submit logic here
    // e.g. dispatch purchase action
    console.log("purchase_credits", buttonKey);
    await dispatch(
      PurchaseCredits({
        data: amount,
        buttonKey: buttonKey || "purchase_credits",
      })
    ).unwrap();
    creditsInfo();
    reset();
  };

  // function formatTime(minutes) {
  //   if (minutes >= 60) {
  //     const hours = minutes / 60;
  //     if (hours >= 1) {
  //       // Agar hours decimal me aayega toh 2 decimal places tak round
  //       return `${
  //         hours % 1 === 0 ? hours : hours.toFixed(1)
  //       } hours of call time`;
  //     }
  //   }
  //   return `${minutes}+ minutes of call time`;
  // }

  return (
    <div className="p-6 bg-white relative rounded-lg shadow-md">
      {loading ? (
        <div className="flex items-center justify-center h-[60vh]">
          <Loader />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Total Minutes Used
              </label>
              <div className="col-span-1 bg-gray-200 overflow-hidden rounded-full relative h-6">
                <div
                  className="bg-blue-600 text-center h-100 rounded-full"
                  style={{
                    width: `${parseFloat(
                      getCreditsInfoData?.UsedMinutePercentage
                    )?.toFixed(2)}%`,
                  }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className={`px-1 text-xs text-nowrap ${
                        getCreditsInfoData?.UsedMinutePercentage > 3
                          ? "text-white"
                          : "text-black"
                      }`}
                    >
                      {parseFloat(
                        Number(
                          getCreditsInfoData?.UsedMinutePercentage
                        )?.toFixed(2)
                      )}
                      %
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Total Minutes Left
              </label>
              <div className="col-span-1 bg-gray-200 overflow-hidden rounded-full relative h-6">
                {/* Blue progress bar */}
                <div
                  className="bg-blue-600 h-100 text-center rounded-fulll"
                  style={{
                    width: `${parseFloat(
                      getCreditsInfoData?.leftMinutePercentage
                    )?.toFixed(2)}%`,
                  }}
                >
                  {/* Centered text */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className={`px-1 text-xs text-nowrap ${
                        getCreditsInfoData?.leftMinutePercentage > 3
                          ? "text-white"
                          : "text-black"
                      }`}
                    >
                      {parseFloat(
                        Number(
                          getCreditsInfoData?.leftMinutePercentage
                        )?.toFixed(2)
                      )}
                      %
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center mb-4 p-4 bg-gray-100 rounded-lg">
            <div className="text-sm text-gray-600">
              <h4 className="text-lg font-semibold"> Current Balance</h4>
              <p>
                AI Agent bills at ${getCreditsInfoData?.RatePerMinute || 0}
                /minute, pro-rated to the exact second, and only for call time
                (dial time excluded)
              </p>
            </div>
            <div className="text-xl font-bold text-gray-800">
              {getCreditsInfoData?.TotalBalance?.toFixed(2) || 0.0} Credits
            </div>
          </div>

          <div className="mb-4">
            <h4 className="text-theme-red font-semibold mb-2">
              Purchase Credits
            </h4>
            <div className="grid grid-cols-3 gap-4">
              {packageOptions.map(
                ({ amount, label, minutes, buttonKey }, index) => (
                  <div
                    key={amount}
                    className="p-4 bg-gray-50 rounded-lg shadow"
                  >
                    <p className="text-lg font-bold">${label}</p>

                    <p className="text-sm text-gray-600">
                      {Math.floor(label / getCreditsInfoData?.RatePerMinute)}+
                      minutes of call time . Priority queue.
                    </p>
                    <button
                      type="button"
                      onClick={() => onSubmit({ Amount: amount, buttonKey })}
                      className={`mt-2 w-full bg-gray-800 text-white py-2 rounded-lg ${
                        (index === 0 && purchase_credits1) ||
                        (index === 1 && purchase_credits2) ||
                        (index === 2 && purchase_credits3)
                          ? "opacity-50 cursor-not-allowed"
                          : ""
                      }`}
                      disabled={
                        (index === 0 && purchase_credits1) ||
                        (index === 1 && purchase_credits2) ||
                        (index === 2 && purchase_credits3)
                      }
                    >
                      {(index === 0 && purchase_credits1) ||
                      (index === 1 && purchase_credits2) ||
                      (index === 2 && purchase_credits3) ? (
                        <Spinner as="span" animation="border" size="sm" />
                      ) : (
                        <i className="ri-shopping-cart-2-line"></i>
                      )}{" "}
                      Purchase
                    </button>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="mb-4">
            <h4 className="text-theme-red font-semibold mb-2">Custom Amount</h4>
            <label htmlFor="Amount">Amount ($)</label>
            {console.log(errors)}
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="grid grid-cols-1 gap-4">
                <div className="col-span-1">
                  <div className="flex">
                    <input
                      id="Amount"
                      type="text"
                      {...register("Amount")}
                      onChange={(e) =>
                        setValue(
                          "Amount",
                          e.target.value.replace(/\D/g, "") || ""
                        )
                      }
                      className={`${
                        errors.Amount ? "is-invalid" : ""
                      } form-control p-2 rounded-s-lg rounded-r-none w-full`}
                      placeholder="Amount ($)"
                      maxLength={6}
                    />
                    <button
                      type="submit"
                      className={`bg-gray-800 ms-0 col-span-5 text-nowrap border-gray-800 border-1 rounded-start-0 
    text-white py-2 px-4 rounded-lg 
    ${purchase_credits ? "opacity-50 cursor-not-allowed" : ""}`}
                      disabled={purchase_credits}
                    >
                      {purchase_credits ? <Spinner size="sm" /> : ""} Purchase{" "}
                      {Math.floor(
                        watch("Amount") / getCreditsInfoData?.CreditPerMinute
                      )?.toFixed(2)}{" "}
                      credits (${watch("Amount") || 0})
                    </button>
                  </div>
                  {console.log(errors)}
                  {errors.Amount && (
                    <p className="invalid-feedback block">
                      {errors.Amount.message}
                    </p>
                  )}
                </div>
              </div>
            </form>
          </div>

          <CreditsAlertSettings
            data={getCreditsInfoData}
            CreditsInfo={creditsInfo}
          />
        </>
      )}
    </div>
  );
};

export default Credits;
