export type PrismaScalarType = 'String' | 'Int' | 'Boolean' | 'DateTime' | 'Float';

export interface DatabaseFieldConfig {
  name: string;
  type: PrismaScalarType;
  isId?: boolean;
  isUnique?: boolean;
  isOptional?: boolean;
  default?: string;
}

export interface ModelConfig {
  name: string;
  fields: DatabaseFieldConfig[];
}