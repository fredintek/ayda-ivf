import CustomFormRequiredMark from "@/components/CustomFormRequiredMark";
import Richtext from "@/components/richtext/Richtext";
import { Form, Input } from "antd";
import { useLocale, useTranslations } from "next-intl";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useUpdateHomeTreatmentMutation } from "@/redux/api/homeApiSlice";
import toast from "react-hot-toast";
import { PageTypeEnum } from "@/constants/enums";
import { getErrorMessage } from "@/utils/helpers";

type Props = {
  defaultData: any;
  getPageByTypeFn: any;
};

const HomeTreatment = ({ defaultData, getPageByTypeFn }: Props) => {
  const t = useTranslations();
  const [form] = Form.useForm();
  const locale = useLocale();

  const [
    updateHomeTreatmentFn,
    {
      isLoading: updateHomeTreatmentIsLoading,
      isSuccess: updateHomeTreatmentIsSuccess,
      isError: updateHomeTreatmentIsError,
      error: updateHomeTreatmentError,
    },
  ] = useUpdateHomeTreatmentMutation();

  const handleSubmit = async (values: any) => {
    try {
      await updateHomeTreatmentFn(values).unwrap();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (updateHomeTreatmentIsSuccess) {
      toast.success(t("UPDATED_SUCCESSFULLY"));
      getPageByTypeFn(PageTypeEnum.HOME);
    }

    if (updateHomeTreatmentIsError) {
      const error = updateHomeTreatmentError as any;
      toast.error(getErrorMessage(error));
    }
  }, [
    updateHomeTreatmentIsError,
    updateHomeTreatmentIsSuccess,
    updateHomeTreatmentError,
  ]);

  useEffect(() => {
    if (defaultData) {
      form.setFieldsValue({
        treatmentSubTitle: {
          [locale]: defaultData?.treatmentSubTitle[locale],
        },
        treatmentTitle: {
          [locale]: defaultData?.treatmentTitle[locale],
        },
        treatmentDescription: {
          [locale]: defaultData?.treatmentDescription[locale],
        },
      });
    }
  }, [form, defaultData]);

  return (
    <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
      <p className="mb-3 font-bold capitalize text-lg md:text-xl">
        {`${t("TREATMENT")} ${t("SECTION")}`}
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
          {/* Subtitle */}
          <Form.Item
            name={["treatmentSubTitle", locale]}
            label={t("SUBTITLE")}
            rules={[
              {
                required: true,
                message: t("FIELD_IS_REQUIRED", {
                  name: t("SUBTITLE"),
                }),
              },
            ]}
          >
            <Input
              placeholder={t("PLACEHOLDER_PREFIX", { name: t("SUBTITLE") })}
              size="large"
            />
          </Form.Item>

          {/* Title */}
          <Form.Item
            name={["treatmentTitle", locale]}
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
            <Input
              placeholder={t("PLACEHOLDER_PREFIX", { name: t("TITLE") })}
              size="large"
            />
          </Form.Item>

          {/* Description */}
          <Form.Item
            name={["treatmentDescription", locale]}
            label={t("DESCRIPTION")}
            rules={[
              {
                required: true,
                message: t("FIELD_IS_REQUIRED", {
                  name: t("DESCRIPTION"),
                }),
              },
            ]}
            valuePropName="value"
            getValueFromEvent={(value) => value}
          >
            <Richtext
              id="home-treatment-description"
              placeholder={t("PLACEHOLDER_PREFIX", {
                name: t("DESCRIPTION"),
              })}
            />
          </Form.Item>

          <motion.button
            type="button"
            onClick={() => form.submit()}
            whileTap={{ scale: 0.9 }}
            className="bg-ayda-pink-dark hover:bg-ayda-blue transition-colors duration-300 ease-in h-[39.6px] text-white py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 mt-4 w-full"
          >
            {updateHomeTreatmentIsLoading && (
              <div className="animate-spin border-t-2 border-white border-solid rounded-full w-4 h-4" />
            )}
            <p className="font-medium">{t("SAVE_CHANGES")}</p>
          </motion.button>
        </Form>
      </div>
    </section>
  );
};

export default HomeTreatment;
