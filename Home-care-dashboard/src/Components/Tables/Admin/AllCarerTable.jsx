/* eslint-disable react/prop-types */
import { Button, Input, Space, Table, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import { getImageUrl } from "../../../helpers/config/envConfig";
import { useGetAdminCompanyQuery } from "../../../redux/features/adminCompany/adminCompanyApi";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

// const getUniqueCompanyNames = (data) => {
//   const companyNames = data.map((item) => item.companyName);
//   return [...new Set(companyNames)]; // Remove duplicates by converting array to a Set and back to an array
// };
const AllCarerTable = ({
  data,
  loading,
  showViewCarerModal,
  page,
  setPage,
  total,
  limit,
  setCompany,
}) => {
  const imageApiUrl = getImageUrl();

  const [searchParams] = useSearchParams();
  const companyname = searchParams.get("companyname");
  const companyid = searchParams.get("companyid");

  const [searchText, setSearchText] = useState("");
  const [searchInputValue, setSearchInputValue] = useState("");
  const companyLimit = 6;

  useEffect(() => {
    if (companyname && companyid) {
      setCompany(companyid);
      setSearchText(companyname);
      setSearchInputValue(companyname);
    }
  }, [companyid, companyname, setCompany]);

  const handleSearch = (e) => {
    debounceSearch(e.target.value);
    setSearchInputValue(e.target.value);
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

  const { data: company, isFetching } = useGetAdminCompanyQuery({
    page: 1,
    limit: companyLimit,
    search: searchText,
  });

  const companyData = company?.data?.attributes?.companyList;

  const columns = [
    {
      title: "#SI",
      render: (_, __, index) => index + 1,
      key: "id",
      responsive: ["md"],
    },
    {
      title: "Name",
      dataIndex: "fullName",
      key: "fullName",
      render: (text, record) => (
        <div className="flex items-center gap-2">
          <img
            src={imageApiUrl + record?.image}
            alt={text}
            className="w-8 h-8 rounded-full"
          />
          <p>{text}</p>
        </div>
      ),
    },
    {
      title: "Phone",
      dataIndex: "phoneNumber",
      key: "phoneNumber",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Location",
      dataIndex: "address",
      key: "address",
    },
    {
      title: "Company Name",
      dataIndex: ["company", "companyName"],
      key: "companyName",
      filterDropdown: ({ setSelectedKeys, confirm, clearFilters }) => (
        <div style={{ padding: 8 }}>
          {/* Search input for filtering the dropdown */}
          <Input
            value={searchInputValue}
            placeholder="Search Company"
            onChange={handleSearch} // Update the search term
            style={{ width: 188, marginBottom: 8 }}
          />
          <div className="flex flex-col items-start">
            {/* Display filtered company names as buttons */}
            {isFetching ? (
              <div className="flex justify-center items-center w-full py-5">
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
              companyData?.map((company) => (
                <Button
                  className="!text-[#19363D]"
                  key={company?.companyName}
                  type="link"
                  onClick={() => {
                    setSelectedKeys([company?.companyName]); // Set selected filter value
                    setSearchText(company?.companyName); // Update the selected company filter
                    setCompany(company?._id); // Update the selected company filter
                    setSearchInputValue(company?.companyName);
                    confirm(); // Apply the filter
                  }}
                >
                  {company?.companyName}
                </Button>
              ))
            )}
          </div>
          <Space style={{ marginTop: 8 }}>
            <Button
              type="link"
              onClick={() => {
                clearFilters && clearFilters(); // Clear the filter
                setSelectedKeys([]);
                setSearchText(""); // Clear the search input field
                setCompany(""); // Clear the selected company filter
                setSearchInputValue(""); // Clear the selected company filter
                confirm();
              }}
            >
              Reset
            </Button>
            <Button type="link" onClick={() => confirm && confirm()}>
              OK
            </Button>
          </Space>
        </div>
      ),
      filters: companyData?.map((companyName) => ({
        text: companyName,
        value: companyName,
      })),
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <>
          <Space size="middle">
            {/* View Details Tooltip */}
            <Tooltip placement="right" title="View Details">
              <Button
                className="!p-0"
                style={{
                  background: "#FFFFFF",
                  border: "none",
                  color: "#222222",
                }}
                onClick={() => showViewCarerModal(record)}
              >
                <GoEye style={{ fontSize: "24px" }} />
              </Button>
            </Tooltip>
          </Space>
        </>
      ),
    },
  ];

  return (
    <div>
      <Table
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={
          total > 0
            ? {
                current: page,
                onChange: (page) => setPage(page),
                showSizeChanger: false,
                total,
                pageSize: limit,
              }
            : false
        }
        rowKey="email"
        scroll={{ x: true }}
      />
    </div>
  );
};

export default AllCarerTable;
