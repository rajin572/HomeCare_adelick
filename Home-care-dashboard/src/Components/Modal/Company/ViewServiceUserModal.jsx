/* eslint-disable react/prop-types */
import { Button, Modal, Rate } from "antd";
import { getImageUrl } from "../../../helpers/config/envConfig";
import {
  useRemoveCarerMutation,
  useSingleServiceUserQuery,
} from "../../../redux/features/CompanyUsers/companyUsersApi";
import { FadeLoader } from "react-spinners";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import { selectUser } from "../../../redux/features/auth/authSlice";

const ViewServiceUserModal = ({
  isViewModalVisible,
  handleCancel,
  currentRecord,
}) => {
  const companyData = useSelector(selectUser);
  const imageUrl = getImageUrl();
  const { data, isFetching } = useSingleServiceUserQuery(
    {
      id: currentRecord?._id,
    },
    {
      skip: !currentRecord,
    }
  );

  const carerData = data?.data?.attributes?.carerlist;

  const [removeCarer] = useRemoveCarerMutation();

  const handleRemove = async (carerId) => {
    Modal.confirm({
      title: "Are you sure you want to remove this carer?",
      okText: "Yes, remove",
      cancelText: "Cancel",
      okButtonProps: {
        style: {
          backgroundColor: "#19363D",
          borderColor: "#19363D",
          color: "white",
        },
      },
      onOk: async () => {
        const data = {
          serviceUser: currentRecord?._id,
          carer: carerId,
          company: companyData?._id,
        };
        const toastId = toast.loading("Removing carer...");
        try {
          const res = await removeCarer(data).unwrap();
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

  return (
    <Modal
      title={
        <div className="pt-7 text-center">
          <h2 className="text-secondary-color text-4xl font-bold">
            Service Users Details
          </h2>
          <p className="text-[#989898] mt-3 text-xl">
            See all details about {currentRecord?.fullName}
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
      <div className="px-5 pb-5">
        <div className=" mt-5">
          <div className="flex justify-center items-center gap-1 mt-5">
            {/* Avatar */}
            <img
              src={imageUrl + currentRecord?.image}
              alt={currentRecord?.fullName}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div className="text-xl  font-bold">{currentRecord?.fullName}</div>
          </div>

          <div className="mt-5">
            <div className="text-lg">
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
              <div className=" mb-2">
                <div className="font-bold text-start mb-1">Carer List:</div>
                {isFetching ? (
                  <div className=" flex justify-center items-center">
                    <FadeLoader color="#19363D" />
                  </div>
                ) : (
                  <div className="overflow-y-scroll bg-secondary-color/10 max-h-[30vh]">
                    {carerData?.length > 0 ? (
                      carerData?.map((carer) => (
                        <div
                          key={carer.carerId}
                          className="flex justify-between items-center px-6 py-3 bg-primary-color w-full border-b border-b-secondary-color"
                        >
                          <div className="flex items-center gap-2">
                            <img
                              src={imageUrl + carer?.carerImage}
                              alt={carer?.carerName}
                              className="w-10 h-10 object-cover rounded-full"
                            />
                            <div className="flex flex-col items-start">
                              <p className="text-secondary-color font-semibold">
                                {carer?.carerName}
                              </p>
                              <Rate
                                disabled
                                allowHalf
                                className="text-xs text-secondary-color"
                                defaultValue={carer?.carerRating}
                              />
                            </div>
                          </div>
                          <Button
                            onClick={() => handleRemove(carer?.carerId)}
                            className=" flex items-center  !bg-[#FF0000] !text-primary-color !border-none font-semibold rounded-full"
                          >
                            <p className="text-xs">Remove</p>
                          </Button>
                        </div>
                      ))
                    ) : (
                      <div className="flex justify-center items-center h-full">
                        <p className="text-secondary-color text-lg font-semibold ">
                          No Carer Found
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ViewServiceUserModal;
