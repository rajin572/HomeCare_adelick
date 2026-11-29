/* eslint-disable react/prop-types */
import { Button, ConfigProvider, Form, Input, Modal, Typography } from "antd";
import { toast } from "sonner";
import { useAddUserMutation } from "../../../redux/features/CompanyUsers/companyUsersApi";

const AddServiceUserModal = ({ isAddModalVisible, handleCancel }) => {
  const [addUser] = useAddUserMutation();
  const [form] = Form.useForm();
  const onFinish = async (values) => {
    const toastId = toast.loading("Adding Service User...");

    const data = { ...values, role: "user" };

    try {
      const res = await addUser(data).unwrap();

      toast.success(res.message, {
        id: toastId,
        duration: 2000,
      });
      form.resetFields();
      handleCancel();
    } catch (error) {
      toast.error(error?.data?.message, {
        id: toastId,
        duration: 2000,
      });
    }
  };
  return (
    <ConfigProvider
      theme={{
        components: {
          Modal: {
            contentBg: "#E8EBEC",
            headerBg: "#E8EBEC",
          },
        },
      }}
    >
      <Modal
        open={isAddModalVisible}
        onCancel={handleCancel}
        footer={null}
        centered
        style={{ textAlign: "center" }}
        className="lg:!w-[1000px]"
      >
        <div className="p-10">
          <Form
            form={form}
            onFinish={onFinish}
            layout="vertical"
            className="bg-transparent w-full text-start"
          >
            <Typography.Title level={4} style={{ color: "#222222" }}>
              Name
            </Typography.Title>
            <Form.Item
              rules={[
                {
                  required: true,
                  message: "Please enter user name",
                },
                {
                  pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                  message: "Please enter a valid email address",
                },
              ]}
              name="fullName"
              className=" "
            >
              <Input
                placeholder="Enter User Name"
                className="py-2 px-3 text-xl border !border-input-color !text-base-color !bg-transparent"
              />
            </Form.Item>

            <Typography.Title level={4} style={{ color: "#222222" }}>
              Contact number
            </Typography.Title>
            <Form.Item
              rules={[
                {
                  required: true,
                  message: "Please enter user contact number",
                },
              ]}
              name="phoneNumber"
              className=" "
            >
              <Input
                placeholder="Enter User Contact Number"
                className="py-2 px-3 text-xl border !border-input-color !text-base-color !bg-transparent"
              />
            </Form.Item>

            <Typography.Title level={4} style={{ color: "#222222" }}>
              Email
            </Typography.Title>
            <Form.Item
              rules={[
                {
                  required: true,
                  message: "Please enter user Email",
                },
              ]}
              name="email"
              className=" "
            >
              <Input
                placeholder="Enter User Email"
                className="py-2 px-3 text-xl border !border-input-color !text-base-color !bg-transparent"
              />
            </Form.Item>

            <Form.Item>
              <Button
                className="w-full py-6 border !border-secondary-color hover:border-secondary-color text-xl !text-primary-color bg-secondary-color hover:!bg-secondary-color font-semibold rounded mt-3"
                htmlType="submit"
              >
                Add
              </Button>
            </Form.Item>
          </Form>
        </div>
      </Modal>
    </ConfigProvider>
  );
};

export default AddServiceUserModal;
