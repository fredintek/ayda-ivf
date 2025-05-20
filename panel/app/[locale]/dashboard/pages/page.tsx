"use client";
import { ConfigProvider, Popconfirm, Table, TableColumnsType } from "antd";
import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import {
  DeleteOutlined,
  DownOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  RightOutlined,
} from "@ant-design/icons";
import {
  useDeletePageMutation,
  useGetBasePagesQuery,
} from "@/redux/api/pagesApiSlice";
import AddPageForm from "@/components/modals/AddPageForm";
import { Page, PageTypeEnum } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import EditPageForm from "@/components/modals/EditPageForm";
import toast from "react-hot-toast";
import { getErrorMessage } from "@/utils/helpers";

type Props = {};

const page = (props: Props) => {
  const t = useTranslations();
  const locale = useLocale();

  const [isAddPageFormOpen, setIsAddPageFormOpen] = useState<boolean>(false);
  const [isEditFormOpen, setIsEditFormOpen] = useState<boolean>(false);
  const [formRecord, setFormRecord] = useState<Page | null>(null);
  const [expandedRowKeys, setExpandedRowKeys] = useState<string[]>([]);

  const {
    data: basePageData,
    isLoading: basePageIsLoading,
    refetch: basePageRefetchFn,
  } = useGetBasePagesQuery(undefined, {
    refetchOnFocus: true,
  });

  const [
    deletePageFn,
    {
      isLoading: deletePageIsLoading,
      isSuccess: deletePageIsSuccess,
      isError: deletePageIsError,
      error: deletePageError,
    },
  ] = useDeletePageMutation();

  const handleDeletePage = async (pageId: number) => {
    try {
      await deletePageFn(pageId).unwrap();
    } catch (error) {
      console.error(error);
    }
  };

  // ================= TABLE CONFIGURATIONS STARTS HERE =========================
  const data: Page[] = useMemo(() => {
    return basePageData?.data?.map((data: any) => ({
      key: `${data?.id}`,
      title: data?.title[locale],
      type: data?.type,
      slug: data.slug,
      subPages: data?.subPages
        ? data?.subPages?.map((subData: any) => ({
            key: `${subData?.id}`,
            title: subData?.title[locale],
            type: subData?.type,
            slug: subData.slug,
          }))
        : null,
    }));
  }, [basePageData]);

  const baseColumns: TableColumnsType<Page> = [
    {
      title: t("PAGE_TITLE"),
      dataIndex: "title",
      key: "title",
      width: "75%",
    },
    {
      title: t("ACTION"),
      key: "actions",
      width: "25%",
      render: (_, record) => {
        return (
          <div className="flex items-center gap-2">
            {record.type === PageTypeEnum.HOME ? (
              <Link
                href="pages/home"
                className="w-6 h-6 border border-gray-300 rounded-md flex justify-center items-center hover:text-inherit"
              >
                <EditOutlined />
              </Link>
            ) : record?.subPages && record?.subPages?.length > 0 ? (
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setIsEditFormOpen(true);
                  setFormRecord(record);
                }}
                className="w-6 h-6 border border-gray-300 rounded-md flex justify-center items-center"
              >
                <EditOutlined />
              </motion.button>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href={`pages/${record?.slug}/add`}
                  className="w-6 h-6 border border-gray-300 rounded-md flex justify-center items-center hover:text-inherit"
                >
                  <PlusOutlined />
                </Link>
                <Link
                  href={`pages/${record?.slug}/edit`}
                  className="w-6 h-6 border border-gray-300 rounded-md flex justify-center items-center hover:text-inherit"
                >
                  <EyeOutlined />
                </Link>
              </div>
            )}

            <Popconfirm
              title={t("ARE_YOU_SURE")}
              onConfirm={() => handleDeletePage(Number(record?.key))}
            >
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="w-6 h-6 border border-red-500 rounded-md flex justify-center items-center"
              >
                <DeleteOutlined className="text-red-500" />
              </motion.button>
            </Popconfirm>
          </div>
        );
      },
    },
  ];

  const subpageColumns: TableColumnsType<Page> = [
    {
      dataIndex: "title",
      key: "title",
      width: "75%",
    },
    {
      key: "actions",
      width: "25%",
      render: (_, record) => (
        <div className="flex items-center gap-2">
          <Link
            href={`pages/${record?.slug}/add`}
            className="w-6 h-6 border border-gray-300 rounded-md flex justify-center items-center hover:text-inherit"
          >
            <PlusOutlined />
          </Link>

          <Link
            href={`pages/${record?.slug}/edit`}
            className="w-6 h-6 border border-gray-300 rounded-md flex justify-center items-center hover:text-inherit"
          >
            <EyeOutlined />
          </Link>

          <Popconfirm
            title={t("ARE_YOU_SURE")}
            onConfirm={() => handleDeletePage(Number(record?.key))}
          >
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-6 h-6 border border-red-500 rounded-md flex justify-center items-center"
            >
              <DeleteOutlined className="text-red-500" />
            </motion.button>
          </Popconfirm>
        </div>
      ),
    },
  ];
  // ================= TABLE CONFIGURATIONS ENDS HERE =========================

  useEffect(() => {
    if (deletePageIsSuccess) {
      toast.success(t("DELETED_SUCCESSFULLY"));
      basePageRefetchFn();
    }

    if (deletePageIsError) {
      const error = deletePageError as any;
      toast.error(getErrorMessage(error));
    }
  }, [deletePageIsError, deletePageIsSuccess, deletePageError]);

  useEffect(() => {
    if (data) {
      const targetArr = data
        ?.filter((item) => item?.subPages && item?.subPages?.length > 0)
        ?.map((obj) => obj.key);

      setExpandedRowKeys(targetArr);
    }
  }, [data]);

  return (
    <div className="min-h-full flex flex-col gap-5 md:gap-10">
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#f46197",
          },
          components: {
            Table: {
              headerColor: "#000",
              colorText: "#595959",
            },
          },
        }}
      >
        <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
          <div className="flex items-center justify-end gap-4 mb-4 mt-4">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsAddPageFormOpen(true)}
              className="bg-ayda-pink-dark hover:bg-transparent transition-colors duration-300 ease-in h-[39.6px] text-white hover:text-ayda-pink-dark border border-ayda-pink-dark py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2"
            >
              <p className="font-medium">{t("ADD_PAGE")}</p>
            </motion.button>
          </div>

          {/* PAGES */}
          <Table
            columns={baseColumns}
            dataSource={data}
            rowKey="key"
            pagination={false}
            loading={basePageIsLoading || deletePageIsLoading}
            expandable={{
              expandedRowKeys,
              onExpand: (expanded, record) => {
                const key = record.key;
                setExpandedRowKeys((prev) => {
                  if (expanded) {
                    // add key if it's not already in the list
                    return [...prev, key];
                  } else {
                    // remove key if it's being collapsed
                    return prev.filter((k) => k !== key);
                  }
                });
              },
              expandIcon: ({ expanded, onExpand, record }) =>
                record.subPages && record.subPages?.length > 0 ? (
                  expanded ? (
                    <DownOutlined onClick={(e) => onExpand(record, e)} />
                  ) : (
                    <RightOutlined onClick={(e) => onExpand(record, e)} />
                  )
                ) : null,
              expandedRowRender: (record) =>
                record.subPages && record.subPages?.length > 0 ? (
                  <Table
                    columns={subpageColumns}
                    dataSource={record.subPages}
                    rowKey="key"
                    pagination={false}
                    className="subPages"
                  />
                ) : null,
            }}
          />
        </section>

        <AddPageForm
          isFormOpen={isAddPageFormOpen}
          setIsFormOpen={setIsAddPageFormOpen}
          subPages={basePageData?.data?.filter(
            (item: any) =>
              item.type !== PageTypeEnum.HOME && item.type !== PageTypeEnum.FAQ
          )}
        />

        <EditPageForm
          setIsFormOpenActions={{
            record: formRecord,
            setIsFormOpen: setIsEditFormOpen,
            setRecord: setFormRecord,
          }}
          isFormOpen={isEditFormOpen}
        />
      </ConfigProvider>
    </div>
  );
};

export default page;
