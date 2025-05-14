import { Page } from "@/constants/enums";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Popconfirm, Table, TableColumnsType } from "antd";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import React from "react";
import { Link } from "@/i18n/navigation";

type Props = {
  data: any;
};

const PageSectionDisplay = ({ data }: Props) => {
  const t = useTranslations();
  const locale = useLocale();
  console.log("data sections", data?.sections);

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

            <Popconfirm title={t("ARE_YOU_SURE")}>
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

  return (
    <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
      <p className="mb-3 font-bold capitalize text-lg md:text-xl text-center">
        {t("SECTIONS")}
      </p>

      <Table columns={column} dataSource={tableData || []} pagination={false} />
    </section>
  );
};

export default PageSectionDisplay;
