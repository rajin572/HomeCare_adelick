/* eslint-disable react/prop-types */
import { Button, Space, Table, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import { getImageUrl } from "../../../helpers/config/envConfig";
import { MdBlock } from "react-icons/md";
import { CgUnblock } from "react-icons/cg";

const AllCompanyTable = ({
  data,
  loading,
  showCompanyViewModal,
  showCompanyBlockModal,
  showCompanyUnBlockModal,
  page,
  setPage,
  total,
  limit,
}) => {
  const imageApiUrl = getImageUrl();

  const columns = [
    {
      title: "#SI",
      render: (_, __, index) => index + 1,
      key: "id",
      responsive: ["md"],
    },
    {
      title: "Company Name",
      dataIndex: "companyName",
      key: "companyName",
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
      title: "Action",
      key: "action",
      render: (_, record) => (
        <>
          <Space size="middle">
            {/* View Details Tooltip */}
            <Tooltip placement="right" title="View Details">
              <Button
                className="!p-0 !bg-transparent"
                style={{
                  border: "none",
                  color: "#19363d",
                }}
                onClick={() => showCompanyViewModal(record)}
              >
                <GoEye style={{ fontSize: "24px" }} />
              </Button>
            </Tooltip>

            {record?.isBanned ? (
              <Tooltip placement="left" title="Block this User">
                <Button
                  className="!p-0 !bg-transparent"
                  style={{
                    border: "none",
                    color: "#333333",
                  }}
                  onClick={() => showCompanyUnBlockModal(record)}
                >
                  <CgUnblock style={{ fontSize: "24px" }} />
                </Button>
              </Tooltip>
            ) : (
              <Tooltip placement="left" title="Block this User">
                <Button
                  className="!p-0 !bg-transparent"
                  style={{
                    border: "none",
                    color: "#F5382C",
                  }}
                  onClick={() => showCompanyBlockModal(record)}
                >
                  <MdBlock style={{ fontSize: "24px" }} />
                </Button>
              </Tooltip>
            )}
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

export default AllCompanyTable;
