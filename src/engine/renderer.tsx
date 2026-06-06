import React from 'react';
import { ComponentConfig } from '@/types/metadata';
import { ComponentRegistry, FallbackComponent } from './registry';

interface RendererProps {
  config: ComponentConfig;
}

export const DynamicRenderer: React.FC<RendererProps> = ({ config }) => {
  // 1. Look up the component in our dictionary (Registry)
  // If it's not found (Unknown component), use the FallbackComponent
  const Component = ComponentRegistry[config.type] || FallbackComponent;

  return (
    <Component {...config.props} label={config.label} type={config.type}>
      {/* 2. Recursive Step: If this component has children, render them inside */}
      {config.children && config.children.length > 0 && (
        <>
          {config.children.map((child) => (
            <DynamicRenderer key={child.id} config={child} />
          ))}
        </>
      )}
    </Component>
  );
};