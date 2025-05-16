import { Form, Input } from "antd";
import { useLocale, useTranslations } from "next-intl";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import Richtext from "@/components/richtext/Richtext";
import CustomFormRequiredMark from "@/components/CustomFormRequiredMark";
import { useUpdateInfoMutation } from "@/redux/api/homeApiSlice";
import toast from "react-hot-toast";
import { PageTypeEnum } from "@/constants/enums";
import { getErrorMessage } from "@/utils/helpers";

type Props = {
  defaultData: any;
  getPageByTypeFn: any;
};

const Info = ({ defaultData, getPageByTypeFn }: Props) => {
  const t = useTranslations();
  const [form] = Form.useForm();
  const locale = useLocale();

  const [
    updateInfoFn,
    {
      isLoading: updateInfoIsLoading,
      isSuccess: updateInfoIsSuccess,
      isError: updateInfoIsError,
      error: updateInfoError,
    },
  ] = useUpdateInfoMutation();

  const handleSubmit = async (values: any) => {
    try {
      await updateInfoFn(values).unwrap();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (updateInfoIsSuccess) {
      toast.success(t("UPDATED_SUCCESSFULLY"));
      getPageByTypeFn(PageTypeEnum.HOME);
    }

    if (updateInfoIsError) {
      const error = updateInfoError as any;
      toast.error(getErrorMessage(error));
    }
  }, [updateInfoIsError, updateInfoIsSuccess, updateInfoError]);

  useEffect(() => {
    if (defaultData) {
      form.setFieldsValue({
        phone: defaultData?.phone,
        email: defaultData?.email,
        address: {
          [locale]: defaultData?.address[locale],
        },
      });

      if (defaultData?.facebook) {
        form.setFieldsValue({
          facebook: defaultData?.facebook,
        });
      }

      if (defaultData?.instagram) {
        form.setFieldsValue({
          instagram: defaultData?.instagram,
        });
      }

      if (defaultData?.youtube) {
        form.setFieldsValue({
          youtube: defaultData?.youtube,
        });
      }
    }
  }, [form, defaultData]);

  return (
    <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
      <p className="mb-3 font-bold capitalize text-lg md:text-xl">
        {t("INFO_SECTION")}
      </p>

      <div className="w-full max-w-[900px] mt-4">
        <Form
          onFinish={handleSubmit}
          requiredMark={(label, info) => (
            <CustomFormRequiredMark label={label} info={info} />
          )}
          form={form}
          layout="vertical"
        >
          {/* Address */}
          <Form.Item
            name={["address", locale]}
            label={t("ADDRESS")}
            rules={[
              {
                required: true,
                message: t("FIELD_IS_REQUIRED", {
                  name: t("ADDRESS"),
                }),
              },
            ]}
            valuePropName="value"
            getValueFromEvent={(value) => value}
          >
            <Richtext
              id="contact-address"
              placeholder={t("PLACEHOLDER_PREFIX", {
                name: t("ADDRESS"),
              })}
            />
          </Form.Item>

          {/* Phone */}
          <Form.Item
            name="phone"
            label={t("PHONE")}
            rules={[
              {
                required: true,
                message: t("FIELD_IS_REQUIRED", {
                  name: t("PHONE"),
                }),
              },
            ]}
          >
            <Input
              placeholder={t("PLACEHOLDER_PREFIX", { name: t("PHONE") })}
              size="large"
            />
          </Form.Item>

          {/* Email */}
          <Form.Item
            name="email"
            label={t("EMAIL")}
            rules={[
              {
                required: true,
                message: t("FIELD_IS_REQUIRED", {
                  name: t("EMAIL"),
                }),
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
              placeholder={t("PLACEHOLDER_PREFIX", { name: t("EMAIL") })}
              size="large"
            />
          </Form.Item>

          {/* Facebook */}
          <Form.Item
            name="facebook"
            label="Facebook"
            rules={[
              {
                required: false,
              },
            ]}
          >
            <Input placeholder="https://facebook.com/yourpage" size="large" />
          </Form.Item>

          {/* Instagram */}
          <Form.Item
            name="instagram"
            label="Instagram"
            rules={[
              {
                required: false,
              },
            ]}
          >
            <Input
              placeholder="https://instagram.com/yourprofile"
              size="large"
            />
          </Form.Item>

          {/* YouTube */}
          <Form.Item
            name="youtube"
            label="YouTube"
            rules={[
              {
                required: false,
              },
            ]}
          >
            <Input placeholder="https://youtube.com/yourchannel" size="large" />
          </Form.Item>

          <motion.button
            type="button"
            onClick={() => form.submit()}
            whileTap={{ scale: 0.9 }}
            className="bg-ayda-pink-dark hover:bg-ayda-blue transition-colors duration-300 ease-in h-[39.6px] text-white py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 mt-4 w-full"
          >
            {updateInfoIsLoading && (
              <div className="animate-spin border-t-2 border-white border-solid rounded-full w-4 h-4" />
            )}
            <p className="font-medium">{t("SAVE_CHANGES")}</p>
          </motion.button>
        </Form>
      </div>
    </section>
  );
};

export default Info;
