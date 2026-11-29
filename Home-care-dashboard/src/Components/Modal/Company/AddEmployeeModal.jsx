/* eslint-disable react/prop-types */
import { Button, ConfigProvider, Form, Input, Modal, Typography } from "antd";
import { useAddUserMutation } from "../../../redux/features/CompanyUsers/companyUsersApi";
import { toast } from "sonner";

const AddEmployeeModal = ({ isAddModalVisible, handleCancel }) => {
  const [addUser] = useAddUserMutation();
  const [form] = Form.useForm();
  const onFinish = async (values) => {
    const toastId = toast.loading("Adding Employee...");

    const data = { ...values, role: "employee" };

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
                  message: "Please enter employee name",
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
                placeholder="Enter Employee Name"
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
                  message: "Please enter employee contact number",
                },
              ]}
              name="phoneNumber"
              className=" "
            >
              <Input
                placeholder="Enter Employee Contact Number"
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
                  message: "Please enter employee Email",
                },
              ]}
              name="email"
              className=" "
            >
              <Input
                placeholder="Enter Employee Email"
                className="py-2 px-3 text-xl border !border-input-color !text-base-color !bg-transparent"
              />
            </Form.Item>

            <Typography.Title level={4} style={{ color: "#222222" }}>
              Address
            </Typography.Title>
            <Form.Item
              rules={[
                {
                  required: true,
                  message: "Please enter employee address",
                },
              ]}
              name="address"
              className=" "
            >
              <Input
                placeholder="Enter Employee Address"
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

export default AddEmployeeModal;
