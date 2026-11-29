import { useState } from "react";
import { ConfigProvider, Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { IoMdAddCircleOutline } from "react-icons/io";

//* Modal Table
import AllCompanyTable from "../../Components/Tables/Admin/AllCompanyTable";
import AddCompanyModal from "../../Components/Modal/Admin/AddCompanyModal";
import ViewCompanyModal from "../../Components/Modal/Admin/ViewCompanyModal";
import BlockCompanyModal from "../../Components/Modal/Admin/BlockCompanyModal";
import { useGetAdminCompanyQuery } from "../../redux/features/adminCompany/adminCompanyApi";
import UnBlockCompanyModal from "../../Components/Modal/Admin/UnBlockCompanyModal";

const AllCompanies = () => {
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const limit = 12;

  const [isCompanyViewModalVisible, setIsCompanyViewModalVisible] =
    useState(false);
  const [isAddCompanyModalVisible, setIsAddCompanyModalVisible] =
    useState(false);
  const [isCompanyBlockModalVisible, setIsCompanyBlockModalVisible] =
    useState(false);
  const [isCompanyUnBlockModalVisible, setIsCompanyUnBlockModalVisible] =
    useState(false);
  const [currentCompanyRecord, setCurrentCompanyRecord] = useState(null);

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

  const { data, isFetching } = useGetAdminCompanyQuery({
    page,
    limit,
    search: searchText,
  });

  const companyData = data?.data?.attributes?.companyList;
  const total = data?.data?.attributes?.pagination?.totalResults;

  const showAddCompanyModal = () => {
    setIsAddCompanyModalVisible(true);
  };

  const showCompanyViewModal = (record) => {
    setCurrentCompanyRecord(record);
    setIsCompanyViewModalVisible(true);
  };

  const showCompanyBlockModal = (record) => {
    setCurrentCompanyRecord(record);
    setIsCompanyBlockModalVisible(true);
  };

  const showCompanyUnBlockModal = (record) => {
    setCurrentCompanyRecord(record);
    setIsCompanyUnBlockModalVisible(true);
  };

  const handleCancel = () => {
    setIsCompanyViewModalVisible(false);
    setIsAddCompanyModalVisible(false);
    setIsCompanyBlockModalVisible(false);
    setIsCompanyUnBlockModalVisible(false);
  };

  return (
    <div
      className="bg-highlight-color min-h-[90vh]  rounded-xl"
      style={{ boxShadow: "0px 0px 5px  rgba(0, 0, 0, 0.25)" }}
    >
      {/* Header  */}
      <div className="bg-secondary-color w-full p-4   rounded-tl-xl rounded-tr-xl">
        <div className=" w-[95%] mx-auto  flex items-center justify-between">
          <p className="text-3xl text-primary-color font-semibold">Companies</p>
          <div className="flex gap-4 items-center">
            <ConfigProvider
              theme={{ token: { colorTextPlaceholder: "#f3f3f3" } }}
            >
              <Input
                placeholder="Search company..."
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
          onClick={showAddCompanyModal}
          className="bg-secondary-color text-primary-color flex justify-center items-center gap-2 py-2 w-full rounded-lg cursor-pointer"
        >
          <IoMdAddCircleOutline className="text-3xl" />
          <p className="text-2xl font-semibold">Add Companies</p>
        </div>
      </div>

      {/* Table  */}
      <div className="px-10 py-10">
        <AllCompanyTable
          data={companyData}
          loading={isFetching}
          showCompanyViewModal={showCompanyViewModal}
          showCompanyBlockModal={showCompanyBlockModal}
          showCompanyUnBlockModal={showCompanyUnBlockModal}
          page={page}
          setPage={setPage}
          total={total}
          limit={limit}
        />
      </div>

      {/* Modals */}
      <AddCompanyModal
        isAddCompanyModalVisible={isAddCompanyModalVisible}
        handleCancel={handleCancel}
      />
      <ViewCompanyModal
        isCompanyViewModalVisible={isCompanyViewModalVisible}
        handleCancel={handleCancel}
        currentCompanyRecord={currentCompanyRecord}
      />
      <BlockCompanyModal
        isCompanyBlockModalVisible={isCompanyBlockModalVisible}
        handleCancel={handleCancel}
        currentCompanyRecord={currentCompanyRecord}
      />
      <UnBlockCompanyModal
        isCompanyUnBlockModalVisible={isCompanyUnBlockModalVisible}
        handleCancel={handleCancel}
        currentCompanyRecord={currentCompanyRecord}
      />
    </div>
  );
};

export default AllCompanies;
