import { useState } from "react";
import { ConfigProvider, Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";

//* Modal Table
import AllServiceUserTable from "../../Components/Tables/Admin/AllServiceUserTable";
import ViewAdminServiceUserModal from "../../Components/Modal/Admin/ViewAdminServiceUserModal";
import { useGetAdminServiceUserQuery } from "../../redux/features/adminServiceUser/adminServiceUserApi";

const CompanyServiceUser = () => {
  //* Store Search Value
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [company, setCompany] = useState("");
  const limit = 12;

  //* It's Use to Show Modal
  const [isServiceUserViewModalVisible, setIsServiceUserViewModalVisible] =
    useState(false);

  //* It's Use to Set Seclected User to Block and view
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

  const { data, isFetching } = useGetAdminServiceUserQuery({
    page,
    limit,
    search: searchText,
    company,
  });

  const userData = data?.data?.userList;
  const total = data?.data?.pagination?.totalResults;

  const showViewServiceUserModal = (record) => {
    setCurrentRecord(record);
    setIsServiceUserViewModalVisible(true);
  };

  const handleCancel = () => {
    setIsServiceUserViewModalVisible(false);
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

      {/* Table  */}
      <div className="px-10 py-10">
        <AllServiceUserTable
          data={userData}
          loading={isFetching}
          showViewServiceUserModal={showViewServiceUserModal}
          page={page}
          setPage={setPage}
          total={total}
          limit={limit}
          setCompany={setCompany}
        />
      </div>

      {/* Modals */}

      <ViewAdminServiceUserModal
        isServiceUserViewModalVisible={isServiceUserViewModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
      />
    </div>
  );
};

export default CompanyServiceUser;
