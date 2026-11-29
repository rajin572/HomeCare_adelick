import { useState } from "react";
import { ConfigProvider, Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { IoMdAddCircleOutline } from "react-icons/io";

//* Modal Table

import AddServiceUserModal from "../../Components/Modal/Company/AddServiceUserModal";
import ViewServiceUserModal from "../../Components/Modal/Company/ViewServiceUserModal";
import BlockServiceUserModal from "../../Components/Modal/Company/BlockServiceUserModal";
import { useGetUserQuery } from "../../redux/features/CompanyUsers/companyUsersApi";
import UnBlockModal from "../../Components/Modal/Company/UnBlockModal";
import { useSelector } from "react-redux";
import { selectUser } from "../../redux/features/auth/authSlice";
import AssignCarerModal from "../../Components/Modal/Company/AssignCarerModal";
import CompanyServiceUsersTable from "../../Components/Tables/Company/CompanyServiceUsersTable";

const CompanyServiceUser = () => {
  const user = useSelector(selectUser);
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const limit = 12;

  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isAddCarerModalVisible, setIsAddCarerModalVisible] = useState(false);
  const [isBlockModalVisible, setIsBlockModalVisible] = useState(false);
  const [isUnblockModalVisible, setIsUnblockModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);

  const handleSearch = (e) => {
    debounceSearch(e.target.value);
  };

  const debounceSearch = debounce((value) => {
    setPage(1);
    setSearchText(value);
  }, 500);

  function debounce(func, wait) {
    let timeout;
    return function (...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  }

  const { data, isFetching } = useGetUserQuery({
    page,
    limit,
    search: searchText,
    role: "user",
    company: user?._id,
  });

  const serviceUserData = data?.data?.userList;
  const total = data?.data?.pagination?.totalResults;

  const showAddModal = () => {
    setIsAddModalVisible(true);
  };

  const showViewModal = (record) => {
    setCurrentRecord(record);
    setIsViewModalVisible(true);
  };

  const showAddCarerModal = (record) => {
    setCurrentRecord(record);
    setIsAddCarerModalVisible(true);
  };

  const showBlockModal = (record) => {
    setCurrentRecord(record);
    setIsBlockModalVisible(true);
  };
  const showUnblockModal = (record) => {
    setCurrentRecord(record);
    setIsUnblockModalVisible(true);
  };

  const handleCancel = () => {
    setCurrentRecord(null);
    setIsViewModalVisible(false);
    setIsBlockModalVisible(false);
    setIsAddModalVisible(false);
    setIsUnblockModalVisible(false);
    setIsAddCarerModalVisible(false);
  };

  return (
    <div
      className="bg-highlight-color min-h-[90vh]  rounded-xl"
      style={{ boxShadow: "0px 0px 5px  rgba(0, 0, 0, 0.25)" }}
    >
      {/* Header  */}
      <div className="bg-secondary-color w-full p-4   rounded-tl-xl rounded-tr-xl">
        <div className=" w-[95%] mx-auto  flex items-center justify-between">
          <p className="text-3xl text-primary-color font-semibold">
            Service Users
          </p>
          <div className="flex gap-4 items-center">
            <ConfigProvider
              theme={{ token: { colorTextPlaceholder: "#f3f3f3" } }}
            >
              <Input
                placeholder="Search User..."
                onChange={handleSearch}
                className="text-primary-color font-semibold !border-primary-color !bg-transparent py-2 !rounded-full"
                prefix={
                  <SearchOutlined className="text-primary-color font-bold text-lg mr-2" />
                }
              />
            </ConfigProvider>
          </div>
        </div>
      </div>

      {/* Add Service User Button  */}
      <div className="px-10 mt-10 ">
        <div
          onClick={showAddModal}
          className="bg-secondary-color text-primary-color flex justify-center items-center gap-2 py-2 w-full rounded-lg cursor-pointer"
        >
          <IoMdAddCircleOutline className="text-3xl" />
          <p className="text-2xl font-semibold">Add Service User</p>
        </div>
      </div>

      {/* Table  */}
      <div className="px-10 py-10">
        <CompanyServiceUsersTable
          data={serviceUserData}
          loading={isFetching}
          showViewModal={showViewModal}
          showBlockModal={showBlockModal}
          showUnblockModal={showUnblockModal}
          showAddCarerModal={showAddCarerModal}
          page={page}
          setPage={setPage}
          total={total}
          limit={limit}
        />
      </div>

      <AddServiceUserModal
        isAddModalVisible={isAddModalVisible}
        handleCancel={handleCancel}
      />
      <ViewServiceUserModal
        isViewModalVisible={isViewModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
      />
      <BlockServiceUserModal
        isBlockModalVisible={isBlockModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
      />
      <UnBlockModal
        isUnblockModalVisible={isUnblockModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
      />
      <AssignCarerModal
        isAddCarerModalVisible={isAddCarerModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
      />
    </div>
  );
};

export default CompanyServiceUser;
