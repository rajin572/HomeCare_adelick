/* eslint-disable react/prop-types */
import { Button, Modal, Tooltip } from "antd";
import { HiOutlineExternalLink } from "react-icons/hi";
import { Link } from "react-router-dom";
import { getImageUrl } from "../../../helpers/config/envConfig";

const ViewCompanyModal = ({
  isCompanyViewModalVisible,
  handleCancel,
  currentCompanyRecord,
}) => {
  const imageUrl = getImageUrl();
  return (
    <Modal
      title={
        <div className="pt-7 ">
          <h2 className="text-secondary-color font-bold text-4xl text-center">
            Company Details
          </h2>
          <p className="text-[#989898] mt-3 text-lg text-center">
            See all details about {currentCompanyRecord?.companyName}
          </p>
        </div>
      }
      open={isCompanyViewModalVisible}
      onCancel={handleCancel}
      footer={null}
      centered
      style={{ textAlign: "center" }}
      className="lg:!w-[500px]"
    >
      <div className="px-5 pb-5">
        <div className="">
          <div className="flex justify-center gap-1 items-center mt-5">
            {/* Avatar */}
            <img
              src={imageUrl + currentCompanyRecord?.image}
              alt={currentCompanyRecord?.companyName}
              className="w-12 h-12 rounded-lg"
            />
            <div className="text-xl  font-bold">
              {currentCompanyRecord?.companyName}
            </div>
          </div>

          <div className="mt-5">
            <div className="text-lg">
              <div className="sm:flex gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Company Name:</div>
                <div>{currentCompanyRecord?.companyName}</div>
              </div>
              <div className="sm:flex gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Phone:</div>
                <div>{currentCompanyRecord?.phoneNumber}</div>
              </div>
              <div className="sm:flex gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Email:</div>
                <div>{currentCompanyRecord?.email}</div>
              </div>
              <div className="sm:flex gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Location:</div>
                <div>{currentCompanyRecord?.address}</div>
              </div>
              <div className="flex items-center gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Service User:</div>
                <div>{currentCompanyRecord?.serviceuser}</div>
                <Tooltip placement="right" title="View users of this company">
                  <Link
                    to={`/admin/service-user?companyname=${currentCompanyRecord?.companyName}&companyid=${currentCompanyRecord?._id}`}
                  >
                    <Button
                      className="!p-0"
                      style={{
                        background: "#FFFFFF",
                        border: "none",
                        color: "#222222",
                      }}
                    >
                      <HiOutlineExternalLink style={{ fontSize: "24px" }} />
                    </Button>
                  </Link>
                </Tooltip>
              </div>
              <div className="flex items-center gap-1 sm:gap-2 mb-2">
                <div className="font-bold">Carer:</div>
                <div>{currentCompanyRecord?.carer}</div>
                <Tooltip placement="right" title="View carers of this company">
                  <Link
                    to={`/admin/carer?companyname=${currentCompanyRecord?.companyName}&companyid=${currentCompanyRecord?._id}`}
                  >
                    <Button
                      className="!p-0"
                      style={{
                        background: "#FFFFFF",
                        border: "none",
                        color: "#222222",
                      }}
                    >
                      <HiOutlineExternalLink style={{ fontSize: "24px" }} />
                    </Button>
                  </Link>
                </Tooltip>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ViewCompanyModal;
