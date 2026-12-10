export interface VueAccordionItem {
  value: string;
  title: string;
  content: string;
  open?: boolean;
}

export interface VueRadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface VueBreadcrumbItem {
  label: string;
  href?: string;
}

export interface VueTableColumn<T extends Record<string, unknown> = Record<string, unknown>> {
  key: keyof T & string;
  header: string;
}

export interface VueDataTableColumn {
  key: string;
  label: string;
  sortable?: boolean;
}
