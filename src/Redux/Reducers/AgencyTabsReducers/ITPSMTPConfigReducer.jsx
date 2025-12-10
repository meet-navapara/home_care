import { itpSmtpConfig } from "../../Thunks/SetupThunks/ITPSMTPConfigThunk";
import { createSimpleAsyncCases } from "../../Utils/ReduxHelpers";

const ITPSMTPConfigReducer = (builder) => {
  createSimpleAsyncCases(
    builder,
    itpSmtpConfig,
    "ITPSMTPData",
    "itpSmtpConfig"
  );
};

export default ITPSMTPConfigReducer;
