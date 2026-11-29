/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { FiBell } from "react-icons/fi";
import { MdArrowBackIos } from "react-icons/md";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { selectUser } from "../../redux/features/auth/authSlice";
import {
  useGetNotificationQuery,
  useReadNotificationMutation,
} from "../../redux/features/notification/notificationApi";
import { AllIcons } from "../../../public/images/AllImages";
import { formatDateTime } from "../../utils/dateFormet";
import { Pagination } from "antd";

const Notifications = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const limit = 10;
  const user = useSelector(selectUser);
  const { data: notificationData, isFetching: notificationFetching } =
    useGetNotificationQuery(
      {
        page,
        limit,
        role: user?.role,
        company: user?._id,
      },
      {
        skip: !user,
      }
    );

  const [readNotification] = useReadNotificationMutation();

  const notifications = notificationData?.data?.attributes?.notificationList;
  const total = notificationData?.data?.attributes?.pagination?.totalResults;

  const handleNotificationClick = async (data) => {
    try {
      await readNotification({
        id: data?._id,
      });
      navigate(`/${user?.role}/${data?.type}`);
    } catch (error) {
      let a = error?.data?.message;
    }
  };
  return (
    <div
      className=" bg-slate-50  rounded-xl "
      style={{ boxShadow: "0px 0px 5px  rgba(0, 0, 0, 0.25)" }}
    >
      <div className="flex items-center bg-secondary-color gap-1 py-3 px-5 mb-3 rounded-tl-xl rounded-tr-xl">
        <MdArrowBackIos
          className="text-xl sm:text-2xl lg:text-3xl text-primary-color cursor-pointer"
          onClick={() => window.history.back()}
        />

        <h1 className="text-3xl font-bold text-primary-color">Notification</h1>
      </div>
      <div className="p-4 min-h-[78vh]">
        {notificationFetching ? (
          <div className="flex w-full h-full justify-center items-center p-1  mr-5 ">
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
          notifications.map((notification) =>
            notification?.isRead ? (
              <div
                onClick={() => navigate(`/${user?.role}/${notification?.type}`)}
                className={`text-lg text-start cursor-pointer hover:bg-secondary-color/10 px-2 py-1 rounded ${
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
                className={`text-lg text-start cursor-pointer hover:bg-secondary-color/10 px-2 py-1 rounded ${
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
        )}
      </div>
      <div className="bg-secondary-color/10 flex justify-center items-center px-3 py-2">
        <Pagination
          showSizeChanger={false}
          onChange={(page) => setPage(page)}
          pageSize={limit}
          current={page}
          total={total}
        />
      </div>
    </div>
  );
};
export default Notifications;
