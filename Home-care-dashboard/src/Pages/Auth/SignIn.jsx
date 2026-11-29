import { Link } from "react-router-dom";
import { AllImages } from "../../../public/images/AllImages";
import { Button, Checkbox, Form, Input, Typography } from "antd";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import {
  setAccessToken,
  setUserInfo,
} from "../../redux/features/auth/authSlice";
import Cookies from "js-cookie";
import { useLoginMutation } from "../../redux/features/auth/authApi";

const SignIn = () => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [userLogin] = useLoginMutation();

  if (Cookies.get("advocate_accessToken")) {
    window.location.href = "/";
  }

  const onFinish = async (values) => {
    const toastId = toast.loading(" Logging in...");

    const loginData = {
      email: values.email,
      password: values.password,
    };

    try {
      const res = await userLogin(loginData).unwrap();
      toast.success(res.message, {
        id: toastId,
        duration: 2000,
      });
      dispatch(setAccessToken(res?.data?.accessToken));
      dispatch(setUserInfo(res?.data?.attributes));
      Cookies.set("advocate_accessToken", res?.data?.accessToken, {
        path: "/",
        // remote: true,
        expires: 365,
        secure: false,
      });
      window.location.reload();
    } catch (error) {
      toast.error(
        error?.data?.message ||
          error?.error ||
          "An error occurred during Login",
        {
          id: toastId,
          duration: 2000,
        }
      );
    }
  };
  return (
    <div className="text-base-color">
      <div className="max-w-[1350px] w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center justify-items-center gap-10 min-h-screen py-10">
        <div className="">
          <img src={AllImages.logo} alt="logo" className="min-h-60 mx-auto" />
        </div>
        <div className="w-full md:w-[80%] lg:w-full mx-auto">
          {/* -------- Sign In Page Header ------------ */}
          <div className="flex flex-col justify-center items-center">
            <div className="text-center mt-5 mb-8">
              <h1 className="text-3xl sm:text-4xl font-medium mb-4">
                Login to Account!
              </h1>
              <p className="text-lg sm:text-xl mb-2 ">
                Please enter your email and password to continue.
              </p>
            </div>
          </div>
          {/* -------- Form Start ------------ */}
          <Form
            form={form}
            layout="vertical"
            className="bg-transparent w-full"
            onFinish={onFinish}
          >
            <Typography.Title level={4} style={{ color: "#222222" }}>
              Email
            </Typography.Title>
            <Form.Item
              name="email"
              className="text-base-color"
              rules={[
                {
                  required: true,
                  message: "Email is Required",
                },
                {
                  pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                  message: "Please enter a valid email address",
                },
              ]}
            >
              <Input
                placeholder="Enter your email"
                className="py-2 px-3 text-xl bg-site-color border !border-secondary-color text-base-color"
              />
            </Form.Item>
            <Typography.Title level={4} style={{ color: "#222222" }}>
              Password
            </Typography.Title>
            <Form.Item
              rules={[
                {
                  required: true,
                  message: "Password is Required",
                },
              ]}
              name="password"
              className="text-base-color"
            >
              <Input.Password
                placeholder="Enter your password"
                className="py-2 px-3 text-xl bg-site-color border !border-secondary-color text-base-color"
              />
            </Form.Item>

            <div className="flex justify-between items-center mt-10">
              <Checkbox className="">Remember me</Checkbox>
              <Link
                to="/forgot-password"
                className="!text-secondary-color !underline"
              >
                Forgot Password?
              </Link>
            </div>

            <Form.Item>
              <Button
                type="primary"
                className="w-full py-6 border border-secondary-color hover:border-secondary-color text-xl text-primary-color bg-secondary-color hover:!bg-secondary-color font-semibold rounded-2xl mt-8"
                htmlType="submit"
              >
                Sign In
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
};
export default SignIn;
