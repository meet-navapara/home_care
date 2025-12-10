export const FIELD_TYPES = {
  customButton: {
    label: "Custom Button",
    icon: "fas fa-square",
    defaultProps: {
      label: "Submit",
      action: "Submit",
      disableOnFormInvalid: false,
      theme: "Primary",
      size: "Medium",
      blockButton: false,
      backgroundType: "solid",
      backgroundColor: "#2563eb",
      gradientFrom: "#2563eb",
      gradientTo: "#7c3aed",
      textColor: "#ffffff",
      leftIcon: "",
      rightIcon: "",
      errorMessage: "Button action cannot be performed without valid form data",
      fontSize: "12px",
      fontWeight: "400",
      margin: "0px",
      padding: "8px 16px",
      hideLabel: false, // Added
    },
    themeColors: {
      Primary: {
        backgroundColor: "#2563eb",
        gradientFrom: "#2563eb",
        gradientTo: "#7c3aed",
        textColor: "#ffffff",
      },
      Secondary: {
        backgroundColor: "#6b7280",
        gradientFrom: "#6b7280",
        gradientTo: "#4b5563",
        textColor: "#ffffff",
      },
      Info: {
        backgroundColor: "#3b82f6",
        gradientFrom: "#3b82f6",
        gradientTo: "#60a5fa",
        textColor: "#ffffff",
      },
      Success: {
        backgroundColor: "#10b981",
        gradientFrom: "#10b981",
        gradientTo: "#34d399",
        textColor: "#ffffff",
      },
      Danger: {
        backgroundColor: "#ef4444",
        gradientFrom: "#ef4444",
        gradientTo: "#f87171",
        textColor: "#ffffff",
      },
      Warning: {
        backgroundColor: "#f59e0b",
        gradientFrom: "#f59e0b",
        gradientTo: "#fbbf24",
        textColor: "#ffffff",
      },
    },
  },
  headerText: {
    label: "Header Text",
    icon: "fa-solid fa-heading",
    defaultProps: {
      label: "Header Text",
      errorMessage: "Header text is required",
      fontSize: "24px",
      fontWeight: "700",
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  label: {
    label: "Label",
    icon: "fa-solid fa-tag",
    defaultProps: {
      label: "Label",
      text: "Label Text",
      textEditor: "",
      errorMessage: "Label text is required",
      fontSize: "12px",
      fontWeight: "400",
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  paragraph: {
    label: "Paragraph",
    icon: "fa-solid fa-paragraph",
    defaultProps: {
      label: "Paragraph",
      text: "This is a paragraph.",
      textEditor: "",
      errorMessage: "Paragraph text is required",
      fontSize: "12px",
      fontWeight: "400",
      margin: "0px",
      hideLabel: false, // Added
    },
  },
  lineBreak: {
    label: "Line Break",
    icon: "fa-solid fa-minus",
    defaultProps: {
      label: "Line Break",
      errorMessage: "Line break configuration is required",
      margin: "0px",
      hideLabel: false, // Added
    },
  },
  select: {
    label: "Dropdown",
    icon: "fa-solid fa-caret-down",
    defaultProps: {
      label: "Select Option",
      labelPosition: "Top",
      required: false,
      options: [
        { label: "Option 1", value: "Option 1" },
        { label: "Option 2", value: "Option 2" },
        { label: "Option 3", value: "Option 3" },
      ],
      errorMessage: "Please select an option",
      fontSize: "12px",
      fontWeight: "400",
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  tags: {
    label: "Tags",
    icon: "fa-solid fa-tags",
    defaultProps: {
      label: "Tags",
      labelPosition: "Top",
      placeholder: "Add tags...",
      required: false,
      tags: [],
      errorMessage: "Please add at least one tag",
      fontSize: "12px",
      fontWeight: "400",
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  checkbox: {
    label: "Checkboxes",
    icon: "fa-solid fa-square-check",
    defaultProps: {
      label: "Select Multiple",
      labelPosition: "Top",
      required: false,
      options: [
        { label: "Option 1", value: "Option 1" },
        { label: "Option 2", value: "Option 2" },
        { label: "Option 3", value: "Option 3" },
      ],
      errorMessage: "Please select at least one option",
      fontSize: "12px",
      fontWeight: "400",
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  radio: {
    label: "Multiple Choice",
    icon: "fa-solid fa-circle-dot",
    defaultProps: {
      label: "Choose One",
      labelPosition: "Top",
      required: false,
      options: [
        { label: "Option 1", value: "Option 1" },
        { label: "Option 2", value: "Option 2" },
        { label: "Option 3", value: "Option 3" },
      ],
      errorMessage: "Please choose one option",
      fontSize: "12px",
      fontWeight: "400",
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  text: {
    label: "Text Input",
    icon: "fa-solid fa-i-cursor",
    defaultProps: {
      label: "Text Field",
      labelPosition: "Top",
      placeholder: "Enter text...",
      required: false,
      maxLength: 100,
      errorMessage: "Please enter text",
      fontSize: "12px",
      fontWeight: "400",
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  email: {
    label: "Email",
    icon: "fa-solid fa-envelope",
    defaultProps: {
      label: "Email",
      labelPosition: "Top",
      placeholder: "Enter email...",
      required: false,
      errorMessage: "Please enter a valid email",
      fontSize: "12px",
      fontWeight: "400",
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  number: {
    label: "Number Input",
    icon: "fa-solid fa-sort-numeric-up",
    defaultProps: {
      label: "Number",
      min: 0,
      max: 100,
      labelPosition: "Top",
      placeholder: "",
      required: false,
      errorMessage: "Please enter a valid number",
      fontSize: "12px",
      fontWeight: "400",
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  phone: {
    label: "Phone Number",
    icon: "fa-solid fa-phone",
    defaultProps: {
      label: "Phone Number",
      labelPosition: "Top",
      inputMask: "(999) 999-9999",
      min: 0,
      max: 100,
      placeholder: "Enter phone number...",
      required: false,
      errorMessage: "Please enter a valid phone number",
      fontSize: "12px",
      fontWeight: "400",
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  password: {
    label: "Password",
    icon: "fa-solid fa-lock",
    defaultProps: {
      label: "Password",
      labelPosition: "Top",
      placeholder: "Enter password...",
      required: false,
      maxLength: 50,
      showPasswordToggle: true,
      errorMessage: "Please enter a valid password",
      fontSize: "12px",
      fontWeight: "400",
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  textarea: {
    label: "Multi-line Input",
    icon: "fa-solid fa-text-height",
    defaultProps: {
      label: "Textarea",
      labelPosition: "Top",
      placeholder: "Enter text...",
      required: false,
      rows: 4,
      editorType: "textarea",
      errorMessage: "Please enter text",
      fontSize: "12px",
      fontWeight: "400",
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  fieldset: {
    label: "Fieldset",
    icon: "fa-solid fa-object-group",
    defaultProps: {
      label: "Fieldset",
      legend: "Fieldset Legend",
      fields: [],
      fontSize: "12px",
      fontWeight: "700",
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  twoColumns: {
    label: "Two Columns Row",
    icon: "fa-solid fa-columns",
    defaultProps: {
      label: "Two Columns",
      columns: 2,
      fields: [],
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  threeColumns: {
    label: "Three Columns Row",
    icon: "fa-solid fa-columns",
    defaultProps: {
      label: "Three Columns",
      columns: 3,
      fields: [],
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  fourColumns: {
    label: "Four Columns Row",
    icon: "fa-solid fa-columns",
    defaultProps: {
      label: "Four Columns",
      columns: 4,
      fields: [],
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  fiveColumns: {
    label: "Five Columns Row",
    icon: "fa-solid fa-columns",
    defaultProps: {
      label: "Five Columns",
      columns: 5,
      fields: [],
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  sixColumns: {
    label: "Six Columns Row",
    icon: "fa-solid fa-columns",
    defaultProps: {
      label: "Six Columns",
      columns: 6,
      fields: [],
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  rating: {
    label: "Rating",
    icon: "fa-solid fa-star",
    defaultProps: {
      label: "Rate This",
      labelPosition: "Top",
      required: false,
      max: 5,
      errorMessage: "Please provide a rating",
      fontSize: "12px",
      fontWeight: "400",
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  date: {
    label: "Date / Time",
    icon: "fa-solid fa-calendar",
    defaultProps: {
      label: "Date / Time",
      labelPosition: "Top",
      dateTimeType: "date",
      placeholder: "MM/dd/yyyy",
      dateFormat: "MM/dd/yyyy",
      timeFormat: "HH:mm",
      dateTimeFormat: "MM/dd/yyyy HH:mm",
      required: false,
      errorMessage: "Please select a date",
      fontSize: "12px",
      fontWeight: "400",
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  signature: {
    label: "Signature",
    icon: "fa-solid fa-signature",
    defaultProps: {
      label: "Signature",
      labelPosition: "Top",
      placeholder: "Draw your signature here...",
      required: false,
      width: 300,
      height: 150,
      errorMessage: "Please provide a signature",
      fontSize: "12px",
      fontWeight: "400",
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  website: {
    label: "Website",
    icon: "fa-solid fa-globe",
    defaultProps: {
      label: "Website",
      labelPosition: "Top",
      placeholder: "Enter URL...",
      required: false,
      errorMessage: "Please enter a valid URL",
      fontSize: "12px",
      fontWeight: "400",
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  file: {
    label: "File Attachment",
    icon: "fa-solid fa-paperclip",
    defaultProps: {
      label: "Upload File",
      labelPosition: "Top",
      required: false,
      multiple: false,
      accept: "*/*",
      errorMessage: "Please upload a file",
      fontSize: "12px",
      fontWeight: "400",
      margin: "0px",
      padding: "0px",
      hideLabel: false,
      minImageSize: "0", // Default 0KB
      maxImageSize: "1MB", // Default 1MB
    },
  },
  range: {
    label: "Range",
    icon: "fa-solid fa-sliders",
    defaultProps: {
      label: "Range",
      required: false,
      min: 0,
      max: 100,
      step: 1,
      errorMessage: "Please adjust the range",
      fontSize: "12px",
      fontWeight: "400",
      margin: "0px",
      padding: "0px",
      hideLabel: false, // Added
    },
  },
  saveDraftButton: {
    label: "Save Draft Button",
    icon: "fa-solid fa-save", // Using a save icon from Font Awesome
  },
};
