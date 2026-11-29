import { Button, Form, Input } from "antd";

import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useForgetPasswordMutation } from "../../redux/features/auth/authApi";
import { setToLocalStorage } from "../../utils/localStorage";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [forgetPassword] = useForgetPasswordMutation();

  const onFinish = async (values) => {
    const toastId = toast.loading("Requesting...");

    try {
      const res = await forgetPassword(values).unwrap();

      toast.success(res.message, {
        id: toastId,
        duration: 2000,
      });

      setToLocalStorage("advocate_forgetPasswordEmail", JSON.stringify(values));

      navigate("/verify-otp");
    } catch (error) {
      toast.error(error?.data?.message || "An error occurred during Login", {
        id: toastId,
        duration: 2000,
      });
    }
  };
  return (
    <div className="text-base-color">
      <div className="max-w-[1350px] w-[90%] mx-auto flex flex-col lg:flex-row justify-center gap-10 items-center min-h-screen bg-site-color py-10">
        <div className="w-full md:w-[80%] lg:w-[50%]">
          <div className="">
            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-medium mb-4">
                Forgot password
              </h1>
              <p className="md:text-lg lg:text-xl mb-2 ">
                Enter your email address to get a verification code for
                resetting your password.
              </p>
            </div>

            <Form
              layout="vertical"
              className="bg-transparent w-full"
              onFinish={onFinish}
            >
              <Form.Item
                rules={[
                  {
                    required: true,
                    message: "Email is Required",
                  },
                ]}
                name="email"
                className="text-base-color"
              >
                <Input
                  placeholder="Enter your email"
                  type="email"
                  className="py-2 px-3 text-xl bg-site-color border !border-input-color text-base-color hover:bg-transparent hover:border-secoundary-color focus:bg-transparent focus:border-secoundary-color"
                />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  className="w-full py-6 border border-secondary-color hover:border-secondary-color text-xl text-primary-color bg-secondary-color hover:!bg-secondary-color font-semibold rounded-2xl mt-8"
                  htmlType="submit"
                >
                  Get OTP
                </Button>
              </Form.Item>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ForgotPassword;
