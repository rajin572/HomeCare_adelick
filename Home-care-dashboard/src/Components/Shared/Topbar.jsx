import { BarsOutlined, BellFilled } from "@ant-design/icons";
import { Dropdown } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getImageUrl } from "../../helpers/config/envConfig";
import { selectUser } from "../../redux/features/auth/authSlice";
import { useGetProfileQuery } from "../../redux/features/profile/profileApi";
import {
  useGetNotificationQuery,
  useReadNotificationMutation,
} from "../../redux/features/notification/notificationApi";
import { formatDateTime } from "../../utils/dateFormet";
import { AllIcons } from "../../../public/images/AllImages";

const Topbar = ({ collapsed, setCollapsed }) => {
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const [profile, setProfile] = useState(null);
  const imageApiUrl = getImageUrl();

  const { data, isFetching } = useGetProfileQuery({
    id: user?._id,
    role: user?.role,
  });

  const { data: notificationData, isFetching: notificationFetching } =
    useGetNotificationQuery(
      {
        role: user?.role,
        company: user?._id,
      },
      {
        skip: !user,
      }
    );

  const [readNotification] = useReadNotificationMutation();

  const notifications =
    notificationData?.data?.attributes?.notificationList.slice(0, 6);

  useEffect(() => {
    if (data) {
      user?.role === "admin"
        ? setProfile(data?.data?.attributes?.userDetails)
        : setProfile(data?.data?.attributes);
    }
  }, [data, user?.role]);
  const profileImage = imageApiUrl + profile?.image;

  const handleNotificationClick = async (data) => {
    try {
      await readNotification({
        id: data?._id,
      });
      navigate(`/${user?.role}/${data?.type}`);
      // eslint-disable-next-line no-empty
    } catch (error) {}
  };

  const notificationMenu = (
    <div>
      {notificationFetching ? (
        <div className="flex justify-center items-center p-1  mr-5 w-20"></div>
      ) : (
        <div
          key={() => Math.random() * 100}
          className="flex flex-col gap-2 w-full text-center bg-white px-2 py-4 rounded-lg"
          style={{ boxShadow: "0px 0px 5px  rgba(0, 0, 0, 0.25)" }}
        >
          {notifications?.length > 0 ? (
            notifications?.map((notification) =>
              notification?.isRead ? (
                <div
                  onClick={() =>
                    navigate(`/${user?.role}/${notification?.type}`)
                  }
                  className={`test-start cursor-pointer hover:bg-secondary-color/10 px-2 py-1 rounded ${
                    notification?.isRead
                      ? "bg-secondary-color/0"
                      : "!bg-secondary-color/20"
                  }`}
                  key={notification?._id}
                >
                  <div className="flex items-center gap-2">
                    <img src={AllIcons.bell} className="w-5 h-5" alt="" />
                    <div className="flex flex-col items-start">
                      <p className="capitalize">{notification.message}</p>
                      <p className="text-gray-400">
                        {formatDateTime(notification?.createdAt)}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  onClick={() => handleNotificationClick(notification)}
                  className={`test-start cursor-pointer hover:bg-secondary-color/10 px-2 py-1 rounded ${
                    notification?.isRead
                      ? "bg-secondary-color/0"
                      : "!bg-secondary-color/20"
                  }`}
                  key={notification?._id}
                >
                  <div className="flex items-center gap-2">
                    <img src={AllIcons.bell} className="w-5 h-5" alt="" />
                    <div className="flex flex-col items-start">
                      <p>{notification.message}</p>
                      <p className="text-gray-400">
                        {formatDateTime(notification?.createdAt)}
                      </p>
                    </div>
                  </div>
                </div>
              )
            )
          ) : (
            <p className="test-start px-2 py-1 rounded text-lg">
              No notifications
            </p>
          )}
          <Link
            to={`/${user?.role}/notifications`}
            className="w-20 mx-auto bg-secondary-color !text-primary-color rounded h-8 py-1"
          >
            See More
          </Link>
        </div>
      )}
    </div>
  );
  return (
    <div className="pt-4 mx-[-50px] flex justify-between items-center bg-[#ffffff] ">
      <div className="flex items-center gap-2 text-base-color ml-4">
        <BarsOutlined
          onClick={() => setCollapsed(!collapsed)}
          className="text-3xl"
        />
      </div>
      <div className="flex items-center justify-center mr-5 gap-5">
        <Dropdown
          overlay={notificationMenu}
          trigger={["hover"]}
          placement="bottomRight"
          className="cursor-pointer w-fit"
        >
          <BellFilled
            shape="circle"
            size="small"
            className="bg-[#F7F5F5] py-4 px-2 text-xl rounded-full shadow h-6 font-bold text-[#242424]"
          />
        </Dropdown>
        {isFetching ? (
          <div className="flex justify-center items-center p-1  mr-5 w-20">
            <svg
              aria-hidden="true"
              className="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-secondary-color"
              viewBox="0 0 100 101"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                fill="currentColor"
              />
              <path
                d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                fill="currentFill"
              />
            </svg>
          </div>
        ) : (
          <Link
            to="profile"
            className="flex items-center justify-center gap-2 bg-secondary-color/10  text-base-color border border-secondary-color rounded p-1  mr-5"
          >
            <img
              src={profileImage}
              alt="profile_pic"
              className="rounded-full object-cover size-8 "
            />
            <div>
              <p className="text-base-color font-semibold text-sm">
                {user?.role === "admin"
                  ? profile?.fullName
                  : profile?.companyName}
              </p>
              <p className="text-base-color font-bold capitalize text-xs">
                {profile?.role}
              </p>
            </div>
          </Link>
        )}
      </div>
    </div>
  );
};
export default Topbar;
