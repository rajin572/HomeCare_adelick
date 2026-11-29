import { Button, Form } from "antd";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import OTPInput from "react-otp-input";
import {
  getFromLocalStorage,
  setToLocalStorage,
} from "../../utils/localStorage";
import { toast } from "sonner";
import { useForgetOtpVerifyMutation } from "../../redux/features/auth/authApi";

const OtpPage = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [otpverify] = useForgetOtpVerifyMutation();
  const userEmail = getFromLocalStorage("advocate_forgetPasswordEmail");

  if (!userEmail?.email) {
    window.location.href = "/signin";
    return null;
  }

  const handleOTPSubmit = async () => {
    const toastId = toast.loading("Verifying...");
    if (otp.length < 4) {
      toast.error("The OTP must be 4 digits long", {
        id: toastId,
        duration: 2000,
      });
    } else {
      const data = {
        email: userEmail?.email,
        otp: otp,
      };

      try {
        const res = await otpverify(data).unwrap();
        toast.success("Email verified successfully", {
          id: toastId,
          duration: 2000,
        });
        setToLocalStorage(
          "advocate_otpVerifyToken",
          res?.data?.forgetPasswordToken
        );

        navigate("/reset-password");
      } catch (error) {
        toast.error(error?.data?.message || "An error occurred during login", {
          id: toastId,
          duration: 3000,
        });
      }
    }
  };

  return (
    <div className="text-base-color">
      <div className="max-w-[1350px] w-[90%] mx-auto flex flex-col lg:flex-row justify-center gap-10 items-center min-h-screen bg-site-color py-10">
        <div className="w-full md:w-[80%] lg:w-[50%] ">
          <div className="">
            <div className="mb-8 text-center">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-medium mb-4">
                Verify OTP
              </h1>
              <p className="md:text-lg lg:text-xl ">Please check your email.</p>
              <p className="md:text-lg lg:text-xl mb-2 ">
                We have sent a code to {userEmail?.email}
              </p>
            </div>

            <Form layout="vertical" className="bg-transparent w-full">
              <Form.Item className="">
                <div className="flex justify-center items-center">
                  <OTPInput
                    inputStyle="!w-[55px] h-[45px] !sm:w-[76px] sm:h-[64px] text-[20px] sm:text-[30px] bg-transparent border border-input-color
                      hover:border-input-color focus:bg-transparent focus:border-input-color rounded-lg mr-[10px] sm:mr-[20px] text-secondary-color"
                    value={otp}
                    onChange={setOtp}
                    numInputs={4}
                    renderInput={(props) => <input {...props} required />}
                  />
                </div>
              </Form.Item>
              <div className="flex justify-between py-1">
                <p>Didn’t receive code?</p>
                <Link
                  href="/otp-verification"
                  className="!text-[#19363D] !underline font-semibold"
                >
                  Resend
                </Link>
              </div>

              <Form.Item>
                <Button
                  type="primary"
                  className="w-full py-6 border border-secondary-color hover:border-secondary-color text-xl text-primary-color bg-secondary-color hover:!bg-secondary-color font-semibold rounded-2xl mt-8"
                  onClick={handleOTPSubmit}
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
export default OtpPage;
