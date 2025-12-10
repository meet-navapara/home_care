import * as yup from "yup";
// ReviewNotes :-P0- Implement password regex validation across all forms, excluding the Login

const phoneRegex = /^\(\d{3}\) \d{3}-\d{4}$/; // Format: (123) 456-7890
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@#$%^&*()_+!~]{8,}$/;
const wordLimit = (max, msg) => {
  return yup.string().test("wordLimit", msg, (value) => {
    if (!value) return true;
    const words = value.trim().split(/\s+/);
    return words.length <= max;
  });
};

export const LoginSchema = yup.object().shape({
  Email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
  Password: yup.string().required("Password is required"),
});
export const ForgetPswrdSchema = yup.object().shape({
  Email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
});
export const ResetPswrdSchema = yup.object().shape({
  Password: yup
    .string()
    .required("New Password is required")
    .matches(
      passwordRegex,
      "Password must be 8+ characters with at least 1 letter & 1 number. Special characters allowed."
    ),
  ConfirmPassword: yup
    .string()
    .required("Confirm Password is required")
    .oneOf([yup.ref("Password")], "Passwords must match"),
});

export const ProfilePersonalDetailsSchema = yup.object().shape({
  FirstName: yup
    .string()
    .required("First name is required")
    .max(50, "First name can’t be longer than 50 characters"),
  LastName: yup
    .string()
    .required("Last name is required")
    .max(50, "Last name can’t be longer than 50 characters"),
});
export const GuestLoginSchema = yup.object().shape({
  AttendancePIN: yup.string().required("Attendance pin is required"),
  DOB: yup.date().typeError("DOB is required").required("DOB is required"),
});

export const AddAgencyFormSchema = yup.object().shape({
  FirstName: yup.string().required("First Name is required"),
  LastName: yup.string().required("Last Name is required"),
  OrganizationName: yup.string().required("Agency Name is required"),
  ContactName: yup.string().required("Contact Name is required"),
  Email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
  Phone: yup
    .string()
    .required("Phone is required")
    .matches(phoneRegex, "Invalid phone number"),
  Fax: yup
    .string()
    .nullable()
    .notRequired()
    .test("is-valid-fax", "Invalid fax number", function (value) {
      if (!value) return true; // Skip if empty
      return phoneRegex.test(value);
    }),
  Address: yup.string().required("Address is required"),
  Password: yup
    .string()
    .required("Password is required")
    .matches(
      passwordRegex,
      "Password must be 8+ characters with at least 1 letter & 1 number. Special characters allowed."
    ),
  ConfirmPassword: yup
    .string()
    .required("Confirm Password is required")
    .oneOf([yup.ref("Password")], "Passwords must match"),
  Logo: yup
    .mixed()
    .required("Logo is required")
    .test("fileExists", "Logo is required", (value) => {
      return value && value.length > 0;
    })
    .test("fileSize", "Logo file size must be less than 2MB", (value) => {
      if (!value || value.length === 0) return false; // Skip if no file (handled by fileExists)
      const maxSize = 2 * 1024 * 1024; // 2MB in bytes
      return value[0].size <= maxSize;
    }),
  Offices: yup
    .array()
    .of(
      yup.object().shape({
        AgencyId: yup.string().required("Agency ID is required"),
        OfficeId: yup.string().required("Office ID is required"),
        OfficeName: yup.string().required("Office Name is required"),
        Status: yup.boolean().required("Status is required"),
      })
    )
    .min(1, "At least one office is required")
    .required("Offices is required"),
});

