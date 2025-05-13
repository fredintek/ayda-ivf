"use client";
import React from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ConfigProvider, Popconfirm, Table } from "antd";
import Link from "next/link";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";

type Props = {};

const sectionData = [
  {
    key: "1",
    title: "Introduction",
    description:
      "A brief overview of the clinic's history and services provided.",
  },
  {
    key: "2",
    title: "Meet the Founder",
    description:
      "An insight into Tanyel Felek's background, experience, and achievements in embryology.",
  },
  {
    key: "3",
    title: "Success Stories",
    description:
      "Testimonials and stories from couples who achieved their dream with Ayda IVF.",
  },
  {
    key: "4",
    title: "Our Mission",
    description:
      "To provide compassionate and effective fertility care with world-class standards.",
  },
];

const truncateText = (text: string, maxLength: number = 100) => {
  if (!text) return "";
  return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
};

const page = (props: Props) => {
  const t = useTranslations();

  const sectionColumn = [
    {
      title: t("TITLE"),
      dataIndex: "title",
      key: "title",
      render: (text: any, record: any) => {
        return <>{text || "-"}</>;
      },
    },
    {
      title: t("DESCRIPTION"),
      dataIndex: "description",
      key: "description",
      render: (text: any, record: any) => {
        return <>{truncateText(text) || "-"}</>;
      },
    },
    {
      title: t("ACTION"),
      key: "action",
      render: (text: any, record: any) => {
        return (
          <div className="flex items-center gap-4">
            <Link
              href="parent/edit-data"
              className="cursor-pointer hover:text-ayda-pink-dark"
            >
              <EditOutlined />
            </Link>
            <Popconfirm
              title={t("ARE_YOU_SURE")}
              onConfirm={() => console.log("hello")}
            >
              <motion.div
                whileTap={{ scale: 0.9 }}
                className="cursor-pointer hover:text-ayda-pink-dark"
              >
                <DeleteOutlined />
              </motion.div>
            </Popconfirm>
          </div>
        );
      },
    },
  ];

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
          <p className="mb-2 capitalize text-lg md:text-xl font-bold text-center">
            PAGE NAME
          </p>
          <div className="flex items-center gap-4 mb-4">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              className="bg-ayda-pink-dark hover:bg-transparent transition-colors duration-300 ease-in h-[39.6px] text-white hover:text-ayda-pink-dark border border-ayda-pink-dark py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 mt-4"
            >
              <p className="font-medium">
                {t("EDIT_PAGE", { name: "PAGE NAME" })}
              </p>
            </motion.button>

            {/* add default section or faq section or treatment section */}
            <Link
              href="parent/add-data"
              className="bg-gray-400 hover:bg-transparent border border-gray-400 transition-colors duration-300 ease-in h-[39.6px] text-white hover:text-gray-400 py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 mt-4"
            >
              <p className="font-medium">{t("ADD_DATA")}</p>
            </Link>
          </div>

          {/* SECTIONS */}
          <Table columns={sectionColumn} dataSource={sectionData} />
        </section>
      </ConfigProvider>
    </div>
  );
};

export default page;
