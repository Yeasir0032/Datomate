export const generatePreviewJSON = (structure: DataStructure) => {
  const generateFieldPreview = (field: DataField): any => {
    let value: any;

    if (field.autoDetect) {
      // If autoDetect is true and it has children, treat it as an object
      if (field.children && field.children.length > 0) {
        const nestedObject: { [key: string]: any } = {};
        field.children.forEach((child) => {
          nestedObject[child.name || "child_field"] =
            generateFieldPreview(child);
        });
        value = nestedObject;
      } else {
        value = "Detect Automatically";
      }
    } else if (field.type) {
      switch (field.type) {
        case "number":
        case "currency":
          value = 0;
          break;
        case "boolean":
          value = false;
          break;
        case "date":
          value = "2024-01-01";
          break;
        case "email":
          value = "example@email.com";
          break;
        case "phone":
          value = "+1234567890";
          break;
        case "url":
          value = "https://example.com";
          break;
        case "object":
          value = {};
          if (field.children && field.children.length > 0) {
            field.children.forEach((child) => {
              value[child.name || "child_field"] = generateFieldPreview(child);
            });
          }
          break;
        default:
          value = "sample text";
      }
    } else {
      value = "sample text";
    }

    return field.isArray ? [value] : value;
  };

  const preview: any = {};
  structure.fields.forEach((field) => {
    preview[field.name || "field_name"] = generateFieldPreview(field);
  });
  return preview;
};

export const generateFieldAttributes = (
  fields: DataField[]
): ScanAttributes[] => {
  let fieldAttr: ScanAttributes[] = [];
  fields.forEach((item) => {
    fieldAttr.push({
      name: item.name,
      type: `${item.type || "Detect the type"}${item.isArray ? "- List" : ""}`,
      children: item.children ? generateFieldAttributes(item.children) : [],
    });
  });
  return fieldAttr;
};

export const reverseFieldAttributes = (
  attributes: ScanAttributes[],
  level: number = 0,
  parentId: string = ""
): DataField[] => {
  return attributes.map((attr, index) => {
    const isArray = attr.type.endsWith("- List");
    const rawType = attr.type.replace("- List", "");

    const currentId = parentId ? `${parentId}-${index}` : `${index}`;

    return {
      id: currentId,
      name: attr.name,
      type: rawType === "Detect the type" ? undefined : rawType,
      isArray: isArray,
      autoDetect: rawType === "Detect the type",
      collapsed: true,
      level: level,
      children:
        attr.children && attr.children.length > 0
          ? reverseFieldAttributes(attr.children, level + 1, currentId)
          : undefined,
    };
  });
};

export const generateFieldString = (fields: ScanAttributes[]): string => {
  if (fields.length === 0) {
    return "No predefined fields were provided. Detect the relevant fields from the document and return only JSON.";
  }

  const lines = [
    "Extract the following fields using the exact keys and nesting:",
  ];

  fields.forEach((field) => {
    lines.push(generateNestedStringForField(field));
  });

  return lines.join("\n");
};

const parseFieldType = (type: string): { baseType: string; isArray: boolean } => {
  const arraySuffix = "- List";
  const isArray = type.endsWith(arraySuffix);
  const baseType = isArray ? type.slice(0, -arraySuffix.length).trim() : type;

  return { baseType, isArray };
};

const buildTypeConstraint = (type: string, hasChildren: boolean): string => {
  const { baseType, isArray } = parseFieldType(type);
  const normalizedType =
    baseType === "Detect the type"
      ? hasChildren
        ? "object"
        : "auto-detected scalar"
      : baseType;

  if (isArray) {
    return `array of ${normalizedType}`;
  }

  return normalizedType;
};

const generateNestedStringForField = (
  field: ScanAttributes,
  depth: number = 0,
  parentPath: string = ""
): string => {
  const indent = "  ".repeat(depth);
  const fieldPath = parentPath ? `${parentPath}.${field.name}` : field.name;
  const typeConstraint = buildTypeConstraint(
    field.type,
    (field.children?.length ?? 0) > 0
  );
  const childRule = field.children?.length
    ? ` Include only nested keys under \`${fieldPath}\`.`
    : "";

  let result = `${indent}- ${fieldPath} (type: ${typeConstraint}): Value must be ${typeConstraint}.${childRule}`;

  field.children?.forEach((child) => {
    result += `\n${generateNestedStringForField(child, depth + 1, fieldPath)}`;
  });

  return result;
};