export const EditAgencyFormSchema = (existingLogo) =>
  yup.object().shape({
    FirstName: yup.string().required("First Name is required"),
    LastName: yup.string().required("Last Name is required"),
    OrganizationName: yup.string().required("Agency Name is required"),
    ContactName: yup.string().required("Contact Name is required"),
    Email: yup
      .string()
      .email("Invalid email format")
      .required("Email is required"),
    Phone: yup
      .string()
      .required("Phone is required")
      .matches(phoneRegex, "Invalid phone number"),
    Fax: yup
      .string()
      .nullable()
      .notRequired()
      .test("is-valid-fax", "Invalid fax number", function (value) {
        if (!value) return true; // Skip if empty
        return phoneRegex.test(value);
      }),
    Address: yup.string().required("Address is required"),
    Status: yup.string().required("Status is required"),
    Logo: yup.mixed().when([], {
      is: () => existingLogo,
      then: () => yup.mixed().notRequired(), // Skip all validation if existingLogo is a non-empty string
      otherwise: () =>
        yup
          .mixed()
          .test("fileRequired", "Logo is required", (value) => {
            return value && value.length > 0;
          })
          .test("fileSize", "Logo file size must be less than 2MB", (value) => {
            if (!value || value.length === 0) return false;
            const maxSize = 2 * 1024 * 1024; // 2MB in bytes

            return value?.size <= maxSize;
          }),
    }),
    Offices: yup
      .array()
      .of(
        yup.object().shape({
          AgencyId: yup.string().required("Agency ID is required"),
          OfficeId: yup.string().required("Office ID is required"),
          OfficeName: yup.string().required("Office Name is required"),
          Status: yup.boolean().required("Status is required"),
        })
      )
      .min(1, "At least one office is required")
      .required("Offices is required"),
  });

// ReviewNotes :- P1- Define Image type and size

export const AddAgencyUserSchema = yup.object().shape({
  FirstName: yup
    .string()
    .required("First Name is required")
    .max(50, "Maximum 50 characters allowed"),
  LastName: yup
    .string()
    .required("Last Name is required")
    .max(50, "Maximum 50 characters allowed"),
  Email: yup
    .string()
    .required("Email is required")
    .email("Invalid email format"),
  Password: yup
    .string()
    .required("Password is required")
    .matches(
      passwordRegex,
      "Password must be 8+ characters with at least 1 letter & 1 number. Special characters allowed."
    ),
  ConfirmPassword: yup
    .string()
    .required("Confirm Password is required")
    .oneOf([yup.ref("Password"), null], "Passwords must match"),
  Status: yup.boolean().required("Status is required"),
  Modules: yup.array().min(1, "At least one permission must be selected"),
});

export const EditAgencyUserSchema = yup.object().shape({
  FirstName: yup
    .string()
    .required("First Name is required")
    .max(50, "Maximum 50 characters allowed"),
  LastName: yup
    .string()
    .required("Last Name is required")
    .max(50, "Maximum 50 characters allowed"),
  Email: yup
    .string()
    .required("Email is required")
    .email("Invalid email format"),

  Status: yup.boolean().required("Status is required"),
  Modules: yup.array().min(1, "At least one permission must be selected"),
});

export const PhoneCarrierSchema = yup.object().shape({
  CarrierName: yup.string().trim().required("Carrier name is required"),
  EndpointUrl: yup
    .string()
    .trim()
    .url("Please enter a valid URL")
    .required("Endpoint URL is required"),
});

export const ITPSMTPConfigSchema = yup.object().shape({
  Host: yup.string().required("Host is required"),
  Port: yup
    .number()
    .typeError("Port must be a number")
    .required("Port is required"),
  Username: yup.string().required("Username is required"),
  Password: yup.string().required("Password is required"),
  Encryption: yup.string().oneOf(["1", "2", "3"], "Invalid encryption type"),
  FromName: yup.string().required("From Name is required"),
  FromEmail: yup
    .string()
    .email("Invalid email format")
    .required("From Email is required"),
});

const FILE_SIZE = 2 * 1024 * 1024; // 2MB
const SUPPORTED_FORMATS = [
  "image/jpg",
  "image/jpeg",
  "image/png",
  "image/svg+xml",
];

// **Main Settings Schema**
export const TimesheetMainSettingsSchema = yup.object().shape({
  GeneralInstructionTextArea: yup.string().when("GeneralInstruction", {
    is: true,
    then: (schema) =>
      schema
        .required("General Instruction is required")
        .test(
          "check-html-empty",
          "General Instruction is required",
          (value) => {
            if (!value) return false;
            const text = value.replace(/<[^>]*>/g, "").trim();
            return text.length > 0;
          }
        ),
    otherwise: (schema) => schema.notRequired(),
  }),
  SupportVideoLink: yup
    .string()
    .nullable()
    .notRequired()
    .matches(
      /^$|^https?:\/\/[\w.-]+\.[\w.-]+.*$/,
      "Enter a valid URL (or leave blank)"
    ),
  HHAAttachPDF: yup.boolean(),
  CaregiverSSN: yup.boolean(),
  PatientMedicaId: yup.boolean(),
  Coordinator: yup.boolean(),
  GeneralInstruction: yup.boolean(),
});

