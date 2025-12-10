import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { AgencyAssignChildPermissionAddUpdate } from "../../../../../../Redux/Thunks/EditAgencyThunks/AgencyMaintainThunks/PermissionThunks";
import ReusableButton from "../../../../../../Utility/GloballyButton/ReusableButton";
import { useEffect, useState } from "react";

// ✅ Yup validation schema
const schema = yup.object().shape({
  PerMinute: yup
    .number()
    .typeError("Must be a number")
    .positive("Must be positive")
    .required("Per Minute is required"),
  PerCredit: yup
    .number()
    .typeError("Must be a number")
    .positive("Must be positive")
    .required("Per Credit is required"),
  Modules: yup
    .array()
    .of(
      yup.object({
        Id: yup.string().required(),
        ModuleName: yup.string().required(),
      })
    )
    .min(1, "At least one module must be selected"),
});

export default function Ai_Compliance({
  data,
  handleCustomTabPermission,
  customTabsData,
}) {
  const {
    control,
    handleSubmit,
    register,
    formState: { errors },
    reset,
    watch,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      PerMinute: "",
      PerCredit: "",
      Modules: [],
    },
  });

  const btnLoader = useSelector(
    (state) => state.apiStatus.loading?.permissionAddUpdate
  );

  const dispatch = useDispatch();
  const { id } = useParams();

  // ✅ Track removed modules separately
  const [removedModules, setRemovedModules] = useState([]);

  // ✅ Pre-fill form with API data
  useEffect(() => { 
    if (data) {
      const preSelectedModules = data?.permissions
        ?.filter((item) => item.checked) // only checked modules
        .map((item) => ({
          Id: item.Id,
          ModuleName: item.ModuleName,
        }));

      reset({
        PerMinute: data?.metaData?.RatePerMinute || "",
        PerCredit: data?.metaData?.CreditPerMinute || "",
        Modules: preSelectedModules,
      });

      setRemovedModules([]); // reset removed state whenever data reloads
    }
  }, [data, reset]);

  const onSubmit = async (values) => {
    const updateData = {
      ...values,
      ParentId: data?.permissions?.[0]?.ParentId,
      Modules: values.Modules?.map((mod) => ({
        PermissionId: mod.Id,
      })),
      DeleteModules: removedModules.map((id) => ({ PermissionId: id })),
    }; 
    await dispatch(
      AgencyAssignChildPermissionAddUpdate({
        id: id,
        formData: updateData,
        buttonKey: "permissionAddUpdate",
      })
    )
      .unwrap()
      .then(() => { 
        handleCustomTabPermission(customTabsData[0]?.SystemModule_Id);
      });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Top Section */}
      <div className="row gy-3 align-items-end p-3">
        <div className="col-md-4">
          <label className="form-label mb-1">Per Minute</label>
          <input
            type="text"
            className={`form-control form-control-sm ${
              errors?.PerMinute ? "is-invalid" : ""
            } `}
            placeholder="$0.13/minute"
            {...register("PerMinute")}
          />
          {errors.PerMinute && (
            <small className="invalid-feedback">
              {errors.PerMinute.message}
            </small>
          )}
        </div> 
        <div className="col-md-4">
          <label className="form-label mb-1">Per Credit</label>
          <input
            type="text"
            className={`form-control form-control-sm ${
              errors?.PerCredit ? "is-invalid" : ""
            } `}
            placeholder="$1 per credit"
            {...register("PerCredit")}
          />
          {errors.PerCredit && (
            <small className="invalid-feedback">
              {errors.PerCredit.message}
            </small>
          )}
        </div>

        <div className="col-md-4 text-end">
          <ReusableButton
            type="submit"
            label="Save Permissions"
            isLoading={btnLoader}
            isDisabled={btnLoader}
            className="btn btn-success btn-success-new py-1 px-3"
          />
        </div>
      </div>

      {/* Bottom Section: Checkboxes */}
      <div className="mt-3">
        {errors?.Modules && (
          <small className="invalid-feedback d-block">
            {errors.Modules.message}
          </small>
        )}
        {data?.permissions?.map((item) => (
          <div className="col-12 py-2" key={item.Id}>
            <div className="d-flex align-items-center">
              <Controller
                name="Modules"
                control={control}
                render={({ field }) => {
                  const isChecked = field.value?.some(
                    (val) => val.Id === item.Id
                  );

                  return (
                    <input
                      type="checkbox"
                      id={item.Id}
                      className="form-check-input me-2"
                      checked={isChecked}
                      onChange={(e) => {
                        if (e.target.checked) {
                          // Add to Modules
                          field.onChange([
                            ...field.value,
                            { Id: item.Id, ModuleName: item.ModuleName },
                          ]);
                          // Remove from removedModules if re-checked
                          setRemovedModules((prev) =>
                            prev.filter((id) => id !== item.Id)
                          );
                        } else {
                          // Remove from Modules
                          field.onChange(
                            field.value.filter((val) => val.Id !== item.Id)
                          );
                          // Add to removedModules
                          setRemovedModules((prev) => [...prev, item.Id]);
                        }
                      }}
                    />
                  );
                }}
              />
              <label htmlFor={item.Id}>{item.ModuleName}</label>
            </div>
            <hr className="my-1" />
          </div>
        ))}
      </div>
    </form>
  );
}
