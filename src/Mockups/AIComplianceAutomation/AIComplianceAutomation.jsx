import Filter from "./Filter";
import Listing from "./Listing";

export default function AIComplianceAutomation() {
  return (
    <>
      <div className="main-content">
        <div className="page-content">
          <div className="row">
            <div className="col-12 p-4">
              <Filter />
              <Listing />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