// **Offices Schema**
export const TimesheetOfficesSchema = yup.object().shape({
  Offices: yup.array().of(
    yup.object().shape({
      Id: yup.mixed().required(),
      Status: yup.boolean(),
    })
  ),
  // Include HHAAttachPDF for validation context
  HHAAttachPDF: yup.boolean(),
});

// **Agencies Schema**
export const TimesheetAgenciesSchema = yup.object().shape({
  Agency: yup.array().of(
    yup.object().shape({
      AgencyID: yup.mixed().required("Agency ID is required"),
      Logo: yup
        .mixed()
        .nullable()
        .test("fileSize", "File too large, max 2MB", (value) => {
          if (!value) return true; // Logo is optional
          return value.size <= FILE_SIZE;
        })
        .test("fileFormat", "Unsupported Format", (value) => {
          if (!value) return true; // Logo is optional
          return SUPPORTED_FORMATS.includes(value.type);
        }),
      EmailTemplate: yup
        .string()
        .nullable()
        .max(2000, "Email template cannot exceed 2000 characters"),
      SMSTemplate: yup
        .string()
        .nullable()
        .max(500, "SMS template cannot exceed 500 characters"),
      MinimumPOCTask: yup
        .number()
        .nullable()
        .transform((value, originalValue) => {
          // Handle empty string and convert to number
          if (
            originalValue === "" ||
            originalValue === null ||
            originalValue === undefined
          ) {
            return null;
          }
          return Number(originalValue);
        })
        .min(0, "Minimum POC Task must be 0 or greater")
        .max(100, "Minimum POC Task cannot exceed 100"),
      MinimumPersonalTask: yup
        .number()
        .nullable()
        .transform((value, originalValue) => {
          // Handle empty string and convert to number
          if (
            originalValue === "" ||
            originalValue === null ||
            originalValue === undefined
          ) {
            return null;
          }
          return Number(originalValue);
        })
        .min(0, "Minimum Personal Task must be 0 or greater")
        .max(100, "Minimum Personal Task cannot exceed 100"),
    })
  ),
});

// **Combined Schema (for backward compatibility if needed)**
export const TimesheetCustomizationSchema = yup.object().shape({
  // Main Settings
  GeneralInstructionTextArea: yup.string().when("GeneralInstruction", {
    is: true,
    then: (schema) =>
      schema
        .required("General Instruction is required")
        .test(
          "check-html-empty",
          "General Instruction is required",
          (value) => {
            if (!value) return false;
            const text = value.replace(/<[^>]*>/g, "").trim();
            return text.length > 0;
          }
        ),
    otherwise: (schema) => schema.notRequired(),
  }),
  SupportVideoLink: yup
    .string()
    .nullable()
    .notRequired()
    .matches(
      /^$|^https?:\/\/[\w.-]+\.[\w.-]+.*$/,
      "Enter a valid URL (or leave blank)"
    ),
  HHAAttachPDF: yup.boolean(),
  CaregiverSSN: yup.boolean(),
  PatientMedicaId: yup.boolean(),
  Coordinator: yup.boolean(),
  GeneralInstruction: yup.boolean(),

  // Offices
  Offices: yup.array().of(
    yup.object().shape({
      Id: yup.mixed().required(),
      Status: yup.boolean(),
    })
  ),

  // Agencies
  Agency: yup.array().of(
    yup.object().shape({
      AgencyID: yup.mixed().required("Agency ID is required"),
      Logo: yup
        .mixed()
        .nullable()
        .test("fileSize", "File too large, max 2MB", (value) => {
          if (!value) return true;
          return value.size <= FILE_SIZE;
        })
        .test("fileFormat", "Unsupported Format", (value) => {
          if (!value) return true;
          return SUPPORTED_FORMATS.includes(value.type);
        }),
      EmailTemplate: yup
        .string()
        .nullable()
        .max(2000, "Email template cannot exceed 2000 characters"),
      SMSTemplate: yup
        .string()
        .nullable()
        .max(500, "SMS template cannot exceed 500 characters"),
      MinimumPOCTask: yup
        .number()
        .nullable()
        .transform((value, originalValue) => {
          if (
            originalValue === "" ||
            originalValue === null ||
            originalValue === undefined
          ) {
            return null;
          }
          return Number(originalValue);
        })
        .min(0, "Minimum POC Task must be 0 or greater")
        .max(100, "Minimum POC Task cannot exceed 100"),
      MinimumPersonalTask: yup
        .number()
        .nullable()
        .transform((value, originalValue) => {
          if (
            originalValue === "" ||
            originalValue === null ||
            originalValue === undefined
          ) {
            return null;
          }
          return Number(originalValue);
        })
        .min(0, "Minimum Personal Task must be 0 or greater")
        .max(100, "Minimum Personal Task cannot exceed 100"),
    })
  ),
});

