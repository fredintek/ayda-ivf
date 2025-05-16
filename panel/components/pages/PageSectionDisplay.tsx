"use client";
import { Page } from "@/constants/enums";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Popconfirm, Table, TableColumnsType } from "antd";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import React, { useEffect } from "react";
import { Link } from "@/i18n/navigation";
import { useDeleteMutation } from "@/redux/api/sectionApiSlice";
import toast from "react-hot-toast";
import { getErrorMessage } from "@/utils/helpers";

type Props = {
  data: any;
  getPageBySlugFn: any;
};

const PageSectionDisplay = ({ data, getPageBySlugFn }: Props) => {
  const t = useTranslations();
  const locale = useLocale();

  const [
    deleteSectionFn,
    {
      isLoading: deleteSectionIsLoading,
      isSuccess: deleteSectionIsSuccess,
      isError: deleteSectionIsError,
      error: deleteSectionError,
    },
  ] = useDeleteMutation();

  const handleDeleteSection = async (pageId: number) => {
    try {
      await deleteSectionFn(pageId).unwrap();
    } catch (error) {
      console.error(error);
    }
  };

  // ================= TABLE CONFIGURATIONS STARTS HERE =========================
  const tableData: Page[] = data?.sections?.map((data: any) => ({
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

  const column: TableColumnsType<Page> = [
    {
      title: t("TITLE"),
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
            <Link
              href={`edit/section/${Number(record?.key)}`}
              className="w-6 h-6 border border-gray-300 rounded-md flex justify-center items-center hover:text-inherit"
            >
              <EditOutlined />
            </Link>

            <Popconfirm
              title={t("ARE_YOU_SURE")}
              onConfirm={() => handleDeleteSection(Number(record?.key))}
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
  // ================= TABLE CONFIGURATIONS ENDS HERE =========================

  useEffect(() => {
    if (deleteSectionIsSuccess) {
      toast.success(t("DELETED_SUCCESSFULLY"));
      getPageBySlugFn(data?.slug);
    }

    if (deleteSectionIsError) {
      const error = deleteSectionError as any;
      toast.error(getErrorMessage(error));
    }
  }, [deleteSectionIsError, deleteSectionIsSuccess, deleteSectionError]);

  return (
    <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
      <p className="mb-3 font-bold capitalize text-lg md:text-xl text-center">
        {t("SECTIONS")}
      </p>

      <Table
        columns={column}
        dataSource={tableData || []}
        pagination={{
          defaultPageSize: 10,
        }}
        loading={deleteSectionIsLoading}
      />
    </section>
  );
};

export default PageSectionDisplay;
