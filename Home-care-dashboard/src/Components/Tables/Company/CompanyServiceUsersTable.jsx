import { Button, Space, Table, Tooltip } from "antd";
import { getImageUrl } from "../../../helpers/config/envConfig";
import { CgUnblock } from "react-icons/cg";
import { MdBlock } from "react-icons/md";
import { FiPlus } from "react-icons/fi";
import { GoEye } from "react-icons/go";

const CompanyServiceUsersTable = ({
  data,
  loading,
  showViewModal,
  showBlockModal,
  showUnblockModal,
  showAddCarerModal,
  page,
  setPage,
  total,
  limit,
}) => {
  const imageUrl = getImageUrl();
  const columns = [
    {
      title: "#SI",
      dataIndex: "id",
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
            src={imageUrl + record?.image}
            alt={text}
            className="w-8 h-8 rounded-full object-cover"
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
                className="!p-0"
                style={{
                  background: "#FFFFFF",
                  border: "none",
                  color: "#222222",
                }}
                onClick={() => showViewModal(record)}
              >
                <GoEye style={{ fontSize: "24px" }} />
              </Button>
            </Tooltip>

            {/* Block User Tooltip */}
            {record?.isBanned ? (
              <Tooltip placement="left" title="Block this User">
                <Button
                  className="!p-0 !bg-transparent"
                  style={{
                    border: "none",
                    color: "#333333",
                  }}
                  onClick={() => showUnblockModal(record)}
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
                  onClick={() => showBlockModal(record)}
                >
                  <MdBlock style={{ fontSize: "24px" }} />
                </Button>
              </Tooltip>
            )}
            <Tooltip placement="right" title="Add Carer">
              <Button
                className=" flex gap-1 items-center !bg-secondary-color !text-primary-color !border-none rounded-full"
                onClick={() => showAddCarerModal(record)}
              >
                <FiPlus style={{ fontSize: "18px" }} />
                <p>Add Carer</p>
              </Button>
            </Tooltip>
          </Space>
        </>
      ),
      responsive: ["md"],
      align: "center",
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

export default CompanyServiceUsersTable;
