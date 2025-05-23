"use client";
import CustomFormRequiredMark from "@/components/CustomFormRequiredMark";
import { DeleteOutlined, UploadOutlined } from "@ant-design/icons";
import { Form, Input, Popconfirm, Upload } from "antd";
import { useLocale, useTranslations } from "next-intl";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import Richtext from "@/components/richtext/Richtext";
import Image from "next/image";
import { useUpdateWelcomeMutation } from "@/redux/api/homeApiSlice";
import toast from "react-hot-toast";
import { PageTypeEnum } from "@/constants/enums";
import { getErrorMessage } from "@/utils/helpers";

type Props = {
  defaultData: any;
  getPageByTypeFn: any;
};

const Welcome = ({ defaultData, getPageByTypeFn }: Props) => {
  const t = useTranslations();
  const [form] = Form.useForm();
  const locale = useLocale();

  const [
    updateWelcomeFn,
    {
      isLoading: updateWelcomeIsLoading,
      isSuccess: updateWelcomeIsSuccess,
      isError: updateWelcomeIsError,
      error: updateWelcomeError,
    },
  ] = useUpdateWelcomeMutation();

  const handleSubmit = async (values: any) => {
    try {
      const formData = new FormData();

      formData.append("welcomeFullName", values.welcomeFullName);
      formData.append(
        "welcomeOccupation",
        JSON.stringify(values.welcomeOccupation)
      );
      formData.append(
        "welcomeDescription",
        JSON.stringify(values.welcomeDescription)
      );

      // Images (optional)
      const editedImages =
        values.image &&
        values.image.length > 0 &&
        values.image.filter((obj: any) => obj.originFileObj);

      if (editedImages && editedImages.length > 0) {
        editedImages.forEach((fileObj: any, index: number) => {
          formData.append("welcomeImage", fileObj.originFileObj);
        });
      }

      // Log for debugging
      // for (const [key, value] of formData.entries()) {
      //   console.log(`${key}:`, value);
      // }
      await updateWelcomeFn(formData).unwrap();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (updateWelcomeIsSuccess) {
      toast.success(t("UPDATED_SUCCESSFULLY"));
      getPageByTypeFn(PageTypeEnum.HOME);
      form.resetFields(["image"]);
    }

    if (updateWelcomeIsError) {
      const error = updateWelcomeError as any;
      toast.error(getErrorMessage(error));
    }
  }, [updateWelcomeIsError, updateWelcomeIsSuccess, updateWelcomeError]);

  useEffect(() => {
    if (defaultData) {
      form.setFieldsValue({
        welcomeFullName: defaultData?.welcomeFullName,
        welcomeOccupation: {
          [locale]: defaultData?.welcomeOccupation[locale],
        },
        welcomeDescription: {
          [locale]: defaultData?.welcomeDescription[locale],
        },
      });
    }
  }, [form, defaultData]);

  return (
    <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
      <p className="mb-3 font-bold capitalize text-lg md:text-xl">
        {t("WELCOME_SECTION")}
      </p>

      {/* welcome form */}
      <div className="w-full max-w-[900px] mt-4">
        <Form
          onFinish={handleSubmit}
          requiredMark={(label, info) => (
            <CustomFormRequiredMark label={label} info={info} />
          )}
          form={form}
          layout="vertical"
        >
          {/* name */}
          <Form.Item
            name="welcomeFullName"
            label={t("FULLNAME")}
            rules={[
              {
                required: true,
                message: `${t("FIELD_IS_REQUIRED", { name: t("FULLNAME") })}`,
              },
            ]}
          >
            <Input
              placeholder={t("PLACEHOLDER_PREFIX", { name: t("FULLNAME") })}
              size="large"
            />
          </Form.Item>

          {/* occupation */}
          <Form.Item
            name={["welcomeOccupation", locale]}
            label={t("OCCUPATION")}
            rules={[
              {
                required: true,
                message: `${t("FIELD_IS_REQUIRED", { name: t("OCCUPATION") })}`,
              },
            ]}
          >
            <Input
              placeholder={t("PLACEHOLDER_PREFIX", { name: t("OCCUPATION") })}
              size="large"
            />
          </Form.Item>

          {/* welcome text */}
          <Form.Item
            name={["welcomeDescription", locale]}
            label={t("DESCRIPTION")}
            rules={[
              {
                required: true,
                message: `${t("FIELD_IS_REQUIRED", {
                  name: t("DESCRIPTION"),
                })}`,
              },
            ]}
            valuePropName="value"
            getValueFromEvent={(value) => value}
          >
            <Richtext
              id="welcome-text"
              placeholder={t("PLACEHOLDER_PREFIX", {
                name: t("DESCRIPTION"),
              })}
            />
          </Form.Item>

          {/* Welcome Image */}
          <div>
            {/* uploaded image */}
            <div className="relative h-[150px] lg:h-[200px] aspect-square shadow-card-1 bg-gray-300 mb-2">
              <Image
                src={`${process.env.NEXT_PUBLIC_API_UPLOADS}${defaultData?.welcomeImages[0]}`}
                alt="hero-image"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="w-full h-full object-fill"
                unoptimized
              />
              {/* <Popconfirm
                title={t("ARE_YOU_SURE")}
                onConfirm={() => console.log("hello")}
              >
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className="absolute top-2 right-2 text-ayda-pink-dark cursor-pointer w-fit h-fit"
                >
                  <DeleteOutlined />
                </motion.div>
              </Popconfirm> */}
            </div>
            <Form.Item
              name="image"
              label={t("IMAGE")}
              valuePropName="fileList"
              getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
            >
              <Upload listType="picture" beforeUpload={() => false} multiple>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  className="bg-transparent border hover:border-ayda-pink-dark text-ayda-gray-dark hover:text-ayda-pink-dark transition-colors duration-300 ease-in h-[39.6px] py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2"
                >
                  <UploadOutlined />
                  <p className="font-medium">{t("CLICK_TO_UPLOAD")}</p>
                </motion.button>
              </Upload>
            </Form.Item>
          </div>

          <motion.button
            type="button"
            onClick={() => form.submit()}
            whileTap={{ scale: 0.9 }}
            className="bg-ayda-pink-dark hover:bg-ayda-blue transition-colors duration-300 ease-in h-[39.6px] text-white py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 mt-4 w-full"
          >
            {updateWelcomeIsLoading && (
              <div className="animate-spin border-t-2 border-white border-solid rounded-full w-4 h-4" />
            )}
            <p className="font-medium">{t("SAVE_CHANGES")}</p>
          </motion.button>
        </Form>
      </div>
    </section>
  );
};

export default Welcome;
