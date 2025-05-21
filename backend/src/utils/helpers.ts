import {
  isString,
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
} from 'class-validator';
import { join } from 'path';
import { SUPPORTED_LANGUAGES } from 'src/constants/supportedLanguages';
import { TranslatableText } from 'src/page/page.entity';
import { promises as fsPromises, existsSync, mkdirSync } from 'fs';
import * as path from 'path';
import { unlink } from 'fs/promises';
import { TransformFnParams } from 'class-transformer';

export const normalizeTranslatableText = (
  text: TranslatableText | undefined,
): TranslatableText => {
  if (!text) return {};

  const firstAvailable = SUPPORTED_LANGUAGES.find((lang) => text[lang]);
  if (!firstAvailable) return {};

  const fallbackValue = text[firstAvailable]!;
  const normalized: TranslatableText = {};

  for (const lang of SUPPORTED_LANGUAGES) {
    normalized[lang] = text[lang]?.trim() ?? fallbackValue.trim();
  }

  return normalized;
};

export const mergeTranslatableText = (
  original: TranslatableText = {},
  update: TranslatableText = {},
): TranslatableText => {
  const result: TranslatableText = { ...original };

  if (Object.keys(update).length === 0) return result;

  for (const lang of SUPPORTED_LANGUAGES) {
    if (update[lang] !== undefined && update[lang] !== null) {
      result[lang] = update[lang].trim();
    }
  }

  return result;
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
            (k) => SUPPORTED_LANGUAGES.includes(k as any) && isString(value[k]),
            // &&value[k].trim().length > 0,
          );
        },
        defaultMessage(_args: ValidationArguments) {
          return `${_args.property} must contain at least one valid language from: ${SUPPORTED_LANGUAGES.join(
            ', ',
          )}, with non-empty string values.`;
        },
      },
    });
  };
}

// upload file or files to uploads file system
export const uploadFileToSystem = async (
  fileOrFiles: Express.Multer.File | Express.Multer.File[],
): Promise<string[]> => {
  try {
    const uploadDir = join(process.cwd(), 'uploads');

    // Ensure the directory exists
    if (!existsSync(uploadDir)) {
      mkdirSync(uploadDir, { recursive: true });
    }

    const saveFile = async (file: Express.Multer.File): Promise<string> => {
      const filename = `${Date.now()}-${path.basename(file.originalname)}`;
      const filePath = join(uploadDir, filename);
      await fsPromises.writeFile(filePath, file.buffer);
      return filename;
    };

    if (Array.isArray(fileOrFiles)) {
      const results = await Promise.all(fileOrFiles.map(saveFile));
      return results;
    } else {
      const filename = await saveFile(fileOrFiles);
      return [filename];
    }
  } catch (err) {
    console.error('File upload failed:', err);
    throw new Error('Failed to upload file(s)');
  }
};

// delete file from uploads file system
export const deleteFileFromSystem = async (files: string | string[]) => {
  const fileList = Array.isArray(files) ? files : [files];

  const deletionResults = await Promise.all(
    fileList.map(async (filename) => {
      const filePath = join(process.cwd(), 'uploads', filename);

      try {
        await unlink(filePath); // Asynchronous file deletion
        return true;
      } catch (error: any) {
        if (error.code === 'ENOENT') {
          console.error('File not found:', filename);
        } else {
          console.error('Error deleting file:', filename, error);
        }
        return false;
      }
    }),
  );

  return deletionResults.every((result) => result === true);
};

export const SafeJsonTransformer = {
  // runs Before writing to DB
  to: (value: any) => (value === undefined || value === null ? {} : value),

  // runs After reading from DB
  from: (value: any) => {
    try {
      return typeof value === 'string' ? JSON.parse(value) : value;
    } catch (e) {
      console.error('JSON parse failed:', e);
      return {};
    }
  },
};

export const SafeJsonArrayTransformer = {
  // runs Before writing to DB
  to: (value: any) => (value === undefined || value === null ? [] : value),

  // runs After reading from DB
  from: (value: string | null) => {
    if (!value) return [];
    try {
      return typeof value === 'string' ? JSON.parse(value) : value;
    } catch (e) {
      console.error('JSON parse failed:', e);
      return [];
    }
  },
};

export function transformJsonStringToObject({ value, obj }: TransformFnParams) {
  if (value === null || value === undefined || value === '') return undefined;
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value);
      return Object.keys(parsed).length ? parsed : undefined;
    } catch {
      return undefined;
    }
  }
  return value;
}

export function transformRows({ value }: TransformFnParams) {
  if (!value || typeof value !== 'object') return undefined;

  if (Array.isArray(value)) {
    const parsedRows = value
      .map((item) => {
        if (typeof item === 'string') {
          try {
            const parsed = JSON.parse(item);
            return typeof parsed === 'object' && parsed !== null
              ? parsed
              : null;
          } catch {
            return null;
          }
        }
        return typeof item === 'object' && item !== null ? item : null;
      })
      .filter((row) => row !== null);

    return parsedRows.length > 0 ? parsedRows : undefined;
  }

  return undefined;
}

export function mergeFilesIntoData<T>(
  files: Array<Express.Multer.File>,
  data: T[],
  arrayName: string,
  formFieldName: string,
) {
  // Merge files into their respective sections based on index
  const mergedSections = data.map((item, index) => {
    const matchingFiles = files.filter(
      (file) => file.fieldname === `${arrayName}[${index}][${formFieldName}]`,
    );

    // Return the item object with an added `image` field
    return {
      ...item,
      files: matchingFiles,
    };
  });

  return mergedSections;
}

export function mergeFilesIntoObject<T>(
  files: Array<Express.Multer.File>,
  data: T,
) {
  // Merge files into their respective sections based on index

  const mergedSections = { ...data, files };

  return mergedSections;
}