export const TicketMailConfigSchema = yup.object().shape({
  Provider: yup.string().required("Provider is required"),
  Email: yup.string().email("Invalid Email").required("Email is required"),
  AppPassword: yup.string().when("Provider", {
    is: "gmail",
    then: (schema) => schema.required("App Password is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  ClientId: yup.string().when("Provider", {
    is: "outlook",
    then: (schema) => schema.required("Client ID is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  ClientSecret: yup.string().when("Provider", {
    is: "outlook",
    then: (schema) => schema.required("Client Secret is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  TenantID: yup.string().when("Provider", {
    is: "outlook",
    then: (schema) => schema.required("Tenant ID is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  AccessToken: yup.string().notRequired(),
});
// SetUP Module

// profile picture schema

export const ProfilePictureSchema = yup.object().shape({
  ProfilePictureUrl: yup
    .mixed()
    .test("fileSize", "Image must be less than 2MB", (value) => {
      if (!value?.length) return true;
      return value[0]?.size <= 2 * 1024 * 1024;
    })
    .test("fileType", "Only JPG, PNG, or JPEG allowed", (value) => {
      if (!value?.length) return true;
      return ["image/jpeg", "image/png", "image/jpg"].includes(value[0]?.type);
    }),
});

export const SMSBlastFilterSchema = yup.object().shape({
  BlastId: yup.string().max(10, "Blast ID must be at most 10 characters"),

  BlastName: yup
    .string()
    .max(100, "Blast Name must be at most 100 characters")
    .trim(),

  BlastMessage: yup
    .string()
    .max(100, "Blast Message must be at most 100 characters"),

  CategoryId: yup.string(),

  StartDate: yup.string().nullable(),

  EndDate: yup
    .string()
    .nullable()
    .when("StartDate", {
      is: (val) => !!val,
      then: (schema) =>
        schema.required("End Date is required when Start Date is selected"),
      otherwise: (schema) => schema.notRequired(),
    }),
});

export const AddCaregiverStep1Schema = yup.object().shape({
  BlastName: yup
    .string()
    .required("Blast Name is required")
    .max(100, "Blast Name must be at most 100 characters"),
  BlastMessage: yup
    .string()
    .required("Blast Message is required")
    .max(5000, "Blast Message must be at most 5000 characters"),
  CategoryId: yup.string().required("Category is required"),
});

export const step2FilterSchema = yup.object().shape({
  NotificationEmail: yup
    .string()
    .email("Please enter a valid email address")
    .nullable(),
  ZipCode: yup
    .string()
    .notRequired()
    .test(
      "is-valid-zip",
      "Zip code must be 5 digits or 9 digits (12345 or 12345-6789)",
      (value) => !value || value === "" || /^\d{5}(-\d{4})?$/.test(value)
    ),
});

export const AddCaregiverStep2Schema = yup.object().shape({
  Contacts: yup
    .array()
    .min(1, "At least one recipient is required")
    .required("At least one recipient is required"),
});

// Ticket System Add Ticket
export const AddTicketSchema = yup.object().shape({
  Type: yup.string().required("Type is required"),
  PatientName: yup.string().when("Type", {
    is: "1",
    then: (schema) => schema.trim().required("Patient Name is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  AdmissionID: yup.string().when("Type", {
    is: "1",
    then: (schema) => schema.trim().required("Admission ID is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  ContractName: yup.string().when("Type", {
    is: "2",
    then: (schema) => schema.trim().required("Contract Name is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  CaregiverName: yup.string().when("Type", {
    is: "3",
    then: (schema) => schema.trim().required("Caregiver Name is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  CaregiverCode: yup.string().when("Type", {
    is: "3",
    then: (schema) => schema.trim().required("Caregiver Code is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  Category: yup.string().required("Category is required"),
  SubCategory: yup.string().required("Sub-Category is required"),
  Priority: yup.string().required("Priority is required"),
  GrantOwner: yup.string().required("Grant Owner is required"),
  Subject: yup.string().trim().required("Subject is required"),
  Note: yup.string().trim().notRequired(),
  Description: yup.string().trim().notRequired(),
  MultipleAssignments: yup
    .array()
    .of(
      yup.object().shape({
        AssignUser: yup.string().required("Assign User is required"),
        Description: yup.string().trim().notRequired(),
      })
    )
    .min(1, "At least one assigned user is required"),
  Attachments: yup
    .array()
    .of(yup.mixed())
    .notRequired()
    .test("fileSize", "Each attachment must be less than 2MB", (value) => {
      if (!value || !Array.isArray(value) || value.length === 0) return true;
      const maxSize = 2 * 1024 * 1024; // 2MB in bytes
      return value.every(
        (file) => file instanceof File && file.size <= maxSize
      );
    })
    .test(
      "fileType",
      "Only .jpg, .jpeg, .png, .pdf, .doc, .docx, .xlsx, .csv, .txt files are allowed",
      (value) => {
        if (!value || !Array.isArray(value) || value.length === 0) return true;
        const allowedExtensions = [
          ".jpg",
          ".jpeg",
          ".png",
          ".pdf",
          ".doc",
          ".docx",
          ".xlsx",
          ".csv",
          ".txt",
        ];
        return value.every((file) => {
          const fileExtension = `.${file.name.split(".").pop().toLowerCase()}`;
          return allowedExtensions.includes(fileExtension);
        });
      }
    ),
});

// Ticket System Edit Ticket
export const EditTicketSchema = yup.object().shape({
  Type: yup.string().required("Type is required"),
  PatientName: yup.string().when("Type", {
    is: "1",
    then: (schema) => schema.trim().required("Patient Name is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  AdmissionID: yup.string().when("Type", {
    is: "1",
    then: (schema) => schema.trim().required("Admission ID is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  ContractName: yup.string().when("Type", {
    is: "2",
    then: (schema) => schema.trim().required("Contract Name is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  CaregiverName: yup.string().when("Type", {
    is: "3",
    then: (schema) => schema.trim().required("Caregiver Name is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  CaregiverCode: yup.string().when("Type", {
    is: "3",
    then: (schema) => schema.trim().required("Caregiver Code is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  Category: yup.string().required("Category is required"),
  SubCategory: yup.string().required("Sub-Category is required"),
  Priority: yup.string().required("Priority is required"),
  Status: yup.string().required("Status is required"),
  Subject: yup.string().trim().required("Subject is required"),
  Note: yup.string().trim().notRequired(),
  Description: yup.string().trim().notRequired(),
  Attachments: yup
    .array()
    .of(yup.mixed())
    .notRequired()
    .test("fileSize", "Each attachment must be less than 2MB", (value) => {
      if (!value || !Array.isArray(value) || value.length === 0) return true;
      const maxSize = 2 * 1024 * 1024; // 2MB in bytes
      return value.every(
        (file) => file instanceof File && file.size <= maxSize
      );
    })
    .test(
      "fileType",
      "Only .jpg, .jpeg, .png, .pdf, .doc, .docx, .xlsx, .csv, .txt files are allowed",
      (value) => {
        if (!value || !Array.isArray(value) || value.length === 0) return true;
        const allowedExtensions = [
          ".jpg",
          ".jpeg",
          ".png",
          ".pdf",
          ".doc",
          ".docx",
          ".xlsx",
          ".csv",
          ".txt",
        ];
        return value.every((file) => {
          const fileExtension = `.${file.name?.split(".").pop().toLowerCase()}`;
          return allowedExtensions.includes(fileExtension);
        });
      }
    ),
});

// Ticket System Add New Category

export const TicketAddCategorySchema = yup.object().shape({
  ParentId: yup.string().notRequired(), // Optional, as "Root" is a valid selection
  Category: yup
    .string()
    .trim()

    .required("Category is required"),
  Status: yup.boolean().required("Status is required"),
});

// Ticket System Edit New Category
export const TicketEditCategorySchema = yup.object().shape({
  ParentId: yup.string().notRequired(), // Optional, as "Root" is valid
  Category: yup.string().trim().required("Category is required"),
  Status: yup.boolean().required("Status is required"),
});

// Ticket System View Ticket Comment

export const TicketCommentSchema = yup.object().shape({
  Comment: yup
    .string()
    .trim()
    .min(1, "Comment cannot be empty")
    .required("Comment is required"),
  Attachments: yup.mixed().notRequired(),
});

// Ticket System Send mail

export const TicketSendMailSchema = yup.object().shape({
  To: yup
    .string()
    .email("Must be a valid email")
    .required("Recipient email is required"),
  Subject: yup.string().trim().required("Subject is required"),
  Description: yup
    .string()

    .required("Description is required"),
});

// ==== Validation Schema ====
export const TicketSetReminderSchema = yup.object().shape({
  ReminderDate: yup
    .date()
    .required("Reminder date and time is required")
    .typeError("Reminder date and time is required"),
});

// ---- Validation Schema ----
export const TicketAssignUserSchema = yup.object().shape({
  AssignUser: yup.string().required("Please select a user"),
  Description: yup.string().required("Description is required"),
});

export const TicketMarkCompleteSchema = yup.object().shape({
  Reason: yup.string().required("Reason for Mark Complete is required"),
});

// AI Work Flow Agent

// Validation schema
export const CreditsAlertSettingsschema = yup.object().shape({
  CriticalAlert: yup.boolean(),
  CustomAlert: yup.boolean(),

  AlertEmail: yup.string().when(["CriticalAlert", "CustomAlert"], {
    is: (CriticalAlert, CustomAlert) => CriticalAlert || CustomAlert,
    then: (schema) =>
      schema
        .required(
          "Alert email is required when Critical or Custom Alert is enabled"
        )
        .email("Please enter a valid email address"),
    otherwise: (schema) =>
      schema
        .nullable()
        .notRequired()
        .email("Please enter a valid email address"),
  }),

  AlertThreshold: yup
    .number()
    .transform((value, originalValue) =>
      String(originalValue).trim() === "" ? undefined : value
    ) // "" ko undefined banane ke liye
    .typeError("Alert threshold must be a number")
    .min(1, "Alert threshold must be at least 1")
    .max(10000, "Alert threshold cannot exceed 10,000")
    .when("CustomAlert", {
      is: true,
      then: (schema) =>
        schema.required(
          "Alert threshold is required when Custom Alert is enabled"
        ),
      otherwise: (schema) => schema.notRequired(),
    }),
});

// ai report validations for save chat model

export const SaveChatSchema = yup.object().shape({
  ConversationName: yup
    .string()
    .required("Conversation name is required")
    .max(50, "Maximum 50 characters allowed"),
  FolderId: yup.string().required("Please select a folder"),
  FolderName: yup.string().when("FolderId", {
    is: (val) => val === "-1",
    then: (schema) =>
      schema.required("Folder name is required").max(20, "Max 20 characters"),
    otherwise: (schema) => schema.notRequired(),
  }),
});

export const AiStaffingSetupSchema = yup.object().shape({
  scriptTitle: yup
    .string()
    .required("Script Title is required")
    .max(100, "Title cannot exceed 100 characters"),
  scriptContent: yup
    .string()
    .required("Script Content is required")
    .max(1000, "Content cannot exceed 1000 characters"),
  startTime: yup.string().required("Start Time is required"),
  endTime: yup.string().required("End Time is required"),
  callMode: yup
    .string()
    .oneOf(["one", "all"])
    .required("Call Mode is required"),
});

export const SendmessageCaregiverSchema = yup.object({
  message: yup.string().trim().required("Message is required"),
});

// fill specific shift schema for ai staffing agent

export const FillSpecificShiftschema = yup.object().shape({
  OpenShiftsOnly: yup.boolean(),
  Coordinator: yup.object().nullable().required("Coordinator is required"),
  Patient: yup
    .object({
      value: yup.string().required(),
      label: yup.string().required(),
      zip: yup.string().nullable(),
      original: yup.mixed().nullable(),
    })
    .nullable()
    .required("Patient is required"),
  Week: yup.string().required("Week is required"),
});
export const FillMasterWeekschema = yup.object().shape({
  Coordinator: yup.object().nullable().required("Coordinator is required"),
  Patient: yup
    .object({
      value: yup.string().required(),
      label: yup.string().required(),
      zip: yup.string().nullable(),
      original: yup.mixed().nullable(),
    })
    .nullable()
    .required("Patient is required"),
});
