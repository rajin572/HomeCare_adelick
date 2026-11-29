import { useState } from "react";
import { ConfigProvider, Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { IoMdAddCircleOutline } from "react-icons/io";

//* Modal Table
import CompanyEmployeTable from "../../Components/Tables/Company/CompanyEmployeTable";
import AddEmployeeModal from "../../Components/Modal/Company/AddEmployeeModal";
import ViewEmployeeModal from "../../Components/Modal/Company/ViewEmployeeModal";
import RemoveEmployeModal from "../../Components/Modal/Company/RemoveEmployeModal";
import { useSelector } from "react-redux";
import { selectUser } from "../../redux/features/auth/authSlice";
import { useGetUserQuery } from "../../redux/features/CompanyUsers/companyUsersApi";
import UnBlockModal from "../../Components/Modal/Company/UnBlockModal";

const CompanyEmploye = () => {
  const user = useSelector(selectUser);
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const limit = 12;

  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isRemoveModalVisible, setIsRemoveModalVisible] = useState(false);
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
    role: "employee",
    company: user?._id,
  });

  const employeeData = data?.data?.userList;
  const total = data?.data?.pagination?.totalResults;

  const showAddModal = () => {
    setIsAddModalVisible(true);
  };

  const showViewModal = (record) => {
    setCurrentRecord(record);
    setIsViewModalVisible(true);
  };

  const showRemoveModal = (record) => {
    setCurrentRecord(record);
    setIsRemoveModalVisible(true);
  };

  const showUnblockModal = (record) => {
    setCurrentRecord(record);
    setIsUnblockModalVisible(true);
  };

  const handleCancel = () => {
    setIsViewModalVisible(false);
    setIsRemoveModalVisible(false);
    setIsAddModalVisible(false);
    setIsUnblockModalVisible(false);
  };

  return (
    <div
      className="bg-highlight-color min-h-[90vh]  rounded-xl"
      style={{ boxShadow: "0px 0px 5px  rgba(0, 0, 0, 0.25)" }}
    >
      {/* Header  */}
      <div className="bg-secondary-color w-full p-4   rounded-tl-xl rounded-tr-xl">
        <div className=" w-[95%] mx-auto  flex items-center justify-between">
          <p className="text-3xl text-primary-color font-semibold">Employee</p>
          <div className="flex gap-4 items-center">
            <ConfigProvider
              theme={{ token: { colorTextPlaceholder: "#f3f3f3" } }}
            >
              <Input
                placeholder="Search Employee..."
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

      {/* Add Employee Button  */}
      <div className="px-10 mt-10 ">
        <div
          onClick={showAddModal}
          className="bg-secondary-color text-primary-color flex justify-center items-center gap-2 py-2 w-full rounded-lg cursor-pointer"
        >
          <IoMdAddCircleOutline className="text-3xl" />
          <p className="text-2xl font-semibold">Add Employee</p>
        </div>
      </div>

      {/* Table  */}
      <div className="px-10 py-10">
        <CompanyEmployeTable
          data={employeeData}
          loading={isFetching}
          showViewModal={showViewModal}
          showRemoveModal={showRemoveModal}
          showUnblockModal={showUnblockModal}
          page={page}
          setPage={setPage}
          total={total}
          limit={limit}
        />
      </div>

      {/* Modals */}
      <AddEmployeeModal
        isAddModalVisible={isAddModalVisible}
        handleCancel={handleCancel}
      />
      <ViewEmployeeModal
        isViewModalVisible={isViewModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
      />
      <RemoveEmployeModal
        isRemoveModalVisible={isRemoveModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
      />
      <UnBlockModal
        isUnblockModalVisible={isUnblockModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
      />
    </div>
  );
};

export default CompanyEmploye;
