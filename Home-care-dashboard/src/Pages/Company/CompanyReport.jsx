import { useState } from "react";

//* Modal Table
import CompanyReportTable from "../../Components/Tables/Company/CompanyReportTable";
import ViewReportModal from "../../Components/Modal/Company/ViewReportModal";
import RemoveReportModal from "../../Components/Modal/Company/RemoveReportModal";
import { useGetAllReportQuery } from "../../redux/features/companyReport/companyReport";

const CompanyReport = () => {
  const [page, setPage] = useState(1);
  const limit = 12;
  const { data, isFetching } = useGetAllReportQuery({
    page,
    limit,
  });

  const reportData = data?.data?.attributes?.reportList;
  const total = data?.data?.pagination?.totalResults;

  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [isRemoveModalVisible, setIsRemoveModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);

  const showViewModal = (record) => {
    setCurrentRecord(record);
    setIsViewModalVisible(true);
  };

  const showRemoveModal = (record) => {
    setCurrentRecord(record);
    setIsRemoveModalVisible(true);
  };

  const handleCancel = () => {
    setIsViewModalVisible(false);
    setIsRemoveModalVisible(false);
  };

  return (
    <div
      className="bg-highlight-color min-h-[90vh]  rounded-xl"
      style={{ boxShadow: "0px 0px 5px  rgba(0, 0, 0, 0.25)" }}
    >
      {/* Header  */}
      <div className="bg-secondary-color w-full p-4   rounded-tl-xl rounded-tr-xl">
        <div className=" w-[95%] mx-auto  flex items-center justify-between">
          <p className="text-3xl text-primary-color font-semibold">Report</p>
        </div>
      </div>

      {/* Table  */}
      <div className="px-10 py-10">
        <CompanyReportTable
          data={reportData}
          loading={isFetching}
          showViewModal={showViewModal}
          showRemoveModal={showRemoveModal}
          page={page}
          setPage={setPage}
          total={total}
          limit={limit}
        />
      </div>

      {/* Modals */}
      <ViewReportModal
        isViewModalVisible={isViewModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
      />
      <RemoveReportModal
        isRemoveModalVisible={isRemoveModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
      />
    </div>
  );
};

export default CompanyReport;
