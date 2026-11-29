/* eslint-disable react/prop-types */
import { Button, Modal } from "antd";
import { toast } from "sonner";
import { useDeleteReportMutation } from "../../../redux/features/companyReport/companyReport";

const RemoveReportModal = ({
  isRemoveModalVisible,
  handleCancel,
  currentRecord,
}) => {
  const [removeUser] = useDeleteReportMutation();
  const handleRemove = async () => {
    Modal.confirm({
      title: "Are you sure you want to remove this report?",
      okText: "Yes, remove",
      cancelText: "Cancel",
      okButtonProps: {
        style: {
          backgroundColor: "#ff4d4f",
          borderColor: "#ff4d4f",
          color: "white",
        },
      },
      onOk: async () => {
        const toastId = toast.loading("Removing...");
        try {
          const res = await removeUser({
            id: currentRecord?._id,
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

  return (
    <Modal
      // title="Confirm Delete"
      open={isRemoveModalVisible}
      onOk={handleRemove}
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
            style={{ background: "#F5382C" }}
            onClick={() => handleRemove(currentRecord)}
          >
            Remove
          </Button>
        </div>
      }
    >
      <p className="text-3xl font-semibold pt-10 pb-4">
        Do you want to remove this report?
      </p>
    </Modal>
  );
};

export default RemoveReportModal;
