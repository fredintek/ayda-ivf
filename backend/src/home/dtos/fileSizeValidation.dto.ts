import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';

@Injectable()
export class FileSizeValidationPipe implements PipeTransform {
  constructor(private readonly isRequired = true) {}
  transform(value: any, metadata: ArgumentMetadata) {
    if (!value) {
      if (this.isRequired) {
        throw new BadRequestException('file is required');
      } else {
        return value;
      }
    }
    // "value" is an object containing the file's attributes and metadata
    const requiredSize = 5 * 1024 * 1024; // 5mb
    const files = Array.isArray(value) ? value : [value];

    for (const file of files) {
      if (file.size > requiredSize) {
        throw new BadRequestException('One or more file is above 5MB');
      }
    }

    return value;
  }
}
