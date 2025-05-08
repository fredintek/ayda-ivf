import {
  isString,
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
} from 'class-validator';
import { SUPPORTED_LANGUAGES } from 'src/constants/supportedLanguages';
import { TranslatableText } from 'src/page/page.entity';

export const normalizeTranslatableText = (
  text: TranslatableText,
): TranslatableText => {
  const firstAvailable = SUPPORTED_LANGUAGES.find((lang) => text[lang]);
  if (!firstAvailable) return {};

  const fallbackValue = text[firstAvailable]!;
  const normalized: TranslatableText = {};

  for (const lang of SUPPORTED_LANGUAGES) {
    normalized[lang] = text[lang] ?? fallbackValue;
  }

  return normalized;
};

// Custom validator to check all values in an object are non-empty strings
export function IsTranslatableText(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isTranslatableText',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, _args: ValidationArguments) {
          if (
            typeof value !== 'object' ||
            value === null ||
            Array.isArray(value)
          )
            return false;

          const keys = Object.keys(value);

          // Ensure at least one valid language is present
          const hasValidKey = keys.some((k) =>
            SUPPORTED_LANGUAGES.includes(k as any),
          );
          if (!hasValidKey) return false;

          // Ensure all keys are valid languages and values are non-empty strings
          return keys.every(
            (k) =>
              SUPPORTED_LANGUAGES.includes(k as any) &&
              isString(value[k]) &&
              value[k].trim().length > 0,
          );
        },
        defaultMessage(_args: ValidationArguments) {
          return `Title must contain at least one valid language from: ${SUPPORTED_LANGUAGES.join(
            ', ',
          )}, with non-empty string values.`;
        },
      },
    });
  };
}
