import { useState } from "react";

//* Modal Table
import AdminFeedbackTable from "../../Components/Tables/Admin/AdminFeedbackTable";
import ViewFeedbackModal from "../../Components/Modal/Admin/ViewFeedbackModal";
import RemoveFeedbackModal from "../../Components/Modal/Admin/RemoveFeedbackModal";
import { useGetAllFeedbackQuery } from "../../redux/features/adminFeedback/adminFeedbackApi";

const AdminAllFeedBack = () => {
  const [page, setPage] = useState(1);
  const limit = 12;
  const [role, setRole] = useState("");
  const [isFeedbackViewModalVisible, setIsFeedbackViewModalVisible] =
    useState(false);
  const [isRemoveModalVisible, setIsRemoveModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);

  const { data, isFetching } = useGetAllFeedbackQuery({
    page,
    limit,
    role,
  });

  const feedbackData = data?.data?.attributes?.feedbacksList;
  const total = data?.data?.attributes?.pagination?.totalResults;

  const showViewFeedbackModal = (record) => {
    setCurrentRecord(record);
    setIsFeedbackViewModalVisible(true);
  };

  const showRemoveModal = (record) => {
    setCurrentRecord(record);
    setIsRemoveModalVisible(true);
  };

  const handleCancel = () => {
    setIsFeedbackViewModalVisible(false);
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
          <p className="text-3xl text-primary-color font-semibold">Feedback</p>
        </div>
      </div>

      {/* Table  */}
      <div className="px-10 py-10">
        <AdminFeedbackTable
          data={feedbackData}
          loading={isFetching}
          showViewFeedbackModal={showViewFeedbackModal}
          showRemoveModal={showRemoveModal}
          page={page}
          setPage={setPage}
          setRole={setRole}
          total={total}
          limit={limit}
        />
      </div>

      {/* Modals */}
      <ViewFeedbackModal
        isFeedbackViewModalVisible={isFeedbackViewModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
      />
      <RemoveFeedbackModal
        isRemoveModalVisible={isRemoveModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
      />
    </div>
  );
};

export default AdminAllFeedBack;
