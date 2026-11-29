/* eslint-disable react/prop-types */
import { Button, Space, Table, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import { RiDeleteBin6Line } from "react-icons/ri";
import { getImageUrl } from "../../../helpers/config/envConfig";
import dayjs from "dayjs";

const CompanyReportTable = ({
  data,
  loading,
  showViewModal,
  showRemoveModal,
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
      dataIndex: ["sender", "fullName"],
      key: ["sender", "fullName"],
      render: (text, record) => (
        <div className="flex items-center gap-2">
          <img
            src={imageUrl + record?.sender?.image}
            alt={text}
            className="w-8 h-8 rounded-full"
          />
          <p>{text}</p>
        </div>
      ),
    },
    {
      title: "Report Against",
      dataIndex: ["receiver", "fullName"],
      key: "reportAgainst",
      render: (text, record) => (
        <div className="flex items-center gap-2">
          <img
            src={imageUrl + record?.receiver?.image}
            alt={text}
            className="w-8 h-8 rounded-full"
          />
          <p>{text}</p>
        </div>
      ), // Access the name property from the reportAgainst object
    },
    {
      title: "Date",
      dataIndex: "createdAt",
      render: (text) => <p>{dayjs(text).format("MM-DD-YYYY")}</p>,
      key: "date",
    },
    {
      title: "User Type",
      dataIndex: ["receiver", "role"],
      key: "userType",
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      render: (text) => <p>{text?.slice(0, 20)}...</p>, // Corrected rendering of description with slicing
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
            <Tooltip placement="left" title="Remove This Report">
              <Button
                className="!p-0"
                style={{
                  background: "#FFFFFF",
                  border: "none",
                  color: "#F5382C",
                }}
                onClick={() => showRemoveModal(record)}
              >
                <RiDeleteBin6Line style={{ fontSize: "24px" }} />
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
        rowKey="date"
        scroll={{ x: true }}
      />
    </div>
  );
};

export default CompanyReportTable;
