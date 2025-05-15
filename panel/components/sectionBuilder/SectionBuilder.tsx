import { Lato } from "next/font/google";
import React, { useEffect } from "react";
import { ConfigProvider, Form } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import SectionCard from "./SectionCard";
import { motion } from "framer-motion";
import CustomFormRequiredMark from "../CustomFormRequiredMark";
import { useTranslations } from "next-intl";
import toast from "react-hot-toast";
import { useGetBasePagesQuery } from "@/redux/api/pagesApiSlice";
import { useCreateSectionMutation } from "@/redux/api/sectionApiSlice";
import { getErrorMessage } from "@/utils/helpers";

const latoFont = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "100", "300", "700", "900"],
});

type Props = {
  pageId: number;
};

const SectionBuilder = ({ pageId }: Props) => {
  const t = useTranslations();
  const [form] = Form.useForm();

  const { refetch: basePageRefetchFn } = useGetBasePagesQuery(undefined);
  const [
    createSectionFn,
    {
      isLoading: createSectionIsLoading,
      isSuccess: createSectionIsSuccess,
      isError: createSectionIsError,
      error: createSectionError,
    },
  ] = useCreateSectionMutation();

  const handleSubmit = async (values: any) => {
    try {
      const formData = new FormData();
      if (
        !values.sections ||
        (Array.isArray(values.sections) && !(values.sections.length > 0))
      ) {
        toast.error(t("EMPTY_FORM_MESSAGE"));
        return;
      }

      values.sections.forEach((obj: any, idx: number) => {
        formData.append(`sections[${idx}][title]`, JSON.stringify(obj.title));
        formData.append(
          `sections[${idx}][description]`,
          JSON.stringify(obj.description)
        );

        // Disclaimer (optional)
        if (obj.disclaimer && Object.values(obj.disclaimer).some(Boolean)) {
          formData.append(
            `sections[${idx}][disclaimer]`,
            JSON.stringify(obj.disclaimer)
          );
        }

        // Table (optional)
        if (
          obj.table?.headers?.length &&
          obj.table?.rows?.length &&
          Array.isArray(obj.table.rows)
        ) {
          formData.append(
            `sections[${idx}][table][headers]`,
            JSON.stringify(obj.table?.headers)
          );
          obj.table?.rows?.forEach((row: any, rowIdx: number) => {
            formData.append(
              `sections[${idx}][table][rows][${rowIdx}]`,
              JSON.stringify(row)
            );
          });
        }

        // Images (optional)
        if (obj.image && obj.image.length && Array.isArray(obj.image)) {
          obj.image?.forEach((img: any, imgIdx: number) => {
            formData.append(
              `sections[${idx}][image][${imgIdx}]`,
              img.originFileObj
            );
          });
        }
      });

      await createSectionFn({
        pageId,
        body: formData,
      }).unwrap();

      // Log for debugging
      // for (const [key, value] of formData.entries()) {
      //   console.log(`${key}:`, value);
      // }
    } catch (error) {
      console.error(error);
    }
    form.resetFields();
  };

  useEffect(() => {
    if (createSectionIsSuccess) {
      toast.success(t("CREATED_SUCCESSFULLY"));
      basePageRefetchFn();
    }

    if (createSectionIsError) {
      const error = createSectionError as any;
      toast.error(getErrorMessage(error));
    }
  }, [createSectionIsError, createSectionIsSuccess, createSectionError]);

  return (
    <div>
      <p className="mb-2 capitalize text-lg md:text-xl font-bold">
        {t("ADD_SECTION")}
      </p>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#f46197",
            boxShadow: "none",
            fontFamily: latoFont.style.fontFamily,
          },
          components: {
            Input: {
              activeShadow: "none",
              hoverBorderColor: "none",
              activeBorderColor: "none",
            },
          },
        }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          requiredMark={(label, info) => (
            <CustomFormRequiredMark label={label} info={info} />
          )}
          onFinishFailed={({ errorFields }) => {
            const errorMessage = errorFields
              .map((item) => item.errors.join(", "))
              .join(", ");
            toast.error(errorMessage);
          }}
        >
          <Form.List name="sections">
            {(fields, { add, remove }) => {
              return (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <SectionCard
                      key={key}
                      name={name}
                      restField={restField}
                      onRemove={() => remove(name)}
                      form={form}
                    />
                  ))}

                  <motion.button
                    type="button"
                    onClick={() => add()}
                    whileTap={{ scale: 0.9 }}
                    className="bg-transparent transition-colors duration-300 ease-in h-[39.6px] text-ayda-blue py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 mt-4 border border-ayda-blue border-dashed w-full max-w-[1024px]"
                  >
                    <PlusOutlined />
                    <p className="font-medium">{t("ADD_SECTION")}</p>
                  </motion.button>
                </>
              );
            }}
          </Form.List>

          <motion.button
            type="button"
            onClick={() => form.submit()}
            whileTap={{ scale: 0.9 }}
            className="bg-ayda-pink-dark hover:bg-ayda-blue transition-colors duration-300 ease-in h-[39.6px] text-white py-[7px] px-[11px] rounded-[8px] flex justify-center items-center gap-2 mt-4"
          >
            {createSectionIsLoading && (
              <div className="animate-spin border-t-2 border-white border-solid rounded-full w-4 h-4" />
            )}
            <p className="font-medium">{t("SUBMIT")}</p>
          </motion.button>
        </Form>
      </ConfigProvider>
    </div>
  );
};

export default SectionBuilder;
