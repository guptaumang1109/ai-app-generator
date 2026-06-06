import { AppConfig, ComponentConfig } from '@/types/metadata';
import { ModelConfig, DatabaseFieldConfig } from '@/types/database';

/**
 * Automatically extracts database models by parsing the visual layout components
 */
export function extractDbModelFromUi(config: AppConfig): ModelConfig {
  const fields: DatabaseFieldConfig[] = [
    { name: 'id', type: 'String', isId: true, default: 'cuid()' },
    { name: 'createdAt', type: 'DateTime', default: 'now()' },
    { name: 'updatedAt', type: 'DateTime' }
  ];

  // Helper function to recursively search for input fields in the component tree
  const scanComponents = (components: ComponentConfig[]) => {
    components.forEach((comp) => {
      // If the component is an input, map it to a database column field
      if (comp.type === 'TextInput' || comp.type === 'EmailInput') {
        const fieldName = comp.props?.name || comp.label?.toLowerCase().replace(/\s+/g, '_') || 'field_' + comp.id;
        
        // Prevent duplicate fields
        if (!fields.some(f => f.name === fieldName)) {
          fields.push({
            name: fieldName,
            type: 'String',
            isOptional: !comp.props?.required
          });
        }
      }

      // Check nested children recursively
      if (comp.children && comp.children.length > 0) {
        scanComponents(comp.children);
      }
    });
  };

  scanComponents(config.components);

  // Normalize app name to create a valid Database Model name (e.g., "UserStatistics")
  const modelName = config.appName.replace(/\s+/g, '');

  return {
    name: modelName || 'GeneratedDataModel',
    fields
  };
}

/**
 * Compiles a structural model configuration into a physical, deployable Prisma Schema string
 */
export function generatePrismaSchema(model: ModelConfig): string {
  let schemaLines: string[] = [];

  schemaLines.push('datasource db {');
  schemaLines.push('  provider = "postgresql"');
  schemaLines.push('  url      = env("DATABASE_URL")');
  schemaLines.push('}');
  schemaLines.push('');
  schemaLines.push('generator client {');
  schemaLines.push('  provider = "prisma-client-js"');
  schemaLines.push('}');
  schemaLines.push('');
  schemaLines.push(`model ${model.name} {`);

  model.fields.forEach((field) => {
    let line = `  ${field.name} ${field.type}`;
    
    if (field.isOptional && !field.isId) {
      line += '?';
    }
    
    let attributes = '';
    if (field.isId) attributes += ' @id';
    if (field.isUnique) attributes += ' @unique';
    if (field.default) attributes += ` @default(${field.default})`;
    if (field.name === 'updatedAt') attributes += ' @updatedAt';

    if (attributes) {
      line += attributes;
    }

    schemaLines.push(line);
  });

  schemaLines.push('}');

  return schemaLines.join('\n');
}