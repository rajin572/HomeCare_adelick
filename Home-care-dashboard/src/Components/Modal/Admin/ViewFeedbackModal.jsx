import { Modal, Rate } from "antd";
import { getImageUrl } from "../../../helpers/config/envConfig";
import dayjs from "dayjs";

const ViewFeedbackModal = ({
  isFeedbackViewModalVisible,
  handleCancel,
  currentRecord,
}) => {
  const imageApiUrl = getImageUrl();
  return (
    <Modal
      title={
        <div className="pt-7 text-center">
          <h2 className="text-secondary-color text-4xl font-bold">
            Company Feedback
          </h2>
          <p className="text-[#989898] mt-3 text-xl">
            See full details feedback from {currentRecord?.sender?.fullName}
          </p>
        </div>
      }
      open={isFeedbackViewModalVisible}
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
              src={imageApiUrl + currentRecord?.sender?.image}
              alt={currentRecord?.sender?.fullName}
              className="w-12 h-12 sm:w-16  sm:h-16 rounded-lg mr-4"
            />
            <div className="text-xl sm:text-2xl font-bold">
              {currentRecord?.sender?.fullName}
            </div>
          </div>

          <div className="mt-2">
            <div className="text-lg w-[90%] mx-auto">
              <div className="sm:flex gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Company Name:</div>
                <div> {currentRecord?.sender?.fullName}</div>
              </div>

              <div className="sm:flex gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Email:</div>
                <div>{currentRecord?.sender?.email}</div>
              </div>
              <div className="sm:flex gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Role:</div>
                <div>{currentRecord?.sender?.role}</div>
              </div>

              <div className="sm:flex gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Date:</div>
                <div>
                  {dayjs(currentRecord?.createdAt).format("DD-MM-YYYY")}
                </div>
              </div>
              <div className="sm:flex gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Rating:</div>
                <Rate
                  disabled
                  defaultValue={currentRecord?.rating}
                  className="!text-base text-secondary-color"
                  allowHalf
                />
              </div>
              <div className="sm:flex gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Positive Review:</div>
                <div className="text-justify pt-0 ">
                  {currentRecord?.comment}
                </div>
              </div>
              <div className="sm:flex gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Improvement Review:</div>
                <div className="text-justify pt-0 ">
                  {currentRecord?.secondComment}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ViewFeedbackModal;
