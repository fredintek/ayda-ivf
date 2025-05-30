"use client";
import React, { useEffect } from "react";
import { ConfigProvider, Form, Input, Select } from "antd";
import TextArea from "antd/es/input/TextArea";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useSendContactUsMutation } from "@/redux/api/mailApiSlice";
import toast from "react-hot-toast";
import { getErrorMessage } from "@/utils/helpers";
import LoadingSpinner from "@/components/LoadingSpinner";

type Props = {};

const CommunicationClient = (props: Props) => {
  const [form] = Form.useForm();
  const t = useTranslations();

  const [
    contactUsFn,
    {
      isLoading: contactUsIsLoading,
      isError: contactUsIsError,
      isSuccess: contactUsIsSuccess,
      error: contactUsError,
    },
  ] = useSendContactUsMutation();

  const handleSubmit = async (values: any) => {
    try {
      await contactUsFn(values).unwrap();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (contactUsIsSuccess) {
      toast.success(t("SENT_SUCCESSFULLY"));
      form.resetFields();
    }

    if (contactUsIsError) {
      const error = contactUsError as any;
      toast.error(getErrorMessage(error));
    }
  }, [contactUsIsSuccess, contactUsIsError, contactUsError]);

  return (
    <div className="">
      {/* elite big image */}
      <div
        style={{
          backgroundImage: `url('/images/elitebig.jpg')`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
        className="bg-red-400 w-full aspect-[16/7] md:aspect-[16/5] max-h-[400px]"
      ></div>

      {/* content */}
      <div className="container flex flex-col gap-5 py-5 md:py-10">
        <div>
          <p className="text-xs md:text-base text-ayda-pink-dark uppercase text-center font-medium">
            {t("BY_FILLING_FORM")}
          </p>
          <p className="text-ayda-black capitalize text-2xl md:text-4xl font-medium text-center">
            {t("YOU_CAN_CONTACT")}
          </p>
        </div>

        <ConfigProvider
          theme={{
            token: {
              colorPrimary: "#41d3f8",
              borderRadius: 6,
              colorBorder: "#cecece",
              colorTextPlaceholder: "#cecece",
              fontFamily: "lato",
            },
          }}
        >
          <Form
            form={form}
            onFinish={handleSubmit}
            layout="vertical"
            requiredMark={(
              label: React.ReactNode,
              { required }: { required: boolean }
            ) => (
              <>
                {label}
                {required && <span className="text-red-500 ml-[2px]">*</span>}
              </>
            )}
          >
            <div className="flex flex-col md:flex-row md:gap-4">
              <Form.Item
                name="name"
                label={
                  <p className="text-[14px] leading-5 text-[#474D66]">
                    {t("NAME_SURNAME")}
                  </p>
                }
                rules={[
                  {
                    required: true,
                    message: `${t("FIELD_IS_REQUIRED", {
                      name: t("NAME_SURNAME"),
                    })}`,
                  },
                ]}
                className="!flex-1"
              >
                <Input
                  placeholder={`${t("PLACEHOLDER_PREFIX", {
                    name: t("NAME_SURNAME"),
                  })}`}
                  className="!h-[48px] !rounded-md"
                />
              </Form.Item>

              <Form.Item
                name="email"
                className="!flex-1"
                label={
                  <p className="text-[14px] leading-5 text-[#474D66]">
                    {t("EMAIL")}
                  </p>
                }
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
                  placeholder={`${t("PLACEHOLDER_PREFIX", {
                    name: t("EMAIL"),
                  })}`}
                  className="!h-[48px] !rounded-md"
                />
              </Form.Item>
            </div>

            <Form.Item
              name="subject"
              label={
                <p className="text-[14px] leading-5 text-[#474D66]">
                  {t("SUBJECT")}
                </p>
              }
              rules={[
                {
                  required: true,
                  message: `${t("FIELD_IS_REQUIRED", {
                    name: t("SUBJECT"),
                  })}`,
                },
              ]}
            >
              <Select
                options={[
                  { label: t("GENERAL"), value: "general" },
                  { label: t("INFORMATION"), value: "information" },
                  { label: t("APPLICATION"), value: "application" },
                  { label: t("IVF"), value: "ivf" },
                ]}
                placeholder={`${t("PLEASE_CHOOSE_A_TOPIC")}`}
                className="!h-[48px] !rounded-md"
              />
            </Form.Item>

            <Form.Item
              name="message"
              label={
                <p className="text-[14px] leading-5 text-[#474D66]">
                  {t("MESSAGE")}
                </p>
              }
              rules={[
                {
                  required: true,
                  message: `${t("FIELD_IS_REQUIRED", {
                    name: t("MESSAGE"),
                  })}`,
                },
              ]}
            >
              <TextArea
                placeholder={`${t("PLACEHOLDER_PREFIX", {
                  name: t("MESSAGE"),
                })}`}
                className="!rounded-md"
                autoSize={{ minRows: 8, maxRows: 8 }}
              />
            </Form.Item>

            <motion.button
              onClick={() => form.submit()}
              whileTap={{ scale: 0.9 }}
              className="mx-auto bg-ayda-pink-dark px-5 md:px-8 py-2 md:py-4 rounded-full cursor-pointer lg:hover:bg-ayda-blue transition-colors duration-300 ease-in mt-4 md:mt-6 flex items-center justify-center gap-2"
            >
              <p className="text-sm md:text-base text-ayda-white capitalize font-medium">
                {t("MESSAGE")}
              </p>
              {contactUsIsLoading && <LoadingSpinner />}
            </motion.button>
          </Form>
        </ConfigProvider>
      </div>
    </div>
  );
};

export default CommunicationClient;
