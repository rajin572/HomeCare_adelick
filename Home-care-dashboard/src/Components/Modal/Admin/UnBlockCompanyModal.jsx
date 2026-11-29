/* eslint-disable react/prop-types */
import { Button, Modal } from "antd";
import { useUnblockCompanyMutation } from "../../../redux/features/adminCompany/adminCompanyApi";
import { toast } from "sonner";

const UnBlockCompanyModal = ({
  isCompanyUnBlockModalVisible,
  handleCancel,
  currentCompanyRecord,
}) => {
  const [blockCompany] = useUnblockCompanyMutation();
  const handleCompanyUnBlock = async (data) => {
    const toastId = toast.loading("Unblocking Company...");
    try {
      const res = await blockCompany({ id: data?._id }).unwrap();
      if (res?.status === "success") {
        toast.success(res.message, {
          id: toastId,
          duration: 2000,
        });
      }
      handleCancel();
    } catch (error) {
      toast.error(error?.data?.message, {
        id: toastId,
        duration: 2000,
      });
    }
  };
  return (
    <Modal
      // title="Confirm Delete"
      open={isCompanyUnBlockModalVisible}
      onOk={handleCompanyUnBlock}
      onCancel={handleCancel}
      okText="block"
      cancelText="Cancel"
      centered
      style={{ textAlign: "center" }}
      // styles.body={{ textAlign: "center" }}
      footer={
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            paddingBottom: "40px",
            marginTop: "30px",
          }}
        >
          <Button
            className="text-xl py-5 px-8 !text-base-color"
            type="primary"
            onClick={handleCancel}
            style={{
              marginRight: 12,
              background: "rgba(221, 221, 221, 1)",
            }}
          >
            Cancel
          </Button>
          <Button
            className="text-xl py-5 px-8"
            type="primary"
            style={{ background: "#333333" }}
            onClick={() => handleCompanyUnBlock(currentCompanyRecord)}
          >
            Unblock
          </Button>
        </div>
      }
    >
      <p className="text-3xl font-semibold pt-10 pb-4">
        Do you want to unblock this Company?
      </p>
    </Modal>
  );
};

export default UnBlockCompanyModal;
