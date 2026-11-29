/* eslint-disable react/prop-types */
import { Modal } from "antd";
import { getImageUrl } from "../../../helpers/config/envConfig";
import dayjs from "dayjs";
import {
  useBlockUserMutation,
  useUnblockUserMutation,
} from "../../../redux/features/CompanyUsers/companyUsersApi";
import { toast } from "sonner";

const ViewReportModal = ({
  isViewModalVisible,
  handleCancel,
  currentRecord,
}) => {
  const imageUrl = getImageUrl();
  const [blockUser] = useBlockUserMutation();
  const [unBlockUser] = useUnblockUserMutation();

  const handleBlock = async () => {
    Modal.confirm({
      title: "Are you sure you want to block this user?",
      okText: "Yes, block",
      cancelText: "Cancel",
      okButtonProps: {
        style: {
          backgroundColor: "#ff4d4f",
          borderColor: "#ff4d4f",
          color: "white",
        },
      },
      onOk: async () => {
        const toastId = toast.loading("Blocking...");
        try {
          const res = await blockUser({
            id: currentRecord?.receiver?._id,
          }).unwrap();

          toast.success(res.message, {
            id: toastId,
            duration: 2000,
          });
          handleCancel();
        } catch (error) {
          toast.error(error?.data?.message, {
            id: toastId,
            duration: 2000,
          });
        }
      },
    });
  };

  const handleUserUnBlock = async () => {
    Modal.confirm({
      title: "Are you sure you want to unblock this user?",
      okText: "Yes, unblock",
      cancelText: "Cancel",
      okButtonProps: {
        style: {
          backgroundColor: "#333333",
          borderColor: "#333333",
          color: "white",
        },
      },
      onOk: async () => {
        const toastId = toast.loading("Unblocking User...");
        try {
          const res = await unBlockUser({
            id: currentRecord?.receiver?._id,
          }).unwrap();
          if (res?.status === "success") {
            toast.success(res.message, {
              id: toastId,
              duration: 2000,
            });
          }
        } catch (error) {
          toast.error(error?.data?.message, {
            id: toastId,
            duration: 2000,
          });
        }
        handleCancel();
      },
    });
  };
  return (
    <Modal
      title={
        <div className="pt-7 text-center">
          <h2 className="text-secondary-color text-4xl ">Report Details</h2>
          <p className="text-[#989898] mt-3 text-xl">
            See report details of {currentRecord?.receiver?.fullName}
          </p>
        </div>
      }
      open={isViewModalVisible}
      onCancel={handleCancel}
      footer={null}
      centered
      style={{ textAlign: "center" }}
      className="lg:!w-[500px]"
    >
      <div className="p-5">
        <div className="">
          <div className="flex justify-center items-center p-4">
            {/* Avatar */}
            <img
              src={imageUrl + currentRecord?.receiver?.image}
              alt={currentRecord?.receiver?.fullName}
              className="w-12 h-12 sm:w-16  sm:h-16 rounded-lg mr-4"
            />
            <div className="text-xl sm:text-2xl font-bold">
              {currentRecord?.receiver?.fullName}
            </div>
          </div>

          <div className="mt-2">
            <div className="text-lg w-[90%] mx-auto">
              <div className="sm:flex items-center gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Name:</div>
                <div>{currentRecord?.receiver?.fullName}</div>
              </div>
              <div className="sm:flex items-center gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Reported By:</div>
                <div>{currentRecord?.sender?.fullName}</div>
              </div>
              <div className="sm:flex items-center gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Date:</div>
                <div>
                  {dayjs(currentRecord?.createdAt).format("MM-DD-YYYY")}
                </div>
              </div>
              <div className="sm:flex items-center gap-1 sm:gap-2 mb-2">
                <div className="font-bold">User Type:</div>
                <div>{currentRecord?.receiver?.role}</div>
              </div>
              <div className="sm:flex items-center gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Description:</div>
                <div className="text-justify text-sm">
                  {currentRecord?.description}
                </div>
              </div>
            </div>
          </div>
        </div>
        {currentRecord?.receiver?.isBanned ? (
          <button
            onClick={() => handleUserUnBlock()}
            className="bg-secondary-color text-primary-color py-3 text-xl font-semibold rounded-lg mt-8 w-full"
          >
            Unblock
          </button>
        ) : (
          <button
            onClick={() => handleBlock()}
            className="bg-secondary-color text-primary-color py-3 text-xl font-semibold rounded-lg mt-8 w-full"
          >
            Block
          </button>
        )}
      </div>
    </Modal>
  );
};

export default ViewReportModal;
