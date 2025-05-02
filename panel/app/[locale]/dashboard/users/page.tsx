"use client";
import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import {
  ConfigProvider,
  Form,
  Input,
  Modal,
  Popconfirm,
  Select,
  Table,
} from "antd";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import CustomFormRequiredMark from "@/components/CustomFormRequiredMark";

type Props = {};

const roles = ["admin", "editor", "viewer"];
const names = [
  "Alice",
  "Bob",
  "Charlie",
  "Diana",
  "Eve",
  "Frank",
  "Grace",
  "Hank",
  "Ivy",
  "Jack",
  "Kara",
  "Liam",
  "Mona",
  "Ned",
  "Olivia",
  "Paul",
  "Quinn",
  "Rose",
  "Steve",
  "Tina",
  "Uma",
  "Victor",
  "Wendy",
  "Xander",
  "Yara",
  "Zane",
  "Ava",
  "Blake",
  "Cora",
  "Derek",
  "Elle",
  "Finn",
  "Gia",
  "Hugo",
  "Isla",
  "Jake",
  "Kian",
  "Lara",
  "Miles",
  "Nora",
  "Omar",
  "Pia",
  "Quentin",
  "Rhea",
  "Seth",
  "Tori",
  "Ugo",
  "Vera",
  "Wes",
  "Zoe",
];

const userData = Array.from({ length: 50 }, (_, i) => {
  const firstname = names[i];
  const lastname = Math.random() > 0.1 ? `${firstname}son` : "";
  const email = `${firstname.toLowerCase()}@example.com`;
  const role = roles[i % roles.length];

  return {
    key: (i + 1).toString(),
    email,
    firstname,
    lastname,
    role,
  };
});

const page = (props: Props) => {
  const t = useTranslations();
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [form] = Form.useForm();
  const [targetUser, setTargetUser] = useState<any | null>(null);

  const handleSubmit = (values: any) => {
    const cleanedValues = Object.fromEntries(
      Object.entries(values).filter(([_, value]) => value)
    );

    console.log("cleaned values", cleanedValues);
  };

  const userColumn = [
    {
      title: t("EMAIL"),
      dataIndex: "email",
      key: "email",
      render: (text: any, record: any) => {
        return <>{text || "-"}</>;
      },
    },
    {
      title: t("FIRST_NAME"),
      dataIndex: "firstname",
      key: "firstname",
      render: (text: any, record: any) => {
        return <>{text || "-"}</>;
      },
    },
    {
      title: t("LAST_NAME"),
      dataIndex: "lastname",
      key: "lastname",
      render: (text: any, record: any) => {
        return <>{text || "-"}</>;
      },
    },
    {
      title: t("ROLE"),
      dataIndex: "role",
      key: "role",
      render: (text: string) => text,
    },
    {
      title: t("ACTION"),
      key: "action",
      render: (text: any, record: any) => {
        return (
          <div className="flex items-center gap-4">
            <motion.div
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                setIsModalOpen(true);
                setTargetUser(record);
              }}
              className="cursor-pointer hover:text-ayda-pink-dark"
            >
              <EditOutlined />
            </motion.div>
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

  const roles = [
    {
      key: "admin",
      label: <p>{t("ADMIN")}</p>,
    },
    {
      key: "editor",
      label: <p>{t("EDITOR")}</p>,
    },
    {
      key: "viewer",
      label: <p>{t("VIEWER")}</p>,
    },
  ];

  useEffect(() => {
    if (targetUser) {
      form.setFieldsValue({
        email: targetUser.email,
        role: targetUser.role,
        firstname: targetUser.firstname,
        lastname: targetUser.lastname,
      });
    }
  }, [targetUser]);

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
        <section className="bg-white rounded-lg p-4 overflow-y-auto">
          <div className="my-2">
            <motion.button
              type="button"
              onClick={() => setIsModalOpen(true)}
              whileTap={{ scale: 0.9 }}
              className="bg-ayda-pink-dark hover:bg-ayda-blue transition-colors duration-300 ease-in h-[39.6px] text-white py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2"
            >
              <PlusOutlined />
              <p className="font-medium">{t("ADD_USER")}</p>
            </motion.button>
          </div>

          <Table columns={userColumn} dataSource={userData} />
        </section>

        {/* user modal */}
        <Modal
          onCancel={() => {
            setIsModalOpen(false);
            setTargetUser(null);
            form.resetFields();
          }}
          onClose={() => {
            setIsModalOpen(false);
            setTargetUser(null);
            form.resetFields();
          }}
          open={isModalOpen}
          footer={null}
        >
          <div className="flex flex-col">
            <p className="uppercase font-bold mb-4 text-lg md:text-xl">
              {t("ADD_USER")}
            </p>
            <Form
              requiredMark={(label, info) => (
                <CustomFormRequiredMark label={label} info={info} />
              )}
              onFinish={handleSubmit}
              layout="vertical"
              form={form}
            >
              {/* EMAIL */}
              {targetUser ? (
                <Form.Item label={t("EMAIL")}>
                  <Input
                    defaultValue={targetUser?.email}
                    disabled
                    size="large"
                    placeholder={t("PLACEHOLDER_PREFIX", { name: t("EMAIL") })}
                  />
                </Form.Item>
              ) : (
                <Form.Item
                  label={t("EMAIL")}
                  name="email"
                  rules={[
                    {
                      required: true,
                      message: `${t("FIELD_IS_REQUIRED", {
                        name: t("EMAIL"),
                      })}`,
                    },
                    {
                      type: "email",
                      message: `${t("PLACEHOLDER_PREFIX_VALIDATE", {
                        name: t("EMAIL"),
                      })}`,
                    },
                  ]}
                >
                  <Input
                    size="large"
                    placeholder={t("PLACEHOLDER_PREFIX", { name: t("EMAIL") })}
                  />
                </Form.Item>
              )}

              {/* ROLE */}
              <Form.Item
                label={t("ROLE")}
                name="role"
                rules={[
                  {
                    required: true,
                    message: `${t("FIELD_IS_REQUIRED", { name: t("ROLE") })}`,
                  },
                ]}
              >
                <Select
                  size="large"
                  placeholder={t("PLACEHOLDER_PREFIX", { name: t("ROLE") })}
                  allowClear
                  options={roles?.map((role) => ({
                    label: role.label,
                    value: role.key,
                  }))}
                />
              </Form.Item>

              {/* FIRSTNAME */}
              <Form.Item label={t("FIRST_NAME")} name="firstname">
                <Input
                  size="large"
                  placeholder={t("PLACEHOLDER_PREFIX", {
                    name: t("FIRST_NAME"),
                  })}
                />
              </Form.Item>

              {/* LASTNAME */}
              <Form.Item label={t("LAST_NAME")} name="lastname">
                <Input
                  size="large"
                  placeholder={t("PLACEHOLDER_PREFIX", {
                    name: t("LAST_NAME"),
                  })}
                />
              </Form.Item>
            </Form>
            <motion.button
              type="button"
              onClick={() => form.submit()}
              whileTap={{ scale: 0.9 }}
              className="bg-ayda-pink-dark hover:bg-ayda-blue transition-colors duration-300 ease-in h-[39.6px] text-white py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2"
            >
              {true && (
                <div className="animate-spin border-t-2 border-white border-solid rounded-full w-4 h-4" />
              )}

              <p className="font-medium">{t("ADD_USER")}</p>
            </motion.button>
          </div>
        </Modal>
      </ConfigProvider>
    </div>
  );
};

export default page;
