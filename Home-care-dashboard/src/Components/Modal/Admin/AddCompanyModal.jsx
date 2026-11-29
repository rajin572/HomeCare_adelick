/* eslint-disable react/prop-types */
import { Button, ConfigProvider, Form, Input, Modal, Typography } from "antd";
import { useAddCompanyMutation } from "../../../redux/features/adminCompany/adminCompanyApi";
import { toast } from "sonner";

const AddCompanyModal = ({ isAddCompanyModalVisible, handleCancel }) => {
  const [addCompany] = useAddCompanyMutation();
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    const toastId = toast.loading("Adding Company...");

    try {
      const res = await addCompany(values).unwrap();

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
        open={isAddCompanyModalVisible}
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
              Company Name
            </Typography.Title>
            <Form.Item
              rules={[
                {
                  required: true,
                  message: "Please enter company name",
                },
              ]}
              name="companyName"
              className=" "
            >
              <Input
                placeholder="Enter Company Name"
                className="py-2 px-3 text-xl border !border-input-color !text-base-color !bg-transparent"
              />
            </Form.Item>

            <Typography.Title level={4} style={{ color: "#222222" }}>
              Company Contact number
            </Typography.Title>
            <Form.Item
              rules={[
                {
                  required: true,
                  message: "Please enter company contact number",
                },
              ]}
              name="phoneNumber"
              className=" "
            >
              <Input
                type="text"
                placeholder="Enter Company Contact number"
                className="py-2 px-3 text-xl border !border-input-color !text-base-color !bg-transparent"
              />
            </Form.Item>

            <Typography.Title level={4} style={{ color: "#222222" }}>
              Company Email Address
            </Typography.Title>
            <Form.Item
              rules={[
                {
                  required: true,
                  message: "Please enter company email address",
                },
                {
                  pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                  message: "Please enter a valid email address",
                },
              ]}
              name="email"
              className=" "
            >
              <Input
                type="email"
                placeholder="Enter User Company Email Address"
                className="py-2 px-3 text-xl border !border-input-color !text-base-color !bg-transparent"
              />
            </Form.Item>

            <Typography.Title level={4} style={{ color: "#222222" }}>
              Company Location
            </Typography.Title>
            <Form.Item
              rules={[
                {
                  required: true,
                  message: "Please enter company location",
                },
              ]}
              name="address"
              className=" "
            >
              <Input
                placeholder="Enter User Company Location"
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

export default AddCompanyModal;
