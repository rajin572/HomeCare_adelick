/* eslint-disable no-unused-vars */
import { Button, ConfigProvider, Form, Input, Typography, Upload } from "antd";
import { useEffect, useState } from "react";
import { EditOutlined } from "@ant-design/icons";
import { MdOutlineEdit } from "react-icons/md";
import { IoCameraOutline, IoChevronBackOutline } from "react-icons/io5";
import { useSelector } from "react-redux";
import {
  useGetProfileQuery,
  useUpdateProfileMutation,
} from "../../redux/features/profile/profileApi";
import { selectUser } from "../../redux/features/auth/authSlice";
import { getImageUrl } from "../../helpers/config/envConfig";
import { toast } from "sonner";
import Loading from "../../Components/UI/Loading";

const EditProfile = () => {
  const user = useSelector(selectUser);
  const [profile, setProfile] = useState(null);
  const imageApiUrl = getImageUrl();
  const [form] = Form.useForm();
  const { data, isFetching } = useGetProfileQuery({
    id: user?._id,
    role: user?.role,
  });
  const [updateProfile] = useUpdateProfileMutation();

  useEffect(() => {
    if (data) {
      user?.role === "admin"
        ? setProfile(data?.data?.attributes?.userDetails)
        : setProfile(data?.data?.attributes);
    }
  }, [data, user?.role]);

  const profileImage = imageApiUrl + profile?.image;

  const [imageUrl, setImageUrl] = useState(profileImage);

  const handleImageUpload = (info) => {
    if (info.file.status === "removed") {
      setImageUrl(profileImage); // Reset to null or fallback image
    } else {
      const file = info.file.originFileObj || info.file; // Handle the file object safely
      if (file) {
        setImageUrl(URL.createObjectURL(file)); // Set the preview URL of the selected image
        // eslint-disable-next-line no-empty
      } else {
      }
    }
  };

  useEffect(() => {
    if (profile?.image) {
      setImageUrl(imageApiUrl + profile.image); // Update image URL when profile data changes
    }
  }, [profile, imageApiUrl]);

  useEffect(() => {
    form.setFieldsValue({
      email: profile?.email,
      userName:
        user?.role === "admin" ? profile?.fullName : profile?.companyName,
      phoneNumber: profile?.phoneNumber,
    });
  }, [form, profile, user?.role]);

  const onFinish = async (values) => {
    const toastId = toast.loading("Profile updating...");
    const formData = new FormData();

    formData.append("id", user?._id);
    if (values?.image) {
      formData.append("image", values?.image?.file?.originFileObj);
    }
    if (values?.userName) {
      user?.role === "admin"
        ? formData.append("fullName", values?.userName)
        : formData.append("companyName", values?.userName);
    }
    if (values?.phoneNumber) {
      formData.append("phoneNumber", values?.phoneNumber);
    }
    try {
      const res = await updateProfile(formData).unwrap();

      toast.success("Profile updated successfully", {
        id: toastId,
        duration: 2000,
      });
    } catch (error) {
      toast.error(error?.data?.message || "An error occurred", {
        id: toastId,
        duration: 2000,
      });
    }
  };

  if (isFetching) {
    return <Loading />;
  }

  return (
    <div
      className="bg-highlight-color min-h-[90vh]  rounded-xl"
      style={{ boxShadow: "0px 0px 5px  rgba(0, 0, 0, 0.25)" }}
    >
      <div className="bg-secondary-color w-full p-4   rounded-tl-xl rounded-tr-xl">
        <div className=" w-[95%] mx-auto  flex items-center ">
          <IoChevronBackOutline
            className="text-4xl cursor-pointer text-primary-color font-semibold"
            onClick={() => window.history.back()}
          />
          <p className="text-3xl text-primary-color font-semibold">
            Edit Profile
          </p>
        </div>
      </div>
      <div className=" flex justify-center items-center">
        <Form
          form={form}
          onFinish={onFinish}
          layout="vertical"
          className="bg-transparent py-10 text-base-color h-full w-full lg:w-[70%]"
        >
          <div className="mt-5 flex flex-col justify-center items-center gap-x-4">
            <div className=" relative">
              <img
                className="h-40 w-40 relative rounded-full border border-secondary-color object-cover"
                src={imageUrl}
                alt=""
              />
              <Form.Item name="image">
                <Upload
                  customRequest={(options) => {
                    setTimeout(() => {
                      options.onSuccess("ok");
                    }, 1000);
                  }}
                  onChange={handleImageUpload}
                  maxCount={1}
                  accept="image/*"
                  className="absolute -top-10 !right-3 text-end"
                  style={{
                    width: "100%",
                    height: "100%",
                    opacity: 0,
                    cursor: "pointer",
                  }}
                >
                  <Button
                    style={{
                      zIndex: 1,
                    }}
                    className="bg-white p-2 w-fit h-fit rounded-full shadow !border-none"
                  >
                    <IoCameraOutline
                      className="w-5 h-5"
                      style={{ color: "#19363D" }}
                    />
                  </Button>
                </Upload>
              </Form.Item>
            </div>
            <p className="text-5xl font-semibold -mt-5">{profile?.fullName}</p>
          </div>

          <div className=" text-white mt-5">
            <Typography.Title level={5} style={{ color: "#222222" }}>
              Email
            </Typography.Title>
            <Form.Item name="email" className="text-white ">
              <Input
                disabled
                suffix={<MdOutlineEdit />}
                type="email"
                placeholder="Enter your email"
                className="py-2 px-3 text-xl border disabled:cursor-not-allowed !border-input-color !text-base-color !bg-transparent"
              />
            </Form.Item>
            <Typography.Title level={5} style={{ color: "#222222" }}>
              User Name
            </Typography.Title>
            <Form.Item name="userName" className="text-white">
              <Input
                suffix={<MdOutlineEdit />}
                placeholder="Enter your Name"
                className="py-2 px-3 text-xl border !border-input-color !text-base-color !bg-transparent"
              />
            </Form.Item>
            <Typography.Title level={5} style={{ color: "#222222" }}>
              Contact number
            </Typography.Title>
            <Form.Item name="phoneNumber" className="text-white">
              <Input
                type="number"
                suffix={<MdOutlineEdit />}
                placeholder="Enter your Contact number"
                className="py-2 px-3 text-xl border !border-input-color !text-base-color !bg-transparent"
              />
            </Form.Item>
            <Form.Item>
              <Button
                className="w-full py-6 border !border-secondary-color hover:border-secondary-color text-xl !text-primary-color bg-secondary-color hover:!bg-secondary-color font-semibold rounded-2xl mt-8"
                htmlType="submit"
              >
                Save & Change
              </Button>
            </Form.Item>
          </div>
        </Form>
      </div>
    </div>
  );
};
export default EditProfile;
