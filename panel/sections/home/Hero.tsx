"use client";
import { DeleteOutlined, UploadOutlined } from "@ant-design/icons";
import { Form, Input, Popconfirm, Upload } from "antd";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import CustomFormRequiredMark from "@/components/CustomFormRequiredMark";
import {
  useRemoveHeroFilesMutation,
  useUpdateHeroMutation,
} from "@/redux/api/homeApiSlice";
import toast from "react-hot-toast";
import { getErrorMessage } from "@/utils/helpers";
import Image from "next/image";
import { PageTypeEnum } from "@/constants/enums";

type Props = {
  defaultData: any;
  getPageByTypeFn: any;
};

const Hero = ({ defaultData, getPageByTypeFn }: Props) => {
  const t = useTranslations();
  const [form] = Form.useForm();
  const locale = useLocale();

  const [
    updateHeroFn,
    {
      isLoading: updateHeroIsLoading,
      isSuccess: updateHeroIsSuccess,
      isError: updateHeroIsError,
      error: updateHeroError,
    },
  ] = useUpdateHeroMutation();

  const [
    removeHeroFilesFn,
    {
      isLoading: removeHeroFilesIsLoading,
      isSuccess: removeHeroFilesIsSuccess,
      isError: removeHeroFilesIsError,
      error: removeHeroFilesError,
    },
  ] = useRemoveHeroFilesMutation();

  const handleSubmit = async (values: any) => {
    try {
      const formData = new FormData();

      formData.append("title", JSON.stringify(values.title));

      formData.append("shortText", JSON.stringify(values.shortText));
      formData.append("weekdayHours", JSON.stringify(values.weekdayHours));

      if (
        values.weekendHours &&
        Object.values(values.weekendHours).some(Boolean)
      ) {
        formData.append("weekendHours", JSON.stringify(values.weekendHours));
      }

      // HeroImage (optional)
      if (values.heroImage && values.heroImage.length > 0) {
        values.heroImage.forEach((fileObj: any, index: number) => {
          formData.append("heroImage", fileObj.originFileObj);
        });
      }

      // Log for debugging
      for (const [key, value] of formData.entries()) {
        console.log(`${key}:`, value);
      }

      await updateHeroFn(formData).unwrap();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteHeroFiles = async (files: string | string[]) => {
    try {
      await removeHeroFilesFn({ files }).unwrap();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (updateHeroIsSuccess) {
      toast.success(t("UPDATED_SUCCESSFULLY"));
      getPageByTypeFn(PageTypeEnum.HOME);
      form.resetFields(["heroImage"]);
    }

    if (updateHeroIsError) {
      const error = updateHeroError as any;
      toast.error(getErrorMessage(error));
    }
  }, [updateHeroIsError, updateHeroIsSuccess, updateHeroError]);

  useEffect(() => {
    if (removeHeroFilesIsSuccess) {
      toast.success(t("DELETED_SUCCESSFULLY"));
      getPageByTypeFn(PageTypeEnum.HOME);
      form.resetFields(["heroImage"]);
    }

    if (removeHeroFilesIsError) {
      const error = removeHeroFilesError as any;
      toast.error(getErrorMessage(error));
    }
  }, [removeHeroFilesIsError, removeHeroFilesIsSuccess, removeHeroFilesError]);

  useEffect(() => {
    if (defaultData) {
      form.setFieldsValue({
        title: {
          [locale]: defaultData?.title[locale],
        },
        shortText: {
          [locale]: defaultData?.shortText[locale],
        },
        weekdayHours: {
          [locale]: defaultData?.weekdayHours[locale],
        },
      });

      if (Object.keys(defaultData?.weekendHours).length > 0) {
        form.setFieldsValue({
          weekendHours: {
            [locale]: defaultData?.weekendHours[locale],
          },
        });
      }
    }
  }, [form, defaultData]);

  return (
    <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
      <p className="mb-3 font-bold capitalize text-lg md:text-xl">
        {t("HERO_SECTION")}
      </p>
      {/* uploaded images */}
      <div className="overflow-x-auto p-2">
        <div className="flex gap-6">
          {defaultData?.hero.map((img: string, idx: number) => (
            <div
              key={idx}
              className="relative h-[200px] lg:h-[250px] aspect-square shadow-card-1 bg-gray-300"
            >
              <Image
                unoptimized
                src={`${process.env.NEXT_PUBLIC_API_UPLOADS}${img}`}
                alt="hero-image"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="w-full h-full object-cover"
              />
              <Popconfirm
                title={t("ARE_YOU_SURE")}
                onConfirm={() => handleDeleteHeroFiles(img)}
              >
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className="absolute top-2 right-2 text-ayda-pink-dark cursor-pointer w-fit h-fit"
                >
                  <DeleteOutlined />
                </motion.div>
              </Popconfirm>
            </div>
          ))}
        </div>
      </div>

      {/* hero form */}
      <div className="w-full max-w-[900px] mt-4">
        <Form
          onFinish={handleSubmit}
          requiredMark={(label, info) => (
            <CustomFormRequiredMark label={label} info={info} />
          )}
          form={form}
          layout="vertical"
        >
          {/* Hero Title */}
          <Form.Item
            name={["title", locale]}
            label={t("TITLE")}
            rules={[
              {
                required: true,
                message: t("FIELD_IS_REQUIRED", {
                  name: t("TITLE"),
                }),
              },
            ]}
          >
            <Input size="large" placeholder={t("TITLE")} />
          </Form.Item>

          {/* Hero Short Text */}
          <Form.Item
            name={["shortText", locale]}
            label={t("SHORT_TEXT")}
            rules={[
              {
                required: true,
                message: t("FIELD_IS_REQUIRED", {
                  name: t("SHORT_TEXT"),
                }),
              },
            ]}
          >
            <Input size="large" placeholder={t("SHORT_TEXT")} />
          </Form.Item>

          {/* Opening Hours - Weekdays */}
          <Form.Item
            name={["weekdayHours", locale]}
            label={t("OPENING_HOURS_WEEKDAYS")}
            rules={[
              {
                required: true,
                message: t("FIELD_IS_REQUIRED", {
                  name: t("OPENING_HOURS_WEEKDAYS"),
                }),
              },
            ]}
          >
            <Input size="large" placeholder={t("EG_MON_FRI_9AM_5PM")} />
          </Form.Item>

          {/* Opening Hours - Weekends */}
          <Form.Item
            name={["weekendHours", locale]}
            label={t("OPENING_HOURS_WEEKENDS")}
          >
            <Input size="large" placeholder={t("EG_SAT_SUN_10AM_2PM")} />
          </Form.Item>

          {/* Hero Images */}
          <Form.Item
            name="heroImage"
            label={t("HERO_IMAGES")}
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

          <motion.button
            type="button"
            onClick={() => form.submit()}
            whileTap={{ scale: 0.9 }}
            className="bg-ayda-pink-dark hover:bg-ayda-blue transition-colors duration-300 ease-in h-[39.6px] text-white py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 mt-4 w-full"
          >
            {(updateHeroIsLoading || removeHeroFilesIsLoading) && (
              <div className="animate-spin border-t-2 border-white border-solid rounded-full w-4 h-4" />
            )}
            <p className="font-medium">{t("SAVE_CHANGES")}</p>
          </motion.button>
        </Form>
      </div>
    </section>
  );
};

export default Hero;
