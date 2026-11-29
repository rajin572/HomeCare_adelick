import { useState } from "react";
import {
  useAssignCarerMutation,
  useGetCarerListQuery,
} from "../../../redux/features/CompanyUsers/companyUsersApi";
import { Button, ConfigProvider, Input, Modal, Pagination, Rate } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { getImageUrl } from "../../../helpers/config/envConfig";
import { FiPlus } from "react-icons/fi";
import { FadeLoader } from "react-spinners";
import { toast } from "sonner";

const AssignCarerModal = ({
  isAddCarerModalVisible,
  handleCancel,
  currentRecord,
}) => {
  const imageUrl = getImageUrl();
  const [assignCarer] = useAssignCarerMutation();
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const limit = 12;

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

  const { data, isFetching } = useGetCarerListQuery(
    {
      page,
      limit,
      search: searchText,
      serviceuser: currentRecord?._id,
    },
    {
      skip: !currentRecord,
    }
  );

  const carerData = data?.data?.attributes?.carerList;
  const total = data?.data?.attributes?.pagination?.totalResults;

  const handleAssign = async (carerId) => {
    Modal.confirm({
      title: "Are you sure you want to assign this carer?",
      okText: "Yes, assign",
      cancelText: "Cancel",
      okButtonProps: {
        style: {
          backgroundColor: "#19363D",
          borderColor: "#19363D",
          color: "white",
        },
      },
      onOk: async () => {
        const data = {
          serviceUser: currentRecord?._id,
          carer: carerId,
        };

        const toastId = toast.loading("Assigning Carer...");
        try {
          const res = await assignCarer(data).unwrap();
          toast.success(res.message, {
            id: toastId,
            duration: 2000,
          });
          handleCancel();
          setPage(1);
        } catch (error) {
          toast.error(error?.data?.message, {
            id: toastId,
            duration: 2000,
          });
        }
      },
    });
  };
  return (
    <ConfigProvider
      theme={{
        components: {
          Modal: {
            contentBg: "#E8EBEC",
            headerBg: "#E8EBEC",
          },
        },
      }}
    >
      <Modal
        open={isAddCarerModalVisible}
        onCancel={handleCancel}
        footer={null}
        centered
        style={{ textAlign: "center" }}
        className="lg:!w-[700px]"
      >
        <div className=" mt-10 bg-primary-color">
          <div className="bg-secondary-color w-full p-4 rounded-tl-xl rounded-tr-xl">
            <div className=" flex items-center justify-between">
              <p className="text-3xl text-primary-color font-semibold">
                All Carers
              </p>
              <div className="flex gap-4 items-center">
                <ConfigProvider
                  theme={{ token: { colorTextPlaceholder: "#f3f3f3" } }}
                >
                  <Input
                    placeholder="Search carer..."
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

          {isFetching ? (
            <div className="h-[50vh] flex justify-center items-center">
              <FadeLoader color="#19363D" />
            </div>
          ) : (
            <div>
              <div className="overflow-y-scroll h-[50vh]">
                {carerData?.length > 0 ? (
                  carerData?.map((carer) => (
                    <div
                      key={carer._id}
                      className="flex justify-between items-center px-6 py-3 border-b border-b-primary-color"
                    >
                      <div className="flex items-center gap-2">
                        <img
                          src={imageUrl + carer?.image}
                          alt={carer?.fullName}
                          className="w-14 h-14 object-cover rounded-full"
                        />
                        <div className="flex flex-col items-start">
                          <p className="text-secondary-color text-lg font-semibold">
                            {carer?.fullName}
                          </p>
                          <Rate
                            disabled
                            allowHalf
                            className="text-sm text-secondary-color"
                            defaultValue={carer?.ratings}
                          />
                        </div>
                      </div>
                      <Button
                        onClick={() => handleAssign(carer?._id)}
                        className=" flex items-center gap-1 !bg-secondary-color !text-primary-color !border-none font-semibold rounded-full"
                      >
                        <FiPlus style={{ fontSize: "18px" }} />
                        <p>Add</p>
                      </Button>
                    </div>
                  ))
                ) : (
                  <div className="flex justify-center items-center h-full">
                    <p className="text-secondary-color text-lg font-semibold ">
                      No Carer Found
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
          <div className="bg-secondary-color/10 flex justify-center items-center px-3 py-5">
            <Pagination
              showSizeChanger={false}
              onChange={(page) => setPage(page)}
              pageSize={12}
              current={page}
              total={total}
            />
          </div>
        </div>
      </Modal>
    </ConfigProvider>
  );
};

export default AssignCarerModal;
