import { Rate, Space, Table, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import { RiDeleteBin6Line } from "react-icons/ri";
import { getImageUrl } from "../../../helpers/config/envConfig";
import dayjs from "dayjs";

const AdminFeedbackTable = ({
  data,
  loading,
  showViewFeedbackModal,
  showRemoveModal,
  page,
  setPage,
  setRole,
  total,
  limit,
}) => {
  const imageApiUrl = getImageUrl();
  const columns = [
    {
      title: "#SI",
      dataIndex: "id",
      key: "id",
      render: (_, __, index) => index + 1,
    },
    {
      title: " Name",
      dataIndex: ["sender", "fullName"],
      key: "name",
      render: (text, record) => (
        <div className="flex items-center gap-2">
          <img
            src={imageApiUrl + record?.sender?.image}
            alt={text}
            className="w-8 h-8 rounded-full"
          />
          <p>{text?.length > 20 ? text.slice(0, 20) + "..." : text}</p>
        </div>
      ),
    },

    {
      title: "Email",
      dataIndex: ["sender", "email"],
      key: "email",
    },
    {
      title: "Role",
      dataIndex: ["sender", "role"],
      key: "role",
      filters: [
        { text: "Company", value: "company" },
        { text: "Service User", value: "user" },
      ],
      filterMultiple: false,
    },
    {
      title: "Date",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (text) => <p>{dayjs(text).format("MM-DD-YYYY")}</p>,
    },
    {
      title: "Rating",
      dataIndex: "rating",
      key: "rating",
      render: (text) => (
        <Rate
          disabled
          defaultValue={text}
          className="!text-base text-secondary-color"
          allowHalf
        />
      ),
    },
    {
      title: "Positive Review",
      dataIndex: "comment",
      key: "comment",
      render: (text) => (
        <p>{text?.length > 20 ? text.slice(0, 20) + "..." : text}</p>
      ), // Corrected rendering of description with slicing
    },
    {
      title: "Improvement Review",
      dataIndex: "secondComment",
      key: "secondComment",
      render: (text) => (
        <p>{text?.length > 20 ? text.slice(0, 20) + "..." : text}</p>
      ), // Corrected rendering of description with slicing
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <>
          <Space size="middle">
            {/* View Details Tooltip */}
            <Tooltip placement="right" title="View Details">
              <button
                className="!p-0"
                style={{
                  background: "#FFFFFF",
                  border: "none",
                  color: "#222222",
                }}
                onClick={() => showViewFeedbackModal(record)}
              >
                <GoEye style={{ fontSize: "24px" }} />
              </button>
            </Tooltip>

            {/* Block User Tooltip */}
            <Tooltip placement="left" title="Remove This Report">
              <button
                className="!p-0"
                style={{
                  background: "#FFFFFF",
                  border: "none",
                  color: "#F5382C",
                }}
                onClick={() => showRemoveModal(record)}
              >
                <RiDeleteBin6Line style={{ fontSize: "24px" }} />
              </button>
            </Tooltip>
          </Space>
        </>
      ),
    },
  ];

  // eslint-disable-next-line no-unused-vars
  const handleTableChange = (pagination, filters, sorter) => {
    if (filters?.role) {
      setRole(filters?.role[0] || "");
    } else {
      setRole("");
    }
  };
  return (
    <div>
      <Table
        columns={columns}
        dataSource={data}
        loading={loading}
        onChange={handleTableChange}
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

export default AdminFeedbackTable;
