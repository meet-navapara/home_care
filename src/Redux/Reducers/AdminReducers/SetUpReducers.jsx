import { SetUpFormList } from "../../Thunks/Admin/SetUpThunks";
import { createSimpleAsyncCases } from "../../Utils/ReduxHelpers";

const SetUpReducers = (builder) => {
  createSimpleAsyncCases(
    builder,
    SetUpFormList,
    "SetUpFormList",
    "setup_form_list"
  );
};

export default SetUpReducers;
