declare global {
  interface NavItem {
    name: string;
    path: string;
  }

  interface NavTrayProps {
    navItems: NavItem[];
  }

  interface NavItemProps {
    itemname: string;
    active: boolean;
    path: string;
  }

  interface AvatarStackProps {
    userCount: number;
  }

  interface DataTableProps<TData> {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
    pageSize: number;
    pagination: PaginationState;         // The pagination state, including pageIndex and pageSize
    onPaginationChange: React.Dispatch<React.SetStateAction<PaginationState>>
    onRowClick?: (id: string) => void;
  }
  
  interface PaginationProps {
    pageIndex: number;
    pageCount: number;
    canPreviousPage: boolean;
    canNextPage: boolean;
    previousPage: () => void;
    nextPage: () => void;
    gotoPage: (page: number) => void;
    pagesToShow: number;
  }
  interface PageTemplateProps {
    children: React.ReactNode;
  }

  interface SubHeaderProps {
    subHeaderTitle: string;
    buttonTitle?: string;
    buttonClick?: () => void;
    buttonVisible?: boolean;
  }

  interface InputFormFieldProps {
    label?: string | HtmlHTMLAttributes;
    description?: string;
    placeholder: string;
    field?: ControllerRenderProps<FieldValues, string>;
    type?: string;
    accept?: string;
    register?: boolean;
    hidden?: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  }

  interface SelectOption {
    label: string;
    value: string;
  }
  
  interface SelectFromFieldProps {
    label: string;
    placeholder?: string;
    description?: string;
    options: SelectOption[];
    field: {
      onChange: (value: string) => void;
      value?: string;
    };
  }

  
  interface TextAreaFormFieldProps {
    label: string;
    description?: string;
    placeholder?: string;
    field: ControllerRenderProps<unknown, string>; // You may want to adjust the types as needed
  }

  interface ToggleGroupFieldProps {
    label: string;
    options: { label: string; value: string }[];
    field: ControllerRenderProps<FieldValues, string>;
  }

  interface RichTextEditorFormFieldProps {
    label?: string;
    field: ControllerRenderProps<z.infer<typeof CampaignFormSchema>>;
  }
  
}

declare module 'papaparse';

export {};
