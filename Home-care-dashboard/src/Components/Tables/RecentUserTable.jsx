/* eslint-disable react/prop-types */
import { ConfigProvider, Table } from "antd";
import dayjs from "dayjs";

const columns = [
  {
    title: "#SI",
    dataIndex: "id",
    key: "id",
    render: (_, __, index) => index + 1,
    responsive: ["md"],
  },
  {
    title: "Full Name",
    dataIndex: "fullName",
    key: "fullName",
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
    title: "Joining Date",
    dataIndex: "createdAt",
    key: "createdAt",
    render: (text) => <p>{dayjs(text).format("MM-DD-YYYY")}</p>,
  },
  {
    title: "User Type",
    dataIndex: "role",
    key: "role",
  },
];

const RecentUserTable = ({ data, loading }) => {
  return (
    <ConfigProvider
      theme={{
        components: {
          Table: {
            headerBg: "#19363D",
            colorBgContainer: "#FDFDFD",
            colorText: "#0C0C0C",
            borderColor: "#DFE1E3",
            headerColor: "#FDFDFD",
            fontSize: 18,
            footerColor: "#FDFDFD",
            colorIcon: "#FDFDFD",
            colorIconHover: "#FDFDFD",
            colorLinkActive: "#FDFDFD",
            headerSplitColor: "#0C0C0C",
          },
        },
      }}
    >
      <Table
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={false}
        scroll={{ x: true }}
        style={{ boxShadow: "0px 0px 5px 1px #00000040" }}
        rowKey={"email"}
      />
    </ConfigProvider>
  );
};

export default RecentUserTable;
