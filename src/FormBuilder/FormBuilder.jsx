import React, { useState, useCallback, useRef } from "react";
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import {
  DndContext,
  closestCenter,
  useDroppable,
  useDraggable,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { restrictToFirstScrollableAncestor } from "@dnd-kit/modifiers";
import FieldEditor from "./FieldEditor";
import FieldComponent from "./FieldComponent";
import { FIELD_TYPES } from "./FieldTypes";

// Utility function to validate CSS units
const isValidCSSUnit = (value) => {
  if (!value) return true;
  return /^(\d*\.?\d+)(px|rem|em|%)$/.test(value);
};

// Custom Draggable component for field types in the sidebar
function DraggableFieldType({ id, label, icon }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id,
      data: { isFieldType: true, label, icon },
    });

  const style = {
    // transform: CSS.Transform.toString(transform),
    opacity: isDragging ? 0 : 1,
    // transition: "all 200ms ease",
    zIndex: isDragging ? 1000 : "auto",
    boxShadow: isDragging ? "0 4px 12px rgba(0, 0, 0, 0.2)" : "none",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`relative flex cursor-grab items-center gap-2 p-[8px] px-[10px] shadow-xl text-left bg-white rounded-md cursor-move text-[#000] border border-[#ddd] ${
        !isDragging
          ? "hover:!bg-[#181e46] hover:border-white/40 hover:text-[#fff] hover:shadow-md"
          : ""
      }`}
    >
      <i className={`text-[16px] ${icon}`}></i>
      <span className="text-xs font-normal text-nowrap">{label}</span>
    </div>
  );
}

