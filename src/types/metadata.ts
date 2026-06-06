export type ComponentType = 'Button' | 'TextInput' | 'Card' | 'Header' | 'Container';

export interface ComponentConfig {
  id: string;
  type: ComponentType | string; 
  label?: string;
  props?: Record<string, any>;   
  children?: ComponentConfig[];  
}

export interface AppConfig {
  appName: string;
  layout: 'grid' | 'flex' | 'stack';
  components: ComponentConfig[];
}