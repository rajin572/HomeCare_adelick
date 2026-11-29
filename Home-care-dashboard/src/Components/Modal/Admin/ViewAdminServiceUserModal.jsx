import { Modal } from "antd";
import { getImageUrl } from "../../../helpers/config/envConfig";

const ViewAdminServiceUserModal = ({
  isServiceUserViewModalVisible,
  handleCancel,
  currentRecord,
}) => {
  const imageApiUrl = getImageUrl();
  return (
    <Modal
      title={
        <div className="pt-7 text-center">
          <h2 className="text-secondary-color font-bold text-4xl ">
            Service Users Details
          </h2>
          <p className="text-[#989898] mt-3 text-xl ">
            See all details about {currentRecord?.fullName}
          </p>
        </div>
      }
      open={isServiceUserViewModalVisible}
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
              src={imageApiUrl + currentRecord?.image}
              alt={currentRecord?.fullName}
              className="w-14 h-14 object-cover rounded-lg mr-4"
            />
            <div className="text-xl  font-bold">{currentRecord?.fullName}</div>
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

export default ViewAdminServiceUserModal;