function SortableField({
  field,
  index,
  onEdit,
  onDelete,
  isPlaceholder,
  parentPath = [],
  isOverField,
  overId,
  dropPosition,
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: field.id,
    data: { isFormField: true, parentPath, field },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition: transition || "all 200ms ease",
    opacity: isDragging ? 0 : 1,
    zIndex: isDragging ? 1000 : "auto",
    boxShadow: isDragging ? "0 4px 12px rgba(0, 0, 0, 0.2)" : "none",
  };

  const { setNodeRef: setNestedDroppableRef, isOver: isNestedOver } =
    useDroppable({
      id: `nested-${field.id}`,
      data: { parentId: field.id, parentPath: [...parentPath, field.id] },
    });

  const hasFontStyles = [
    "customButton",
    "headerText",
    "label",
    "paragraph",
    "select",
    "tags",
    "checkbox",
    "radio",
    "text",
    "email",
    "number",
    "phone",
    "password",
    "textarea",
    "fieldset",
    "rating",
    "date",
    "signature",
    "website",
    "file",
    "range",
    "camera",
  ].includes(field.type);

  const hasPadding = ![
    "headerText",
    "label",
    "paragraph",
    "lineBreak",
  ].includes(field.type);

  const containerStyle = {
    margin: isValidCSSUnit(field.margin) ? field.margin : "8px",
    ...(hasPadding && {
      padding: isValidCSSUnit(field.padding) ? field.padding : "8px",
    }),
  };

  const textStyle = hasFontStyles
    ? {
        fontSize: isValidCSSUnit(field.fontSize) ? field.fontSize : "16px",
        fontWeight: field.fontWeight || "400",
      }
    : {};

  if (isPlaceholder) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-blue-500/20 border-2 border-dashed border-blue-500 rounded-lg p-4 min-h-[60px] my-2"
      >
        <p className="text-blue-400 text-center">Drop here</p>
      </div>
    );
  }

  const renderFieldPreview = () => {
    if (field.type === "fieldset") {
      return (
        <div
          className="border border-gray-300 p-4 rounded-lg shadow-sm"
          style={containerStyle}
        >
          <legend
            className="text-sm font-semibold text-gray-700 px-2 bg-white"
            style={textStyle}
          >
            {field.legend || field.label || "Untitled Fieldset"}
          </legend>
          <div className="mt-2 text-gray-500 text-sm text-center italic">
            {field.fields && field.fields.length > 0
              ? `(Contains ${field.fields.length} nested field${
                  field.fields.length > 1 ? "s" : ""
                })`
              : "(Add nested fields)"}
          </div>
        </div>
      );
    }

    if (field.type.match(/Columns$/)) {
      const columns =
        field.columns || parseInt(field.type.match(/\d+/)?.[0] || 2);
      return (
        <div
          className="border border-gray-300 w-[100%] p-4 rounded-lg shadow-sm"
          style={containerStyle}
        >
          <h4
            className="text-sm font-semibold text-gray-700 mb-2"
            style={textStyle}
          >
            {field.label || `${columns} Columns`}
          </h4>
          <div
            className={`grid gap-2`}
            style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
          >
            {field.fields && field.fields.length > 0
              ? field.fields.map((subField, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-100 h-10 rounded flex items-center justify-center text-xs text-gray-600 border border-gray-200"
                    style={textStyle}
                  >
                    {subField.label || `Field ${idx + 1}`}
                  </div>
                ))
              : Array.from({ length: columns }).map((_, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-100 h-10 rounded flex items-center justify-center text-xs text-gray-600 border border-gray-200"
                    style={textStyle}
                  >
                    Placeholder
                  </div>
                ))}
          </div>
        </div>
      );
    }

    return (
      <div className="flex items-center space-x-3">
        <i className={`${FIELD_TYPES[field.type].icon} text-xl`}></i>
        <div>
          <h5 className="mb-0 text-[#000]">{field.label}</h5>
          <p className="text-sm text-[#000]/70">
            {FIELD_TYPES[field.type].label}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div>
      {isOverField && dropPosition === "above" && (
        <div className="bg-blue-500/20 border-2 border-dashed border-blue-500 rounded-lg p-2 min-h-[30px] mb-2">
          <p className="text-blue-400 text-center text-sm">Drop above</p>
        </div>
      )}
      <div
        ref={setNodeRef}
        style={style}
        id={field.id}
        className={`field-item bg-[#fff] shadow-lg backdrop-blur-sm rounded-lg px-4 py-3 border border-[#000]/20 ${
          !isDragging ? "hover:border-white/40 hover:shadow-md" : ""
        }`}
      >
        <div className="flex items-center w-[100%] rounded-lg justify-between relative">
          {renderFieldPreview()}
          <div
            className={`${
              (field.type.match(/Columns$/) && field.fields) ||
              field.type === "fieldset"
                ? "mt-2 absolute top-[2px] right-2"
                : ""
            } flex items-center space-x-2`}
          >
            <div
              {...attributes}
              {...listeners}
              className="py-2 cursor-grab px-3 rounded-md text-[#000] cursor-move hover:bg-[#fff]/70 transition-colors"
            >
              <i className="fas fa-grip-vertical label-icon text-[16px]"></i>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onEdit({
                  field,
                  path: parentPath.length ? [...parentPath, index] : [index],
                });
              }}
              className="py-2 px-3 rounded-md hover:bg-[#fff]/70 hover:border-[#000] transition-colors text-[#000]"
              aria-label={`Edit ${field.label}`}
            >
              <i className="fa-solid fa-pen-to-square text-[16px]"></i>
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(field.id, parentPath);
              }}
              className="py-2 px-3 rounded-md hover:bg-[#fff]/70 hover:border-white transition-colors text-[#000]"
              aria-label={`Delete ${field.label}`}
            >
              <i className="fa-solid fa-trash text-[16px]"></i>
            </button>
          </div>
        </div>
        {(field.type === "fieldset" || field.type.match(/Columns$/)) && (
          <div
            ref={setNestedDroppableRef}
            className={`mt-2 p-2 rounded-lg flex flex-col justify-center gap-4 min-h-[60px] border-2 border-dashed border-gray-300`}
          >
            <SortableContext
              items={field.fields ? field.fields.map((f) => f.id) : []}
              strategy={verticalListSortingStrategy}
            >
              {isNestedOver && (!field.fields || field.fields.length === 0) && (
                <div className="bg-blue-500/20 border-2 border-dashed border-blue-500 rounded-lg p-4 min-h-[60px] my-2">
                  <p className="text-blue-400 text-center">Drop here</p>
                </div>
              )}
              {isNestedOver &&
                field.fields &&
                field.fields.length > 0 &&
                dropPosition === "above" && (
                  <div className="bg-blue-500/20 border-2 border-dashed border-blue-500 rounded-lg p-2 min-h-[30px] mb-2">
                    <p className="text-gray-400 text-center text-sm">
                      Drop at top
                    </p>
                  </div>
                )}
              {field.fields &&
                field.fields.map((subField, idx) => (
                  <div key={subField.id}>
                    {isNestedOver &&
                      overId === subField.id &&
                      dropPosition === "above" && (
                        <div className="bg-blue-500/20 border-2 border-dashed border-blue-500 rounded-lg p-2 min-h-[30px] mb-2">
                          <p className="text-blue-400 text-center text-sm">
                            Drop above
                          </p>
                        </div>
                      )}
                    <SortableField
                      field={subField}
                      index={idx}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      parentPath={[...parentPath, field.id]}
                      isOverField={overId === subField.id}
                      overId={overId}
                      dropPosition={dropPosition}
                    />
                    {isNestedOver &&
                      overId === subField.id &&
                      dropPosition === "below" && (
                        <div className="bg-blue-500/20 border-2 border-dashed border-blue-500 rounded-lg p-2 min-h-[30px] mt-2">
                          <p className="text-gray-400 text-center text-sm">
                            Drop below
                          </p>
                        </div>
                      )}
                  </div>
                ))}
              {(!field.fields || field.fields.length === 0) &&
                !isNestedOver && (
                  <div className="text-center text-gray-400 text-sm">
                    Drop fields here
                  </div>
                )}
              {isNestedOver &&
                field.fields &&
                field.fields.length > 0 &&
                dropPosition === "below" && (
                  <div className="bg-blue-500/20 border-2 border-dashed border-blue-500 rounded-lg p-2 min-h-[30px] mt-2">
                    <p className="text-gray-400 text-center text-sm">
                      Drop at bottom
                    </p>
                  </div>
                )}
            </SortableContext>
          </div>
        )}
      </div>
      {isOverField && dropPosition === "below" && (
        <div className="bg-blue-500/20 border-2 border-dashed border-blue-500 rounded-lg p-2 min-h-[30px] mt-2">
          <p className="text-blue-400 text-center text-sm">Drop below</p>
        </div>
      )}
    </div>
  );
}

