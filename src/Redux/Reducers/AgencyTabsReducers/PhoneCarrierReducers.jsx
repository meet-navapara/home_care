import {
  getPhoneCarrierById,
  phoneCarriers,
} from "../../Thunks/SetupThunks/PhoneCarrierThunks";
import {
  createDynamicKeyCases,
  createSimpleAsyncCases,
} from "../../Utils/ReduxHelpers";

const PhoneCarrierReducers = (builder) => {
  createSimpleAsyncCases(
    builder,
    phoneCarriers,
    "phoneCarriers",
    "phoneCarrier",
    []
  );
  createDynamicKeyCases(builder, getPhoneCarrierById, "selectedPhoneCarrier");
};

export default PhoneCarrierReducers;
