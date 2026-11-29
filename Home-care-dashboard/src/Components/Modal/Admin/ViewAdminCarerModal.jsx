/* eslint-disable react/prop-types */
import { Modal } from "antd";
import { AllImages } from "../../../../public/images/AllImages";

const ViewAdminCarerModal = ({
  isCarerViewModalVisible,
  handleCancel,
  currentRecord,
}) => {
  return (
    <Modal
      title={
        <div className="pt-7 text-center">
          <h2 className="text-secondary-color text-4xl font-bold">
            Carer Details
          </h2>
          <p className="text-[#989898] mt-3 text-xl">
            See all details about {currentRecord?.fullName}
          </p>
        </div>
      }
      open={isCarerViewModalVisible}
      onCancel={handleCancel}
      footer={null}
      centered
      style={{ textAlign: "center" }}
      className="lg:!w-[500px]"
    >
      <div className="p-5">
        <div className="">
          <div className="flex justify-center items-center mt-5">
            {/* Avatar */}
            <img
              src={AllImages.userImage}
              alt={currentRecord?.fullName}
              className="w-12 h-12 sm:w-16  sm:h-16 rounded-lg mr-4"
            />
            <div className="text-xl sm:text-2xl font-bold">
              {currentRecord?.fullName}
            </div>
          </div>

          <div className="mt-5">
            <div className="text-lg ">
              <div className="sm:flex gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Name:</div>
                <div>{currentRecord?.fullName}</div>
              </div>
              <div className="sm:flex gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Phone:</div>
                <div>{currentRecord?.phoneNumber}</div>
              </div>
              <div className="sm:flex gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Email:</div>
                <div>{currentRecord?.email}</div>
              </div>
              <div className="sm:flex gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Location:</div>
                <div>{currentRecord?.address}</div>
              </div>
              <div className="sm:flex gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Compnay Name:</div>
                <div>{currentRecord?.company?.companyName}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ViewAdminCarerModal;