export default function FormBuilder({
  formName,
  activeTab,
  setFormData,
  formData,
  formDesc,
  setValidateOnSubmit,
  validateOnSubmit,
  setFields,
  fields,
}) {
  const [editingField, setEditingField] = useState(null);
  const [generatedCode, setGeneratedCode] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeDrag, setActiveDrag] = useState(null);
  const [overId, setOverId] = useState(null);
  const [dropPosition, setDropPosition] = useState(null);
  const containerRef = useRef(null);

  const { setNodeRef: setFieldsDroppableRef, isOver: isFieldsOver } =
    useDroppable({
      id: "fields",
      data: { isDroppableArea: true },
    });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const deleteField = (fieldId, parentPath = []) => {
    setFields((prev) => {
      const updateNestedFields = (fieldsArray, path) => {
        if (path.length === 0) {
          return fieldsArray.filter((field) => field.id !== fieldId);
        }

        const [currentParentId, ...remainingPath] = path;
        return fieldsArray.map((field) => {
          if (field.id === currentParentId) {
            if (remainingPath.length === 0) {
              return {
                ...field,
                fields: field.fields.filter((f) => f.id !== fieldId),
              };
            }
            return {
              ...field,
              fields: updateNestedFields(field.fields || [], remainingPath),
            };
          }
          if (field.type === "fieldset" || field.type.match(/Columns$/)) {
            return {
              ...field,
              fields: updateNestedFields(field.fields || [], path),
            };
          }
          return field;
        });
      };

      return updateNestedFields([...prev], parentPath);
    });

    setFormData((prev) => {
      const newData = { ...prev };
      delete newData[fieldId];
      return newData;
    });
  };

  const updateField = (updatedField, path = [], shouldClose = true) => {
    if (path.length > 1) {
      setFields((prev) => {
        const updateNested = (fieldsArray) =>
          fieldsArray.map((field) =>
            field.id === path[0]
              ? {
                  ...field,
                  fields: updateNested(field.fields || []).map(
                    (subField, subIdx) =>
                      path[1] === subIdx ? updatedField : subField
                  ),
                }
              : field.type.match(/Columns$/) || field.type === "fieldset"
              ? { ...field, fields: updateNested(field.fields || []) }
              : field
          );
        return updateNested([...prev]);
      });
    } else {
      setFields((prev) =>
        prev.map((field, idx) => (path[0] === idx ? updatedField : field))
      );
    }
    if (shouldClose) setEditingField(null);
  };

  const handleFormDataChange = (fieldId, value) => {
    setFormData((prev) => ({ ...prev, [fieldId]: value }));
  };

  const handleDragStart = useCallback((event) => {
    const { active } = event;
    setActiveDrag(active);
    setOverId(null);
    setDropPosition(null);
  }, []);

  const handleDragOver = useCallback(
    (event) => {
      const { active, over, activatorEvent } = event;
      if (!over || active.id === over.id) {
        setOverId(null);
        setDropPosition(null);
        return;
      }

      const isFieldType = active.data.current?.isFieldType;
      const isFormField = active.data.current?.isFormField;
      const isNestedDroppable =
        typeof over.id === "string" && over.id.startsWith("nested-");
      const isFieldsDroppable = over.id === "fields";

      if (isNestedDroppable) {
        const parentId = over.id.replace("nested-", "");
        const overElement = document.getElementById(parentId);
        if (overElement && activatorEvent) {
          const rect = overElement.getBoundingClientRect();
          const cursorY = activatorEvent.clientY;
          const midpoint = rect.top + rect.height / 2;
          setOverId(over.id);
          setDropPosition(cursorY <= midpoint ? "above" : "below");
        } else {
          setOverId(over.id);
          setDropPosition(null);
        }
        return;
      }

      if (isFieldsDroppable) {
        const containerRect = containerRef.current?.getBoundingClientRect();
        if (containerRect && activatorEvent) {
          const cursorY = activatorEvent.clientY - containerRect.top;
          const fieldsHeight = fields.reduce((acc, field) => {
            const fieldElement = document.getElementById(field.id);
            return acc + (fieldElement?.getBoundingClientRect().height || 60);
          }, 0);
          setDropPosition(
            fields.length === 0
              ? "above"
              : cursorY <= fieldsHeight / 2
              ? "above"
              : "below"
          );
        }
        setOverId(over.id);
        return;
      }

      if ((isFieldType || isFormField) && over.data.current?.isFormField) {
        const overElement = document.getElementById(over.id);
        if (overElement && activatorEvent) {
          const rect = overElement.getBoundingClientRect();
          const cursorY = activatorEvent.clientY;
          const midpoint = rect.top + rect.height / 2;
          setOverId(over.id);
          setDropPosition(cursorY <= midpoint ? "above" : "below");
        } else {
          setOverId(null);
          setDropPosition(null);
        }
      } else {
        setOverId(null);
        setDropPosition(null);
      }
    },
    [fields]
  );

  const handleDragEnd = useCallback(
    (event) => {
      const { active, over } = event;
      setActiveDrag(null);
      setOverId(null);
      setDropPosition(null);

      if (!over) return;

      const isFieldType = active.data.current?.isFieldType;
      const isFormField = active.data.current?.isFormField;
      const isNestedDroppable = over.id.startsWith("nested-");
      const isFieldsDroppable = over.id === "fields";

      if (isFieldType) {
        const fieldType = active.id;
        const newField = {
          id: `field_${Date.now()}`,
          type: fieldType,
          ...FIELD_TYPES[fieldType].defaultProps,
        };

        if (isNestedDroppable) {
          const parentPath = over.data.current?.parentPath || [];
          setFields((prev) => {
            const updateNested = (fieldsArray, path) => {
              if (path.length === 0) return fieldsArray;
              const [currentParentId, ...remainingPath] = path;
              return fieldsArray.map((field) =>
                field.id === currentParentId
                  ? {
                      ...field,
                      fields: remainingPath.length
                        ? updateNested(field.fields || [], remainingPath)
                        : dropPosition === "above"
                        ? [newField, ...(field.fields || [])]
                        : [...(field.fields || []), newField],
                    }
                  : field.type.match(/Columns$/) || field.type === "fieldset"
                  ? { ...field, fields: updateNested(field.fields || [], path) }
                  : field
              );
            };
            return updateNested([...prev], parentPath);
          });
          return;
        }

        if (isFieldsDroppable) {
          setFields((prev) => {
            const newFields = [...prev];
            return dropPosition === "above" && newFields.length > 0
              ? [newField, ...newFields]
              : [...newFields, newField];
          });
          return;
        }

        if (over.data.current?.isFormField) {
          const targetParentPath = over.data.current?.parentPath || [];
          setFields((prev) => {
            const updateNested = (fieldsArray, path) => {
              if (path.length === 0) {
                const newFields = [...fieldsArray];
                const overIndex = newFields.findIndex(
                  (field) => field.id === over.id
                );
                if (overIndex !== -1) {
                  newFields.splice(
                    dropPosition === "above" ? overIndex : overIndex + 1,
                    0,
                    newField
                  );
                } else {
                  newFields.push(newField);
                }
                return newFields;
              }
              const [currentParentId, ...remainingPath] = path;
              return fieldsArray.map((field) =>
                field.id === currentParentId
                  ? {
                      ...field,
                      fields: updateNested(field.fields || [], remainingPath),
                    }
                  : field
              );
            };
            return updateNested([...prev], targetParentPath);
          });
          return;
        }
      }

      if (
        isFormField &&
        over.data.current?.isFormField &&
        active.id !== over.id
      ) {
        const activeField = active.data.current.field;
        const parentPath = active.data.current.parentPath;
        const targetParentPath = over.data.current.parentPath;

        if (JSON.stringify(parentPath) === JSON.stringify(targetParentPath)) {
          setFields((prev) => {
            const updateNested = (fieldsArray, path) => {
              if (path.length === 0) {
                const newFields = [...fieldsArray];
                const oldIndex = newFields.findIndex(
                  (field) => field.id === active.id
                );
                const newIndex = newFields.findIndex(
                  (field) => field.id === over.id
                );
                if (oldIndex !== -1 && newIndex !== -1) {
                  const [reorderedItem] = newFields.splice(oldIndex, 1);
                  newFields.splice(
                    dropPosition === "above" ? newIndex : newIndex + 1,
                    0,
                    reorderedItem
                  );
                }
                return newFields;
              }
              const [currentParentId, ...remainingPath] = path;
              return fieldsArray.map((field) =>
                field.id === currentParentId
                  ? {
                      ...field,
                      fields: updateNested(field.fields || [], remainingPath),
                    }
                  : field
              );
            };
            return updateNested([...prev], parentPath);
          });
        } else if (parentPath.length && !targetParentPath.length) {
          setFields((prev) => {
            let movedField = null;
            const updateNested = (fieldsArray, path) => {
              if (path.length === 0) return fieldsArray;
              const [currentParentId, ...remainingPath] = path;
              return fieldsArray.map((field) =>
                field.id === currentParentId
                  ? {
                      ...field,
                      fields: remainingPath.length
                        ? updateNested(field.fields || [], remainingPath)
                        : field.fields.filter((f) => {
                            if (f.id === active.id) {
                              movedField = f;
                              return false;
                            }
                            return true;
                          }),
                    }
                  : field
              );
            };
            let updatedFields = updateNested([...prev], parentPath);
            if (movedField) {
              const overIndex = updatedFields.findIndex(
                (field) => field.id === over.id
              );
              if (overIndex !== -1) {
                updatedFields.splice(
                  dropPosition === "above" ? overIndex : overIndex + 1,
                  0,
                  movedField
                );
              } else {
                updatedFields.push(movedField);
              }
            }
            return updatedFields;
          });
        } else if (!parentPath.length && targetParentPath.length) {
          setFields((prev) => {
            const oldIndex = prev.findIndex((field) => field.id === active.id);
            if (oldIndex === -1) return prev;
            const [movedField] = prev.splice(oldIndex, 1);
            const updateNested = (fieldsArray, path) => {
              if (path.length === 0) return fieldsArray;
              const [currentParentId, ...remainingPath] = path;
              return fieldsArray.map((field) =>
                field.id === currentParentId
                  ? {
                      ...field,
                      fields: remainingPath.length
                        ? updateNested(field.fields || [], remainingPath)
                        : dropPosition === "above"
                        ? [movedField, ...(field.fields || [])]
                        : [...(field.fields || []), movedField],
                    }
                  : field
              );
            };
            return updateNested([...prev], targetParentPath);
          });
        } else if (
          parentPath.length &&
          targetParentPath.length &&
          JSON.stringify(parentPath) !== JSON.stringify(targetParentPath)
        ) {
          setFields((prev) => {
            let movedField = null;
            const updateNestedRemove = (fieldsArray, path) => {
              if (path.length === 0) return fieldsArray;
              const [currentParentId, ...remainingPath] = path;
              return fieldsArray.map((field) =>
                field.id === currentParentId
                  ? {
                      ...field,
                      fields: remainingPath.length
                        ? updateNestedRemove(field.fields || [], remainingPath)
                        : field.fields.filter((f) => {
                            if (f.id === active.id) {
                              movedField = f;
                              return false;
                            }
                            return true;
                          }),
                    }
                  : field
              );
            };
            let updatedFields = updateNestedRemove([...prev], parentPath);
            if (movedField) {
              const updateNestedAdd = (fieldsArray, path) => {
                if (path.length === 0) return fieldsArray;
                const [currentParentId, ...remainingPath] = path;
                return fieldsArray.map((field) =>
                  field.id === currentParentId
                    ? {
                        ...field,
                        fields: remainingPath.length
                          ? updateNestedAdd(field.fields || [], remainingPath)
                          : dropPosition === "above"
                          ? [movedField, ...(field.fields || [])]
                          : [...(field.fields || []), movedField],
                      }
                    : field
                );
              };
              updatedFields = updateNestedAdd(updatedFields, targetParentPath);
            }
            return updatedFields;
          });
        }
      }

      if (isFormField && isNestedDroppable) {
        const targetParentPath = over.data.current?.parentPath || [];
        setFields((prev) => {
          const parentPath = active.data.current.parentPath;
          let movedField = null;
          const updateNestedRemove = (fieldsArray, path) => {
            if (path.length === 0) {
              const oldIndex = fieldsArray.findIndex(
                (field) => field.id === active.id
              );
              if (oldIndex === -1) return fieldsArray;
              [movedField] = fieldsArray.splice(oldIndex, 1);
              return [...fieldsArray];
            }
            const [currentParentId, ...remainingPath] = path;
            return fieldsArray.map((field) =>
              field.id === currentParentId
                ? {
                    ...field,
                    fields: updateNestedRemove(
                      field.fields || [],
                      remainingPath
                    ),
                  }
                : field
            );
          };
          let updatedFields = updateNestedRemove([...prev], parentPath);
          if (movedField) {
            const updateNestedAdd = (fieldsArray, path) => {
              if (path.length === 0) return fieldsArray;
              const [currentParentId, ...remainingPath] = path;
              return fieldsArray.map((field) =>
                field.id === currentParentId
                  ? {
                      ...field,
                      fields: remainingPath.length
                        ? updateNestedAdd(field.fields || [], remainingPath)
                        : dropPosition === "above"
                        ? [movedField, ...(field.fields || [])]
                        : [...(field.fields || []), movedField],
                    }
                  : field
              );
            };
            updatedFields = updateNestedAdd(updatedFields, targetParentPath);
          }
          return updatedFields;
        });
      }
    },
    [fields, dropPosition]
  );

  const generateCode = () => {
    const submitButton = fields.find(
      (f) => f.type === "customButton" && f.action === "Submit"
    );
    const codeTemplate = `import React, { useState } from 'react';
import FieldComponent from './FieldComponent';

const ${formName.replace(/\s+/g, "")}Form = () => {
    const [formData, setFormData] = useState({});
    const [validateOnSubmit, setValidateOnSubmit] = useState(0);

    const handleChange = (fieldId, value) => {
        setFormData(prev => ({ ...prev, [fieldId]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setValidateOnSubmit(prev => prev + 1);
        console.log('Form Data:', formData);
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6">${formName}</h2>
            ${fields
              .map(
                (field) => `
                <div style={{
                  margin: "${
                    isValidCSSUnit(field.margin) ? field.margin : "8px"
                  }",
                  padding: "${
                    isValidCSSUnit(field.padding) &&
                    !["headerText", "label", "paragraph", "lineBreak"].includes(
                      field.type
                    )
                      ? field.padding
                      : "0"
                  }",
                }}>
                  <FieldComponent
                    key="${field.id}"
                    field={${JSON.stringify(
                      field,
                      (key, value) => {
                        if (key === "fields") {
                          return value ? value : undefined;
                        }
                        return value;
                      },
                      2
                    )}}
                    formData={formData}
                    onChange={handleChange}
                    validateOnSubmit={validateOnSubmit}
                    isPreview={true}
                  />
                </div>
              `
              )
              .join("\n")}
            ${
              submitButton
                ? `
                <button
                  type="submit"
                  style={{
                    backgroundColor: "${
                      submitButton.backgroundColor || "#2563eb"
                    }",
                    color: "${submitButton.textColor || "#ffffff"}",
                    fontSize: "${
                      isValidCSSUnit(submitButton.fontSize)
                        ? submitButton.fontSize
                        : "16px"
                    }",
                    fontWeight: "${submitButton.fontWeight || "400"}",
                    margin: "${
                      isValidCSSUnit(submitButton.margin)
                        ? submitButton.margin
                        : "8px"
                    }",
                    padding: "${
                      isValidCSSUnit(submitButton.padding)
                        ? submitButton.padding
                        : "8px"
                    }"
                  }}
                  className="${
                    submitButton.customCssClass ||
                    "w-full py-3 px-4 rounded-lg hover:bg-blue-700"
                  }"
                >
                  ${submitButton.label || "Submit"}
                </button>
            `
                : `
                <button
                  type="submit"
                  style={{
                    margin: "8px",
                    padding: "8px"
                  }}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700"
                >
                  Submit
                </button>
            `
            }
        </form>
    );
};

export default ${formName.replace(/\s+/g, "")}Form;`;

    setGeneratedCode(codeTemplate);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(generatedCode);
    // ReviewNotes:-P2- Remove normal Alert and Add a Bootstrap Modal
    alert("Code copied to clipboard!");
  };

  const addField = (type) => {
    const newField = {
      id: `field_${Date.now()}`,
      type,
      ...FIELD_TYPES[type].defaultProps,
    };
    setFields((prev) => [...prev, newField]);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredFieldTypes = Object.entries(FIELD_TYPES).filter(
    ([type, config]) =>
      config.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderDragOverlay = () => {
    if (!activeDrag) return null;

    const { isFieldType, isFormField, label, icon, field } =
      activeDrag.data.current || {};

    if (isFieldType) {
      return (
        <div
          className="flex items-center gap-2 p-[10px] shadow-xl bg-white rounded-lg text-[#000] border border-[#ddd]"
          style={{
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
            cursor: "grabbing",
          }}
        >
          <i className={`ms-2 text-[16px] ${icon}`}></i>
          <span className="text-xs font-normal">{label}</span>
        </div>
      );
    }

    if (isFormField) {
      const fieldStyle = {
        opacity: 0.7,
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
        cursor: "grabbing",
      };

      const fieldTextStyle = {
        fontSize: isValidCSSUnit(field.fontSize) ? field.fontSize : "16px",
        fontWeight: field.fontWeight || "400",
      };

      if (field.type === "fieldset") {
        return (
          <div
            className="border border-gray-300 w-full p-4 rounded-lg shadow-sm"
            style={fieldStyle}
          >
            <legend
              className="text-sm font-semibold text-gray-700 px-2 bg-white"
              style={fieldTextStyle}
            >
              {field.legend || field.label || "Untitled Fieldset"}
            </legend>
            <div className="mt-2 text-gray-500 text-sm text-center italic">
              {field.fields && field.fields.length > 0
                ? `(Contains ${field.fields.length} nested field${
                    field.fields.length > 1 ? "s" : ""
                  })`
                : "(Add nested fields)"}
            </div>
          </div>
        );
      }

      if (field.type.match(/Columns$/)) {
        const columns =
          field.columns || parseInt(field.type.match(/\d+/)?.[0] || 2);
        return (
          <div
            className="border border-gray-300 w-full p-4 rounded-lg shadow-sm"
            style={fieldStyle}
          >
            <h4
              className="text-sm font-semibold text-gray-700 mb-2"
              style={fieldTextStyle}
            >
              {field.label || `${columns} Columns`}
            </h4>
            <div
              className="grid gap-2"
              style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
            >
              {field.fields && field.fields.length > 0
                ? field.fields.map((subField, idx) => (
                    <div
                      key={idx}
                      className="bg-gray-100 h-10 rounded flex items-center justify-center text-xs text-gray-600 border border-gray-200"
                      style={fieldTextStyle}
                    >
                      {subField.label || `Field ${idx + 1}`}
                    </div>
                  ))
                : Array.from({ length: columns }).map((_, idx) => (
                    <div
                      key={idx}
                      className="bg-gray-100 h-10 rounded flex items-center justify-center text-xs text-gray-600 border border-gray-200"
                      style={fieldTextStyle}
                    >
                      Placeholder
                    </div>
                  ))}
            </div>
          </div>
        );
      }

      return (
        <div
          className="flex items-center space-x-3 p-4 bg-[#fff] shadow-lg rounded-lg border border-[#000]/20"
          style={fieldStyle}
        >
          <i className={`${FIELD_TYPES[field.type].icon} text-xl`}></i>
          <div>
            <h5 className="mb-0 text-[#000]">{field.label}</h5>
            <p className="text-sm text-[#000]/70">
              {FIELD_TYPES[field.type].label}
            </p>
          </div>
        </div>
      );
    }

    return null;
  };

  const [showDraftBtn, setShowDraftBtn] = useState(false);
  const handleSaveDraftChange = () => {
    setShowDraftBtn((prev) => {
      const newShowDraftBtn = !prev;
      setFields((prevFields) =>
        newShowDraftBtn
          ? [
              ...prevFields.filter((f) => f.id !== "saveDraft"),
              {
                id: "saveDraft",
                type: "saveDraftButton",
                ...FIELD_TYPES.saveDraftButton.defaultProps,
              },
            ]
          : prevFields.filter((f) => f.id !== "saveDraft")
      );
      return newShowDraftBtn;
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setValidateOnSubmit((prev) => prev + 1);
    const hasErrors = fields.some((field) => {
      const fieldValue = formData[field.id] || "";
      if (field.type === "fieldset" && field.fields) {
        return field.fields.some(
          (subField) =>
            subField.required &&
            !formData[subField.id] &&
            subField.type !== "customButton"
        );
      }
      if (field.type.match(/Columns$/) && field.fields) {
        return field.fields.some(
          (subField) =>
            subField.required &&
            !formData[subField.id] &&
            subField.type !== "customButton"
        );
      }
      return field.required && !fieldValue && field.type !== "customButton";
    });

    if (hasErrors) {
      const missingFields = fields
        .flatMap((field) =>
          (field.type === "fieldset" || field.type.match(/Columns$/)) &&
          field.fields
            ? field.fields.filter(
                (subField) =>
                  subField.required &&
                  !formData[subField.id] &&
                  subField.type !== "customButton"
              )
            : field.required &&
              !formData[field.id] &&
              field.type !== "customButton"
            ? [field]
            : []
        )
        .map((field) => field.label || field.id);
      console.error(
        "Validation Errors: The following required fields are missing:",
        missingFields
      );
    } else {
      console.log("Form Data:", formData);
      setValidateOnSubmit(0);
    }
  };

  return (
    <div className="form-builder-container relative">
      <div className="mx-auto pb-8 pt-0">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
          modifiers={[restrictToFirstScrollableAncestor]}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mx-auto">
            {activeTab === "builder" && (
              <div className="lg:col-span-4 z-10">
                <div className="glass-effect bg-white border border-gray-300 sticky top-[100px] rounded-lg p-3 shadow-lg">
                  <h3 className="text-lg text-center font-semibold text-[#495057]">
                    Toolbox
                  </h3>
                  <div className="mt-3 mb-4">
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={handleSearchChange}
                      placeholder="Search Tools..."
                      className="w-full p-2 border border-gray-300 rounded-lg text-black"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {filteredFieldTypes?.length > 0 ? (
                      filteredFieldTypes.map(([type, config]) => (
                        <>
                          {type === "saveDraftButton" ? (
                            ""
                          ) : (
                            <DraggableFieldType
                              key={type}
                              id={type}
                              label={config.label}
                              icon={config.icon}
                            />
                          )}
                        </>
                      ))
                    ) : (
                      <p className="text-center text-[#000]/70 col-span-2">
                        No tools found
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div
              className={
                activeTab === "builder" ? "lg:col-span-8" : "lg:col-span-12"
              }
            >
              {activeTab === "builder" && (
                <div className="glass-effect bg-white border border-gray-300 rounded-lg p-6 shadow-lg">
                  <div className="flex justify-between items-center mb-6">
                    <h1 className="text-lg font-semibold text-black">
                      Form Fields
                    </h1>
                    <div className="flex items-center gap-2">
                      <label
                        data-tooltip={
                          fields.length === 0
                            ? "Please First Add Fields"
                            : "Show Save Draft"
                        }
                        className={` !bg-[#0a91d5] ${
                          fields.length === 0
                            ? "opacity-[50%] cursor-not-allowed"
                            : ""
                        } flex items-center gap-2 text-white btn`}
                        htmlFor="saveDraft"
                      >
                        <input
                          type="checkbox"
                          id="saveDraft"
                          className="w-4 h-4"
                          onChange={handleSaveDraftChange}
                          checked={showDraftBtn}
                          disabled={fields.length === 0}
                        />
                        Show Save Draft
                      </label>
                      <span className="text-[#000]/70">
                        {fields.length} fields
                      </span>
                    </div>
                  </div>

                  <div
                    ref={(node) => {
                      setFieldsDroppableRef(node);
                      containerRef.current = node;
                    }}
                    className="space-y-3 p-3 rounded-lg border-2 border-[#000]/20"
                    style={{ scrollBehavior: "smooth", position: "relative" }}
                  >
                    {isFieldsOver && fields.length === 0 ? (
                      <div className="bg-blue-500/20 border-2 border-dashed border-blue-500 rounded-lg p-4 min-h-[60px] my-2">
                        <p className="text-blue-400 text-center">Drop here</p>
                      </div>
                    ) : (
                      <>
                        {isFieldsOver && dropPosition === "above" && (
                          <div className="bg-blue-500/20 border-2 border-dashed border-blue-500 rounded-lg p-4 min-h-[30px] my-2">
                            <p className="text-gray-400 text-center">
                              Drop at top
                            </p>
                          </div>
                        )}
                        <SortableContext
                          items={fields.map((field) => field.id)}
                          strategy={verticalListSortingStrategy}
                        >
                          {fields.map((field, index) => (
                            <>
                              {field?.id === "saveDraft" ? (
                                ""
                              ) : (
                                <SortableField
                                  key={field.id}
                                  field={field}
                                  index={index}
                                  onEdit={setEditingField}
                                  onDelete={deleteField}
                                  parentPath={[]}
                                  isOverField={overId === field.id}
                                  overId={overId}
                                  dropPosition={dropPosition}
                                />
                              )}
                            </>
                          ))}
                          {fields.length === 0 && (
                            <SortableField
                              field={{ id: "placeholder" }}
                              isPlaceholder={true}
                            />
                          )}
                        </SortableContext>
                        {isFieldsOver && dropPosition === "below" && (
                          <div className="bg-blue-500/20 border-2 border-dashed border-blue-500 rounded-lg p-4 min-h-[30px] my-2">
                            <p className="text-gray-400 text-center">
                              Drop at bottom
                            </p>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              )}

              <div
                className="modal"
                id="previewModal"
                tabIndex="-1"
                role="dialog"
                aria-labelledby="exampleModalLabel"
                aria-hidden="true"
              >
                <div className="modal-dialog modal-lg modal-dialog-centered">
                  <div className="modal-content">
                    <div className="modal-header items-center p-3">
                      <div>
                        <h4
                          className="font-bold mb-0 text-white"
                          id="exampleModalLabel"
                        >
                          {formName}
                        </h4>
                        <p>{formDesc}</p>
                      </div>
                      <button
                        type="button"
                        className="close"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                      >
                        <i className="ri-close-line text-xl"></i>
                      </button>
                    </div>
                    <div className="modal-body">
                      <form onSubmit={handleFormSubmit}>
                        {fields.length === 0 ? (
                          <div className="text-center py-12">
                            <p className="text-gray-500 text-lg">
                              No fields to preview
                            </p>
                            <p className="text-gray-400">
                              Add some fields first
                            </p>
                          </div>
                        ) : (
                          fields.map((field) => (
                            <FieldComponent
                              key={field.id}
                              field={field}
                              formData={formData}
                              formDesc={formDesc}
                              onChange={handleFormDataChange}
                              validateOnSubmit={validateOnSubmit}
                              isPreview={true}
                            />
                          ))
                        )}
                      </form>
                    </div>
                  </div>
                </div>
              </div>

              {activeTab === "code" && (
                <div className="glass-effect rounded-lg p-6 shadow-lg border border-gray-300">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-[#000]">
                      Generated React Code
                    </h3>
                    <div className="space-x-2">
                      <button
                        onClick={generateCode}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                      >
                        Generate Code
                      </button>
                      {generatedCode && (
                        <button
                          type="button"
                          onClick={copyCode}
                          className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                        >
                          Copy Code
                        </button>
                      )}
                    </div>
                  </div>
                  {generatedCode ? (
                    <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                      <code>{generatedCode}</code>
                    </pre>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-[#000]/70">
                        Click "Generate Code" to see the React component
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          <DragOverlay dropAnimation={null}>{renderDragOverlay()}</DragOverlay>
        </DndContext>

        {editingField && (
          <FieldEditor
            field={editingField.field || editingField}
            onUpdate={(updatedField, path) => {
              updateField(updatedField, path);
            }}
            onClose={() => {
              setEditingField(null);
            }}
            parentPath={editingField.path || []}
          />
        )}
      </div>
    </div>
  );
}
