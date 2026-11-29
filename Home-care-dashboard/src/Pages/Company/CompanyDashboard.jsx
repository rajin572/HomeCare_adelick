import { Link, useNavigate } from "react-router-dom";
import { AllIcons } from "../../../public/images/AllImages";
import RecentUserTable from "../../Components/Tables/RecentUserTable";
import Company_Line_Chart from "../../Components/Chart/CompanyLineChart";
import { useSelector } from "react-redux";
import { selectUser } from "../../redux/features/auth/authSlice";
import {
  useCompanyAllRatioQuery,
  useCompanyuUserCountQuery,
} from "../../redux/features/companyDashboard/companyDashboardApi";
import Loading from "../../Components/UI/Loading";
import { useState } from "react";
import YearOption from "../../utils/YearOption";
import { useGetUserQuery } from "../../redux/features/CompanyUsers/companyUsersApi";
import {
  useGetNotificationQuery,
  useReadNotificationMutation,
} from "../../redux/features/notification/notificationApi";
import { formatDateTime } from "../../utils/dateFormet";

const CompanyDashboard = () => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(currentYear);
  const companyData = useSelector(selectUser);

  const { data: userCount, isFetching: userCountFetching } =
    useCompanyuUserCountQuery({ id: companyData?._id });

  const { data: ratio, isFetching: ratioFetching } = useCompanyAllRatioQuery({
    year,
    company: companyData?._id,
  });

  const { data, isFetching } = useGetUserQuery({
    company: companyData?._id,
    limit: 6,
  });

  const allUserData = data?.data?.userList;

  const { data: notificationData, isFetching: notificationFetching } =
    useGetNotificationQuery(
      {
        role: companyData?.role,
        company: companyData?._id,
      },
      {
        skip: !companyData,
      }
    );

  const [readNotification] = useReadNotificationMutation();

  const notifications = notificationData?.data?.attributes?.notificationList;

  const handleNotificationClick = async (data) => {
    try {
      await readNotification({
        id: data?._id,
      });
      navigate(`/${companyData?.role}/${data?.type}`);
      // eslint-disable-next-line no-empty
    } catch (error) {}
  };

  if (userCountFetching) {
    return <Loading />;
  }

  return (
    <div>
      <>
        <div className="grid xl:grid-cols-3 gap-5 items-stretch">
          <div className="xl:col-span-2">
            {/* Card Items */}
            <div className="flex flex-col sm:flex-row gap-1 lg:gap-5 mb-5">
              {/* Service User  */}
              <div className="flex gap-5 flex-wrap rounded-lg bg-[#19363D] py-2 px-1 xl:p-5 items-center justify-center flex-1">
                <div className="flex gap-2 xl:gap-5 items-center">
                  <img
                    src={AllIcons.serviceUser}
                    className="h-10 w-14"
                    alt=""
                  />

                  <div className="text-center w-fit">
                    <p className="text-sm lg:text-base xl:text-xl font-medium text-primary-color">
                      {userCount?.data?.user}
                    </p>
                    <p className="text-xs lg:text-sm xl:text-lg text-primary-color mb-1">
                      Service User
                    </p>
                  </div>
                </div>
              </div>
              {/* Carer  */}
              <div className="flex gap-5 flex-wrap rounded-lg bg-[#326471] py-2 px-1 lg:p-5 items-center justify-center flex-1">
                <div className="flex gap-2 xl:gap-4 items-center">
                  <img src={AllIcons.carer} className="h-14 w-12" alt="" />

                  <div className="text-center w-fit">
                    <p className="text-sm lg:text-base xl:text-xl font-medium text-primary-color">
                      {userCount?.data?.carer}
                    </p>
                    <p className="text-xs lg:text-sm xl:text-lg text-primary-color mb-1">
                      Carer
                    </p>
                  </div>
                </div>
              </div>
              {/* Employee  */}
              <div className="flex gap-5 flex-wrap rounded-lg bg-[#559BAC] py-2 px-1 lg:p-5 items-center justify-center flex-1">
                <div className="flex gap-2 xl:gap-4 items-center">
                  <img src={AllIcons.employee} className="h-12 w-12" alt="" />

                  <div className="text-center w-fit">
                    <p className="text-sm lg:text-base xl:text-xl font-medium text-primary-color">
                      {userCount?.data?.employee}
                    </p>
                    <p className="text-xs lg:text-sm xl:text-lg text-primary-color mb-1">
                      Employee
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* State */}
            <div
              className="w-full h-fit  p-5 rounded-xl"
              style={{ boxShadow: "0px 0px 5px 2px #00000040" }}
            >
              <div className="flex justify-between items-center mb-5">
                <div className="flex items-center gap-5 mb-5 ">
                  <h1 className="text-3xl font-semibold">Users ratio</h1>
                  <div className="flex items-center gap-1">
                    <div className="bg-[#19363D] w-4 h-4 rounded-full"></div>{" "}
                    <p className="text-xl font-semibold">Service User</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="bg-[#326471] w-4 h-4 rounded-full"></div>{" "}
                    <p className="text-xl font-semibold">Carer</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="bg-[#559BAC] w-4 h-4 rounded-full"></div>{" "}
                    <p className="text-xl font-semibold">Employee</p>
                  </div>
                </div>
                <YearOption currentYear={currentYear} setThisYear={setYear} />
              </div>
              <Company_Line_Chart
                ratio={ratio?.data?.attributes}
                ratioFetching={ratioFetching}
              />
            </div>
          </div>
          <div
            className="w-full max-h-[300px] xl:max-h-[600px] overflow-y-auto  rounded-xl relative"
            style={{ boxShadow: "0px 0px 5px 1px #00000040" }}
          >
            <div className="flex justify-between items-center sticky top-0 p-5 bg-white z-10">
              <h1 className="text-xl font-semibold">Recent Activity</h1>
              <Link to={`/${companyData?.role}/notifications`}>
                <p className="cursor-pointer text-[#898c8d] underline ">
                  View all
                </p>
              </Link>
            </div>

            <div className="flex flex-col gap-5 p-5">
              {notificationFetching ? (
                <div className="flex justify-center items-center p-1 gap-1 mr-5 w-full">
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
                <div
                  key={() => Math.random() * 100}
                  className="flex flex-col w-full text-center bg-white rounded-lg"
                >
                  {notifications?.length > 0 ? (
                    notifications?.map((notification) =>
                      notification?.isRead ? (
                        <div
                          onClick={() =>
                            navigate(
                              `/${companyData?.role}/${notification?.type}`
                            )
                          }
                          className={`text-lg text-start cursor-pointer hover:bg-secondary-color/10 px-2 py-1 rounded ${
                            notification?.isRead
                              ? "bg-secondary-color/0"
                              : "!bg-secondary-color/20"
                          }`}
                          key={notification?._id}
                        >
                          <div className="flex items-center gap-2">
                            <img
                              src={AllIcons.bell}
                              className="w-5 h-5"
                              alt=""
                            />
                            <div className="flex flex-col items-start">
                              <p className="capitalize">
                                {notification.message}
                              </p>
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
                            <img
                              src={AllIcons.bell}
                              className="w-5 h-5"
                              alt=""
                            />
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
                </div>
              )}
            </div>
          </div>
        </div>
        {/* Table  */}
        <div className="flex flex-col lg:flex-row gap-4 mt-5 p-5 rounded">
          <div className="bg-[#FFFFFF] rounded flex-1">
            <div className="flex justify-between items-center mx-3 py-2">
              <p className="text-3xl mb-2 font-bold text-[#1D242D]">
                Recent All Users
              </p>
            </div>
            <RecentUserTable data={allUserData} loading={isFetching} />
          </div>
        </div>
      </>
    </div>
  );
};

export default CompanyDashboard;
